import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#DAD6CC] bg-[#EFECE3] text-[#141413] print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Colophon */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 bg-[#E84A27]"
                aria-hidden="true"
              />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]">
                {profile.brand}
              </p>
            </div>
            <p className="mt-3 max-w-sm font-serif text-2xl leading-snug text-[#141413]">
              <em className="italic">{profile.tagline}</em>
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#5E5C57]">
              Personal engineering atelier of {profile.name} — documented
              systems, honest scope notes, and working software.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5C57]">
              {profile.location}
            </p>
          </div>

          {/* Site Index */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
              Directory
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-[#5E5C57]"
            >
              <Link href="/projects" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                Work
              </Link>
              <Link href="/systems" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                Systems
              </Link>
              <Link href="/about" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                About
              </Link>
              <Link href="/experience" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                Experience
              </Link>
              <Link href="/credentials" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                Credentials
              </Link>
              <Link href="/journal" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                Journal
              </Link>
              <Link href="/resume" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                Résumé
              </Link>
              <Link href="/contact" className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]">
                Contact
              </Link>
            </nav>
          </div>

          {/* Verified Socials & Machine Routes */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
              Profiles &amp; Feeds
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-[#5E5C57] md:grid-cols-1">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]"
              >
                GitHub ↗
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]"
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]"
              >
                LeetCode ↗
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[28px] items-center transition-colors hover:text-[#141413]"
              >
                Email / Contact Form
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[#DAD6CC] pt-3 font-mono text-[11px] text-[#595751]">
              <Link href="/profile.json" className="inline-flex min-h-[28px] items-center px-1 py-1 transition-colors hover:text-[#A82E12]">
                /profile.json
              </Link>
              <Link href="/llms.txt" className="inline-flex min-h-[28px] items-center px-1 py-1 transition-colors hover:text-[#A82E12]">
                /llms.txt
              </Link>
              <Link href="/sitemap.xml" className="inline-flex min-h-[28px] items-center px-1 py-1 transition-colors hover:text-[#A82E12]">
                /sitemap.xml
              </Link>
              <Link href="/robots.txt" className="inline-flex min-h-[28px] items-center px-1 py-1 transition-colors hover:text-[#A82E12]">
                /robots.txt
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#DAD6CC] pt-6 font-mono text-[11px] text-[#5E5C57] sm:flex-row sm:items-center">
          <span>
            {profile.brand} · {profile.education.shortInstitution} (
            {profile.education.period})
          </span>
          <span>
            Press ⌘K / Ctrl+K to jump anywhere · Verified engineering record.
          </span>
        </div>
      </div>
    </footer>
  );
}
