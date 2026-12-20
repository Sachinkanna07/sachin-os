"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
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
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 print:hidden">
      <div
        className={`relative mx-auto max-w-6xl overflow-hidden rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-[#2B3D59] bg-[#080D18]/92 shadow-xl shadow-black/40 backdrop-blur-md"
            : "border-[#1F2D42]/90 bg-[#080D18]/80 backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-5">
          {/* Custom Animated Engineering Monogram + Brand */}
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              data-cursor="HOME"
              className="group inline-flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-[#F8FAFC]"
            >
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#263449] bg-[#0C1424] text-[#67E8F9] transition-colors group-hover:border-[#67E8F9]/60">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="3.5"
                    y="3.5"
                    width="17"
                    height="17"
                    rx="4"
                    stroke="currentColor"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M8.5 9.5L11.5 12L8.5 14.5M12.5 14.5H15.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="truncate">{profile.brand}</span>
            </Link>

            <span className="hidden items-center gap-2 rounded-full border border-[#1F2D42] bg-[#0C1424]/90 px-2.5 py-1 font-mono text-[10px] text-[#9AA9BD] xl:inline-flex">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="beacon-ring absolute inset-0 rounded-full bg-[#4ADE80]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              </span>
              <span>{profile.statusIndicator.label}</span>
            </span>
          </div>

          {/* Floating Desktop Navigation with Animated Sliding Pill */}
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors lg:px-3 ${
                    active
                      ? "text-[#67E8F9]"
                      : "text-[#9AA9BD] hover:text-[#F8FAFC]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#2B3D59] bg-[#101B2E]"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Command Palette & Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <CommandPalette />
            <button
              type="button"
              onClick={() => setOpenPath(open ? null : pathname)}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#263449] bg-[#101B2E] p-2 text-[#F8FAFC] md:hidden"
              aria-expanded={open}
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Continuous Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          className="h-[1.5px] w-full origin-left bg-gradient-to-r from-[#67E8F9] via-[#A78BFA] to-[#4ADE80]"
          style={{ scaleX: smoothProgress }}
        />

        {/* Animated Mobile Navigation Drawer */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#1F2D42] bg-[#060A13]/95 md:hidden"
            >
              <div className="px-4 py-4">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-[#9AA9BD]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                  <span>{profile.statusIndicator.label}</span>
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
                        onClick={() => setOpenPath(null)}
                        className={`rounded-lg border px-3 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                          active
                            ? "border-[#67E8F9]/60 bg-[#101B2E] text-[#67E8F9]"
                            : "border-[#1F2D42] bg-[#0C1424] text-[#CBD5E1]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
