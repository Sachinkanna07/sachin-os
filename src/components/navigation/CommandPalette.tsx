"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { m } from "motion/react";
import {
  useFinePointer,
  useSafeReducedMotion,
} from "@/components/motion/MotionPrimitives";
import {
  TextMorph,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  href: string;
}

const STATIC_ITEMS: CommandItem[] = [
  { id: "r-home", group: "Navigation", label: "Home", hint: "/", href: "/" },
  {
    id: "r-projects",
    group: "Navigation",
    label: "Projects & Case Studies (All 11)",
    hint: "/projects",
    href: "/projects",
  },
  {
    id: "r-systems",
    group: "Navigation",
    label: "Systems & Interactive Labs",
    hint: "/systems",
    href: "/systems",
  },
  {
    id: "r-about",
    group: "Navigation",
    label: "About & Education",
    hint: "/about",
    href: "/about",
  },
  {
    id: "r-exp",
    group: "Navigation",
    label: "Experience & Timeline",
    hint: "/experience",
    href: "/experience",
  },
  {
    id: "r-cred",
    group: "Navigation",
    label: "Credentials & Patent",
    hint: "/credentials",
    href: "/credentials",
  },
  {
    id: "r-journal",
    group: "Navigation",
    label: "Engineering Journal",
    hint: "/journal",
    href: "/journal",
  },
  {
    id: "r-resume",
    group: "Navigation",
    label: "HTML & PDF Resume Studio",
    hint: "/resume",
    href: "/resume",
  },
  {
    id: "r-contact",
    group: "Navigation",
    label: "Contact",
    hint: "/contact",
    href: "/contact",
  },
  {
    id: "lab-ctx",
    group: "Interactive Labs",
    label: "ContextOS Retrieval Lab",
    hint: "/systems#contextos-lab",
    href: "/systems#contextos-lab",
  },
  {
    id: "lab-as",
    group: "Interactive Labs",
    label: "AgentShield Policy Lab",
    hint: "/systems#agentshield-lab",
    href: "/systems#agentshield-lab",
  },
  {
    id: "lab-kish",
    group: "Interactive Labs",
    label: "KISH Bilingual Tamil/English Lab",
    hint: "/systems#kish-lab",
    href: "/systems#kish-lab",
  },
  {
    id: "lab-gg",
    group: "Interactive Labs",
    label: "Giggle Gallery Marketplace Demo",
    hint: "/systems#giggle-gallery-lab",
    href: "/systems#giggle-gallery-lab",
  },
  {
    id: "lab-civ",
    group: "Interactive Labs",
    label: "Civora Campus Walkthrough",
    hint: "/systems#civora-lab",
    href: "/systems#civora-lab",
  },
  {
    id: "mr-json",
    group: "Machine-Readable",
    label: "profile.json",
    hint: "/profile.json",
    href: "/profile.json",
  },
  {
    id: "mr-llms",
    group: "Machine-Readable",
    label: "llms.txt",
    hint: "/llms.txt",
    href: "/llms.txt",
  },
];

export function CommandPalette() {
  const router = useRouter();
  const finePointer = useFinePointer();
  const prefersReduced = useSafeReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [dynamicItems, setDynamicItems] = useState<CommandItem[] | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [restoreOnClose, setRestoreOnClose] = useState(false);
  const listboxId = useId();

  const loadDynamicDataset = useCallback(() => {
    if (dynamicItems !== null) return;
    void Promise.all([
      import("@/data/projects"),
      import("@/data/journal"),
    ]).then(([projMod, journalMod]) => {
      const projectItems: CommandItem[] = projMod.projects.map((p) => ({
        id: `p-${p.slug}`,
        group: p.isFlagship ? "Flagship Work" : "Engineering Archive",
        label: `${p.index} — ${p.name}`,
        hint: p.stack.slice(0, 3).join(" · "),
        href: `/projects/${p.slug}`,
      }));
      const articleItems: CommandItem[] = journalMod.journalArticles
        .filter((a) => a.status === "published")
        .map((a) => ({
          id: `j-${a.slug}`,
          group: "Journal Articles",
          label: a.title,
          hint: a.date,
          href: `/journal/${a.slug}`,
        }));
      setDynamicItems([...projectItems, ...articleItems]);
    });
  }, [dynamicItems]);

  useEffect(() => {
    if (open && dynamicItems === null) {
      loadDynamicDataset();
    }
  }, [open, dynamicItems, loadDynamicDataset]);

  useEffect(() => {
    if (!open && restoreOnClose) {
      const target = triggerRef.current;
      const frame = window.requestAnimationFrame(() => {
        setRestoreOnClose(false);
        target?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [open, restoreOnClose]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const openModal = useCallback(() => {
    loadDynamicDataset();
    setActiveIndex(0);
    setRestoreOnClose(true);
    setOpen(true);
  }, [loadDynamicDataset]);

  const closeModal = () => {
    setOpen(false);
  };

  const allItems = useMemo<CommandItem[]>(() => {
    if (!open && dynamicItems === null) return STATIC_ITEMS;
    return dynamicItems ? [...STATIC_ITEMS, ...dynamicItems] : STATIC_ITEMS;
  }, [open, dynamicItems]);

  const filtered = useMemo(() => {
    if (!open) return [];
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 14);
    return allItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [open, allItems, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);
  const activeItem = filtered[safeActiveIndex];

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    optionRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, safeActiveIndex, filtered.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          closeModal();
        } else {
          openModal();
        }
      } else if (e.key === "/" && !isInput && !open) {
        e.preventDefault();
        openModal();
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, openModal]);

  const navigate = (href: string) => {
    setRestoreOnClose(false);
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    router.push(href);
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'input, button, [href], [tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (el) => !el.hasAttribute("disabled") && el.offsetParent !== null
    );
    if (focusables.length === 0) {
      e.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const activeEl = document.activeElement as HTMLElement | null;
    if (!activeEl || !dialogRef.current.contains(activeEl)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
      return;
    }
    if (e.shiftKey && activeEl === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && activeEl === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const activeOptionId = activeItem ? `${listboxId}-${activeItem.id}` : undefined;
  const matchCountLabel = `${String(filtered.length).padStart(2, "0")} ${
    filtered.length === 1 ? "MATCH" : "MATCHES"
  }`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openModal}
        onPointerEnter={loadDynamicDataset}
        onFocus={loadDynamicDataset}
        aria-keyshortcuts="Meta+k Control+k"
        title={
          finePointer
            ? "Search portfolio — open command palette (Ctrl+K or Cmd+K)"
            : "Search portfolio navigation"
        }
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded border border-[#CBD2DF] bg-[#F3F5F8] px-2.5 font-mono text-[11px] font-medium text-[#0F141C] transition-colors duration-150 hover:border-[#0F141C] hover:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] lg:min-h-[36px] lg:min-w-0"
      >
        <Search className="h-3.5 w-3.5 text-[#0035C5]" aria-hidden="true" />
        <span>Search</span>
        <span className="sr-only"> portfolio</span>
        <kbd
          aria-hidden="true"
          className="hidden rounded border border-[#CBD2DF] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[9.5px] leading-none text-[#46505E] pointer-fine:lg:inline"
        >
          ⌘K
        </kbd>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick site navigation"
            className="fixed inset-0 z-[100] flex items-start justify-center bg-[#0F141C]/45 px-4 pt-14 backdrop-blur-[2px] sm:pt-24"
            onClick={closeModal}
          >
            <m.div
              ref={dialogRef}
              onKeyDown={handleDialogKeyDown}
              initial={prefersReduced ? false : { opacity: 0.78, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full max-w-[640px] overflow-hidden rounded border border-[#0F141C] bg-[#FFFFFF] shadow-[0_0_0_1px_rgba(15,20,28,0.12)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Bar + Match Counter */}
              <div className="flex items-center gap-2.5 border-b border-[#CBD2DF] px-4 py-3">
                <Search
                  className="h-4 w-4 shrink-0 text-[#0047FF]"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded={open}
                  aria-controls={listboxId}
                  aria-activedescendant={activeOptionId}
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setActiveIndex((i) =>
                        filtered.length ? (i + 1) % filtered.length : 0
                      );
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setActiveIndex((i) =>
                        filtered.length
                          ? (i - 1 + filtered.length) % filtered.length
                          : 0
                      );
                    } else if (e.key === "Enter" && activeItem) {
                      e.preventDefault();
                      navigate(activeItem.href);
                    }
                  }}
                  placeholder="Jump to routes, 11 projects, 5 labs, or journal notes..."
                  aria-label="Filter navigation targets"
                  className="w-full rounded bg-transparent px-1 py-0.5 font-sans text-sm text-[#0F141C] placeholder:text-[#46505E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]"
                />
                <span className="hidden shrink-0 rounded border border-[#CBD2DF] bg-[#E8ECF2] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0035C5] sm:inline-block">
                  <TextMorph text={matchCountLabel} />
                </span>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close command palette"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded border border-transparent text-[#46505E] transition-colors duration-150 hover:border-[#CBD2DF] hover:text-[#0F141C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Polite live announcement for active option & result count */}
              <div className="sr-only" aria-live="polite" aria-atomic="true">
                {activeItem
                  ? `${matchCountLabel}. Active: ${activeItem.group} — ${activeItem.label}`
                  : "00 MATCHES. No matching route, project, or lab found."}
              </div>

              {/* Scrollable bounded listbox */}
              <div
                id={listboxId}
                role="listbox"
                aria-label="Navigation targets"
                className="max-h-72 overflow-y-auto overscroll-contain p-1.5"
              >
                {filtered.length === 0 ? (
                  <p className="px-3 py-8 text-center font-mono text-xs text-[#46505E]">
                    No matching route, project, or lab found.
                  </p>
                ) : (
                  filtered.map((item, idx) => {
                    const isHighlighted = idx === safeActiveIndex;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          optionRefs.current[idx] = el;
                        }}
                        id={`${listboxId}-${item.id}`}
                        role="option"
                        aria-selected={isHighlighted}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => navigate(item.href)}
                        className={`flex w-full items-center justify-between gap-3 rounded border-l-2 px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0047FF] ${
                          isHighlighted
                            ? "border-[#0047FF] bg-[#E8ECF2]"
                            : "border-transparent hover:bg-[#F3F5F8]"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0035C5]">
                            {item.group}
                          </span>
                          <span className="block truncate text-sm font-medium text-[#0F141C]">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#46505E]">
                          <span className="hidden sm:inline">{item.hint}</span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform ${
                              isHighlighted
                                ? "translate-x-0.5 text-[#0047FF]"
                                : "text-[#46505E]"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer Legend */}
              <div className="flex items-center justify-between border-t border-[#CBD2DF] bg-[#F3F5F8] px-4 py-2 font-mono text-[10px] text-[#46505E]">
                <span>↑↓ navigate · ↵ open · tab cycle · esc close</span>
                <span className="flex items-center gap-2 uppercase tracking-[0.12em]">
                  <span className="sm:hidden">{matchCountLabel} ·</span>
                  <TextScramble
                    text="INDEX // 001"
                    trigger="mount"
                    durationMs={220}
                  />
                </span>
              </div>
            </m.div>
          </div>,
          document.body
        )}
    </>
  );
}
