export const internshipExperience = {
  company: "VSecure Networks",
  location: "Coimbatore, Tamil Nadu",
  role: "Cybersecurity Internship (Training)",
  displayTitle:
    "Cybersecurity Internship (Training), VSecure Networks, Dec 2025 – Jan 2026",
  period: "Dec 2025 – Jan 2026",
  fullPeriod: "26 December 2025 – 25 January 2026",
  certificateFile: "/documents/certificates/vsecure-internship-certificate.pdf",
  honestFraming:
    "Structured cybersecurity internship training focused on networking fundamentals, SOC/NOC monitoring concepts, and practical lab exposure with Zabbix and Seceon—not independent production penetration testing or full-time SOC employment.",
  summary:
    "Completed a one-month cybersecurity internship covering network protocols, defensive security frameworks, vulnerability management lifecycles, and hands-on infrastructure monitoring exercises.",
  domains: [
    {
      title: "Networking Fundamentals",
      items: [
        "IP and MAC addressing, port mapping, and TCP vs UDP transport behavior",
        "OSI (7-layer) and TCP/IP (4-layer) models and attack-surface mapping",
        "Network segmentation, packet-filtering/stateful/NGFW firewalls, IDS/IPS, and VPN concepts",
      ],
    },
    {
      title: "Cybersecurity Frameworks",
      items: [
        "NIST Cybersecurity Framework (Identify, Protect, Detect, Respond, Recover)",
        "ISO 27001 information security management and risk governance concepts",
        "MITRE ATT&CK adversarial tactics and techniques taxonomy",
      ],
    },
    {
      title: "SOC & NOC Operations",
      items: [
        "Understanding how NOC availability monitoring and SOC threat analysis coordinate",
        "SIEM log aggregation, EDR/XDR/MDR detection models, and threat intelligence tiers",
        "Six-phase Incident Response lifecycle (Preparation through Lessons Learned)",
      ],
    },
    {
      title: "Vulnerability Management & OSINT",
      items: [
        "VAPT concepts and vulnerability lifecycle fundamentals",
        "Conceptual exposure to scanners (Nessus, Qualys, OpenVAS, Rapid7)",
        "OSINT reconnaissance awareness using Shodan, Maltego, and Google Dorking",
      ],
    },
  ],
  practicalTools: [
    {
      tool: "Zabbix",
      exposure:
        "Host setup, metric items (CPU, RAM, disk, network traffic), threshold triggers, alert rules, and NOC health dashboards.",
    },
    {
      tool: "Seceon",
      exposure:
        "Observed log collection, cross-source event correlation, brute-force detection alerts, and SOC triage workflows.",
    },
    {
      tool: "Kali Linux & VMware Workstation",
      exposure:
        "Virtual machine lab setup and foundational Linux command-line administration.",
    },
    {
      tool: "OSINT Tooling",
      exposure:
        "Introductory exploration of Shodan, Maltego, and Google Dorking for digital footprint awareness.",
    },
  ],
} as const;
