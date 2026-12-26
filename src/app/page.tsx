import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { EditorialFlagshipShowcases } from "@/components/projects/EditorialFlagshipShowcases";
import {
  LazyContactPanel,
  LazyExperienceTimeline,
  LazyHomepagePlaygroundPreview,
} from "@/components/home/HomeLazyIslands";
import { EngineeringArchive } from "@/components/projects/EngineeringArchive";
import { ProofStrip } from "@/components/experience/ProofStrip";
import { SectionReveal } from "@/components/motion/MotionPrimitives";
import {
  ScrollDirectionTicker,
  SectionHeadingReveal,
  TextHoverLink,
  VariableText,
} from "@/components/motion/TypographyPrimitives";
import { buildMetadata } from "@/lib/seo";
import { profile, SITE_URL } from "@/data/profile";
import { journalArticles } from "@/data/journal";
import {
  PROOF_STRIP_HIGHLIGHTS,
  PUBLIC_PATENT_SUMMARY,
  TOTAL_CREDENTIALS_COUNT,
} from "@/data/credentials";

export const metadata = buildMetadata({
  description: profile.heroSubtitle,
  path: "/",
});

export default function HomePage() {
  const publishedArticles = journalArticles
    .filter((a) => a.status === "published")
    .slice(0, 3);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    contactPoint: {
      "@type": "ContactPoint",
      url: `${SITE_URL}/contact`,
      contactType: "inquiries",
    },
    jobTitle: profile.shortRole,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    sameAs: [
      profile.contact.github,
      profile.contact.linkedin,
      profile.contact.leetcode,
    ],
  };

  return (
    <div className="bg-[#F3F5F8] text-[#0F141C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* 01. Kinetic Swiss Technical Monograph Hero */}
      <HeroSection />

      {/* Direction-Reactive Technical Discipline Ticker (#discipline-ticker) */}
      <ScrollDirectionTicker
        items={[
          "APPLIED AI SYSTEMS",
          "LOCAL-FIRST MEMORY · RRF",
          "DEFAULT-DENY POLICY GATEWAYS",
          "FULL-STACK NEXT.JS & DRIZZLE",
          "JETPACK COMPOSE ANDROID",
          "BILINGUAL PROCUREMENT WORKFLOWS",
        ]}
      />

      {/* 02. Five Flagship Exhibition Plates (Desktop Horizontal Pin / Mobile & Short-Viewport Stack) */}
      <EditorialFlagshipShowcases />

      {/* 03. Compact 4-Tab Interactive Systems Labs Preview (viewport-deferred hydration) */}
      <LazyHomepagePlaygroundPreview />

      {/* 04. Engineering Archive Ledger 06–11 */}
      <SectionReveal>
        <EngineeringArchive />
      </SectionReveal>

      {/* 05. Journey Timeline, VSecure Training, Patent & Verified Proof */}
      <section
        id="proof"
        aria-labelledby="journey-heading"
        className="border-t border-[#CBD2DF] bg-[#E8ECF2] py-16 text-[#0F141C] sm:py-20"
      >
        <div className="mx-auto max-w-[1440px] space-y-12 px-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeadingReveal
              eyebrow="05 · JOURNEY & VERIFIED BACKGROUND"
              eyebrowClassName="text-[#0035C5]"
              headingId="journey-heading"
              showRule
              titleClassName="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F141C] sm:text-4xl"
              title={
                <>
                  Education, training &amp;{" "}
                  <span className="swiss-italic-buffer font-serif font-normal italic text-[#0035C5]">
                    evidence.
                  </span>
                </>
              }
            />

            <TextHoverLink
              href="/experience"
              className="min-h-[40px] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C] hover:text-[#0035C5]"
            >
              <VariableText>Full Career Chronicle</VariableText>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </TextHoverLink>
          </div>

          <LazyExperienceTimeline compact />
          <ProofStrip
            highlights={PROOF_STRIP_HIGHLIGHTS}
            patentSummary={PUBLIC_PATENT_SUMMARY}
            totalCredentialsCount={TOTAL_CREDENTIALS_COUNT}
          />
        </div>
      </section>

      {/* 06. Selected Engineering Writing */}
      <SectionReveal>
        <section
          id="writing"
          aria-labelledby="writing-heading"
          className="border-t border-[#CBD2DF] bg-[#F3F5F8] py-16 text-[#0F141C] sm:py-20"
        >
          <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionHeadingReveal
                eyebrow="06 · SELECTED WRITING"
                eyebrowClassName="text-[#0035C5]"
                headingId="writing-heading"
                showRule
                titleClassName="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F141C] sm:text-4xl"
                title={
                  <>
                    Engineering{" "}
                    <span className="swiss-italic-buffer font-serif font-normal italic text-[#0035C5]">
                      notes.
                    </span>
                  </>
                }
              />

              <TextHoverLink
                href="/journal"
                className="min-h-[40px] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F141C] hover:text-[#0035C5]"
              >
                <VariableText>Read All Articles</VariableText>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </TextHoverLink>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {publishedArticles.map((post) => (
                <Link
                  key={post.slug}
                  href={`/journal/${post.slug}`}
                  className="swiss-hover-lift group flex flex-col justify-between rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 hover:border-[#0047FF]"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
                      <span className="text-[#0035C5]">{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-[#0F141C] transition-colors duration-150 group-hover:text-[#0035C5]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#46505E]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 border-t border-[#CBD2DF] pt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F141C] transition-colors duration-150 group-hover:text-[#0035C5]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read Note</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* 07. Closing Contact Spread (viewport-deferred hydration) */}
      <section
        id="contact-cta"
        aria-label="Contact and Résumé"
        className="bg-[#F3F5F8] pb-20 pt-4 text-[#0F141C]"
      >
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <LazyContactPanel />
        </div>
      </section>
    </div>
  );
}
