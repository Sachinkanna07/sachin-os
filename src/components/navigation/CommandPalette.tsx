"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "@/data/projects";
import { journalArticles } from "@/data/journal";
import { useFinePointer } from "@/components/motion/MotionPrimitives";
import { TextMorph, TextScramble } from "@/components/motion/TypographyPrimitives";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  href: string;
}

const STATIC_ITEMS: CommandItem[] = [
  { id: "r-home", group: "Navigation", label: "Home", hint: "/", href: "/" },
  { id: "r-projects", group: "Navigation", label: "Work & Project Explorer (All 11)", hint: "/projects", href: "/projects" },
  { id: "r-systems", group: "Navigation", label: "Systems & Interactive Labs", hint: "/systems", href: "/systems" },
  { id: "r-about", group: "Navigation", label: "About & Education", hint: "/about", href: "/about" },
  { id: "r-exp", group: "Navigation", label: "Experience & Timeline", hint: "/experience", href: "/experience" },
  { id: "r-cred", group: "Navigation", label: "Credentials & Patent", hint: "/credentials", href: "/credentials" },
  { id: "r-journal", group: "Navigation", label: "Engineering Journal", hint: "/journal", href: "/journal" },
  { id: "r-resume", group: "Navigation", label: "HTML & PDF Résumé Studio", hint: "/resume", href: "/resume" },
  { id: "r-contact", group: "Navigation", label: "Contact", hint: "/contact", href: "/contact" },
  { id: "lab-ctx", group: "Interactive Labs", label: "ContextOS Retrieval Lab", hint: "/systems#contextos-lab", href: "/systems#contextos-lab" },
  { id: "lab-as", group: "Interactive Labs", label: "AgentShield Policy Lab", hint: "/systems#agentshield-lab", href: "/systems#agentshield-lab" },
  { id: "lab-kish", group: "Interactive Labs", label: "KISH Bilingual Tamil/English Lab", hint: "/systems#kish-lab", href: "/systems#kish-lab" },
  { id: "lab-gg", group: "Interactive Labs", label: "Giggle Gallery Marketplace Demo", hint: "/systems#giggle-gallery-lab", href: "/systems#giggle-gallery-lab" },
  { id: "lab-civ", group: "Interactive Labs", label: "Civora Campus Walkthrough", hint: "/systems#civora-lab", href: "/systems#civora-lab" },
  { id: "mr-json", group: "Machine-Readable", label: "profile.json", hint: "/profile.json", href: "/profile.json" },
  { id: "mr-llms", group: "Machine-Readable", label: "llms.txt", hint: "/llms.txt", href: "/llms.txt" },
];

export function CommandPalette() {
  const router = useRouter();
  const finePointer = useFinePointer();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [restoreOnClose, setRestoreOnClose] = useState(false);
  const listboxId = useId();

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

  const openModal = () => {
    setActiveIndex(0);
    setRestoreOnClose(true);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
  };

  const allItems = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `p-${p.slug}`,
      group: p.isFlagship ? "Flagship Work" : "Engineering Archive",
      label: `${p.index} — ${p.name}`,
      hint: p.stack.slice(0, 3).join(" · "),
      href: `/projects/${p.slug}`,
    }));
    const articleItems: CommandItem[] = journalArticles
      .filter((a) => a.status === "published")
      .map((a) => ({
        id: `j-${a.slug}`,
        group: "Journal Articles",
        label: a.title,
        hint: a.date,
        href: `/journal/${a.slug}`,
      }));
    return [...STATIC_ITEMS, ...projectItems, ...articleItems];
  }, []);

  const filtered = useMemo(() => {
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
  }, [allItems, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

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
        closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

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
    ).filter((el) => !el.hasAttribute("disabled"));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const activeOptionId = filtered[safeActiveIndex]
    ? `${listboxId}-${filtered[safeActiveIndex].id}`
    : undefined;
  const prefersReduced = useReducedMotion();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openModal}
        aria-keyshortcuts={finePointer ? "Control+k Meta+k" : undefined}
        title={
          finePointer
            ? "Search portfolio — open command palette (Ctrl+K or Cmd+K)"
            : "Search portfolio navigation"
        }
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#DAD6CC] bg-[#FAF8F4] px-2.5 font-mono text-[11px] text-[#595751] transition-colors duration-150 hover:border-[#141413] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] pointer-fine:md:min-h-[36px] pointer-fine:md:min-w-0"
      >
        <Search className="h-3.5 w-3.5 text-[#A82E12]" aria-hidden="true" />
        <span>Search</span>
        <kbd
          aria-hidden="true"
          className="hidden border border-[#DAD6CC] bg-[#EFECE3] px-1 py-0.5 font-mono text-[9.5px] leading-none text-[#595751] pointer-fine:lg:inline"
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
            className="fixed inset-0 z-[100] flex items-start justify-center bg-[#141413]/45 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
            onClick={closeModal}
          >
            <motion.div
              ref={dialogRef}
              onKeyDown={handleDialogKeyDown}
              initial={prefersReduced ? false : { opacity: 0.72, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full max-w-xl overflow-hidden border border-[#DAD6CC] bg-[#FAF8F4] shadow-[0_24px_64px_-16px_rgba(20,20,19,0.28)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2.5 border-b border-[#DAD6CC] px-4 py-3">
                <Search className="h-4 w-4 shrink-0 text-[#E84A27]" aria-hidden="true" />
                <input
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
                    } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
                      e.preventDefault();
                      navigate(filtered[safeActiveIndex].href);
                    }
                  }}
                  placeholder="Jump to routes, 11 projects, 5 labs, or journal notes..."
                  aria-label="Filter navigation targets"
                  className="w-full rounded-sm bg-transparent px-1 py-0.5 font-sans text-sm text-[#141413] placeholder:text-[#595751] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
                />
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close command palette"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-transparent text-[#595751] transition-colors duration-150 hover:border-[#DAD6CC] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div
                id={listboxId}
                role="listbox"
                aria-label="Navigation targets"
                className="max-h-80 overflow-y-auto p-1.5"
              >
                {filtered.length === 0 ? (
                  <p className="px-3 py-8 text-center font-mono text-xs text-[#5E5C57]">
                    No matching route, project, or lab found.
                  </p>
                ) : (
                  filtered.map((item, idx) => {
                    const isHighlighted = idx === safeActiveIndex;
                    return (
                      <button
                        key={item.id}
                        id={`${listboxId}-${item.id}`}
                        role="option"
                        aria-selected={isHighlighted}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => navigate(item.href)}
                        className={`flex w-full items-center justify-between gap-3 border-l-2 px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E84A27] ${
                          isHighlighted
                            ? "border-[#E84A27] bg-[#EFECE3]"
                            : "border-transparent hover:bg-[#EFECE3]/60"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A82E12]">
                            {item.group}
                          </span>
                          <span className="block truncate text-sm font-medium text-[#141413]">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#595751]">
                          <span className="hidden sm:inline">{item.hint}</span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform ${
                              isHighlighted
                                ? "translate-x-0.5 text-[#E84A27]"
                                : "text-[#595751]"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[#DAD6CC] bg-[#EFECE3]/70 px-4 py-2 font-mono text-[10px] text-[#5E5C57]">
                <span>↑↓ navigate · ↵ open · esc close</span>
                <span className="flex items-center gap-2 uppercase tracking-[0.12em]">
                  <TextMorph
                    text={`${filtered.length} target${filtered.length === 1 ? "" : "s"}`}
                  />
                  <span aria-hidden="true">·</span>
                  <TextScramble text="Index / 001" trigger="mount" durationMs={260} />
                </span>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </>
  );
}
