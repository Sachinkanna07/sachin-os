export type FilmSourceKind =
  | "live-web"
  | "android-emulator"
  | "client-simulation";

export interface FilmCaptionCue {
  startTime: string;
  endTime: string;
  startSec: number;
  endSec: number;
  stage: string;
  text: string;
}

export interface ProjectFilm {
  slug: string;
  title: string;
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
  captionsSrc: string;
  durationSec: number;
  width: number;
  height: number;
  fileSizeBytes: number;
  fileSizeLabel: string;
  sourceKind: FilmSourceKind;
  sourceBadge: string;
  sourceEnvironment: string;
  disclosureNote: string;
  captions: FilmCaptionCue[];
}

export const PROJECT_FILMS: Record<string, ProjectFilm> = {
  "giggle-gallery": {
    slug: "giggle-gallery",
    title: "Giggle Gallery — Live Marketplace & Auctions Walkthrough",
    videoSrc: "/videos/giggle-gallery.webm",
    posterSrc: "/images/video-posters/giggle-gallery.jpg",
    posterAlt:
      "Giggle Gallery live homepage featuring editorial serif hero and curated artworks on Vercel.",
    captionsSrc: "/videos/giggle-gallery.vtt",
    durationSec: 16.71,
    width: 1280,
    height: 720,
    fileSizeBytes: 899947,
    fileSizeLabel: "0.86 MB",
    sourceKind: "live-web",
    sourceBadge: "Live Web App Recording",
    sourceEnvironment: "https://giggle-gallery-pi.vercel.app (headless Chrome 1280×720)",
    disclosureNote:
      "Captured directly from the live Vercel deployment with loading transitions trimmed for pacing. Razorpay checkout and live auctions operate strictly in test mode — no real payments are processed.",
    captions: [
      {
        startTime: "00:00",
        endTime: "00:04",
        startSec: 0,
        endSec: 4.5,
        stage: "Homepage & Curated Feed",
        text: "Live recording of Giggle Gallery homepage and curated featured works on Vercel.",
      },
      {
        startTime: "00:04",
        endTime: "00:08",
        startSec: 4.5,
        endSec: 7.7,
        stage: "Gallery Catalog",
        text: "Browsing the Gallery catalog with category filters and independent artist listings.",
      },
      {
        startTime: "00:08",
        endTime: "00:13",
        startSec: 7.7,
        endSec: 12.7,
        stage: "Artwork Listing Detail",
        text: "Opening The Blue Thread listing detail (Rs. 5,400) with add-to-cart, buy-now, and provenance metadata.",
      },
      {
        startTime: "00:13",
        endTime: "00:17",
        startSec: 12.7,
        endSec: 16.71,
        stage: "Live Auctions (Test Mode)",
        text: "Inspecting the Live Art Auctions view — Razorpay checkout runs in honest test mode only.",
      },
    ],
  },
  contextos: {
    slug: "contextos",
    title: "ContextOS — Hybrid RRF (k=60) & Privacy Quarantine Lab",
    videoSrc: "/videos/contextos.webm",
    posterSrc: "/images/video-posters/contextos.jpg",
    posterAlt:
      "ContextOS interactive Memory and Retrieval Lab displaying honest simulated-semantic disclosure and RRF k=60 controls.",
    captionsSrc: "/videos/contextos.vtt",
    durationSec: 18.0,
    width: 1280,
    height: 720,
    fileSizeBytes: 830429,
    fileSizeLabel: "0.79 MB",
    sourceKind: "client-simulation",
    sourceBadge: "Client-Side RRF Simulation",
    sourceEnvironment: "SACHIN.OS /systems#contextos-lab (browser simulation)",
    disclosureNote:
      "Recorded against the rebuilt client-side ContextOS RRF Lab mirroring retrieval.py's Reciprocal Rank Fusion formula 1/(k+rank). Semantic matching uses a deterministic browser synonym map — NOT neural embedding inference or a live Python/SQLite daemon.",
    captions: [
      {
        startTime: "00:00",
        endTime: "00:05",
        startSec: 0,
        endSec: 5.0,
        stage: "Honest Disclosure & k=60",
        text: "Client-side ContextOS RRF Lab (browser simulation, not a live Python/SQLite daemon) with explicit simulated-semantic disclosure at default k = 60.",
      },
      {
        startTime: "00:05",
        endTime: "00:09",
        startSec: 5.0,
        endSec: 9.2,
        stage: "Interactive k Damping",
        text: "Toggling the RRF damping constant k = 20 (steep), k = 100 (consensus), and back to ContextOS default k = 60.",
      },
      {
        startTime: "00:09",
        endTime: "00:14",
        startSec: 9.2,
        endSec: 13.8,
        stage: "Pre- & Post-Fusion Ranks",
        text: "Comparing separate pre-fusion BM25 lexical ranks and simulated-semantic ranks inside the post-fusion RRF dark plate with 1/(k+rank) math and token budget.",
      },
      {
        startTime: "00:14",
        endTime: "00:18",
        startSec: 13.8,
        endSec: 18.0,
        stage: "Secret Quarantine Gate",
        text: "Entering a credential-like string (sk-demo-secret-99999) triggers the simulated PatternSecretScanner quarantine boundary, excluding it from retrieval indexes.",
      },
    ],
  },
  kish: {
    slug: "kish",
    title: "KISH — Bilingual English / Tamil Procurement Workflow",
    videoSrc: "/videos/kish.webm",
    posterSrc: "/images/video-posters/kish.jpg",
    posterAlt:
      "KISH farmer home screen displaying Kayathar Direct Purchase Centre recommendation and Tamil language toggle.",
    captionsSrc: "/videos/kish.vtt",
    durationSec: 20.0,
    width: 1280,
    height: 720,
    fileSizeBytes: 364096,
    fileSizeLabel: "0.35 MB",
    sourceKind: "live-web",
    sourceBadge: "Live Web App Recording",
    sourceEnvironment: "https://kish-app.vercel.app (headless Chrome 1280×720, demo workspace)",
    disclosureNote:
      "Captured directly from the live Vercel demo workspace using sample data saved locally on device (no SMS sent, no backend government procurement integration).",
    captions: [
      {
        startTime: "00:00",
        endTime: "00:06",
        startSec: 0,
        endSec: 5.7,
        stage: "Farmer Home (English)",
        text: "Live recording of KISH Farmer Home (English UI) recommending Kayathar Direct Purchase Centre by travel and queue wait.",
      },
      {
        startTime: "00:06",
        endTime: "00:11",
        startSec: 5.7,
        endSec: 10.8,
        stage: "Tamil Localization (தமிழ்)",
        text: "Switching live to Tamil (தமிழ்) — full bilingual localization across navigation, cards, and procurement actions.",
      },
      {
        startTime: "00:11",
        endTime: "00:12",
        startSec: 10.8,
        endSec: 12.1,
        stage: "Demo Workspace Toggle",
        text: "Switching back to English inside the client-side demo workspace (sample data saved on device).",
      },
      {
        startTime: "00:12",
        endTime: "00:17",
        startSec: 12.1,
        endSec: 16.7,
        stage: "Book a Token (Crop Intake)",
        text: "Opening Book a Token to select produce (Wheat, Paddy, Cotton, Maize, Groundnut, Black gram) for slot reservation.",
      },
      {
        startTime: "00:17",
        endTime: "00:20",
        startSec: 16.7,
        endSec: 20.0,
        stage: "Queue Status & Alerts",
        text: "Inspecting the Token queue status screen and Farmer Alerts view inside the simulated procurement flow.",
      },
    ],
  },
  civora: {
    slug: "civora",
    title: "Civora — Android 15 Emulator Campus Runtime Highlights",
    videoSrc: "/videos/civora.webm",
    posterSrc: "/images/video-posters/civora.jpg",
    posterAlt:
      "Civora Android 15 emulator recording centered inside a dark charcoal studio frame showing the Student Today workspace.",
    captionsSrc: "/videos/civora.vtt",
    durationSec: 20.53,
    width: 1280,
    height: 720,
    fileSizeBytes: 222146,
    fileSizeLabel: "0.21 MB",
    sourceKind: "android-emulator",
    sourceBadge: "Android Emulator Footage",
    sourceEnvironment: "Civora-Demo.mp4 (Android 15 Emulator 1080×2400 → 1280×720 studio frame)",
    disclosureNote:
      "Montage composited from genuine Android 15 emulator footage (Civora-Demo.mp4) using fictional campus demo seed records. Civora-student-runtime.mp4 lacked a finalized moov atom and was excluded. No live production campus data is shown.",
    captions: [
      {
        startTime: "00:00",
        endTime: "00:04",
        startSec: 0,
        endSec: 4.5,
        stage: "Student Today Workspace",
        text: "Android 15 emulator footage (Civora-Demo.mp4): Student Today workspace displaying demo class schedule, transport status, and notices.",
      },
      {
        startTime: "00:04",
        endTime: "00:10",
        startSec: 4.5,
        endSec: 10.5,
        stage: "Canteen Order & Token",
        text: "Canteen ordering flow: submitting a meal order in the demo dataset and receiving Order Token 1F2D7061.",
      },
      {
        startTime: "00:10",
        endTime: "00:15",
        startSec: 10.5,
        endSec: 15.5,
        stage: "Campus Transport Stops",
        text: "Campus transport module showing fictional DEMO Campus Loop route status and stop directory.",
      },
      {
        startTime: "00:15",
        endTime: "00:21",
        startSec: 15.5,
        endSec: 20.53,
        stage: "Maintenance Issue Intake",
        text: "Structured campus issue reporting screen with DEMO Water leak intake ready for submission.",
      },
    ],
  },
  agentshield: {
    slug: "agentshield",
    title: "AgentShield — Deterministic Policy Gate & Audit Redaction",
    videoSrc: "/videos/agentshield.webm",
    posterSrc: "/images/video-posters/agentshield.jpg",
    posterAlt:
      "AgentShield 7-Stage Policy Lab showing ALLOW verdict and post-redaction JSON audit payload.",
    captionsSrc: "/videos/agentshield.vtt",
    durationSec: 16.13,
    width: 1280,
    height: 720,
    fileSizeBytes: 624275,
    fileSizeLabel: "0.60 MB",
    sourceKind: "client-simulation",
    sourceBadge: "Client-Side Policy Simulation",
    sourceEnvironment: "SACHIN.OS /systems#agentshield-lab (browser fallback simulation)",
    disclosureNote:
      "Local E:\\WEBSITE\\AgentShield booted (/api/v1/health HTTP 200) and UI loaded, but POST /api/v1/actions/execute hung past 30s against its remote DB/advisory path. This film transparently records the client-side deterministic policy simulation — zero real privileged tools execute.",
    captions: [
      {
        startTime: "00:00",
        endTime: "00:03",
        startSec: 0,
        endSec: 3.0,
        stage: "ALLOW (Read-Only)",
        text: "Client-side AgentShield 7-Stage Policy Lab (browser simulation; fallback after local backend /actions/execute hung against remote DB/advisory path): read-only tool call returns ALLOW (risk 12/100).",
      },
      {
        startTime: "00:03",
        endTime: "00:06",
        startSec: 3.0,
        endSec: 6.5,
        stage: "APPROVAL_REQUIRED Gate",
        text: "Selecting Send external email triggers APPROVAL_REQUIRED (risk 68/100), pausing execution behind a simulated 300-second single-use human approval token.",
      },
      {
        startTime: "00:06",
        endTime: "00:10",
        startSec: 6.5,
        endSec: 10.0,
        stage: "BLOCK & Secret Redaction",
        text: "Selecting Access restricted PII data returns deterministic BLOCK (risk 91/100) and redacts sk-demo-99182 to [REDACTED_SECRET] in the audit payload.",
      },
      {
        startTime: "00:10",
        endTime: "00:13",
        startSec: 10.0,
        endSec: 12.6,
        stage: "Prompt Injection Guard",
        text: "Adversarial prompt injection payload triggers THREAT_INJECTION_GUARD hard BLOCK (risk 94/100) prior to mock sandbox dispatch.",
      },
      {
        startTime: "00:13",
        endTime: "00:16",
        startSec: 12.6,
        endSec: 16.13,
        stage: "Redacted Audit Trail",
        text: "Scrolling to the append-only redacted audit trail recording every policy verdict and sanitized argument snapshot.",
      },
    ],
  },
};

export const FILM_LIST: ProjectFilm[] = [
  PROJECT_FILMS["giggle-gallery"],
  PROJECT_FILMS.contextos,
  PROJECT_FILMS.kish,
  PROJECT_FILMS.civora,
  PROJECT_FILMS.agentshield,
];

export function getFilmBySlug(slug: string): ProjectFilm | undefined {
  return PROJECT_FILMS[slug];
}
