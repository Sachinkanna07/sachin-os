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
import { profile, SITE_URL } from "@/data/profile";
import { journalArticles } from "@/data/journal";
import {
  PROOF_STRIP_HIGHLIGHTS,
  PUBLIC_PATENT_SUMMARY,
  TOTAL_CREDENTIALS_COUNT,
} from "@/data/credentials";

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
    <div className="bg-[#F6F3EC] text-[#141413]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* 01. Editorial Split Hero */}
      <HeroSection />

      {/* 02. Five Bespoke Flagship Spreads (Desktop Horizontal Pin / Mobile Stack) */}
      <EditorialFlagshipShowcases />

      {/* 03. Compact 4-Tab Engineering Atelier Preview (viewport-deferred hydration) */}
      <LazyHomepagePlaygroundPreview />

      {/* 04. Archive Ledger 06–11 */}
      <SectionReveal>
        <EngineeringArchive />
      </SectionReveal>

      {/* 05. Journey Timeline, VSecure Internship, Patent & Verified Proof */}
      <section
        aria-labelledby="journey-heading"
        className="border-t border-[#DAD6CC] bg-[#EFECE3] py-16 text-[#141413] sm:py-20"
      >
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
                05 · JOURNEY &amp; VERIFIED BACKGROUND
              </p>
              <h2
                id="journey-heading"
                className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#141413] sm:text-4xl"
              >
                Education, internship &amp;{" "}
                <span className="font-serif font-normal italic">evidence.</span>
              </h2>
            </div>

            <Link
              href="/experience"
              className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#141413] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors duration-150 hover:border-[#A82E12] hover:text-[#A82E12]"
            >
              <span>Full Career Chronicle</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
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
        aria-labelledby="writing-heading"
        className="border-t border-[#DAD6CC] bg-[#F6F3EC] py-16 text-[#141413] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
                06 · SELECTED WRITING
              </p>
              <h2
                id="writing-heading"
                className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#141413] sm:text-4xl"
              >
                Engineering{" "}
                <span className="font-serif font-normal italic">notes.</span>
              </h2>
            </div>

            <Link
              href="/journal"
              className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#141413] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors duration-150 hover:border-[#A82E12] hover:text-[#A82E12]"
            >
              <span>Read All Articles</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {publishedArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/journal/${post.slug}`}
                className="atelier-hover-lift group flex flex-col justify-between border border-[#DAD6CC] bg-[#FAF8F4] p-6 hover:border-[#141413]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#595751]">
                    <span className="text-[#A82E12]">{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl leading-snug text-[#141413] transition-colors duration-150 group-hover:text-[#A82E12]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#595751]">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 border-t border-[#DAD6CC] pt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors duration-150 group-hover:text-[#A82E12]">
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
      <section className="bg-[#F6F3EC] pb-20 pt-4 text-[#141413]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <LazyContactPanel />
        </div>
      </section>
    </div>
  );
}
