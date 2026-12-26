export const internshipExperience = {
  company: "VSecure Networks",
  location: "Coimbatore, Tamil Nadu",
  role: "Cybersecurity Internship (Training)",
  displayTitle:
    "Cybersecurity Internship (Training), VSecure Networks, Dec 2025 – Jan 2026",
  period: "Dec 2025 – Jan 2026",
  fullPeriod:
    "26 Dec 2025 – 25 Jan 2026 (academic report: 26/12/2025 – 26/01/2026)",
  supervisor: "Mr. Sivaguru Narai (Team Lead, VSecure Networks)",
  trainers: [
    "Mr. Gowtham (Zabbix NOC Monitoring)",
    "Mr. Mounish (Seceon SOC Threat Detection)",
  ],
  certificateFile: null as string | null,
  honestFraming:
    "Structured cybersecurity internship training supervised by Mr. Sivaguru Narai (Team Lead) with tool trainers Mr. Gowtham (Zabbix) and Mr. Mounish (Seceon), focused on networking fundamentals, NOC/SOC monitoring workflows, and guided lab exposure—not independent production penetration testing or full-time SOC employment. Completion letter lists 26 Dec 2025 – 25 Jan 2026 while the KPRIET academic report records 26/12/2025 – 26/01/2026.",
  summary:
    "Completed a one-month guided cybersecurity training internship at VSecure Networks (Gandhipuram, Coimbatore) covering network protocols, defensive security frameworks, vulnerability management lifecycles, and two documented lab projects: NOC Monitoring using Zabbix and SOC Threat Detection using Seceon.",
  projectsCompleted: [
    {
      title: "Project 1: NOC Monitoring using Zabbix",
      detail:
        "Configured Zabbix server/agent hosts and host groups, resource metric items (CPU, RAM, disk, network traffic, server availability), threshold triggers, alerts, templates, and live NOC health dashboards under trainer Mr. Gowtham.",
    },
    {
      title: "Project 2: SOC Threat Detection using Seceon",
      detail:
        "Studied centralized SIEM log collection, cross-source event correlation, brute-force failed-login detection alerts, threat intelligence enrichment, and SOC alert investigation workflows under trainer Mr. Mounish.",
    },
  ],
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
        "Coordinating Zabbix NOC availability alerts with Seceon SOC threat triage",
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
      tool: "Zabbix (Trainer: Mr. Gowtham)",
      exposure:
        "Host and host-group setup, metric items (CPU, RAM, disk, network traffic), threshold triggers, alert rules, templates, and NOC health dashboards.",
    },
    {
      tool: "Seceon (Trainer: Mr. Mounish)",
      exposure:
        "Observed centralized log collection, cross-source event correlation, brute-force detection alerts, and SOC alert investigation workflows.",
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
