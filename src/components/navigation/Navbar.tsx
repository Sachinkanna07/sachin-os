"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import { profile } from "@/data/profile";
import { CommandPalette } from "@/components/navigation/CommandPalette";

const navItems = [
  { label: "Projects", href: "/projects" },
  { label: "Labs", href: "/systems" },
  { label: "Experience", href: "/experience" },
  { label: "Journal", href: "/journal" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

const mobileExtraItems = [
  { label: "About", href: "/about" },
  { label: "Credentials", href: "/credentials" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#263449]/90 bg-[#080D18]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3.5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-[#F8FAFC]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#263449] bg-[#121D2E] text-[#67E8F9] transition-colors group-hover:border-[#67E8F9]/60">
              <Terminal className="h-4 w-4" />
            </span>
            <span>{profile.brand}</span>
          </Link>

          <span className="hidden items-center gap-2 rounded-full border border-[#263449] bg-[#0E1625] px-2.5 py-1 font-mono text-[11px] text-[#9AA9BD] xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            {profile.statusIndicator.label}
          </span>
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors lg:px-3 ${
                  active
                    ? "border border-[#263449] bg-[#121D2E] text-[#67E8F9]"
                    : "text-[#9AA9BD] hover:bg-[#0E1625] hover:text-[#F8FAFC]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CommandPalette />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#263449] bg-[#121D2E] p-2 text-[#F8FAFC] md:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#263449] bg-[#080D18] px-4 py-3 md:hidden">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-[#9AA9BD]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            {profile.statusIndicator.label}
          </div>
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Primary">
            {[...navItems, ...mobileExtraItems].map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md border px-3 py-2.5 font-mono text-xs uppercase tracking-wider ${
                    active
                      ? "border-[#67E8F9]/50 bg-[#121D2E] text-[#67E8F9]"
                      : "border-[#263449] bg-[#0E1625] text-[#9AA9BD]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
