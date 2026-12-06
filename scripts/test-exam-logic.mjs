#!/usr/bin/env node
// DOM-free smoke test of the exam engine against the real question bank.
// Run: node scripts/test-exam-logic.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

// minimal DOM stub so the modules load and render outside a browser
function makeEl() {
  const el = {
    children: [],
    classList: {
      _set: new Set(),
      add(...c) { c.forEach((x) => this._set.add(x)); },
      remove(...c) { c.forEach((x) => this._set.delete(x)); },
      toggle(c, force) {
        const on = force === undefined ? !this._set.has(c) : force;
        on ? this._set.add(c) : this._set.delete(c);
      },
      contains(c) { return this._set.has(c); },
    },
    style: {},
    dataset: {},
    attrs: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    textContent: "",
    className: "",
    title: "",
    value: "",
    disabled: false,
    draggable: false,
    listeners: {},
    appendChild(c) { this.children.push(c); return c; },
    append(...cs) { this.children.push(...cs); },
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    querySelector() { return makeEl(); },
    querySelectorAll() { return []; },
  };
  // setting innerHTML (only ever to "") clears the element, as in a browser
  Object.defineProperty(el, "innerHTML", {
    get() { return ""; },
    set() { el.children = []; },
  });
  return el;
}

const elements = new Map();
const getEl = (id) => {
  if (!elements.has(id)) elements.set(id, makeEl());
  return elements.get(id);
};

const sandbox = {
  window: { addEventListener() {}, scrollTo() {} },
  document: {
    getElementById: getEl,
    createElement: () => makeEl(),
    createTextNode: (text) => ({ textContent: text }),
    querySelector: () => makeEl(),
    querySelectorAll: () => [],
    addEventListener() {},
  },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  confirm: () => true,
  setInterval: () => 0,
  clearInterval() {},
  console,
};
sandbox.window.QUESTION_BANK = undefined;
sandbox.globalThis = sandbox;

const sources = [
  "data/questions-fundamentals.js",
  "data/questions-access.js",
  "data/questions-connectivity.js",
  "data/questions-services.js",
  "data/questions-security.js",
  "data/questions-automation.js",
  "js/storage.js",
  "js/timer.js",
  "js/scoring.js",
  "js/highlight.js",
  "js/exam.js",
  "js/review.js",
].map(read).join("\n");

const harness = `
function assert(cond, msg) { if (!cond) throw new Error("FAIL: " + msg); }
const bank = window.QUESTION_BANK;
assert(bank.length === 600, "bank should have 600 questions, has " + bank.length);

const { sampleQuestions, prepareQuestion, filterByDomains } = Exam._internals;

// --- topic filtering: only questions from the chosen domains, all-or-empty passthrough ---
assert(filterByDomains(bank, null) === bank, "null domains should return the full bank");
assert(filterByDomains(bank, []) === bank, "empty domains should return the full bank");
for (const domain of Object.keys(Exam.DOMAIN_WEIGHTS)) {
  const pool = filterByDomains(bank, [domain]);
  assert(pool.length > 0, "no questions for domain " + domain);
  assert(pool.every((q) => q.domain === domain), "foreign questions leaked into " + domain);
  const sample = sampleQuestions(pool, 20);
  assert(sample.length === 20, domain + " sample has " + sample.length);
  assert(sample.every((q) => q.domain === domain), "sample leaked outside " + domain);
}
const pair = ["IP Connectivity", "Security Fundamentals"];
const pairPool = filterByDomains(bank, pair);
assert(pairPool.every((q) => pair.includes(q.domain)), "two-domain filter leaked");
const pairSample = sampleQuestions(pairPool, 40);
const pairCounts = {};
pairSample.forEach((q) => (pairCounts[q.domain] = (pairCounts[q.domain] || 0) + 1));
assert(pairSample.length === 40, "two-domain sample has " + pairSample.length);
// weights 25 vs 15 -> expected 25 and 15 of 40, allow the usual rounding slack
assert(Math.abs(pairCounts["IP Connectivity"] - 25) <= 1, "pair weighting off: " + JSON.stringify(pairCounts));

// --- sampling: exact count, unique ids, sane domain proportions ---
for (const n of [10, 20, 33, 50, 100, 120]) {
  const sample = sampleQuestions(bank, n);
  assert(sample.length === n, n + "-question sample has " + sample.length);
  assert(new Set(sample.map((q) => q.id)).size === n, "duplicate ids in sample of " + n);
  const perDomain = {};
  sample.forEach((q) => (perDomain[q.domain] = (perDomain[q.domain] || 0) + 1));
  for (const [d, w] of Object.entries(Exam.DOMAIN_WEIGHTS)) {
    const expected = (n * w) / 100;
    const got = perDomain[d] || 0;
    assert(Math.abs(got - expected) <= 1, d + " in sample of " + n + ": got " + got + ", expected ~" + expected);
  }
}

// successive 100-question exams should differ (fresh random draw each time)
const a = sampleQuestions(bank, 100).map((q) => q.id).join(",");
const b = sampleQuestions(bank, 100).map((q) => q.id).join(",");
assert(a !== b, "two exams drew identical question sets in identical order");

// --- prepareQuestion: shuffled options/items keep answers pointing at the same content ---
for (const q of bank) {
  const p = prepareQuestion(q);
  if (q.type === "dragdrop") {
    assert(new Set(p.items).size === p.items.length, "dup items after shuffle " + q.id);
    q.targets.forEach((t, i) => {
      assert(p.targets[i] === t, "targets reordered " + q.id);
      assert(p.items[p.answer[i]] === q.items[q.answer[i]], "dd answer remap broken " + q.id);
    });
  } else {
    const origCorrect = q.answer.map((i) => q.options[i]).sort();
    const newCorrect = p.answer.map((i) => p.options[i]).sort();
    assert(JSON.stringify(origCorrect) === JSON.stringify(newCorrect), "answer remap broken " + q.id);
    assert(p.options.slice().sort().join("|") === q.options.slice().sort().join("|"), "options changed " + q.id);
  }
  assert(p.explanation === q.explanation && p.domain === q.domain, "metadata lost " + q.id);
}

// --- full exam flow with DOM stub: start renders without throwing ---
for (const mode of ["exam", "practice"]) {
  let finished = null;
  Exam.start({ count: 20, mode }, (bundle) => { finished = bundle; });
  assert(Exam.inProgress(), mode + ": exam should be in progress");
}

// topic-restricted exam start renders without throwing
Exam.start({ count: 20, mode: "exam", domains: ["Network Fundamentals"] }, () => {});
assert(Exam.inProgress(), "topic-restricted exam should be in progress");

// --- highlighting: backtick commands + curated abbreviations ---
const toks = (t) => Highlight.tokenize(t).map((k) => k.type + ":" + k.text);
assert(JSON.stringify(toks("Use \x60show ip route\x60 to check OSPF.")) ===
  JSON.stringify(["text:Use ", "cmd:show ip route", "text: to check ", "abbr:OSPF", "text:."]),
  "tokenize basic: " + JSON.stringify(toks("Use \x60show ip route\x60 to check OSPF.")));
assert(toks("VLANs and IPv6, not IP").join("|") === "abbr:VLANs|text: and |abbr:IPv6|text:, not |abbr:IP",
  "plural / longest-match abbreviations: " + toks("VLANs and IPv6, not IP").join("|"));
assert(toks("SW1, FE80::1, EXSTART").every((t) => t.startsWith("text:")),
  "hostnames, hex and OSPF states must not be abbreviations");
assert(toks("per-VLAN TACACS+ OSPF-learned").filter((t) => t.startsWith("abbr:")).join("|") ===
  "abbr:VLAN|abbr:TACACS+|abbr:OSPF", "hyphenated abbreviations: " + toks("per-VLAN TACACS+ OSPF-learned").join("|"));
assert(toks("a \x60b").join("|") === "text:a |text:\x60b", "unbalanced backtick stays text");
for (const q of bank) {
  const parts = Highlight.tokenize(q.explanation);
  assert(parts.map((p) => p.text).join("") === q.explanation.replace(/\x60/g, ""), "lossy tokenize " + q.id);
  assert(parts.every((p) => p.type !== "abbr" || p.title), "abbreviation without expansion in " + q.id);
}
assert(bank.some((q) => Highlight.tokenize(q.explanation).some((p) => p.type === "cmd")), "no commands marked in bank");

// rendered abbreviations carry their expansion and are focusable (tap/keyboard popup)
const host = document.createElement("div");
Highlight.render(host, "The \x60show ip route\x60 output lists OSPF routes.");
const abbrEl = host.children.find((c) => c.className === "hl-abbr");
assert(abbrEl && abbrEl.dataset.full === "Open Shortest Path First", "abbr element missing data-full");
assert(abbrEl.tabIndex === 0 && abbrEl.attrs.role === "button", "abbr element not keyboard focusable");

// --- practice mode: Review Answer reveals right/wrong + explanation and locks the answer ---
Exam.bindControls();
const el = (id) => document.getElementById(id);
const click = (node) => (node.listeners.click || []).forEach((fn) => fn({ stopPropagation() {} }));
let checkedSingle = 0;
let checkedDD = 0;
for (let attempt = 0; attempt < 5 && (!checkedSingle || !checkedDD); attempt++) {
  Exam.start({ count: 40, mode: "practice" }, () => {});
  for (let n = 0; n < 40; n++) {
    const instr = el("question-instruction").textContent;
    const check = el("check-btn");
    assert(!check.classList.contains("hidden"), "practice: Review Answer button should be visible");
    assert(check.disabled, "practice: Review Answer must be disabled before answering");
    if (instr === "Select one answer.") {
      click(el("answer-area").children[0]); // pick option A
      assert(!check.disabled, "practice: Review Answer should enable after picking an answer");
      click(check);
      const fb = el("answer-feedback");
      assert(!fb.classList.contains("hidden"), "practice: feedback should be shown after Review Answer");
      const optA = el("answer-area").children[0];
      const aIsCorrect = optA.className.includes("is-correct");
      const verdict = fb.children[0].textContent;
      assert(verdict === (aIsCorrect ? "✓ Correct" : "✗ Incorrect"), "practice: verdict mismatch: " + verdict);
      const expl = fb.children[fb.children.length - 1];
      assert(expl.className === "explanation" && expl.children.length > 1, "practice: explanation missing");
      assert(check.classList.contains("hidden"), "practice: Review Answer should hide once used");
      assert(!(optA.listeners.click || []).length, "practice: revealed options must be locked");
      checkedSingle++;
    } else if (instr.startsWith("Drag and drop") && !checkedDD) {
      // fill every slot (pool items in order), then check
      for (let guard = 0; guard < 10 && check.disabled; guard++) {
        const wrap = el("answer-area").children[1];
        const pool = wrap.children[0].children.slice(1);
        const targets = wrap.children[1].children.slice(1);
        const empty = targets.find((t) => t.children[1].children[0].className === "dd-slot-empty");
        click(pool[0]);
        click(empty);
      }
      assert(!check.disabled, "practice: Review Answer should enable once all targets are filled");
      click(check);
      assert(!el("answer-feedback").classList.contains("hidden"), "practice: dd feedback missing");
      assert(el("answer-area").children[0].className === "review-dd-table", "practice: dd result table missing");
      checkedDD++;
    }
    click(el("next-btn"));
  }
}
assert(checkedSingle > 0 && checkedDD > 0, "practice: did not exercise single and drag-and-drop Review Answer");

// exam mode never offers Review Answer
Exam.start({ count: 10, mode: "exam" }, () => {});
assert(el("check-btn").classList.contains("hidden"), "exam mode must not show Review Answer");

console.log("exam-logic tests passed: sampling, shuffling remap (600/600), render smoke (both modes), highlighting, practice Review Answer");
`;

new Function(
  "window", "document", "localStorage", "confirm", "setInterval", "clearInterval", "console",
  sources + harness
)(
  sandbox.window, sandbox.document, sandbox.localStorage, sandbox.confirm,
  sandbox.setInterval, sandbox.clearInterval, console
);
