import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#273142] bg-[#0F141C] text-[#F3F5F8] print:hidden">
      <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Colophon */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#C8320F]"
                aria-hidden="true"
              />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F3F5F8]">
                {profile.brand}
              </p>
            </div>
            <p className="mt-4 max-w-md font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-[#F3F5F8]">
              Engineering ideas into{" "}
              <em className="font-serif font-normal italic text-[#7AA2FF]">
                intelligent
              </em>{" "}
              products.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B3BDCC]">
              Personal technical monograph of {profile.name} — documented
              systems, honest scope notes, and working software.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B3BDCC]">
              {profile.location}
            </p>
          </div>

          {/* Site Directory */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7AA2FF]">
              Directory
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#B3BDCC]"
            >
              <Link
                href="/projects"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Projects
              </Link>
              <Link
                href="/systems"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Systems
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                About
              </Link>
              <Link
                href="/experience"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Experience
              </Link>
              <Link
                href="/credentials"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Credentials
              </Link>
              <Link
                href="/journal"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Journal
              </Link>
              <Link
                href="/resume"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Resume
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Verified Profiles & Machine Routes */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7AA2FF]">
              Profiles &amp; Machine Routes
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#B3BDCC] md:grid-cols-1">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                GitHub ↗
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                LeetCode ↗
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F3F5F8]"
              >
                Email / Contact Form
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[#273142] pt-3 font-mono text-[11px] text-[#B3BDCC]">
              <Link
                href="/profile.json"
                className="inline-flex min-h-[32px] items-center px-1 py-1 transition-colors hover:text-[#7AA2FF]"
              >
                /profile.json
              </Link>
              <Link
                href="/llms.txt"
                className="inline-flex min-h-[32px] items-center px-1 py-1 transition-colors hover:text-[#7AA2FF]"
              >
                /llms.txt
              </Link>
              <Link
                href="/sitemap.xml"
                className="inline-flex min-h-[32px] items-center px-1 py-1 transition-colors hover:text-[#7AA2FF]"
              >
                /sitemap.xml
              </Link>
              <Link
                href="/robots.txt"
                className="inline-flex min-h-[32px] items-center px-1 py-1 transition-colors hover:text-[#7AA2FF]"
              >
                /robots.txt
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#273142] pt-6 font-mono text-[11px] text-[#B3BDCC] sm:flex-row sm:items-center">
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
