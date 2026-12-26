import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from pypdf import PdfReader

REPO_ROOT = Path(__file__).resolve().parent.parent
EDGE_EXE = (
    os.environ.get("EDGE_EXE")
    or shutil.which("msedge")
    or r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
)
OUT_DIR = Path(os.environ.get("RESUME_OUT_DIR") or (REPO_ROOT / "public" / "documents"))
os.makedirs(OUT_DIR, exist_ok=True)

COMMON_CSS = """
@page {
  size: A4;
  margin: 10mm 13mm;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  font-family: "Segoe UI", "Inter", Arial, sans-serif;
  color: #111827;
  font-size: 9.5pt;
  line-height: 1.35;
  background: #ffffff;
}
header {
  border-bottom: 1.5px solid #0f172a;
  padding-bottom: 6px;
  margin-bottom: 8px;
}
h1 {
  font-size: 18pt;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #0f172a;
}
.role-line {
  font-size: 9.8pt;
  font-weight: 600;
  color: #1e293b;
  margin-top: 2px;
}
.contact-line {
  font-size: 8.8pt;
  color: #334155;
  margin-top: 3px;
}
.contact-line a {
  color: #0f4c81;
  text-decoration: none;
}
section {
  margin-bottom: 7px;
}
h2 {
  font-size: 10pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: #0f172a;
  border-bottom: 1px solid #cbd5e1;
  padding-bottom: 2px;
  margin-bottom: 4px;
}
p {
  margin-bottom: 3px;
}
.item {
  margin-bottom: 5px;
}
.item-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-weight: 700;
  font-size: 9.4pt;
}
.item-sub {
  font-weight: 600;
  color: #334155;
  font-size: 8.9pt;
}
.muted {
  font-weight: 400;
  color: #475569;
  font-size: 8.6pt;
}
ul {
  padding-left: 15px;
  margin-top: 2px;
}
li {
  margin-bottom: 1.8px;
}
.skill-row {
  margin-bottom: 2px;
}
.skill-label {
  font-weight: 700;
}
"""

HEADER_HTML = """
<header>
  <h1>SACHIN KANNA M</h1>
  <div class="role-line">{role_line}</div>
  <div class="contact-line">
    Coimbatore, Tamil Nadu, India &nbsp;|&nbsp;
    <a href="mailto:sachinkannasankar@gmail.com">sachinkannasankar@gmail.com</a> &nbsp;|&nbsp;
    <a href="https://github.com/Sachinkanna07">github.com/Sachinkanna07</a> &nbsp;|&nbsp;
    <a href="https://in.linkedin.com/in/sachinkanna12">linkedin.com/in/sachinkanna12</a> &nbsp;|&nbsp;
    <a href="https://leetcode.com/u/sachinkanna12/">leetcode.com/u/sachinkanna12</a>
  </div>
</header>
"""

EDUCATION_HTML = """
<section>
  <h2>Education</h2>
  <div class="item">
    <div class="item-header">
      <span>B.E. Computer Science and Engineering — KPR Institute of Engineering and Technology</span>
      <span class="muted">2024 – 2028 | Coimbatore, India</span>
    </div>
    <div class="item-sub">CGPA: 8.12 / 10 (Sem I–III DigiLocker verified) · 8.20 / 10 (self-reported, Third Year Sem 6)</div>
  </div>
  <div class="item">
    <div class="item-header">
      <span>Class XII (87%) &amp; Class X (82.8%; 82% in earlier résumé) — Vivekanandha Academy Senior Secondary School (CBSE)</span>
      <span class="muted">Tiruppur, Tamil Nadu</span>
    </div>
  </div>
</section>
"""

RESUMES = {
    "sachin-software-engineering.pdf": {
        "role_line": "Software Engineering & Full-Stack Product Development | Applied AI Systems",
        "body": """
<section>
  <h2>Profile Summary</h2>
  <p>Computer Science and Engineering undergraduate (8.12 verified Sem I–III; 8.20 self-reported Sem 6) building full-stack web applications, backend systems, and local-first AI runtimes. Experienced in Next.js, TypeScript, Python, PostgreSQL, SQLite, and Kotlin, with guided cybersecurity internship training in NOC/SOC infrastructure monitoring.</p>
</section>
""" + EDUCATION_HTML + """
<section>
  <h2>Technical Skills</h2>
  <div class="skill-row"><span class="skill-label">Languages:</span> Python, TypeScript, JavaScript, Java, Kotlin</div>
  <div class="skill-row"><span class="skill-label">Frontend &amp; Mobile:</span> React, Next.js (App Router), Tailwind CSS, HTML5, CSS3, Jetpack Compose</div>
  <div class="skill-row"><span class="skill-label">Backend &amp; Databases:</span> Node.js, Express.js, FastAPI, Flask, PostgreSQL (Drizzle/Prisma), SQLite, MySQL, Firebase</div>
  <div class="skill-row"><span class="skill-label">AI &amp; Tooling:</span> Hybrid Retrieval (BM25 + Vector), MCP, Gemini API, Git, GitHub, Vercel, Zabbix, Seceon</div>
</section>
<section>
  <h2>Engineering Projects</h2>
  <div class="item">
    <div class="item-header">
      <span>ContextOS — Local-First AI Memory Runtime (<a href="https://github.com/Sachinkanna07/ContextOS">GitHub</a> · v1.0.0-rc4)</span>
      <span class="muted">Python, SQLite, FastAPI, MCP</span>
    </div>
    <ul>
      <li>Engineered a local-first memory daemon with temporal lifecycle resolution, pre-persistence secret scanning, BM25 + dense RRF retrieval, and a token-aware context compiler.</li>
      <li>Exposed CLI, REST loopback API, and optional STDIO MCP interfaces; documented 813 passing tests for the v1.0.0-rc4 prerelease.</li>
    </ul>
  </div>
  <div class="item">
    <div class="item-header">
      <span>Giggle Gallery — Full-Stack Art Marketplace (<a href="https://github.com/Sachinkanna07/Giggle-Gallery">GitHub</a> · <a href="https://giggle-gallery-pi.vercel.app">Live MVP</a>)</span>
      <span class="muted">Next.js, TypeScript, PostgreSQL, Drizzle</span>
    </div>
    <ul>
      <li>Implemented buyer, seller, and admin workflows with Auth.js, published-only catalog boundaries, and seller-scoped Vercel Blob upload intents.</li>
      <li>Built authoritative server-side checkout and an idempotent Razorpay test-mode payment finalizer with row-locked stock decrements and webhook signature verification.</li>
    </ul>
  </div>
  <div class="item">
    <div class="item-header">
      <span>AgentShield — AI Agent Security Gateway (Prototype)</span>
      <span class="muted">React, Express, PostgreSQL, Prisma</span>
    </div>
    <ul>
      <li>Designed a 7-stage server-side evaluation proxy (Allow, Approval Required, Block) with deterministic policy rules, a single-use approval window, and pattern-based redaction (with known limits on unstructured or split secrets) using simulated tools.</li>
    </ul>
  </div>
  <div class="item">
    <div class="item-header">
      <span>Civora (<a href="https://github.com/Sachinkanna07/Civora">GitHub</a>) &amp; KISH (<a href="https://github.com/Sachinkanna07/Kish">GitHub</a> · <a href="https://kish-app.vercel.app">DEMO</a>)</span>
      <span class="muted">Kotlin, Jetpack Compose, Firebase | React, TypeScript</span>
    </div>
    <ul>
      <li>Built Civora (Android campus app prototype with role-based timetables, events, QR tickets, food orders, and transport) and KISH (bilingual English/Tamil agricultural procurement demo).</li>
    </ul>
  </div>
</section>
<section>
  <h2>Cybersecurity Internship (Training)</h2>
  <div class="item">
    <div class="item-header">
      <span>Cybersecurity Internship (Training) — VSecure Networks</span>
      <span class="muted">26 Dec 2025 – 25 Jan 2026 (Report: 26 Jan) | Coimbatore</span>
    </div>
    <ul>
      <li>Completed guided training supervised by Mr. Sivaguru Narai (Team Lead) covering networking (OSI/TCP-IP, firewalls, IDS/IPS), NIST CSF, ISO 27001, and Incident Response workflows.</li>
      <li>Completed Zabbix NOC monitoring labs (trainer Mr. Gowtham) and Seceon SOC threat correlation labs (trainer Mr. Mounish) alongside Kali Linux VM exercises.</li>
    </ul>
  </div>
</section>
<section>
  <h2>Credentials, Hackathons &amp; Innovation</h2>
  <ul>
    <li><strong>Course Completions:</strong> NPTEL Digital Transformation (Elite, 70%, 2026); NPTEL Industry 4.0 &amp; IIoT (Elite, 62%, 2025); Meta Back-End Development (Coursera, 2024); CodeTantra Java (2025); Samsung Innovation Campus AI (2026).</li>
    <li><strong>Hackathons &amp; Patent:</strong> Participated in IIT Delhi RAKSHAM AI Cybersecurity Hackathon (Team Dot) &amp; Adobe University Hackathon; co-inventor on published Indian Patent Application 202541107144 A (Nov 2025, awaiting examination; publication is not a grant).</li>
  </ul>
</section>
"""
    },
    "sachin-ai-engineering.pdf": {
        "role_line": "Applied AI Engineering | Retrieval Systems, Context Runtimes & Agent Tooling",
        "body": """
<section>
  <h2>Profile Summary</h2>
  <p>Computer Science and Engineering undergraduate (8.12 verified Sem I–III; 8.20 self-reported Sem 6) focused on practical AI infrastructure, local-first memory runtimes, hybrid retrieval pipelines, Model Context Protocol (MCP) integrations, and deterministic AI safety gateways.</p>
</section>
""" + EDUCATION_HTML + """
<section>
  <h2>AI &amp; Engineering Skills</h2>
  <div class="skill-row"><span class="skill-label">AI Systems &amp; Retrieval:</span> Hybrid Retrieval (BM25 + Dense + RRF), Temporal Memory Modeling, Token-Aware Context Compilation, RAG Evaluation</div>
  <div class="skill-row"><span class="skill-label">AI Infrastructure &amp; APIs:</span> Model Context Protocol (MCP), Gemini API, Ollama, OpenAI-Compatible Routing, MongoDB Vector Search (Badge)</div>
  <div class="skill-row"><span class="skill-label">Languages &amp; Backends:</span> Python, TypeScript, JavaScript, FastAPI, Express.js, Next.js, Flask, Streamlit</div>
  <div class="skill-row"><span class="skill-label">Databases &amp; Testing:</span> SQLite (WAL, FTS/Indexes), PostgreSQL (Drizzle/Prisma), Pytest, Vitest, Git/GitHub</div>
</section>
<section>
  <h2>AI &amp; Systems Projects</h2>
  <div class="item">
    <div class="item-header">
      <span>ContextOS — Local-First AI Memory Runtime (<a href="https://github.com/Sachinkanna07/ContextOS">GitHub</a> · v1.0.0-rc4)</span>
      <span class="muted">Python, SQLite, FastAPI, BM25 + Dense, MCP</span>
    </div>
    <ul>
      <li>Built a model-independent memory daemon combining PatternSecretScanner, slot-key temporal state resolution, BM25 + dense vector RRF fusion, and a knapsack Context Compiler.</li>
      <li>Implemented <code>contextos inspect</code> explainability traces, multi-provider routing (Ollama, OpenAI, Anthropic, Gemini adapters), and optional STDIO MCP server.</li>
      <li>Documented 813 passing tests for RC4; synthetic 100/1,000-record local benchmarks achieved 0.800 MRR and 69.6%–77.5% compiled body token reduction (answer quality not claimed).</li>
    </ul>
  </div>
  <div class="item">
    <div class="item-header">
      <span>AgentShield — AI Agent Security Control Plane (Prototype)</span>
      <span class="muted">React, Express, PostgreSQL, Gemini Advisory</span>
    </div>
    <ul>
      <li>Engineered a 7-stage server-side proxy governing agent tool calls where deterministic policy rules strictly overrule advisory Gemini Flash prompt-injection checks.</li>
      <li>Added a single-use approval window, pattern-based redaction (with known limits on unstructured or split secrets), and safe simulated backend tools.</li>
    </ul>
  </div>
  <div class="item">
    <div class="item-header">
      <span>Sachin AI Chat (<a href="https://github.com/Sachinkanna07/AI-app">GitHub</a>) &amp; Giggle Gallery (<a href="https://github.com/Sachinkanna07/Giggle-Gallery">GitHub</a> · <a href="https://giggle-gallery-pi.vercel.app">Live MVP</a>)</span>
      <span class="muted">Python, Streamlit, Gemini | Next.js, PostgreSQL</span>
    </div>
    <ul>
      <li>Built a Gemini-powered Q&amp;A assistant in Python/Streamlit and shipped a full-stack Next.js/PostgreSQL art marketplace with multi-facet search and test-mode Razorpay checkout.</li>
    </ul>
  </div>
</section>
<section>
  <h2>AI Credentials &amp; Training</h2>
  <ul>
    <li><strong>Course Completions:</strong> Samsung Innovation Campus — Artificial Intelligence (Jan–Mar 2026); Udacity — AWS AI Practitioner Challenge (Apr 2026); DataCamp — Introduction to Python (2025).</li>
    <li><strong>MongoDB Learning Badges:</strong> Vector Search Fundamentals; Building AI-Powered Search with MongoDB Vector Search (Credly); Deploying &amp; Evaluating GenAI Apps with MongoDB (Oct 2025).</li>
    <li><strong>Training &amp; Patent:</strong> Cybersecurity Internship (Training), VSecure Networks (Dec 2025 – Jan 2026); NPTEL Digital Transformation (Elite, 70%); Co-inventor on published Indian Patent Application 202541107144 A (Nov 2025, awaiting examination; publication is not a grant).</li>
  </ul>
</section>
"""
    },
    "sachin-cybersecurity.pdf": {
        "role_line": "Cybersecurity Trainee | NOC/SOC Monitoring, Network Security & AI Guardrails",
        "body": """
<section>
  <h2>Profile Summary</h2>
  <p>Computer Science and Engineering undergraduate (8.12 verified Sem I–III; 8.20 self-reported Sem 6) with structured cybersecurity internship training at VSecure Networks (Zabbix NOC alerting and Seceon SOC workflows), foundational security simulations, and software engineering experience building policy enforcement and privacy-filtering prototypes.</p>
</section>
""" + EDUCATION_HTML + """
<section>
  <h2>Cybersecurity &amp; Technical Skills</h2>
  <div class="skill-row"><span class="skill-label">Monitoring &amp; Operations (Exposure):</span> Zabbix (host items, triggers, alerts), Seceon (SIEM log collection &amp; correlation), NOC/SOC workflows</div>
  <div class="skill-row"><span class="skill-label">Networking &amp; Frameworks:</span> IP/MAC, TCP/UDP, OSI &amp; TCP/IP models, Firewalls, IDS/IPS, VPNs, NIST CSF, ISO 27001, MITRE ATT&amp;CK</div>
  <div class="skill-row"><span class="skill-label">Labs &amp; OSINT Exposure:</span> Kali Linux, VMware Workstation, Shodan, Maltego, Google Dorking, VAPT &amp; Incident Response concepts</div>
  <div class="skill-row"><span class="skill-label">Engineering &amp; Application Security:</span> Python, TypeScript, Express.js, Next.js, PostgreSQL, SQLite, Git, HMAC/Webhook verification</div>
</section>
<section>
  <h2>Cybersecurity Internship (Training)</h2>
  <div class="item">
    <div class="item-header">
      <span>Cybersecurity Internship (Training) — VSecure Networks</span>
      <span class="muted">26 Dec 2025 – 25 Jan 2026 (Report: 26 Jan) | Coimbatore</span>
    </div>
    <ul>
      <li>Completed one-month guided training supervised by Mr. Sivaguru Narai (Team Lead) on network protocols, firewalls, IDS/IPS, EDR/XDR/MDR concepts, and the 6-phase Incident Response lifecycle.</li>
      <li>Completed Project 1 (NOC Monitoring using Zabbix, trainer Mr. Gowtham: hosts, items, triggers, alerts) and Project 2 (SOC Threat Detection using Seceon, trainer Mr. Mounish: SIEM log correlation &amp; brute-force alerts).</li>
      <li>Practiced virtualized lab setup with VMware Workstation and Kali Linux, and studied OSINT techniques (Shodan, Maltego, Google Dorking) and VAPT fundamentals.</li>
    </ul>
  </div>
</section>
<section>
  <h2>Security-Focused Engineering Projects</h2>
  <div class="item">
    <div class="item-header">
      <span>AgentShield — AI Agent Security Control Plane (Prototype)</span>
      <span class="muted">React, Express, PostgreSQL, Prisma</span>
    </div>
    <ul>
      <li>Built a default-deny security gateway prototype evaluating AI tool calls across identity, schema validation, deterministic policy rules, risk scoring, and human approval queues.</li>
      <li>Implemented a single-use approval window with anti-replay enforcement and pattern-based redaction (with known limits on unstructured or split secrets) before PostgreSQL audit logging.</li>
    </ul>
  </div>
  <div class="item">
    <div class="item-header">
      <span>ContextOS (<a href="https://github.com/Sachinkanna07/ContextOS">GitHub</a>) &amp; Giggle Gallery (<a href="https://github.com/Sachinkanna07/Giggle-Gallery">GitHub</a>)</span>
      <span class="muted">Python, SQLite | Next.js, PostgreSQL</span>
    </div>
    <ul>
      <li>Implemented PatternSecretScanner and terminal escape-sequence sanitization in ContextOS to prevent accidental credential persistence and ANSI injection.</li>
      <li>Enforced server-owned authorization, scoped upload intents, CSP headers, and HMAC raw-body Razorpay webhook verification in Giggle Gallery.</li>
    </ul>
  </div>
</section>
<section>
  <h2>Simulations, Hackathons &amp; Security Credentials</h2>
  <ul>
    <li><strong>Job Simulations &amp; Hackathons:</strong> Tata — Cybersecurity Analyst Job Simulation (Forage, Aug 2025: IAM fundamentals); AWS — Solutions Architecture Simulation (Jul 2025); IIT Delhi RAKSHAM AI Cybersecurity Hackathon (Team Dot, participation).</li>
    <li><strong>Course Completions &amp; Patent:</strong> NPTEL — Privacy and Security in Online Social Media (Oct 2025); NPTEL — Industry 4.0 &amp; IIoT (Elite, 62%); Meta — Intro to Back-End Development (2024); Patent Application 202541107144 A (published Nov 2025, awaiting examination; not granted).</li>
  </ul>
</section>
"""
    }
}

for filename, data in RESUMES.items():
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>{COMMON_CSS}</style>
</head>
<body>
{HEADER_HTML.format(role_line=data["role_line"])}
{data["body"]}
</body>
</html>"""
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as tmp:
        tmp.write(html)
        tmp_path = tmp.name
    pdf_path = os.path.join(OUT_DIR, filename)
    url = "file:///" + tmp_path.replace("\\", "/")
    cmd = [
        EDGE_EXE,
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        url,
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.unlink(tmp_path)
    reader = PdfReader(pdf_path)
    print(f"{filename}: {len(reader.pages)} page(s), {os.path.getsize(pdf_path)} bytes")
