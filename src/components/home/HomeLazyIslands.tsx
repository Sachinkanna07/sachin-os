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
      className="border-y border-[#DAD6CC] bg-[#EFECE3] py-16 text-[#141413] sm:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
              03 · INTERACTIVE ATELIER LABS · 04 DEMOS
            </p>
            <h2
              id="atelier-lab-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#141413] sm:text-4xl"
            >
              Inspect the{" "}
              <span className="font-serif font-normal italic">
                systems live.
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#5E5C57]">
              Compact browser-side demonstrations modeling how each architecture
              behaves. No live external databases, credentials, or payments run
              on this page.
            </p>
          </div>
          <Link
            href="/systems"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#141413] bg-[#141413] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4]"
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full /systems Lab</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="min-h-[480px] border border-[#141413] bg-[#F6F3EC] p-6 font-mono text-xs text-[#5E5C57]">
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
        <div className="border border-[#141413] bg-[#FAF8F4] p-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A82E12]">
            Education · {profile.education.period}
          </p>
          <h3 className="mt-3 font-display text-xl font-bold text-[#141413]">
            {profile.education.institution}
          </h3>
          <p className="mt-1.5 text-sm text-[#5E5C57]">
            {profile.education.degree} · CGPA {profile.education.cgpa}/
            {profile.education.scale} ({profile.education.academicStatus})
          </p>
        </div>
        <div className="border border-[#141413] bg-[#FAF8F4] p-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A82E12]">
            Internship · {internshipExperience.period}
          </p>
          <h3 className="mt-3 font-display text-xl font-bold text-[#141413]">
            {internshipExperience.role}, {internshipExperience.company}
          </h3>
          <p className="mt-1.5 text-sm text-[#5E5C57]">
            Guided cybersecurity training with practical Zabbix NOC monitoring and
            Seceon SOC exposure.
          </p>
        </div>
      </div>
      <div className="min-h-[540px] border-l border-[#DAD6CC] pl-7 font-mono text-xs text-[#5E5C57] sm:pl-9">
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
      className="border-t-2 border-t-[#E84A27] border border-[#141413] bg-[#FAF8F4] p-6 text-[#141413] sm:p-10"
    >
      <div className="min-h-[600px] space-y-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
          07 · CLOSING DISPATCH · CONTACT &amp; RÉSUMÉ
        </p>
        <h2
          id="contact-spread-heading"
          className="font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl"
        >
          Let&apos;s build{" "}
          <span className="font-serif font-normal italic">reliable products.</span>
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#141413] bg-[#141413] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Contact Form</span>
          </Link>
          <Link
            href="/resume"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#141413] bg-[#F6F3EC] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413]"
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

export function LazyExperienceTimeline({ compact = true }: { compact?: boolean }) {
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
