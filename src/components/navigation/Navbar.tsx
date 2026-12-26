"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { CommandPalette } from "@/components/navigation/CommandPalette";
import {
  TextMorph,
  TextScramble,
  VariableText,
} from "@/components/motion/TypographyPrimitives";
import { useSafeReducedMotion } from "@/components/motion/MotionPrimitives";

const SWISS_EASE = [0.22, 1, 0.36, 1] as const;

const NAV_ITEMS = [
  { label: "Projects", href: "/projects", index: "01" },
  { label: "Systems", href: "/systems", index: "02" },
  { label: "About", href: "/about", index: "03" },
  { label: "Experience", href: "/experience", index: "04" },
  { label: "Credentials", href: "/credentials", index: "05" },
  { label: "Journal", href: "/journal", index: "06" },
  { label: "Resume", href: "/resume", index: "07" },
  { label: "Contact", href: "/contact", index: "08" },
] as const;

const scrollSpySections = [
  {
    id: "hero",
    selector: "#hero, main > div > section:first-of-type",
    label: "01 // HERO",
  },
  {
    id: "flagship",
    selector: "#flagship, #flagship-showcases",
    label: "02 // FLAGSHIPS",
  },
  {
    id: "systems",
    selector: "#systems-preview, #atelier-lab",
    label: "03 // SYSTEMS",
  },
  {
    id: "archive",
    selector: '#archive, section[aria-labelledby="engineering-archive-heading"]',
    label: "04 // ARCHIVE",
  },
  {
    id: "proof",
    selector: '#proof, #credentials-proof, section[aria-labelledby="journey-heading"]',
    label: "05 // PROOF",
  },
  {
    id: "writing",
    selector: '#writing, section[aria-labelledby="writing-heading"]',
    label: "06 // WRITING",
  },
  {
    id: "contact",
    selector: "#contact-cta, #contact-spread",
    label: "07 // CONTACT",
  },
] as const;

type ScrollSpyId = (typeof scrollSpySections)[number]["id"];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useSafeReducedMotion();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<ScrollSpyId>("hero");
  const open = openPath === pathname;
  const isHome = pathname === "/";
  const activeSection =
    scrollSpySections.find((section) => section.id === activeSectionId) ??
    scrollSpySections[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") return;

    const observed: Array<{ id: ScrollSpyId; el: Element }> = [];
    const visibleIds = new Set<ScrollSpyId>();
    let contactInView = false;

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
      if (window.scrollY < 140) {
        setActiveSectionId("hero");
        return;
      }

      // Geometric resolution across vertical scroll positions handles bidirectional scrolling
      // reliably across desktop pinned stages and mobile stacked cards (Audit #05).
      const focusLine = window.innerHeight * 0.34;
      let geometricMatch: ScrollSpyId | null = null;
      for (const { id, el } of observed) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom > 64) {
          geometricMatch = id;
        }
      }
      if (geometricMatch) {
        setActiveSectionId(geometricMatch);
        return;
      }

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
      setActiveSectionId("hero");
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

    let scrollRaf = 0;
    const onScrollSync = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        resolveActive();
      });
    };
    window.addEventListener("scroll", onScrollSync, { passive: true });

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
      resolveActive();
    };

    attachAll();

    // Reset and re-bind cleanly on breakpoint / viewport size changes (Audit #05)
    let resizeRaf = 0;
    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        attachAll();
      });
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Re-bind only when ViewportDefer mounts/swaps structural sections on / (ignore text/leaf updates)
    let mutationRaf = 0;
    const mainEl = document.querySelector("main");
    const hasStructuralMutation = (records: MutationRecord[]) =>
      records.some((record) =>
        Array.from(record.addedNodes).some(
          (node) =>
            node instanceof Element &&
            (node.tagName === "SECTION" ||
              node.hasAttribute("id") ||
              Boolean(node.querySelector("section[id], #contact-spread, #atelier-lab")))
        )
      );
    const mo =
      mainEl && typeof MutationObserver !== "undefined"
        ? new MutationObserver((records) => {
            if (!hasStructuralMutation(records)) return;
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
      window.removeEventListener("scroll", onScrollSync);
      window.removeEventListener("resize", onResize);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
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
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpenPath(null)}
          className="fixed inset-0 z-40 bg-[#0F141C]/25 backdrop-blur-[1px] lg:hidden print:hidden"
        />
      )}

      <header
        className={`sticky top-0 z-50 border-b bg-[#FFFFFF]/95 backdrop-blur-sm transition-colors duration-150 print:hidden ${
          scrolled ? "border-[#0F141C]/25" : "border-[#CBD2DF]"
        }`}
      >
        <div className="relative mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 md:px-6 lg:h-16 lg:px-8">
          {/* Left: Wordmark + Swiss Geometric Mark + Live Section-Spy Pill */}
          <div className="flex min-w-0 shrink-0 items-center gap-2.5 lg:gap-3">
            <Link
              href="/"
              data-cursor="HOME"
              onClick={() => setOpenPath(null)}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F141C] sm:text-[13px]"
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
                  rx="2"
                  stroke="#0F141C"
                  strokeWidth="1.6"
                />
                <path
                  d="M12 2V22M2 12H22"
                  stroke="#CBD2DF"
                  strokeWidth="1"
                />
                <rect x="13" y="5" width="6" height="6" fill="#0047FF" />
                <rect x="5" y="13" width="6" height="6" fill="#0F141C" />
                <circle cx="8" cy="8" r="2" fill="#C8320F" />
              </svg>
              <TextScramble
                text={profile.brand}
                trigger="hover"
                durationMs={200}
                className="whitespace-nowrap"
              />
            </Link>

            {isHome && (
              <div className="hidden min-w-[132px] items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#E8ECF2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F141C] xl:inline-flex">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8320F]"
                  aria-hidden="true"
                />
                <span className="sr-only">Active section: </span>
                <span className="relative block h-3.5 overflow-hidden">
                  <TextMorph
                    text={activeSection.label}
                    className="whitespace-nowrap leading-[14px] text-[#0F141C]"
                  />
                </span>
              </div>
            )}
          </div>

          {/* Center: Desktop 8-Route Navigation */}
          <nav
            className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex min-h-[40px] items-center whitespace-nowrap px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150 xl:px-3 ${
                    active
                      ? "text-[#0035C5]"
                      : "text-[#46505E] hover:text-[#0F141C]"
                  }`}
                >
                  <VariableText active={active}>{item.label}</VariableText>
                  {active && (
                    <m.span
                      initial={prefersReduced ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: prefersReduced ? 0 : 0.2, ease: SWISS_EASE }}
                      className="absolute bottom-1 left-2.5 right-2.5 h-[2px] origin-left bg-[#0047FF] xl:left-3 xl:right-3"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Command Palette Search + Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <CommandPalette />

            <button
              type="button"
              onClick={() => setOpenPath(open ? null : pathname)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-[#CBD2DF] bg-[#F3F5F8] text-[#0F141C] transition-colors hover:border-[#0F141C] hover:bg-[#FFFFFF] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Audit #09: Accessible Mobile/Tablet Drawer capped at calc(100dvh - 56px) for 667x375 landscape */}
        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id="mobile-nav-drawer"
              initial={prefersReduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.2, ease: SWISS_EASE }}
              className="max-h-[calc(100dvh-56px)] overflow-y-auto overscroll-contain border-t border-[#CBD2DF] bg-[#FFFFFF] lg:hidden"
            >
              {isHome && (
                <div className="flex items-center justify-between border-b border-[#CBD2DF] bg-[#E8ECF2] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
                  <span>CURRENT SECTION</span>
                  <span className="inline-flex items-center gap-1.5 text-[#0F141C]">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8320F]"
                      aria-hidden="true"
                    />
                    {activeSection.label}
                  </span>
                </div>
              )}

              <nav
                className="grid grid-cols-1 divide-y divide-[#CBD2DF]"
                aria-label="Mobile Primary"
              >
                {NAV_ITEMS.map((item) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenPath(null)}
                      className={`flex min-h-[48px] items-center justify-between px-4 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? "bg-[#E8ECF2] font-semibold text-[#0035C5]"
                          : "text-[#46505E] hover:bg-[#F3F5F8] hover:text-[#0F141C]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={
                            active ? "text-[#0035C5]" : "text-[#46505E]"
                          }
                        >
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {active ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#0047FF]"
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#46505E]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
