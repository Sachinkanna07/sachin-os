# PROFILE_EVIDENCE_AUDIT.md

**Audit Scope & Read-Only Guarantee**:
- Primary inspected directories (strictly read-only):
  - `E:\certificates\resume` (`Sachin-OS-audit.pdf` and `Sachin-OS-checks\evidence\*`)
  - `E:\certificates` (`marksheet\`, `patent\`, `vsecure\`, plus top-level PDFs, DOCX, images, and logs)
  - `E:\WEBSITE` (`AgentShield`, `CIVORA`, `ContextOS`, `ContextOS-rc4-release-final`, `giggle gallery`, `solvynk-v4`, `terrafarm`, `Plant Disease Diagnosis Website with Symptoms and Treatments`), plus `KISH` assets/URLs inside `sachin-os` (`public\images\projects\kish\*`, `public\videos\kish.webm`, `https://kish-app.vercel.app`, `https://github.com/Sachinkanna07/Kish`).
- Zero files inside `E:\certificates` or `E:\certificates\resume` were modified, renamed, moved, deleted, or committed.
- Sensitive identifiers (APAAR ID, University Register Number, Roll No., `@kpriet.ac.in` email, phone numbers, DOB, street address, parent names/contacts, GATE enrollment/transaction IDs, Razorpay/NPTEL payment references, and raw certificate credential/roll IDs) are masked below and excluded from client JS and public downloads.

---

## 1. Complete Discovered File Inventory

### 1A. Audit & Verification Bundle: `E:\certificates\resume`

| Relative Path | Type | Size (Bytes) | Modified | SHA-256 (12 chars) | Contents Summary |
| :--- | :--- | ---: | :--- | :--- | :--- |
| `resume\Sachin-OS-audit.pdf` | PDF (7 pp.) | 749,045 | 2026-12-24 | `364447B67A60` | Release-readiness & motion audit (`24 DEC 2026`, `MAIN / 5D433F4`). Documents 15 defects (`01–15`: 5 P1, 7 P2, 3 P3) and `60/60` HTTP `200` availability checks. |
| `resume\Sachin-OS-checks\evidence\baseline.json` | JSON | 1,301 | 2026-12-24 | `A121622B6833` | Automated Playwright results against live site (`5d433f4`). |
| `resume\Sachin-OS-checks\evidence\recheck.cjs` | JS | 4,011 | 2026-12-24 | `D1FDB3773B44` | Companion Playwright verifier reproducing issues `01`, `02`, `03`, `06`, `07`. |
| `resume\Sachin-OS-checks\evidence\traces.json` | JSON | 3,264 | 2026-12-24 | `FE5F32403E0D` | Frame-by-frame scroll/chapter race and `/projects` scroll-position traces. |
| `resume\Sachin-OS-checks\evidence\routes.json` | JSON | 11,336 | 2026-12-24 | `A33E3A7FCB69` | HTTP `200` status map for 26 HTML pages, 5 endpoints, 19 PDFs, 5 videos, 5 captions (flags duplicate `"— SACHIN.OS — SACHIN.OS"` titles and missing `/` canonical on `5d433f4`). |
| `resume\Sachin-OS-checks\evidence\README.md` | Markdown | 1,955 | 2026-12-24 | `AE4118F5584C` | Audit reproduction notes for `5d433f4`. |
| `resume\Sachin-OS-checks\evidence\package.json`, `package-lock.json` | JSON | 95 / 1,957 | 2026-12-24 | `6B561CA26D55` / `4C6DD3D64DBE` | Playwright runner manifest. |
| `resume\Sachin-OS-checks\evidence\*.jpg` (`heroBack`, `land2`, `live1366home`, `live1440ch1`, `livepalette`, `short1280`, `stall`, `tap`) | JPG (8 files) | 19 KB–139 KB | 2026-12-24 | Multiple | Screenshot evidence for issues `01–12` in `Sachin-OS-audit.pdf`. |

### 1B. Credential & Record Store: `E:\certificates`

| Relative Path | Type | Size (Bytes) | Modified | SHA-256 (12 chars) | Category |
| :--- | :--- | ---: | :--- | :--- | :--- |
| `Sachin_Kanna_CSE_Resume.pdf` | PDF (1 p.) | 62,430 | 2026-11-03 | `DC32530C6692` | Earlier general CSE résumé (`8.20 / 10`, Class XII `87%`, Class X `82%`) |
| `marksheet\sem1.pdf` | PDF (1 p.) | 287,940 | 2026-09-15 | `23E5E658BE85` | DigiLocker Sem I marksheet (Nov 2024 exam; `[APAAR_MASKED]`, `[REG_MASKED]`, `[ROLL_MASKED]`) |
| `marksheet\sem2.pdf` | PDF (1 p.) | 285,269 | 2026-09-15 | `59A00A53D839` | DigiLocker Sem II marksheet (Apr 2025 exam; `[APAAR_MASKED]`, `[REG_MASKED]`, `[ROLL_MASKED]`) |
| `marksheet\sem3.pdf` | PDF (1 p.) | 286,168 | 2026-09-15 | `FAFFCF3865A0` | DigiLocker Sem III marksheet (Nov 2025 exam; `[APAAR_MASKED]`, `[REG_MASKED]`, `[ROLL_MASKED]`) |
| `patent\Patent Published_IPR Journal_CERT_Dt 28Nov2025.pdf` | PDF (1 p.) | 197,353 | 2025-11-29 | `6DCB825EAF66` | Official IPO Journal No. `48/2025` page `116249` (`202541107144 A`, zero private PII) |
| `patent\IPR Published_SachinKanna_Status_ScreenShot.pdf` | PDF (2 pp.) | 395,587 | 2025-11-29 | `E6B091CA6E49` | IP India Application Details & Status (`202541107144`, captured `28-11-2025`) |
| `patent\TerraFarm_FlowDiagram.png` | PNG | 246,118 | 2025-08-24 | `5262D06...` | Populated TerraFarm application flow diagram (`FIG. 1`) |
| `patent\TerraFarm_SystemArchitecture.png` | PNG | 80,011 | 2025-08-24 | `D9802DA...` | Unlabeled diagram shell (`FIG. 2` title + 5 blank colored boxes only) |
| `vsecure\Internship Invite-VSecure Networks.pdf` | PDF (1 p.) | 125,109 | 2026-01-20 | `1D08DA56C472` | Offer / invite letter (`26 Dec 2025 – 25 Jan 2026`, reporting to Mr. Sivaguru, Coimbatore) |
| `vsecure\vsecure intern.pdf` | PDF (1 p.) | 285,467 | 2026-01-20 | `7434EEF24BC6` | Completion certificate (`[REF_MASKED]`, dated `19/01/2026`, period `26 Dec 2025 – 25 Jan 2026`) |
| `vsecure\sachin kanna vsecure intern.pdf` | PDF (1 p.) | 649,480 | 2026-01-20 | `1B48085FD8E0` | Earlier draft of completion cert (`[REF_MASKED]`, superseded by `vsecure intern.pdf`) |
| `vsecure\SachinKannaM-intern-report.pdf` | PDF (7 pp.) | 155,227 | 2026-01-20 | `5787DEA3B175` | Structured training report naming trainers Mr. Gowtham (Zabbix) & Mr. Mounish (Seceon) |
| `vsecure\Internship-report-template_final.pdf` | PDF (19 pp.) | 1,095,264 | 2026-01-30 | `0A7F79681B11` | KPRIET academic report (`26/12/2025 to 26/01/2026`, supervised by Mr. Sivaguru Narai, Zabbix/Seceon chapters) |
| `vsecure\Internship-report-template.docx` | DOCX | 37,060 | 2026-01-31 | `FAA900F...` | Editable DOCX draft of KPRIET academic report (`[ROLL_MASKED]`, `26/12/2025 to 26/01/2026`) |
| `vsecure\VSECURE NETWORKS -- INTERNSHIP.md` | Markdown | 18,343 | 2026-01-15 | `FE3DCAD...` | Detailed daily training notes (networking, frameworks, Zabbix, Seceon, Kali/VMware, OSINT) |
| `vsecure\IMG_20251226_101125.jpg`, `IMG_20251227_185211.jpg`, `IMG_20251227_185215.jpg` | JPG (3 files) | 662 KB–873 KB | 2026-01-20 | Multiple | Photos of VSecure NOC/SOC setup & exterior signboard (keep internal) |
| `DIGITAL TRANSFORMATION AND TECHNOLOGICAL INNOVATION.pdf` | PDF (1 p.) | 667,553 | 2026-11-02 | `F337A7D19074` | NPTEL Jul–Oct 2026 (`70%` Elite: `24.38/25` + `45/75`; `[NPTEL_ROLL_MASKED]`) |
| `Introduction To Industry 4.0 And Industrial.pdf` | PDF (1 p.) | 1,241,545 | 2026-11-01 | `484354572086` | NPTEL Jan–Apr 2025 (`62%` Elite: `24.13/25` + `37.5/75`; `[NPTEL_ROLL_MASKED]`) |
| `NPTEL.pdf` | PDF (1 p.) | 1,241,545 | 2025-07-11 | `484354572086` | **Exact byte duplicate** of `Introduction To Industry 4.0 And Industrial.pdf` |
| `Privacy and Security in Online Social Media.pdf` | PDF (1 p.) | 1,198,510 | 2025-11-23 | `1EB182A19D7C` | NPTEL Jul–Oct 2025 (`56%` Completed: `19.54/25` + `36.24/75`; `[NPTEL_ROLL_MASKED]`) |
| `Screenshot 2026-11-01 170449.png` | PNG | 29,952 | 2026-11-01 | `FF1A310...` | NPTEL portal dashboard showing all 3 scores (`70.0%`, `62.0%`, `56.0%`) |
| `Payment Status.pdf` | PDF (1 p.) | 149,086 | 2025-08-10 | `A10B6207B2D2` | NPTEL exam fee receipt (`₹1000`, `[TX_MASKED]`, `[REF_MASKED]`) — **strictly private** |
| `SICCertificate.pdf` | PDF (1 p.) | 152,982 | 2026-04-20 | `84C6273868F1` | Samsung Innovation Campus AI (`22/01/2026 – 24/03/2026`, `[CERT_ID_MASKED]`) |
| `udacity.pdf` | PDF (1 p.) | 108,388 | 2026-04-20 | `EE0D4A2AACB4` | Udacity AWS AI Practitioner Challenge (`20 April 2026`, public verification URL) |
| `udacityaiml.jpg` | JPG | 292,806 | 2026-07-12 | `33C9096...` | AWS AI & ML Scholars project completion visual (`Build your first AI productivity app`) |
| `MANGODB 2.pdf` | PDF (1 p.) | 735,030 | 2025-10-23 | `E794CEC4D8DD` | MongoDB AI-Powered Search (`Oct 23, 2025`, public Credly link) |
| `building-ai-powered-search-with-mongodb-vector-sear.1.png` | PNG | 56,411 | 2025-10-23 | `7B9F5E6...` | MongoDB Vector Search Skill badge image |
| `mangodb 1.pdf` / `mangodb 3.pdf` | PDF (1 p. each) | 53,081 / 52,313 | 2025-10-23 | `42F1D12DA998` / `5642B3ABD653` | Near-duplicate exports of MongoDB Vector Search Fundamentals (`10-23-2025`, `[CERT_ID_MASKED]`) |
| `Deploying and Evaluating GenAI Apps Learning Badge Assessment - Learn _ MongoDB.pdf` | PDF (1 p.) | 119,284 | 2025-10-03 | `91CBC7963AAE` | MongoDB GenAI assessment (`Oct 3, 2025`, `[KPRIET_EMAIL_MASKED]`, Chunking `5/5`, Deployment `3/4`, Eval `5/5`, Performance `4/6`) |
| `coursera intro to backend.pdf` | PDF (1 p.) | 315,013 | 2025-07-10 | `3625D8F4F908` | Meta Introduction to Back-End Development (`Jun 11, 2024`, public Coursera verify URL) |
| `sachin springboard.pdf` | PDF (3 pp.) | 645,476 | 2026-08-21 | `70D883148C7F` | Infosys Springboard: CSS3 (`Aug 19, 2026`), HTML5 (`Aug 11, 2026`), JS (`Aug 21, 2026`) |
| `codetantra java.pdf` | PDF (1 p.) | 3,834,512 | 2025-12-03 | `78D757F603B6` | CodeTantra Java Programming `U21CSG04` (`Nov 17, 2025`, `[ROLL_MASKED]`, `[CERT_ID_MASKED]`) |
| `intro python.pdf` | PDF (2 pp.) | 154,430 | 2025-08-06 | `60E1E7BF1F82` | DataCamp Introduction to Python (`AUG 05, 2025`, 4 hrs, `[CERT_ID_MASKED]`) |
| `certificate.pdf` | PDF (2 pp.) | 154,715 | 2025-07-25 | `E94144CC9F65` | DataCamp Understanding Cloud Computing (`JUL 25, 2025`, 2 hrs, `[CERT_ID_MASKED]`) |
| `statement-of-accomplishment.png` | PNG | 43,266 | 2025-07-25 | `B696FB7...` | DataCamp Understanding Cloud Computing visual badge |
| `AWS solution Archie tech.pdf` | PDF (1 p.) | 397,227 | 2025-07-23 | `C941B4A4BE14` | Forage AWS Solutions Architecture Simulation (`July 23rd, 2025`, `[CERT_ID_MASKED]`) |
| `Cybersecurity Analyst JobSimulation.pdf` | PDF (1 p.) | 168,177 | 2025-08-22 | `B861DD3C9816` | Forage Tata Cybersecurity Analyst Simulation (`August 21st, 2025`, `[ROLL_MASKED]`, `[CERT_ID_MASKED]`) |
| `MATLAB ONRAMP.pdf` | PDF (1 p.) | 354,144 | 2025-07-10 | `13CDC2DD3E76` | MathWorks MATLAB Onramp (`100%`, `2 April 2025`) |
| `power bi.pdf` | PDF (1 p.) | 1,137,444 | 2025-08-20 | `F98675E265B2` | UniAthena / CIQ Basics of Microsoft Power BI (`20 August 2025`, `[CERT_ID_MASKED]`) |
| `raksham.pdf` | PDF (1 p.) | 260,169 | 2026-12-22 | `2F516E5336E7` | IIT Delhi `RAKSHAM` — AI Cybersecurity Hackathon (`Team Dot`, participation only) |
| `adobe.pdf` | PDF (1 p.) | 266,715 | 2026-12-22 | `5B2A446E7D24` | Adobe University Hackathon (participation only) |
| `unstop quizverse.pdf` | PDF (1 p.) | 156,087 | 2026-12-22 | `D6864D7C802F` | Unstop Quizverse 2026 (participation only) |
| `anokha 1.jpg`, `anokha 2.jpg`, `anokha 3.jpg` | JPG (3 files) | ~404–426 KB | 2025-07-10 | Multiple | Amrita Anokha 2024 (`17–19 Oct 2024`): `Green Brain Grazing`, `Learn From Leader 2.0`, `Farm Frenzy` (participation only) |
| `karpagam 1.jpg`, `karpagam 2.jpg` | JPG (2 files) | 2.9 MB / 2.6 MB | 2025-07-10 | Multiple | Karpagam VARNAM'25 (`06–07 Feb 2025`): `Blind Coding`, `Mind Maze` (participation only) |
| `IEEE 1.png`, `IEEE 2.jpg` | PNG / JPG | 1.75 MB / 126 KB | 2025-07-10 | Multiple | IEEE KPRIET Innoventure Fest (`07/10/2024`): `Tech Pictionary`, `Bid War` (participation only) |
| `WhatsApp Image 2025-10-17 at 18.25.23_f0e263ec.jpg` | JPG | 65,308 | 2025-10-31 | `C11074E...` | IEEE KPRIET IEEE DAY `INNOFUSION` (`07.10.2025`, participation only) |
| `SDG.jpg` | JPG | 289,467 | 2025-07-10 | `7BBD3A7...` | UNEP / PEDRR / SDG Academy (edX): *Nature-based Solutions for Disaster and Climate Resilience* |
| `certificate-of-completion-for-canva-blueprint.pdf`, `...-chatgpt-masterclass.pdf`, `...-e-commerce-mastery.pdf` | PDF (3 scanned p.1) | ~521 KB each | 2025-07-10..17 | `52037F7EEF69` / `ACEAE382F899` / `F3D8E5E458CD` | Pantech Prolabs scanned webinar/course PDFs (`07-05-2025`, `11-07-2025`, `17-07-2025`, labeled "Certificate of Internship" despite webinar format — **excluded from internships**) |
| `BCI course.png` | PNG | 83,074 | 2025-07-10 | `E5FF88C...` | Pantech.ai & Warriorsway `BCI Course` (**excluded from portfolio claims**) |
| `world record.jpg` | JPG | 305,190 | 2025-07-10 | `5880242...` | Oscar World Records KPRIET group participation (`Oct 10 – Dec 10, 2024`, Drug-Free Tamil Nadu campaign — **excluded from technical credentials**) |
| `ApplicationForm.pdf`, `GATE.pdf`, `GATE1.pdf` | PDF | 491 KB / 430 KB×2 | 2026-09-27 | `4C507B420C2C` / `E5E8D66EFB57` / `CA7101987C19` | GATE 2027 (`CS`) Application Form & Fee Receipt (`[ENROLL_MASKED]`, `[DOB_MASKED]`, `[ADDR_MASKED]`, `[PHONE_MASKED]`, `[PARENT_MASKED]`, `[TX_MASKED]`) — **strictly private PII** |
| `sachin.jpg` | JPG | 29,831 | 2026-12-10 | `95D60F2...` | Passport/profile photograph |
| `DeepSeek Harness.vbs`, `firebase-debug.log` | VBS / Log | 202 / 1,014 | 2026-09 / 2026-12 | Multiple | Unrelated local launcher & Firebase CLI log noise |

---

## 2. Extracted Evidence Reconciliation Matrix

| Field | Extracted value | Source file | Page | Confidence |
| :--- | :--- | :--- | :--- | :--- |
| Full Name | `Sachin Kanna M` | `marksheet\sem1.pdf`–`sem3.pdf`, `patent\Patent Published_IPR Journal_CERT_Dt 28Nov2025.pdf` | p. 1 | High |
| Degree & Institution | `B.E. Computer Science and Engineering`, KPR Institute of Engineering and Technology, Coimbatore (`2024–2028`, Graduation Year `2028`) | `marksheet\sem1.pdf`, `ApplicationForm.pdf` | p. 1 | High |
| Sem I Academic Result | `SGPA: 8.333`, `CGPA: 8.33` (Nov 2024 exam; includes Problem Solving & C `A+`, Japanese `A+`, Engg. Graphics `O`) | `marksheet\sem1.pdf` | p. 1 | High |
| Sem II Academic Result | `SGPA: 7.714`, `CGPA: 8.02` (Apr 2025 exam; includes Python Programming `A`, Engineering Studio `A+`, Advanced Japanese `A+`) | `marksheet\sem2.pdf` | p. 1 | High |
| Sem III Academic Result | `SGPA: 8.304`, `CGPA: 8.12` (Nov 2025 exam; includes Data Structures `A+`, DBMS `A`, DBMS Lab `A+`, Java Programming `A`, Design Studio I `O`, IIoT `O`) | `marksheet\sem3.pdf` | p. 1 | High |
| Latest Overall CGPA | `8.20 / 10` (self-reported Sem 6 in `Sachin_Kanna_CSE_Resume.pdf`; DigiLocker marksheets verify `8.12` through Sem III) | `Sachin_Kanna_CSE_Resume.pdf`; `marksheet\sem3.pdf` | p. 1 | Medium (`8.12` verified vs. `8.20` self-reported) |
| Class XII Mark | `87%` (2024), Vivekanandha Academy Senior Secondary School (CBSE) | `Sachin_Kanna_CSE_Resume.pdf` | p. 1 | Medium (no CBSE marksheet PDF in folder) |
| Class X Mark | `82%` in `Sachin_Kanna_CSE_Resume.pdf` vs. `82.8%` in web profile/resumes | `Sachin_Kanna_CSE_Resume.pdf` | p. 1 | Ambiguous / Conflicting (no CBSE marksheet PDF present) |
| VSecure Internship Period | `26 Dec 2025 – 25 Jan 2026` (Invite & Cert dated `19/01/2026`) vs. `26/12/2025 to 26/01/2026` (KPRIET Academic Report & DOCX) | `vsecure\Internship Invite-VSecure Networks.pdf`; `vsecure intern.pdf`; `Internship-report-template_final.pdf`; `.docx` | p. 1, p. 1 | Conflicting end date (`25` vs `26 Jan 2026` — both noted transparently) |
| VSecure Trainers & Supervisor | Supervised by Mr. Sivaguru Narai (Team Lead); tool trainers: Mr. Gowtham (Zabbix) & Mr. Mounish (Seceon) | `vsecure\Internship-report-template_final.pdf`; `SachinKannaM-intern-report.pdf` | p. 1, p. 4; p. 6–7 | High |
| VSecure Hands-On Projects | `Project 1: NOC Monitoring using Zabbix` (hosts, items, triggers, alerts, templates) & `Project 2: SOC Threat Detection using Seceon` (SIEM log correlation, brute-force detection) | `vsecure\Internship-report-template_final.pdf` | p. 11–17 | High |
| Patent Application `202541107144 A` | Filed `05/11/2025`, Published `28/11/2025` (Journal No. `48/2025`), Status `Awaiting Request for Examination` (not granted), Title `"Advanced crack detection using AI and IoT for structural integrity"`, Abstract explicitly describes `TerraFarm` | `patent\Patent Published_IPR Journal_CERT_Dt 28Nov2025.pdf`; `patent\IPR Published_SachinKanna_Status_ScreenShot.pdf` | p. 1; p. 1–2 | High |
| NPTEL Certifications (3) | (1) Digital Transformation & Tech Innovation (`Jul–Oct 2026`, `70%` Elite: `24.38/25 + 45/75`); (2) Intro to Industry 4.0 & IIoT (`Jan–Apr 2025`, `62%` Elite: `24.13/25 + 37.5/75`); (3) Privacy & Security in Online Social Media (`Jul–Oct 2025`, `56%` Completed: `19.54/25 + 36.24/75`) | `DIGITAL TRANSFORMATION...pdf`; `Introduction To Industry 4.0...pdf`; `Privacy and Security...pdf`; `Screenshot 2026-11-01 170449.png` | p. 1 | High |
| Samsung Innovation Campus | Artificial Intelligence (`22/01/2026 – 24/03/2026`) | `SICCertificate.pdf` | p. 1 | High |
| Udacity AWS AI | AWS AI Practitioner Challenge (`20 April 2026`), plus AWS AI & ML Scholars badge (`Build your first AI productivity app`) | `udacity.pdf`; `udacityaiml.jpg` | p. 1 | High |
| MongoDB Vector Search & GenAI | (1) Vector Search Fundamentals (`10-23-2025`); (2) Building AI-Powered Search (`Oct 23, 2025`, Credly verified); (3) Deploying & Evaluating GenAI Apps (`Oct 3, 2025`: Chunking `5/5`, Eval `5/5`, Deployment `3/4`, Performance `4/6`) | `mangodb 1.pdf`; `MANGODB 2.pdf`; `Deploying and Evaluating...pdf` | p. 1 | High |
| Infosys Springboard (Web) | `HTML5 - The Language` (`Aug 11, 2026`), `CSS3` (`Aug 19, 2026`), `JavaScript` (`Aug 21, 2026`) | `sachin springboard.pdf` | p. 1–3 | High |
| Meta Back-End (Coursera) | `Introduction to Back-End Development` (`Jun 11, 2024`, public Coursera verify URL) | `coursera intro to backend.pdf` | p. 1 | High |
| CodeTantra Java | `Java Programming - U21CSG04` (`Nov 17, 2025`) | `codetantra java.pdf` | p. 1 | High |
| DataCamp Courses | `Understanding Cloud Computing` (`JUL 25, 2025`, 2 hrs); `Introduction to Python` (`AUG 05, 2025`, 4 hrs) | `certificate.pdf`; `intro python.pdf` | p. 1 | High |
| Forage Job Simulations | `AWS Solutions Architecture` (`July 23rd, 2025`); `Tata Cybersecurity Analyst` (`August 21st, 2025` — IAM fundamentals & assessment) | `AWS solution Archie tech.pdf`; `Cybersecurity Analyst JobSimulation.pdf` | p. 1 | High |
| UniAthena Power BI & MATLAB | `Basics of Microsoft Power BI` (`20 August 2025`); `MATLAB Onramp` (`100%`, `2 April 2025`) | `power bi.pdf`; `MATLAB ONRAMP.pdf` | p. 1 | High |
| Hackathons, Technical Events & Sustainability | IIT Delhi `RAKSHAM` AI Cybersecurity Hackathon (`Team Dot`); Adobe University Hackathon; Unstop Quizverse 2026; IEEE KPRIET `INNOFUSION` (`07/10/2025`), `Tech Pictionary` & `Bid War` (`07/10/2024`); Anokha 2024 (`Green Brain Grazing`, `Learn From Leader 2.0`, `Farm Frenzy`); Karpagam VARNAM'25 (`Blind Coding`, `Mind Maze`); UNEP/PEDRR/SDG Academy (`Nature-based Solutions`) | `raksham.pdf`; `adobe.pdf`; `unstop quizverse.pdf`; `IEEE 1.png`; `IEEE 2.jpg`; `WhatsApp...jpg`; `anokha 1..3.jpg`; `karpagam 1..2.jpg`; `SDG.jpg` | p. 1 | High (all hackathons/events explicitly framed as participation-only) |
| Language Study Evidence | Passed Japanese coursework (`U21VFL03 A+` Sem I, `U21VFL06 A+` Sem II) | `marksheet\sem1.pdf`; `sem2.pdf` | p. 1 | High |
| Pantech Prolabs Records | Scanned PDFs for `Canva Blueprint` (`07-05-2025`), `ChatGPT Masterclass` (`11-07-2025`), `E-Commerce Mastery` (`17-07-2025`), `BCI Course`; printed "Certificate of Internship" header despite webinar format | `certificate-of-completion-for-*.pdf`; `BCI course.png` | p. 1 | Medium (excluded from internship & portfolio claims) |
| GATE 2027 Status | Registered for GATE 2027 (`CS` Paper, Graduating `2028`), fee payment received | `ApplicationForm.pdf`; `GATE.pdf` | p. 1 | High (Enrollment/City/Fee/PII kept private) |

---

## 3. Verified Project Repositories (`E:\WEBSITE\*` & `sachin-os`)

| Project | Verified Source | Key Verified Facts & Claim Boundaries | Confidence |
| :--- | :--- | :--- | :--- |
| **Giggle Gallery** | `E:\WEBSITE\giggle gallery\README.md`, `tests\unit` | Next.js App Router, Drizzle ORM, Neon PostgreSQL, Auth.js Google OAuth, Vercel Blob seller-scoped uploads, single-edition auctions, idempotent Razorpay **test-mode** checkout & webhooks (`https://giggle-gallery-pi.vercel.app`, `https://github.com/Sachinkanna07/Giggle-Gallery`). | High |
| **ContextOS** | `E:\WEBSITE\ContextOS\README.md`, `CHANGELOG.md`, `docs\benchmarking.md`, `docs\final-benchmark.md`, `docs\releases\v1.0.0-rc4*.md`, `E:\WEBSITE\ContextOS-rc4-release*` | `v1.0.0-rc4` (`1.0.0rc4` wheel/sdist built `2026-10-04`), SQLite Schema v7 WAL, `PatternSecretScanner`, slot-key temporal memory, BM25 + dense RRF, knapsack compiler, STDIO MCP, Ollama live-validated; OpenAI/Anthropic/Gemini contract-tested; synthetic 100/1,000-record runs (`0.800` MRR, `69.59%`/`77.46%` compiled body token reduction; answer quality `NOT VALIDATED`); 760 tests on RC3 expanded to 813 documented for RC4 (`https://github.com/Sachinkanna07/ContextOS`). | High |
| **KISH** | `sachin-os\public\images\projects\kish\procurement-{en,ta}.png`, `public\videos\kish.webm`, `https://kish-app.vercel.app`, `https://github.com/Sachinkanna07/Kish` | Bilingual English / தமிழ் (`Kish by dot`) agricultural procurement **DEMO** workspace (`Sample data · saved on this device`), slot booking, queue status, grading, and receipts. | High |
| **Civora** | `E:\WEBSITE\CIVORA\README.md` | Native Kotlin + Jetpack Compose + Material 3 Android campus app targeting KPRIET (`Asia/Kolkata`) across 7 Firebase custom-claim workspaces (`Student`, `Faculty`, `Admin`, `Vendor`, `Driver`, `Mess`, `Maintenance`) with Node 22 Cloud Functions and locked Firestore rules; live Firestore API disabled and institutional endorsement unconfirmed (`https://github.com/Sachinkanna07/Civora`). | High |
| **AgentShield** | `E:\WEBSITE\AgentShield\ARCHITECTURE.md`, `SECURITY_MODEL.md`, `backend\src\gateway\{audit,decision}.ts` | 7-stage Express + TypeScript + Prisma/PostgreSQL security gateway prototype with deterministic policy supremacy over advisory Gemini Flash scan, single-use approval window (`409` on replay), and pattern-based redaction (`REDACTION_PATTERNS` + `SENSITIVE_KEY_PATTERNS`, with known limits on unstructured natural-language PII or encoded/split secrets) routing to mock sandbox tools. | High |
| **TerraFarm** | `E:\WEBSITE\terrafarm`, `E:\certificates\patent\*` | React + Python Flask + SQLAlchemy/SQLite prototype; `TerraFarm_FlowDiagram.png` is populated while `TerraFarm_SystemArchitecture.png` is an unlabeled blank-box shell (removed from portfolio). | High |

---

## 4. Privacy & Accuracy Remediation Log (Milestone M1)

Completed in **M1**:
1. **Stripped raw `credentialId` literals** from `src/data/credentials.ts` (retaining only public verification URLs for Coursera, Credly, Udacity, Infosys Springboard, and public IPO Patent Application `202541107144 A`).
2. **Removed all 15 unredacted personal certificate PDFs** from `public/documents/certificates/` (keeping only public `patent-202541107144A-journal.pdf` and safe visual badges in `public/images/certificates/`) and set `certificateFile: null` in both `src/data/credentials.ts` and `src/data/experience.ts`.
3. **Removed blank-box `system-architecture.png`** from `public/images/projects/terrafarm/` and `src/data/projects.ts` (keeping `flow-diagram.png` and interactive `ArchitectureDiagram`).
4. **Sanitized `scripts/generate-resumes.py` & regenerated 3 single-page PDFs** in `public/documents/`: removed personal mobile number (`[PHONE_MASKED]`) and internal ref (`[VSECURE_REF_MASKED]`), renamed headings to `"Cybersecurity Internship (Training)"`, aligned AgentShield wording (`single-use approval window` + `pattern-based redaction` with known limits), aligned KISH label (`DEMO`), and aligned Education CGPA (`8.12` Sem I–III verified vs `8.20` self-reported Sem 6) and Class X (`82.8%; 82% in earlier résumé`).
5. **Sanitized `src/app/profile.json/route.ts` and `src/app/llms.txt/route.ts`** and enriched `src/data/*` with verified VSecure supervisor/trainers/projects, Hackathons & Events participation records (excluding Pantech webinars & Oscar World Records), and exact IPO patent details.

Downstream UI handoffs (owned by **M6**):
- `src/components/experience/ExperienceSection.tsx`: guard `internshipExperience.certificateFile` conditionally (`{internshipExperience.certificateFile && ...}`) since `certificateFile` is now `null`.
- `src/app/credentials/page.tsx`: render dedicated Gallery section for `Hackathons & Events` (`HACKATHON_AND_EVENTS`).
- `src/components/resume/ResumeWorkbench.tsx`: align HTML résumé heading (`"Cybersecurity Internship (Training)"`) and compact `@media print` CSS (Audit #13).

---

## 5. Strictly Private Data — Keep Off Public Repo & Website

Never publish, commit, or embed in client JS or public `/documents/`:
- `APAAR ID` and `University Register Number` (`marksheet\sem1.pdf`–`sem3.pdf`)
- College `Roll No.`, student institutional email (`@kpriet.ac.in`), parent names, DOB, residential address, and parent/personal phone numbers (`ApplicationForm.pdf`, `marksheet\*.pdf`, `GATE*.pdf`)
- GATE 2027 `Enrollment ID`, exam city choices, Razorpay/bank transaction numbers, and NPTEL payment receipt (`Payment Status.pdf`, `GATE.pdf`, `ApplicationForm.pdf`)
- DigiLocker verification QR codes, original signed marksheets, VSecure academic attendance/evaluation sheets & company trainer mobile/email signatures (`vsecure\Internship-report-template_final.pdf`, `vsecure\*.jpg`)
- Raw certificate credential/roll IDs and unredacted personal PDFs
