"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { CommandPalette } from "@/components/navigation/CommandPalette";

const primaryNavItems = [
  { label: "WORK", href: "/projects" },
  { label: "SYSTEMS", href: "/systems" },
  { label: "ABOUT", href: "/about" },
  { label: "JOURNAL", href: "/journal" },
  { label: "CONTACT", href: "/contact" },
];

const mobileNavItems = [
  { label: "WORK", href: "/projects", index: "01" },
  { label: "SYSTEMS", href: "/systems", index: "02" },
  { label: "ABOUT", href: "/about", index: "03" },
  { label: "EXPERIENCE", href: "/experience", index: "04" },
  { label: "CREDENTIALS", href: "/credentials", index: "05" },
  { label: "JOURNAL", href: "/journal", index: "06" },
  { label: "RÉSUMÉ", href: "/resume", index: "07" },
  { label: "CONTACT", href: "/contact", index: "08" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-2.5 sm:px-6 print:hidden">
      <div
        className={`relative mx-auto max-w-6xl border bg-[#F6F3EC]/90 backdrop-blur-md transition-colors duration-200 ${
          scrolled
            ? "border-[#C4BEB2] shadow-[0_8px_28px_-18px_rgba(20,20,19,0.22)]"
            : "border-[#DAD6CC]"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-5">
          {/* Atelier Brand Wordmark + Vermilion Geometric Mark */}
          <Link
            href="/"
            data-cursor="HOME"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141413] sm:text-[13px]"
          >
            <svg
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:rotate-90"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                stroke="#141413"
                strokeWidth="1.5"
              />
              <path
                d="M12 2V22M2 12H22"
                stroke="#DAD6CC"
                strokeWidth="1"
              />
              <rect x="13" y="5" width="6" height="6" fill="#E84A27" />
              <rect x="5" y="13" width="6" height="6" fill="#141413" />
            </svg>
            <span className="whitespace-nowrap">{profile.brand}</span>
          </Link>

          {/* Primary Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 md:flex lg:gap-2"
            aria-label="Primary"
          >
            {primaryNavItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex min-h-[40px] items-center whitespace-nowrap px-2.5 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors lg:px-3 ${
                    active
                      ? "text-[#141413]"
                      : "text-[#5E5C57] hover:text-[#141413]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute bottom-1.5 left-2.5 right-2.5 h-[2px] bg-[#E84A27] lg:left-3 lg:right-3"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Utility Controls: Cmd+K Search + Résumé + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <CommandPalette />

            <Link
              href="/resume"
              data-cursor="CV"
              className={`hidden min-h-[34px] items-center gap-1 whitespace-nowrap border px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors md:inline-flex ${
                pathname === "/resume"
                  ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                  : "border-[#141413] bg-transparent text-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4]"
              }`}
            >
              <span>Résumé</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpenPath(open ? null : pathname)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#DAD6CC] bg-[#FAF8F4] text-[#141413] transition-colors hover:border-[#141413] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Menu Drawer */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#DAD6CC] bg-[#FAF8F4] md:hidden"
            >
              <nav
                className="grid grid-cols-1 divide-y divide-[#DAD6CC]"
                aria-label="Mobile Primary"
              >
                {mobileNavItems.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenPath(null)}
                      className={`flex min-h-[48px] items-center justify-between px-4 font-mono text-xs tracking-[0.14em] transition-colors ${
                        active
                          ? "bg-[#EFECE3] font-semibold text-[#141413]"
                          : "text-[#5E5C57] hover:bg-[#EFECE3]/60 hover:text-[#141413]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={
                            active ? "text-[#C93818]" : "text-[#77756F]"
                          }
                        >
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {active ? (
                        <span
                          className="h-1.5 w-1.5 bg-[#E84A27]"
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#77756F]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
