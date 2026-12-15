import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#253247] bg-[#080D18]/95">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-sm font-semibold tracking-wider text-[#F8FAFC]">
              {profile.brand}
            </p>
            <p className="mt-2 max-w-xs text-sm text-[#94A3B8]">
              {profile.tagline} Personal engineering environment of{" "}
              {profile.name}.
            </p>
            <p className="mt-3 font-mono text-xs text-[#94A3B8]">
              {profile.location}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
              Navigation
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-[#94A3B8]">
              <Link href="/about" className="hover:text-[#F8FAFC]">
                About
              </Link>
              <Link href="/systems" className="hover:text-[#F8FAFC]">
                Systems
              </Link>
              <Link href="/projects" className="hover:text-[#F8FAFC]">
                Projects
              </Link>
              <Link href="/grillme" className="hover:text-[#67E8F9]">
                Grill Me
              </Link>
              <Link href="/experience" className="hover:text-[#F8FAFC]">
                Experience
              </Link>
              <Link href="/credentials" className="hover:text-[#F8FAFC]">
                Credentials
              </Link>
              <Link href="/journal" className="hover:text-[#F8FAFC]">
                Journal
              </Link>
              <Link href="/resume" className="hover:text-[#F8FAFC]">
                Resume
              </Link>
              <Link href="/contact" className="hover:text-[#F8FAFC]">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
              Profiles &amp; Machine Routes
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-[#94A3B8]">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F8FAFC]"
              >
                GitHub
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F8FAFC]"
              >
                LinkedIn
              </a>
              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F8FAFC]"
              >
                LeetCode
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="hover:text-[#F8FAFC]"
              >
                Email
              </a>
              <Link href="/profile.json" className="font-mono text-xs hover:text-[#67E8F9]">
                /profile.json
              </Link>
              <Link href="/llms.txt" className="font-mono text-xs hover:text-[#67E8F9]">
                /llms.txt
              </Link>
              <Link href="/sitemap.xml" className="font-mono text-xs hover:text-[#67E8F9]">
                /sitemap.xml
              </Link>
              <Link href="/robots.txt" className="font-mono text-xs hover:text-[#67E8F9]">
                /robots.txt
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#253247]/70 pt-6 font-mono text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <span>
            {profile.brand} · {profile.education.shortInstitution} ({profile.education.period})
          </span>
          <span>
            All metrics, test counts &amp; credentials reflect documented records.
          </span>
        </div>
      </div>
    </footer>
  );
}
