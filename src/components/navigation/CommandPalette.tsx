"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, Command, Search, X } from "lucide-react";
import { projects } from "@/data/projects";
import { journalArticles } from "@/data/journal";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  href: string;
}

const STATIC_ITEMS: CommandItem[] = [
  { id: "r-home", group: "Navigation", label: "Home", hint: "/", href: "/" },
  { id: "r-about", group: "Navigation", label: "About & Education", hint: "/about", href: "/about" },
  { id: "r-systems", group: "Navigation", label: "Engineering Playground & Systems", hint: "/systems", href: "/systems" },
  { id: "r-projects", group: "Navigation", label: "Project Explorer (All 11)", hint: "/projects", href: "/projects" },
  { id: "r-exp", group: "Navigation", label: "Experience & Timeline", hint: "/experience", href: "/experience" },
  { id: "r-cred", group: "Navigation", label: "Credentials & Patent", hint: "/credentials", href: "/credentials" },
  { id: "r-journal", group: "Navigation", label: "Engineering Journal", hint: "/journal", href: "/journal" },
  { id: "r-resume", group: "Navigation", label: "HTML & PDF Résumé Centre", hint: "/resume", href: "/resume" },
  { id: "r-contact", group: "Navigation", label: "Contact", hint: "/contact", href: "/contact" },
  { id: "lab-ctx", group: "Engineering Labs", label: "ContextOS Retrieval Lab", hint: "/systems#contextos-lab", href: "/systems#contextos-lab" },
  { id: "lab-as", group: "Engineering Labs", label: "AgentShield Policy Lab", hint: "/systems#agentshield-lab", href: "/systems#agentshield-lab" },
  { id: "lab-kish", group: "Engineering Labs", label: "KISH Bilingual Tamil/English Lab", hint: "/systems#kish-lab", href: "/systems#kish-lab" },
  { id: "lab-gg", group: "Engineering Labs", label: "Giggle Gallery Marketplace Demo", hint: "/systems#giggle-gallery-lab", href: "/systems#giggle-gallery-lab" },
  { id: "lab-civ", group: "Engineering Labs", label: "Civora Campus Walkthrough", hint: "/systems#civora-lab", href: "/systems#civora-lab" },
  { id: "mr-json", group: "Machine-Readable", label: "profile.json", hint: "/profile.json", href: "/profile.json" },
  { id: "mr-llms", group: "Machine-Readable", label: "llms.txt", hint: "/llms.txt", href: "/llms.txt" },
];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const allItems = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `p-${p.slug}`,
      group: p.isFlagship ? "Flagship Projects" : "Engineering Archive",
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
        setOpen((v) => !v);
      } else if (e.key === "/" && !isInput && !open) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command navigation palette (Ctrl+K)"
        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#263449] bg-[#0E1625] px-2.5 py-1 font-mono text-[11px] text-[#9AA9BD] transition-colors hover:border-[#67E8F9]/60 hover:text-[#F8FAFC]"
      >
        <Command className="h-3 w-3 text-[#67E8F9]" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="rounded border border-[#263449] bg-[#080D18] px-1 py-0.2 text-[10px] text-[#9AA9BD]">
          Ctrl+K
        </kbd>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick site navigation"
            className="fixed inset-0 z-[100] flex items-start justify-center bg-[#080D18]/80 px-4 pt-20 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#263449] bg-[#121D2E] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2.5 border-b border-[#263449] px-4 py-3">
                <Search className="h-4 w-4 text-[#67E8F9]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && filtered[0]) {
                      navigate(filtered[0].href);
                    }
                  }}
                  placeholder="Jump to routes, 11 projects, 5 labs, or journal notes..."
                  aria-label="Filter navigation targets"
                  className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="rounded p-1 text-[#9AA9BD] hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="px-3 py-6 text-center font-mono text-xs text-[#9AA9BD]">
                    No matching route, project, or lab found.
                  </p>
                ) : (
                  filtered.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.href)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#0E1625]"
                    >
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#67E8F9]">
                          {item.group}
                        </span>
                        <span className="block truncate text-sm font-medium text-[#F8FAFC]">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#9AA9BD]">
                        <span className="hidden sm:inline">{item.hint}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#67E8F9]" />
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
