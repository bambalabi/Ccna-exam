# CCNA 200-301 Exam Simulator

A realistic, browser-based simulator for the Cisco CCNA 200-301 certification exam. No build step, no server, no account — just open the page and take an exam.

## Features

- **600-question bank** covering all six official exam domains at the official weightings:
  | Domain | Weight | Questions |
  |---|---|---|
  | Network Fundamentals | 20% | 120 |
  | Network Access | 20% | 120 |
  | IP Connectivity | 25% | 150 |
  | IP Services | 10% | 60 |
  | Security Fundamentals | 15% | 90 |
  | Automation and Programmability | 10% | 60 |
- **Real exam question formats**: single-answer multiple choice, multi-answer ("Choose two/three", all-or-nothing grading), and drag-and-drop matching.
- **Realistic timing**: 1.2 minutes per question, exactly the real exam's ratio (100 questions = 120 minutes). The timer auto-submits when it expires.
- **Choose your exam length**: 10–120 questions; each exam draws a fresh random, domain-weighted selection with shuffled answer order.
- **Two modes**:
  - *Exam mode* — forward-only navigation, answers are final, just like at the testing center.
  - *Practice mode* — free navigation, flag questions for review, change answers before submitting.
    Click **Review Answer** after answering to see immediately whether you are right: the correct
    option(s) turn green, a wrong pick turns red, and the explanation appears. The answer is then
    locked, and the question palette shows it as reviewed correct (green) or incorrect (red).
- **Cisco-style score report**: scaled score out of 1000 with the 825 passing cutoff, raw percentage, and a per-domain performance breakdown.
- **Mistake review**: every question shows your answer vs. the correct answer plus a detailed explanation of why each option is right or wrong.
- **Highlighted explanations**: IOS commands in explanations (`show ip route`) appear in a terminal-style
  monospace font, and networking abbreviations (OSPF, VLAN, ACL…) in a bold violet font. Hover an
  abbreviation to see what it stands for.
- **Progress tracking**: exam history, score trend, and weakest-domain stats stored locally in your browser.

## Config & Troubleshooting study tools

Beyond the exam simulator, the site covers the hands-on side of the blueprint — every
"configure and verify / troubleshoot" objective:

- **Study Guide** — 20 reference topics (VLANs & trunks, EtherChannel, Rapid PVST+,
  static routing, OSPFv2, NAT, NTP, DHCP, SSH, ACLs, port security, DHCP snooping,
  DAI, and more). Each topic has an overview, IOS configuration examples, verification
  (`show`) commands, a symptom → cause → fix troubleshooting table, and exam tips.
  Content lives in `data/guide-*.js`; validate with `node scripts/validate-guide.mjs`.
- **CLI Labs** — 19 hands-on labs in a simulated IOS terminal with mode tracking
  (`>`, `#`, `(config)#`, …), Cisco-style command abbreviations (`conf t`, `int fa0/1`),
  per-step hints, and free `show`-command exploration:
  - *Configuration labs* walk you through building a feature step by step.
  - *Troubleshooting labs* present a broken device: diagnose it from `show` output,
    then fix the fault to complete the lab.

  Labs live in `data/labs-*.js` and declare expected commands in a small spec DSL
  (`conf(igure) t(erminal)`, `{if=FastEthernet0/1}`) compiled by `js/cli-matcher.js`.
  Validate with `node scripts/validate-labs.mjs`, and run the matcher's own tests with
  `node scripts/test-cli-matcher.mjs`.

Guide read-progress and lab completions are stored locally in your browser, like exam history.

## Running locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
# then visit http://localhost:8000
```

## Deployment

Pushes to `main` deploy automatically to GitHub Pages via `.github/workflows/deploy-pages.yml`.
One-time setup: in the repository settings, set **Settings → Pages → Source** to **GitHub Actions**.

## Development

The question bank lives in `data/questions-*.js` (one file per exam domain). After editing questions, validate the bank:

```sh
node scripts/validate-questions.mjs
```

The validator enforces per-domain counts, unique IDs, valid answer indices, consistent drag-and-drop mappings, and minimum explanation quality.

In explanations, wrap IOS commands in backticks — `` `switchport access vlan 20` `` — so they render
in the command style; the validator rejects unbalanced or empty backtick spans. Abbreviations are
highlighted automatically from the curated list (with expansions) in `js/highlight.js`; add new ones there.
`node scripts/test-exam-logic.mjs` smoke-tests the exam engine, the highlighter and the practice-mode
Review Answer flow.

## Disclaimer

This is an independent study tool. All questions are original and written for practice purposes; it is not affiliated with or endorsed by Cisco. CCNA is a trademark of Cisco Systems, Inc.
