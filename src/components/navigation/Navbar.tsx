"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { CommandPalette } from "@/components/navigation/CommandPalette";
import {
  TextMorph,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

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

const scrollSpySections = [
  { id: "hero", selector: "#hero, main > div > section:first-of-type", label: "01 HERO" },
  { id: "flagships", selector: "#flagship-showcases", label: "02 FLAGSHIPS" },
  { id: "atelier", selector: "#atelier-lab", label: "03 ATELIER" },
  {
    id: "archive",
    selector: 'section[aria-labelledby="engineering-archive-heading"]',
    label: "04 ARCHIVE",
  },
  {
    id: "journey",
    selector: 'section[aria-labelledby="journey-heading"]',
    label: "05 JOURNEY",
  },
  { id: "contact", selector: "#contact-spread", label: "06 CONTACT" },
] as const;

type ScrollSpyId = (typeof scrollSpySections)[number]["id"];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<ScrollSpyId>("hero");
  const open = openPath === pathname;
  const isHome = pathname === "/";
  const activeSection =
    scrollSpySections.find((section) => section.id === activeSectionId) ??
    scrollSpySections[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") return;

    const observed: Array<{ id: ScrollSpyId; el: Element }> = [];
    const visibleIds = new Set<ScrollSpyId>();
    let contactInView = false;

    for (const section of scrollSpySections) {
      const el = document.querySelector(section.selector);
      if (el) {
        observed.push({ id: section.id, el });
      }
    }

    if (observed.length === 0) return;

    const idByElement = new Map<Element, ScrollSpyId>();
    const bindObservers = () => {
      observed.length = 0;
      idByElement.clear();
      for (const section of scrollSpySections) {
        const el = document.querySelector(section.selector);
        if (el) {
          observed.push({ id: section.id, el });
          idByElement.set(el, section.id);
        }
      }
    };

    bindObservers();

    const resolveActive = () => {
      if (contactInView) {
        setActiveSectionId("contact");
        return;
      }
      for (let i = scrollSpySections.length - 1; i >= 0; i -= 1) {
        const candidate = scrollSpySections[i].id;
        if (visibleIds.has(candidate)) {
          setActiveSectionId(candidate);
          return;
        }
      }
    };

    const bandObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = idByElement.get(entry.target);
          if (!id) continue;
          if (entry.isIntersecting) {
            visibleIds.add(id);
          } else {
            visibleIds.delete(id);
          }
        }
        resolveActive();
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: 0 }
    );

    let contactObserver: IntersectionObserver | null = null;
    const attachAll = () => {
      bandObserver.disconnect();
      contactObserver?.disconnect();
      visibleIds.clear();
      contactInView = false;
      bindObservers();
      for (const { id, el } of observed) {
        if (id !== "contact") {
          bandObserver.observe(el);
        }
      }
      const contactEl = observed.find((entry) => entry.id === "contact")?.el;
      if (contactEl) {
        contactObserver = new IntersectionObserver(
          (entries) => {
            contactInView = entries.some((entry) => entry.isIntersecting);
            if (contactInView) {
              visibleIds.add("contact");
            } else {
              visibleIds.delete("contact");
            }
            resolveActive();
          },
          { threshold: 0.2 }
        );
        contactObserver.observe(contactEl);
      }
    };

    attachAll();

    // Re-bind whenever ViewportDefer swaps SSR fallbacks for live sections on /
    let mutationRaf = 0;
    const mainEl = document.querySelector("main");
    const mo =
      mainEl && typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            if (mutationRaf) return;
            mutationRaf = window.requestAnimationFrame(() => {
              mutationRaf = 0;
              attachAll();
            });
          })
        : null;
    if (mainEl && mo) {
      mo.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      if (mutationRaf) window.cancelAnimationFrame(mutationRaf);
      mo?.disconnect();
      bandObserver.disconnect();
      contactObserver?.disconnect();
    };
  }, [isHome]);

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
        {/* Subtle route-change transition pulse along the bottom hairline */}
        <motion.div
          key={pathname}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0.5 }}
          animate={{ scaleX: 1, opacity: [0.5, 1, 0] }}
          transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#E84A27] motion-reduce:hidden"
        />

        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-5">
          {/* Atelier Brand Wordmark + Vermilion Geometric Mark + Home Scroll-Spy Pill */}
          <div className="flex min-w-0 shrink-0 items-center gap-2.5 lg:gap-3">
            <motion.div
              key={pathname}
              animate={{ opacity: [0.5, 1] }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="shrink-0"
            >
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
                <TextScramble
                  text={profile.brand}
                  trigger="hover"
                  durationMs={260}
                  className="whitespace-nowrap"
                />
              </Link>
            </motion.div>

            {isHome && (
              <div
                aria-label={`Active section: ${activeSection.label}`}
                className="hidden min-w-[118px] items-center gap-1.5 border border-[#DAD6CC] bg-[#EFECE3]/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5E5C57] lg:inline-flex"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 bg-[#E84A27]"
                  aria-hidden="true"
                />
                <span className="relative block h-3.5 overflow-hidden">
                  <TextMorph
                    text={activeSection.label}
                    className="whitespace-nowrap leading-[14px] text-[#141413]"
                  />
                </span>
              </div>
            )}
          </div>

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
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex min-h-[40px] items-center whitespace-nowrap px-2.5 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors duration-150 lg:px-3 ${
                    active
                      ? "text-[#141413]"
                      : "text-[#5E5C57] hover:text-[#141413]"
                  }`}
                >
                  <VariableText active={active}>{item.label}</VariableText>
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
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="overflow-hidden border-t border-[#DAD6CC] bg-[#FAF8F4] md:hidden"
            >
              {isHome && (
                <div className="flex items-center justify-between border-b border-[#DAD6CC] bg-[#EFECE3]/70 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5C57]">
                  <span>CURRENT SECTION</span>
                  <span className="inline-flex items-center gap-1.5 text-[#141413]">
                    <span
                      className="h-1.5 w-1.5 shrink-0 bg-[#E84A27]"
                      aria-hidden="true"
                    />
                    {activeSection.label}
                  </span>
                </div>
              )}

              <nav
                className="grid grid-cols-1 divide-y divide-[#DAD6CC]"
                aria-label="Mobile Primary"
              >
                {mobileNavItems.map((item, idx) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{
                        duration: 0.2,
                        delay: idx * 0.03,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <Link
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
                              active ? "text-[#A82E12]" : "text-[#595751]"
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
                            className="h-3.5 w-3.5 text-[#595751]"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.div>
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
