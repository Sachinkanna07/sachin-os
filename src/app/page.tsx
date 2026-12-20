import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { EditorialFlagshipShowcases } from "@/components/projects/EditorialFlagshipShowcases";
import { EngineeringArchive } from "@/components/projects/EngineeringArchive";
import { ProofStrip } from "@/components/experience/ProofStrip";
import { ContactPanel } from "@/components/contact/ContactPanel";
import { ScrollReveal } from "@/components/motion/MotionPrimitives";
import { profile, SITE_URL } from "@/data/profile";
import { journalArticles } from "@/data/journal";

export default function HomePage() {
  const publishedArticles = journalArticles
    .filter((a) => a.status === "published")
    .slice(0, 3);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    email: `mailto:${profile.contact.email}`,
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
    <div className="space-y-20 overflow-x-clip pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* 01. Editorial Hero & Studio Portrait */}
      <HeroSection />

      {/* 02. Selected Flagship Showcases (01–05) */}
      <EditorialFlagshipShowcases />

      {/* 03. Engineering Archive (06–11) */}
      <EngineeringArchive />

      {/* 04. Proof Strip (Experience, Credentials, Patent & Capabilities) */}
      <ProofStrip />

      {/* 05. Selected Writing & Contact */}
      <ScrollReveal>
        <section
          aria-labelledby="writing-contact-heading"
          className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6"
        >
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
                  05 · SELECTED WRITING &amp; CONTACT
                </p>
                <h2
                  id="writing-contact-heading"
                  className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
                >
                  Engineering Notes &amp; Direct Contact
                </h2>
              </div>

              <Link
                href="/journal"
                data-cursor="JOURNAL"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#67E8F9] hover:underline"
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
                  data-cursor="READ NOTE"
                  className="group flex flex-col justify-between rounded-xl border border-[#1F2D42] bg-[#0C1424] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#67E8F9]/60"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#9AA9BD]">
                      <span className="text-[#67E8F9]">{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC] group-hover:text-[#67E8F9]">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                      {post.summary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#67E8F9]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read Note</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <ContactPanel />
        </section>
      </ScrollReveal>
    </div>
  );
}
