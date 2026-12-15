"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  FlaskConical,
  ShieldCheck,
  Smartphone,
  ShoppingBag,
  Sprout,
} from "lucide-react";

interface LabPreview {
  id: string;
  title: string;
  badge: string;
  anchor: string;
  caseStudyHref: string;
  summary: string;
  whatYouCanTest: string[];
  honestBoundary: string;
  sampleCodeOrTrace: string;
  icon: "cpu" | "shield" | "sprout" | "bag" | "phone";
}

const LAB_PREVIEWS: LabPreview[] = [
  {
    id: "contextos",
    title: "ContextOS Lab",
    badge: "Interactive Simulation",
    anchor: "/systems#contextos-lab",
    caseStudyHref: "/projects/contextos",
    summary:
      "Simulate local memory ingestion, PatternSecretScanner quarantine, slot-key supersession, Keyword vs Semantic vs Hybrid RRF ranking, and token-budget compilation.",
    whatYouCanTest: [
      "Add custom memories or trigger secret quarantine (`sk-...`)",
      "Switch between Keyword, Semantic Concept, and Hybrid RRF modes",
      "Inspect superseded vs active memory relationships & token budget",
    ],
    honestBoundary:
      "Browser-side educational model; does not connect to a live local Python/SQLite daemon.",
    sampleCodeOrTrace:
      "ingest -> PatternSecretScanner -> TemporalMemoryService -> BM25+Dense RRF -> Knapsack(45 tok)",
    icon: "cpu",
  },
  {
    id: "agentshield",
    title: "AgentShield Policy Lab",
    badge: "Interactive Simulation",
    anchor: "/systems#agentshield-lab",
    caseStudyHref: "/projects/agentshield",
    summary:
      "Submit safe, risky, or adversarial prompt-injection tool requests and watch deterministic policy rules decide ALLOW, REQUIRE APPROVAL, or BLOCK with audit redaction.",
    whatYouCanTest: [
      "Test adversarial prompt injection & restricted PII payloads",
      "Consume simulated 300s single-use human approval tokens",
      "Inspect post-redaction audit history (`[REDACTED_SECRET]`)",
    ],
    honestBoundary:
      "Safe simulated gateway rules and mock handlers; zero real privileged tools or external accounts execute.",
    sampleCodeOrTrace:
      "POST /api/v1/actions/execute -> PolicyEngine > GeminiAdvisor -> DecisionRouter -> RedactedAudit",
    icon: "shield",
  },
  {
    id: "kish",
    title: "KISH Workflow Lab",
    badge: "Interactive Simulation",
    anchor: "/systems#kish-lab",
    caseStudyHref: "/projects/kish",
    summary:
      "Step through a genuine English / தமிழ் (Tamil) agricultural procurement flow from farmer registration and crop booking to weighbridge grading and receipt generation.",
    whatYouCanTest: [
      "Toggle full UI live between English and தமிழ் (Tamil)",
      "Book crop drop-off slot & advance simulated collection queue",
      "Record weight, moisture %, quality grade, and print demo receipt",
    ],
    honestBoundary:
      "Uses clearly labeled demonstration data in browser state; not connected to live mandi/weighbridge APIs.",
    sampleCodeOrTrace:
      "Language(EN/TA) -> FarmerRegister -> SlotBooking -> Queue -> Weight&Grade -> DemoReceipt",
    icon: "sprout",
  },
  {
    id: "giggle-gallery",
    title: "Giggle Gallery Demo",
    badge: "Interactive Simulation",
    anchor: "/systems#giggle-gallery-lab",
    caseStudyHref: "/projects/giggle-gallery",
    summary:
      "Explore buyer discovery, seller Blob upload-intent issuance, single-edition auction bidding, and idempotent test-mode checkout reconciliation.",
    whatYouCanTest: [
      "Walk through Buyer Cart & Auction Bid simulation with real gallery art",
      "Walk through Seller Upload Intent UUID -> Moderation -> Fulfillment",
      "Simulate duplicate callback + webhook idempotency locking",
    ],
    honestBoundary:
      "Simulated walkthrough illustrating Giggle Gallery's server workflow; not a live Razorpay payment.",
    sampleCodeOrTrace:
      "Cart(paise) -> RazorpayOrder(test) -> Callback/Webhook -> LockedFinalizer -> ConditionalStock",
    icon: "bag",
  },
  {
    id: "civora",
    title: "Civora Campus Walkthrough",
    badge: "Authentic Emulator Screenshots",
    anchor: "/systems#civora-lab",
    caseStudyHref: "/projects/civora",
    summary:
      "Guided tour of Civora's native Kotlin/Jetpack Compose Android screens across Student, Vendor, and Admin role workspaces using real API 35 emulator captures.",
    whatYouCanTest: [
      "Step through real emulator screenshots (Today, Dark Profile, Vendor, Admin)",
      "Inspect Firebase Auth custom-claims role isolation per screen",
      "Review Cloud Functions transactional boundaries vs Firestore rules",
    ],
    honestBoundary:
      "Guided walkthrough with verified local emulator screenshots; live institutional Firestore remains inactive.",
    sampleCodeOrTrace:
      "ComposeUI -> StateFlowViewModel -> FirebaseCustomClaims -> CloudFunctions -> FirestoreRules",
    icon: "phone",
  },
];

function TabIcon({ type }: { type: LabPreview["icon"] }) {
  if (type === "cpu") return <Cpu className="h-4 w-4 text-[#67E8F9]" />;
  if (type === "shield") return <ShieldCheck className="h-4 w-4 text-[#A78BFA]" />;
  if (type === "sprout") return <Sprout className="h-4 w-4 text-[#4ADE80]" />;
  if (type === "bag") return <ShoppingBag className="h-4 w-4 text-[#67E8F9]" />;
  return <Smartphone className="h-4 w-4 text-[#A78BFA]" />;
}

export function HomepagePlaygroundPreview() {
  const [activeId, setActiveId] = useState(LAB_PREVIEWS[0].id);
  const current =
    LAB_PREVIEWS.find((l) => l.id === activeId) ?? LAB_PREVIEWS[0];

  return (
    <section
      aria-labelledby="playground-preview-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#263449] pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              ENGINEERING PLAYGROUND · 5 INTERACTIVE LABS
            </p>
            <h2
              id="playground-preview-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
            >
              Browser-Based Engineering Demonstrations
            </h2>
            <p className="mt-1 text-sm text-[#9AA9BD]">
              Preview each lab below and launch the full interactive simulator
              inside `/systems`.
            </p>
          </div>
          <Link
            href="/systems"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
          >
            <FlaskConical className="h-3.5 w-3.5" />
            <span>Open All 5 Labs in /systems</span>
          </Link>
        </div>

        {/* 5 Tabs */}
        <div
          role="tablist"
          aria-label="Engineering Playground Labs"
          className="mt-5 flex flex-wrap gap-2"
        >
          {LAB_PREVIEWS.map((lab) => {
            const active = lab.id === current.id;
            return (
              <button
                key={lab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveId(lab.id)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#67E8F9] bg-[#0E1625] text-[#67E8F9]"
                    : "border-[#263449] bg-[#080D18] text-[#9AA9BD] hover:text-[#F8FAFC]"
                }`}
              >
                <TabIcon type={lab.icon} />
                <span>{lab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Preview Card (No heavy simulator mounted on /) */}
        <div
          role="tabpanel"
          className="mt-5 grid gap-6 rounded-xl border border-[#263449] bg-[#080D18]/90 p-5 lg:grid-cols-12"
        >
          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded bg-[#A78BFA]/20 px-2 py-0.5 text-[#EDE9FE]">
                {current.badge}
              </span>
              <span className="text-[#9AA9BD]">{current.honestBoundary}</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
              {current.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {current.summary}
            </p>

            <div className="rounded-lg border border-[#263449] bg-[#0E1625] px-3.5 py-2.5 font-mono text-[11px] text-[#67E8F9]">
              {current.sampleCodeOrTrace}
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-xl border border-[#263449] bg-[#0E1625]/80 p-4 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#67E8F9]">
                What You Can Explore
              </p>
              <ul className="mt-2.5 space-y-2 text-xs text-[#CBD5E1]">
                {current.whatYouCanTest.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4ADE80]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                href={current.anchor}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
              >
                <span>Launch {current.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={current.caseStudyHref}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#121D2E] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
              >
                <span>Read Case Study</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
