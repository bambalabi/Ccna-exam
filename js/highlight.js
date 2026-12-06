// Explanation highlighting: IOS commands and networking abbreviations.
//
// Commands are marked in the question data with backticks, e.g.
//   "...assign the port with the `switchport access vlan 20` command."
// Abbreviations are recognised from the curated list below (a list, not a
// "two capitals" rule, so hostnames like SW1, hex like FE80 and OSPF state
// names like EXSTART are left alone). Tapping or clicking one shows what it stands for.
const Highlight = (() => {
  const ABBREVIATIONS = {
    AAA: "Authentication, Authorization, and Accounting",
    ACK: "Acknowledgment (TCP flag)",
    ACL: "Access Control List",
    AD: "Administrative Distance",
    AES: "Advanced Encryption Standard",
    AH: "Authentication Header",
    AI: "Artificial Intelligence",
    AP: "Access Point",
    API: "Application Programming Interface",
    APIPA: "Automatic Private IP Addressing",
    ARP: "Address Resolution Protocol",
    AS: "Autonomous System",
    ASBR: "Autonomous System Boundary Router",
    ASIC: "Application-Specific Integrated Circuit",
    BDR: "Backup Designated Router",
    BGP: "Border Gateway Protocol",
    BOOTP: "Bootstrap Protocol",
    BPDU: "Bridge Protocol Data Unit",
    CAM: "Content Addressable Memory",
    CAPWAP: "Control and Provisioning of Wireless Access Points",
    CBWFQ: "Class-Based Weighted Fair Queuing",
    CCMP: "Counter Mode with CBC-MAC Protocol",
    CDP: "Cisco Discovery Protocol",
    CEF: "Cisco Express Forwarding",
    CLI: "Command-Line Interface",
    CoS: "Class of Service",
    CPU: "Central Processing Unit",
    CRC: "Cyclic Redundancy Check",
    "CSMA/CA": "Carrier Sense Multiple Access with Collision Avoidance",
    "CSMA/CD": "Carrier Sense Multiple Access with Collision Detection",
    DAD: "Duplicate Address Detection",
    DAI: "Dynamic ARP Inspection",
    DBD: "Database Description (OSPF packet)",
    DDoS: "Distributed Denial of Service",
    DES: "Data Encryption Standard",
    DHCP: "Dynamic Host Configuration Protocol",
    DHCPv6: "Dynamic Host Configuration Protocol for IPv6",
    DNA: "Digital Network Architecture",
    DNS: "Domain Name System",
    DOCSIS: "Data Over Cable Service Interface Specification",
    DoS: "Denial of Service",
    DORA: "Discover, Offer, Request, Acknowledge (DHCP exchange)",
    DR: "Designated Router",
    DSCP: "Differentiated Services Code Point",
    DSL: "Digital Subscriber Line",
    DTLS: "Datagram Transport Layer Security",
    DTP: "Dynamic Trunking Protocol",
    DUAL: "Diffusing Update Algorithm",
    EAP: "Extensible Authentication Protocol",
    EAPoL: "EAP over LAN",
    eBGP: "External Border Gateway Protocol",
    EF: "Expedited Forwarding",
    EIGRP: "Enhanced Interior Gateway Routing Protocol",
    EMI: "Electromagnetic Interference",
    ESP: "Encapsulating Security Payload",
    "EUI-64": "64-bit Extended Unique Identifier",
    EWC: "Embedded Wireless Controller",
    FCS: "Frame Check Sequence",
    FHRP: "First Hop Redundancy Protocol",
    FIFO: "First In, First Out",
    FIN: "Finish (TCP flag)",
    FTP: "File Transfer Protocol",
    GCMP: "Galois/Counter Mode Protocol",
    GLBP: "Gateway Load Balancing Protocol",
    GPS: "Global Positioning System",
    GRE: "Generic Routing Encapsulation",
    HA: "High Availability",
    HCL: "HashiCorp Configuration Language",
    HMAC: "Hash-based Message Authentication Code",
    HSRP: "Hot Standby Router Protocol",
    HSRPv2: "Hot Standby Router Protocol version 2",
    HTTP: "Hypertext Transfer Protocol",
    HTTPS: "Hypertext Transfer Protocol Secure",
    IaaS: "Infrastructure as a Service",
    ICMP: "Internet Control Message Protocol",
    ICMPv6: "Internet Control Message Protocol for IPv6",
    ID: "Identifier",
    IDS: "Intrusion Detection System",
    IEEE: "Institute of Electrical and Electronics Engineers",
    IETF: "Internet Engineering Task Force",
    IGP: "Interior Gateway Protocol",
    IKE: "Internet Key Exchange",
    IKEv2: "Internet Key Exchange version 2",
    IOS: "Internetwork Operating System (Cisco)",
    IP: "Internet Protocol",
    IPS: "Intrusion Prevention System",
    IPsec: "Internet Protocol Security",
    IPv4: "Internet Protocol version 4",
    IPv6: "Internet Protocol version 6",
    ISAKMP: "Internet Security Association and Key Management Protocol",
    "IS-IS": "Intermediate System to Intermediate System",
    ISL: "Inter-Switch Link",
    JSON: "JavaScript Object Notation",
    LACP: "Link Aggregation Control Protocol",
    LACPDU: "LACP Data Unit",
    LAG: "Link Aggregation Group",
    LAN: "Local Area Network",
    LISP: "Locator/ID Separation Protocol",
    LLDP: "Link Layer Discovery Protocol",
    LLQ: "Low-Latency Queuing",
    LSA: "Link-State Advertisement",
    LSDB: "Link-State Database",
    MAC: "Media Access Control",
    MD5: "Message Digest 5",
    MIB: "Management Information Base",
    MMF: "Multimode Fiber",
    MSS: "Maximum Segment Size",
    MST: "Multiple Spanning Tree",
    MTU: "Maximum Transmission Unit",
    NAT: "Network Address Translation",
    "NAT-T": "NAT Traversal",
    NAT64: "Network Address Translation IPv6-to-IPv4",
    NETCONF: "Network Configuration Protocol",
    NetBIOS: "Network Basic Input/Output System",
    NGFW: "Next-Generation Firewall",
    NIC: "Network Interface Card",
    NIST: "National Institute of Standards and Technology",
    NMS: "Network Management System",
    NTP: "Network Time Protocol",
    NVRAM: "Non-Volatile Random-Access Memory",
    OID: "Object Identifier",
    OS: "Operating System",
    OSPF: "Open Shortest Path First",
    OSPFv2: "Open Shortest Path First version 2 (IPv4)",
    OSPFv3: "Open Shortest Path First version 3 (IPv6)",
    PaaS: "Platform as a Service",
    PAgP: "Port Aggregation Protocol",
    PAT: "Port Address Translation",
    PC: "Personal Computer",
    PCP: "Priority Code Point",
    PDU: "Protocol Data Unit",
    PHB: "Per-Hop Behavior",
    PIN: "Personal Identification Number",
    PoE: "Power over Ethernet",
    PSE: "Power Sourcing Equipment",
    PSK: "Pre-Shared Key",
    PVID: "Port VLAN ID",
    PVST: "Per-VLAN Spanning Tree",
    QoS: "Quality of Service",
    RADIUS: "Remote Authentication Dial-In User Service",
    REST: "Representational State Transfer",
    RESTCONF: "REST-based Configuration Protocol",
    RF: "Radio Frequency",
    RFC: "Request for Comments",
    RIP: "Routing Information Protocol",
    RIPv2: "Routing Information Protocol version 2",
    RO: "Read-Only",
    ROMMON: "ROM Monitor",
    RSA: "Rivest-Shamir-Adleman (public-key algorithm)",
    RST: "Reset (TCP flag)",
    RSTP: "Rapid Spanning Tree Protocol",
    RSVP: "Resource Reservation Protocol",
    RTP: "Real-time Transport Protocol",
    RW: "Read-Write",
    SA: "Security Association",
    SaaS: "Software as a Service",
    SAE: "Simultaneous Authentication of Equals",
    SDN: "Software-Defined Networking",
    SHA: "Secure Hash Algorithm",
    SIP: "Session Initiation Protocol",
    SLAAC: "Stateless Address Autoconfiguration",
    SMF: "Single-Mode Fiber",
    SMS: "Short Message Service",
    SMTP: "Simple Mail Transfer Protocol",
    SNMP: "Simple Network Management Protocol",
    SNMPv1: "Simple Network Management Protocol version 1",
    SNMPv2: "Simple Network Management Protocol version 2",
    SNMPv2c: "Simple Network Management Protocol version 2c (community-based)",
    SNMPv3: "Simple Network Management Protocol version 3",
    SOHO: "Small Office/Home Office",
    SPF: "Shortest Path First",
    SQL: "Structured Query Language",
    SRTP: "Secure Real-time Transport Protocol",
    SSH: "Secure Shell",
    SSID: "Service Set Identifier",
    SSL: "Secure Sockets Layer",
    STP: "Spanning Tree Protocol",
    SVI: "Switched Virtual Interface",
    SYN: "Synchronize (TCP flag)",
    "TACACS+": "Terminal Access Controller Access-Control System Plus",
    TACACS: "Terminal Access Controller Access-Control System",
    TCP: "Transmission Control Protocol",
    TFTP: "Trivial File Transfer Protocol",
    TKIP: "Temporal Key Integrity Protocol",
    TLS: "Transport Layer Security",
    TLV: "Type-Length-Value",
    ToS: "Type of Service",
    TPID: "Tag Protocol Identifier",
    TTL: "Time to Live",
    UDLD: "Unidirectional Link Detection",
    UDP: "User Datagram Protocol",
    ULA: "Unique Local Address",
    UNII: "Unlicensed National Information Infrastructure",
    UPOE: "Universal Power over Ethernet",
    URI: "Uniform Resource Identifier",
    URL: "Uniform Resource Locator",
    UTP: "Unshielded Twisted Pair",
    VLAN: "Virtual Local Area Network",
    VLSM: "Variable-Length Subnet Masking",
    VPN: "Virtual Private Network",
    VRF: "Virtual Routing and Forwarding",
    VRRP: "Virtual Router Redundancy Protocol",
    VTP: "VLAN Trunking Protocol",
    VTY: "Virtual Teletype (remote CLI line)",
    VXLAN: "Virtual Extensible LAN",
    WAN: "Wide Area Network",
    WEP: "Wired Equivalent Privacy",
    WLAN: "Wireless Local Area Network",
    WLC: "Wireless LAN Controller",
    WPA: "Wi-Fi Protected Access",
    WPA2: "Wi-Fi Protected Access 2",
    WPA3: "Wi-Fi Protected Access 3",
    WRED: "Weighted Random Early Detection",
    XML: "Extensible Markup Language",
    YAML: "YAML Ain't Markup Language",
    YANG: "Yet Another Next Generation (data modeling language)",
  };

  // Longest first, so IPsec / IPv6 / TACACS+ win over IP / TACACS.
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  // (A leading capture group instead of a lookbehind keeps older Safari happy.)
  const ABBR_RE = new RegExp(
    "(^|[^A-Za-z0-9])(" +
      Object.keys(ABBREVIATIONS)
        .sort((a, b) => b.length - a.length)
        .map(escape)
        .join("|") +
      ")(s?)(?![A-Za-z0-9])",
    "g"
  );

  // Split plain text into text / abbreviation tokens.
  function abbrTokens(text, out) {
    let last = 0;
    for (const m of text.matchAll(ABBR_RE)) {
      const start = m.index + m[1].length; // skip the boundary character
      if (start > last) out.push({ type: "text", text: text.slice(last, start) });
      out.push({ type: "abbr", text: m[2] + m[3], title: ABBREVIATIONS[m[2]] });
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push({ type: "text", text: text.slice(last) });
  }

  // Pure tokenizer: backtick spans become commands, the rest is scanned for
  // abbreviations. An unmatched trailing backtick is kept as plain text.
  function tokenize(text) {
    const out = [];
    const parts = String(text).split("`");
    parts.forEach((part, i) => {
      const isCmd = i % 2 === 1 && i < parts.length - 1;
      if (isCmd) {
        out.push({ type: "cmd", text: part });
      } else {
        const plain = i % 2 === 1 ? "`" + part : part; // unbalanced tail
        if (plain) abbrTokens(plain, out);
      }
    });
    return out;
  }

  // Append highlighted content for `text` to `el`.
  function render(el, text) {
    tokenize(text).forEach((tok) => {
      if (tok.type === "cmd") {
        const code = document.createElement("code");
        code.className = "hl-cmd";
        code.textContent = tok.text;
        el.appendChild(code);
      } else if (tok.type === "abbr") {
        // No title attribute: it never shows on touch screens. Tapping or
        // clicking opens a popup instead (see initPopup).
        const abbr = document.createElement("abbr");
        abbr.className = "hl-abbr";
        abbr.dataset.full = tok.title;
        abbr.tabIndex = 0;
        abbr.setAttribute("role", "button");
        abbr.setAttribute("aria-label", tok.text + ": " + tok.title);
        abbr.textContent = tok.text;
        el.appendChild(abbr);
      } else {
        el.appendChild(document.createTextNode(tok.text));
      }
    });
    return el;
  }

  // ----- tap / click popup: what the abbreviation stands for -----
  let popup = null;
  let popupFor = null;

  function hidePopup() {
    if (popup) popup.classList.add("hidden");
    popupFor = null;
  }

  function showPopup(target) {
    if (!popup) {
      popup = document.createElement("div");
      popup.className = "abbr-popup hidden";
      popup.setAttribute("role", "tooltip");
      document.body.appendChild(popup);
    }
    popup.textContent = "";
    const name = document.createElement("strong");
    name.textContent = target.textContent;
    const full = document.createElement("span");
    full.textContent = target.dataset.full;
    popup.append(name, full);
    popup.classList.remove("hidden");
    popupFor = target;

    // Place below the term, flip above if it would run off the screen, and
    // keep it inside the viewport horizontally.
    const r = target.getBoundingClientRect();
    const pw = popup.offsetWidth;
    const ph = popup.offsetHeight;
    const margin = 8;
    let left = r.left + r.width / 2 - pw / 2;
    left = Math.max(margin, Math.min(left, document.documentElement.clientWidth - pw - margin));
    let top = r.bottom + 6;
    if (top + ph > window.innerHeight - margin && r.top - ph - 6 > margin) top = r.top - ph - 6;
    popup.style.left = left + window.scrollX + "px";
    popup.style.top = top + window.scrollY + "px";
  }

  // Click or tap an abbreviation to open its popup; tap it again, tap
  // anywhere else, press Escape, scroll away or resize to close it.
  function initPopup() {
    document.addEventListener("click", (e) => {
      const abbr = e.target.closest && e.target.closest(".hl-abbr");
      if (!abbr) return hidePopup();
      if (popupFor === abbr) return hidePopup();
      showPopup(abbr);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") return hidePopup();
      const abbr = e.target.closest && e.target.closest(".hl-abbr");
      if (abbr && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        popupFor === abbr ? hidePopup() : showPopup(abbr);
      }
    });
    window.addEventListener("resize", hidePopup);
  }

  return { render, tokenize, initPopup, ABBREVIATIONS };
})();
