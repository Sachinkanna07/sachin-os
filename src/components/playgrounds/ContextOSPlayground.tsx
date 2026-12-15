"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Cpu, Database, Plus, RotateCcw, Search, ShieldAlert } from "lucide-react";

interface SimMemory {
  id: string;
  slot: string;
  text: string;
  tokens: number;
  status: "ACTIVE" | "SUPERSEDED" | "QUARANTINED";
  source: string;
}

const INITIAL_MEMORIES: SimMemory[] = [
  {
    id: "m1",
    slot: "user.explanation_style",
    text: "User prefers concise technical explanations with concrete trade-offs.",
    tokens: 14,
    status: "ACTIVE",
    source: "cli:remember",
  },
  {
    id: "m2",
    slot: "project.contextos.storage",
    text: "ContextOS v0 prototype used JSON files before migrating to SQLite.",
    tokens: 14,
    status: "SUPERSEDED",
    source: "session:early",
  },
  {
    id: "m3",
    slot: "project.contextos.storage",
    text: "ContextOS persists durable memories and provenance events in SQLite Schema v7 (WAL mode).",
    tokens: 18,
    status: "ACTIVE",
    source: "docs:architecture",
  },
  {
    id: "m4",
    slot: "project.contextos.retrieval",
    text: "Hybrid retrieval merges BM25 lexical scores and dense vector similarity via Reciprocal Rank Fusion (RRF).",
    tokens: 20,
    status: "ACTIVE",
    source: "docs:retrieval",
  },
  {
    id: "m5",
    slot: "project.contextos.graph",
    text: "Graph-assisted retrieval stays opt-in because synthetic benchmarks showed higher latency and lower Recall@5.",
    tokens: 19,
    status: "ACTIVE",
    source: "docs:benchmark",
  },
];

const PRESET_QUERIES = [
  "How does ContextOS store memories and retrieve context?",
  "What explanation style do I prefer?",
  "Why is graph retrieval not enabled by default?",
];

const SECRET_PATTERNS = [
  /sk-[a-zA-Z0-9_-]{8,}/i,
  /ghp_[a-zA-Z0-9]{8,}/i,
  /(api[_-]?key|password|secret|token)\s*[:=]\s*\S+/i,
];

function estimateTokens(text: string): number {
  return Math.max(4, Math.ceil(text.trim().split(/\s+/).length * 1.35));
}

export function ContextOSPlayground() {
  const [memories, setMemories] = useState<SimMemory[]>(INITIAL_MEMORIES);
  const [newSlot, setNewSlot] = useState("project.stack");
  const [newText, setNewText] = useState("");
  const [scanAlert, setScanAlert] = useState<string | null>(null);
  const [query, setQuery] = useState(PRESET_QUERIES[0]);
  const [includeHistorical, setIncludeHistorical] = useState(false);
  const [tokenBudget, setTokenBudget] = useState(45);

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newText.trim();
    if (!trimmed) return;

    const hasSecret = SECRET_PATTERNS.some((rx) => rx.test(trimmed));
    if (hasSecret) {
      setScanAlert(
        "PatternSecretScanner flagged credential-like syntax. Entry was quarantined and excluded from retrieval indexes."
      );
      setMemories((prev) => [
        {
          id: `m${prev.length + 1}`,
          slot: newSlot.trim() || "custom.note",
          text: "[QUARANTINED BY PRIVACY BOUNDARY — SECRET PATTERN MATCHED]",
          tokens: 0,
          status: "QUARANTINED",
          source: "sim:input",
        },
        ...prev,
      ]);
      setNewText("");
      return;
    }

    setScanAlert(null);
    const cleanSlot = (newSlot.trim() || "custom.note").toLowerCase();
    setMemories((prev) => {
      const updated = prev.map((m) =>
        m.slot === cleanSlot && m.status === "ACTIVE"
          ? { ...m, status: "SUPERSEDED" as const }
          : m
      );
      return [
        {
          id: `m${prev.length + 1}`,
          slot: cleanSlot,
          text: trimmed,
          tokens: estimateTokens(trimmed),
          status: "ACTIVE",
          source: "sim:input",
        },
        ...updated,
      ];
    });
    setNewText("");
  };

  const pipeline = useMemo(() => {
    const queryTerms = query
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 2);

    const eligible = memories.filter((m) => {
      if (m.status === "QUARANTINED") return false;
      if (!includeHistorical && m.status === "SUPERSEDED") return false;
      return true;
    });

    const scored = eligible
      .map((m) => {
        const lower = `${m.slot} ${m.text}`.toLowerCase();
        const overlap = queryTerms.reduce(
          (acc, term) => (lower.includes(term) ? acc + 1 : acc),
          0
        );
        const bm25Score = queryTerms.length ? overlap / queryTerms.length : 0;
        const semanticBoost =
          (query.toLowerCase().includes("store") && lower.includes("sqlite") ? 0.35 : 0) +
          (query.toLowerCase().includes("style") && lower.includes("prefers") ? 0.45 : 0) +
          (query.toLowerCase().includes("graph") && lower.includes("graph") ? 0.45 : 0);
        const rrfScore = Number((bm25Score * 0.65 + semanticBoost).toFixed(3));
        return { ...m, rrfScore };
      })
      .sort((a, b) => b.rrfScore - a.rrfScore);

    const selected: typeof scored = [];
    let usedTokens = 0;
    for (const item of scored) {
      if (item.rrfScore <= 0 && selected.length > 0) continue;
      if (usedTokens + item.tokens <= tokenBudget) {
        selected.push(item);
        usedTokens += item.tokens;
      }
    }

    return {
      totalMemories: memories.length,
      quarantinedCount: memories.filter((m) => m.status === "QUARANTINED").length,
      supersededFiltered: memories.filter((m) => m.status === "SUPERSEDED").length,
      scored,
      selected,
      usedTokens,
    };
  }, [memories, query, includeHistorical, tokenBudget]);

  return (
    <div
      id="contextos-playground"
      className="rounded-2xl border border-[#253247] bg-[#111B2C]/85 p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#253247] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded bg-[#67E8F9]/15 px-2 py-0.5 text-[#67E8F9]">
              INTERACTIVE CLIENT SIMULATION
            </span>
            <span className="text-[#94A3B8]">
              Educational model of ContextOS pipeline (separate from local Python runtime)
            </span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
            ContextOS Memory &amp; Retrieval Playground
          </h3>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Test privacy secret-scanning, temporal slot supersession, hybrid scoring,
            and token-budgeted context compilation right in your browser.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMemories(INITIAL_MEMORIES);
            setScanAlert(null);
            setQuery(PRESET_QUERIES[0]);
            setIncludeHistorical(false);
            setTokenBudget(45);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#253247] bg-[#080D18] px-3 py-1.5 font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo</span>
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Step 1 & 2: Input Memory + Store */}
        <div className="space-y-4 lg:col-span-5">
          <form
            onSubmit={handleAddMemory}
            className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
              <Database className="h-3.5 w-3.5" />
              <span>1. Ingest Memory + Privacy Scan</span>
            </div>

            <div className="mt-3 space-y-2.5">
              <div>
                <label className="block font-mono text-[11px] text-[#94A3B8]">
                  Slot Key (writing same slot supersedes old active fact)
                </label>
                <input
                  type="text"
                  value={newSlot}
                  onChange={(e) => setNewSlot(e.target.value)}
                  placeholder="e.g. project.contextos.storage"
                  className="mt-1 w-full rounded-lg border border-[#253247] bg-[#111B2C] px-3 py-2 font-mono text-xs text-[#F8FAFC] focus:border-[#67E8F9] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-[#94A3B8]">
                  Memory Statement (try entering an `sk-secret12345` to test boundary)
                </label>
                <textarea
                  rows={2}
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="e.g. ContextOS uses Next.js UI or API_KEY=demo12345..."
                  className="mt-1 w-full rounded-lg border border-[#253247] bg-[#111B2C] px-3 py-2 text-xs text-[#F8FAFC] focus:border-[#67E8F9] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#67E8F9] px-3.5 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Ingest Through Boundary</span>
              </button>
            </div>

            {scanAlert && (
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-400/40 bg-amber-500/10 p-2.5 text-xs text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{scanAlert}</span>
              </div>
            )}
          </form>

          <div className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4">
            <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8]">
              <span className="uppercase tracking-wider text-[#F8FAFC]">
                Simulated Memory Store ({memories.length})
              </span>
              <span>SQLite-style Slots</span>
            </div>
            <div className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
              {memories.map((mem) => (
                <div
                  key={mem.id}
                  className="rounded-lg border border-[#253247] bg-[#111B2C]/70 p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="text-[#67E8F9]">{mem.slot}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 ${
                        mem.status === "ACTIVE"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : mem.status === "SUPERSEDED"
                            ? "bg-slate-700/60 text-slate-300"
                            : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {mem.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[#CBD5E1]">{mem.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3 & 4: Query -> Retrieval -> Compiler */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
              <Search className="h-3.5 w-3.5" />
              <span>2. Retrieval Request &amp; Token Budget</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {PRESET_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuery(q)}
                  className={`rounded-md border px-2.5 py-1 text-left text-xs transition-colors ${
                    query === q
                      ? "border-[#67E8F9] bg-[#152238] text-[#67E8F9]"
                      : "border-[#253247] bg-[#111B2C] text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block font-mono text-[11px] text-[#94A3B8]">
                  Query
                </label>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#253247] bg-[#111B2C] px-3 py-2 text-xs text-[#F8FAFC] focus:border-[#67E8F9] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#94A3B8]">
                  Token Budget: {tokenBudget} tok
                </label>
                <input
                  type="range"
                  min={18}
                  max={100}
                  step={5}
                  value={tokenBudget}
                  onChange={(e) => setTokenBudget(Number(e.target.value))}
                  className="mt-3 w-full accent-[#67E8F9]"
                />
              </div>
            </div>

            <label className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
              <input
                type="checkbox"
                checked={includeHistorical}
                onChange={(e) => setIncludeHistorical(e.target.checked)}
                className="accent-[#67E8F9]"
              />
              <span>
                Include SUPERSEDED historical states (default ContextOS scope
                excludes stale states)
              </span>
            </label>
          </div>

          <div className="rounded-xl border border-[#253247] bg-[#080D18]/90 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#253247] pb-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C4B5FD]">
                <Cpu className="h-3.5 w-3.5" />
                <span>3. Compiled Context &amp; Inspector Trace</span>
              </div>
              <span className="font-mono text-xs text-[#67E8F9]">
                Budget Used: {pipeline.usedTokens} / {tokenBudget} approx tokens
              </span>
            </div>

            <div className="mt-3 grid gap-2 font-mono text-[11px] text-[#94A3B8] sm:grid-cols-3">
              <div className="rounded-lg border border-[#253247] bg-[#111B2C]/60 px-3 py-2">
                Quarantined: <strong className="text-[#F8FAFC]">{pipeline.quarantinedCount}</strong>
              </div>
              <div className="rounded-lg border border-[#253247] bg-[#111B2C]/60 px-3 py-2">
                Stale Filtered:{" "}
                <strong className="text-[#F8FAFC]">
                  {includeHistorical ? 0 : pipeline.supersededFiltered}
                </strong>
              </div>
              <div className="rounded-lg border border-[#253247] bg-[#111B2C]/60 px-3 py-2">
                Selected Facts:{" "}
                <strong className="text-[#67E8F9]">{pipeline.selected.length}</strong>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              {pipeline.selected.length === 0 ? (
                <div className="flex items-center gap-2 rounded-lg border border-[#253247] bg-[#111B2C]/50 p-3 text-xs text-[#94A3B8]">
                  <AlertTriangle className="h-4 w-4 text-amber-300" />
                  <span>
                    Token budget too low for the top candidate—increase budget above{" "}
                    {pipeline.scored[0]?.tokens ?? 20} tokens.
                  </span>
                </div>
              ) : (
                pipeline.selected.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[#67E8F9]/30 bg-[#111B2C] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="text-[#67E8F9]">
                        [{item.slot}] · {item.source}
                      </span>
                      <span className="text-[#94A3B8]">
                        RRF={item.rrfScore} · {item.tokens} tok · {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[#F8FAFC]">{item.text}</p>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 rounded-lg border border-[#253247] bg-[#111B2C]/50 p-3 font-mono text-[11px] text-[#94A3B8]">
              <span className="text-[#F8FAFC]">Pipeline Explanation: </span>
              Eligible memories were filtered for active temporal state
              {includeHistorical ? " (historical mode enabled)" : ""}, ranked by
              simulated BM25 + semantic overlap, and greedily packed inside the{" "}
              {tokenBudget}-token budget without sending any data to an external LLM.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
