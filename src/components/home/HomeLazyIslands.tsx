"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, FlaskConical, Mail } from "lucide-react";
import { ViewportDefer } from "@/components/motion/ViewportDefer";
import { profile } from "@/data/profile";
import { internshipExperience } from "@/data/experience";

function PlaygroundPreviewFallback() {
  return (
    <section
      id="atelier-lab"
      aria-labelledby="atelier-lab-heading"
      className="border-y border-[#CBD2DF] bg-[#E8ECF2] py-16 text-[#0F141C] sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] space-y-6 px-4 md:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
              03 · INTERACTIVE SYSTEMS LABS · 04 DEMOS
            </p>
            <h2
              id="atelier-lab-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F141C] sm:text-4xl"
            >
              Inspect the{" "}
              <span className="swiss-italic-buffer font-serif font-normal italic text-[#0035C5]">
                systems live.
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#46505E]">
              Compact browser-side demonstrations modeling how each architecture
              behaves. No live external databases, credentials, or payments run
              on this page.
            </p>
          </div>
          <Link
            href="/systems"
            className="swiss-btn-primary inline-flex min-h-[44px] items-center gap-2 border border-[#0047FF] bg-[#0047FF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]"
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full /systems Lab</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="min-h-[480px] rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 font-mono text-xs text-[#46505E]">
          Interactive ContextOS RRF, AgentShield policy, KISH bilingual, and
          Giggle Gallery state labs load automatically as you scroll into view.
        </div>
      </div>
    </section>
  );
}

function ExperienceTimelineFallback() {
  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
            Education · {profile.education.period}
          </p>
          <h3 className="mt-3 font-display text-xl font-bold text-[#0F141C]">
            {profile.education.institution}
          </h3>
          <p className="mt-1.5 text-sm text-[#46505E]">
            {profile.education.degree} · {profile.education.cgpa} CGPA (
            {profile.education.cgpaVerifiedSem3} Sem III DigiLocker ·{" "}
            {profile.education.academicStatus})
          </p>
        </div>
        <div className="rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
            Internship Training · {internshipExperience.period}
          </p>
          <h3 className="mt-3 font-display text-xl font-bold text-[#0F141C]">
            {internshipExperience.role}, {internshipExperience.company}
          </h3>
          <p className="mt-1.5 text-sm text-[#46505E]">
            Guided cybersecurity training with practical Zabbix NOC monitoring
            and Seceon SOC exposure.
          </p>
        </div>
      </div>
      <div className="min-h-[540px] border-l border-[#CBD2DF] pl-7 font-mono text-xs text-[#46505E] sm:pl-9">
        Chronological milestones load automatically upon scroll.
      </div>
    </div>
  );
}

function ContactFallback() {
  return (
    <section
      id="contact-spread"
      aria-labelledby="contact-spread-heading"
      className="rounded border border-[#CBD2DF] border-t-2 border-t-[#0047FF] bg-[#FFFFFF] p-6 text-[#0F141C] sm:p-10"
    >
      <div className="min-h-[560px] space-y-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
          07 · CLOSING DISPATCH · CONTACT &amp; RÉSUMÉ
        </p>
        <h2
          id="contact-spread-heading"
          className="font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl"
        >
          Let&apos;s build{" "}
          <span className="swiss-italic-buffer font-serif font-normal italic text-[#0035C5]">
            reliable products.
          </span>
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="swiss-btn-primary inline-flex min-h-[44px] items-center gap-2 border border-[#0047FF] bg-[#0047FF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Contact Form</span>
          </Link>
          <Link
            href="/resume"
            className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#0F141C] bg-[#FFFFFF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C]"
          >
            <span>Open Résumé Desk</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const DynamicHomepagePlaygroundPreview = dynamic(
  () =>
    import("@/components/playgrounds/HomepagePlaygroundPreview").then(
      (m) => m.HomepagePlaygroundPreview
    ),
  { ssr: false, loading: () => <PlaygroundPreviewFallback /> }
);

const DynamicExperienceTimeline = dynamic(
  () =>
    import("@/components/experience/ExperienceTimeline").then(
      (m) => m.ExperienceTimeline
    ),
  { ssr: false, loading: () => <ExperienceTimelineFallback /> }
);

const DynamicContactPanel = dynamic(
  () =>
    import("@/components/contact/ContactPanel").then((m) => m.ContactPanel),
  { ssr: false, loading: () => <ContactFallback /> }
);

export function LazyHomepagePlaygroundPreview() {
  return (
    <ViewportDefer fallback={<PlaygroundPreviewFallback />} minHeight={740}>
      <DynamicHomepagePlaygroundPreview />
    </ViewportDefer>
  );
}

export function LazyExperienceTimeline({
  compact = true,
}: {
  compact?: boolean;
}) {
  return (
    <ViewportDefer fallback={<ExperienceTimelineFallback />} minHeight={740}>
      <DynamicExperienceTimeline compact={compact} />
    </ViewportDefer>
  );
}

export function LazyContactPanel() {
  return (
    <ViewportDefer fallback={<ContactFallback />} minHeight={680}>
      <DynamicContactPanel />
    </ViewportDefer>
  );
}
