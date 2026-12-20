"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Cpu,
  Database,
  GitMerge,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
} from "lucide-react";

type RetrievalMode = "keyword" | "semantic" | "hybrid";

interface SimMemory {
  id: string;
  slot: string;
  text: string;
  tokens: number;
  status: "ACTIVE" | "SUPERSEDED" | "QUARANTINED";
  source: string;
  supersedesId?: string;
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
    supersedesId: "m2",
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
  const [retrievalMode, setRetrievalMode] = useState<RetrievalMode>("hybrid");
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
      const oldActive = prev.find(
        (m) => m.slot === cleanSlot && m.status === "ACTIVE"
      );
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
          supersedesId: oldActive?.id,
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
        const bm25Score = queryTerms.length
          ? Number((overlap / queryTerms.length).toFixed(3))
          : 0;
        const semanticScore = Number(
          (
            (query.toLowerCase().includes("store") && lower.includes("sqlite") ? 0.55 : 0) +
            (query.toLowerCase().includes("style") && lower.includes("prefers") ? 0.65 : 0) +
            (query.toLowerCase().includes("graph") && lower.includes("graph") ? 0.65 : 0) +
            (query.toLowerCase().includes("retrieve") && lower.includes("bm25") ? 0.48 : 0)
          ).toFixed(3)
        );
        const activeScore =
          retrievalMode === "keyword"
            ? bm25Score
            : retrievalMode === "semantic"
              ? semanticScore
              : Number((bm25Score * 0.55 + semanticScore * 0.65).toFixed(3));
        return { ...m, bm25Score, semanticScore, activeScore };
      })
      .sort((a, b) => b.activeScore - a.activeScore);

    const selected: typeof scored = [];
    let usedTokens = 0;
    for (const item of scored) {
      if (item.activeScore <= 0 && selected.length > 0) continue;
      if (usedTokens + item.tokens <= tokenBudget) {
        selected.push(item);
        usedTokens += item.tokens;
      }
    }

    const relationships = memories
      .filter((m) => m.supersedesId)
      .map((m) => ({
        from: m.slot,
        newer: m.text,
        older: memories.find((o) => o.id === m.supersedesId)?.text ?? m.supersedesId,
      }));

    return {
      quarantinedCount: memories.filter((m) => m.status === "QUARANTINED").length,
      supersededFiltered: memories.filter((m) => m.status === "SUPERSEDED").length,
      scored,
      selected,
      usedTokens,
      relationships,
    };
  }, [memories, query, retrievalMode, includeHistorical, tokenBudget]);

  return (
    <div
      id="contextos-lab"
      className="scroll-mt-24 rounded-sm border border-[#141413] bg-[#FAF8F4] p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DAD6CC] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
            <span className="rounded-sm border border-[#141413] bg-[#EFECE3] px-2 py-0.5 font-semibold uppercase tracking-wider text-[#141413]">
              01 · Client-Side Simulation
            </span>
            <Link
              href="/projects/contextos"
              className="inline-flex items-center gap-1 font-medium text-[#C93818] hover:underline"
            >
              <span>Read ContextOS Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <h2 className="mt-2 font-sans text-2xl font-bold text-[#141413] sm:text-3xl">
            ContextOS{" "}
            <span className="font-serif font-normal italic">
              Memory &amp; Retrieval
            </span>{" "}
            Lab
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#5E5C57]">
            Browser simulation of ContextOS&apos;s privacy boundary, temporal slot
            supersession, Keyword vs Semantic vs Hybrid RRF scoring, and
            token-budget compilation. Not connected to a live local Python/SQLite
            daemon.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMemories(INITIAL_MEMORIES);
            setScanAlert(null);
            setQuery(PRESET_QUERIES[0]);
            setRetrievalMode("hybrid");
            setIncludeHistorical(false);
            setTokenBudget(45);
          }}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] px-3 py-1.5 font-mono text-xs text-[#5E5C57] transition-colors hover:border-[#141413] hover:text-[#141413]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Lab</span>
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Input + Store + Relationships */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <form
            onSubmit={handleAddMemory}
            className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-4"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C93818]">
              <Database className="h-3.5 w-3.5" />
              <span>1. Ingest Memory + Privacy Scan</span>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <label className="block font-mono text-[11px] text-[#5E5C57]">
                  Slot Key (same slot supersedes older active memory)
                </label>
                <input
                  type="text"
                  value={newSlot}
                  onChange={(e) => setNewSlot(e.target.value)}
                  placeholder="e.g. project.contextos.storage"
                  className="mt-1 w-full rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-2 font-mono text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-[#5E5C57]">
                  Memory Text (try `sk-secret12345` to test quarantine)
                </label>
                <textarea
                  rows={2}
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="e.g. ContextOS uses SQLite WAL or API_KEY=demo12345..."
                  className="mt-1 w-full rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#141413] bg-[#141413] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF8F4] transition-colors hover:border-[#C93818] hover:bg-[#C93818]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Ingest Through Boundary</span>
              </button>
            </div>

            {scanAlert && (
              <div className="mt-3 flex items-start gap-2 rounded-sm border border-[#C93818] bg-[#E84A27]/10 p-2.5 text-xs text-[#9E2A12]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C93818]" />
                <span>{scanAlert}</span>
              </div>
            )}
          </form>

          <div className="rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] p-4">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#5E5C57]">
              <span className="font-semibold uppercase tracking-wider text-[#141413]">
                Memory Store ({memories.length})
              </span>
              <span>Simulated SQLite</span>
            </div>
            <div className="mt-3 max-h-60 space-y-2 overflow-y-auto pr-1">
              {memories.map((mem) => (
                <div
                  key={mem.id}
                  className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="truncate font-semibold text-[#C93818]">
                      {mem.slot}
                    </span>
                    <span
                      className={`shrink-0 rounded-sm border px-1.5 py-0.5 font-semibold ${
                        mem.status === "ACTIVE"
                          ? "border-[#141413] bg-[#C8F135] text-[#141413]"
                          : mem.status === "SUPERSEDED"
                            ? "border-[#DAD6CC] bg-[#EFECE3] text-[#5E5C57]"
                            : "border-[#C93818] bg-[#E84A27] text-[#FAF8F4]"
                      }`}
                    >
                      {mem.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[#141413]/85">{mem.text}</p>
                </div>
              ))}
            </div>
          </div>

          {pipeline.relationships.length > 0 && (
            <div className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-4 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
                <GitMerge className="h-3.5 w-3.5 text-[#C93818]" />
                <span>Temporal Slot Relationships</span>
              </div>
              <div className="mt-2 space-y-2">
                {pipeline.relationships.map((rel, i) => (
                  <div
                    key={i}
                    className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-2.5"
                  >
                    <div className="font-mono text-[10px] font-semibold text-[#C93818]">
                      [{rel.from}] ACTIVE SUPERSEDES OLDER:
                    </div>
                    <p className="mt-1 text-[#141413]">✓ {rel.newer}</p>
                    <p className="mt-0.5 text-[#77756F] line-through">
                      {rel.older}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Retrieval Mode Comparison + Compiler */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          <div className="rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C93818]">
                <Search className="h-3.5 w-3.5" />
                <span>2. Retrieval Strategy &amp; Budget</span>
              </div>
              <div className="inline-flex rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-0.5 font-mono text-[11px]">
                {(
                  [
                    ["keyword", "Keyword (BM25)"],
                    ["semantic", "Semantic Concept"],
                    ["hybrid", "Hybrid RRF"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRetrievalMode(id)}
                    className={`rounded-sm px-2.5 py-1 transition-colors ${
                      retrievalMode === id
                        ? "bg-[#141413] font-semibold text-[#FAF8F4]"
                        : "text-[#5E5C57] hover:text-[#141413]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {PRESET_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuery(q)}
                  className={`rounded-sm border px-2.5 py-1 text-left text-xs transition-colors ${
                    query === q
                      ? "border-[#141413] bg-[#FAF8F4] font-medium text-[#141413]"
                      : "border-[#DAD6CC] bg-[#EFECE3] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block font-mono text-[11px] text-[#5E5C57]">
                  Query
                </label>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#5E5C57]">
                  Token Budget: <strong className="text-[#141413]">{tokenBudget} tok</strong>
                </label>
                <input
                  type="range"
                  min={18}
                  max={100}
                  step={5}
                  value={tokenBudget}
                  onChange={(e) => setTokenBudget(Number(e.target.value))}
                  className="mt-3 w-full accent-[#E84A27]"
                />
              </div>
            </div>

            <label className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#5E5C57]">
              <input
                type="checkbox"
                checked={includeHistorical}
                onChange={(e) => setIncludeHistorical(e.target.checked)}
                className="accent-[#E84A27]"
              />
              <span>Include SUPERSEDED historical facts</span>
            </label>
          </div>

          {/* Dark Charcoal Compiled Output Plate */}
          <div className="rounded-sm border border-[#141413] bg-[#141413] p-4 text-[#FAF8F4]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E2D2A] pb-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#C8F135]">
                <Cpu className="h-3.5 w-3.5" />
                <span>3. Compiled Context ({retrievalMode.toUpperCase()})</span>
              </div>
              <span className="font-mono text-xs text-[#E6E3DC]">
                Budget: <strong className="text-[#C8F135]">{pipeline.usedTokens}</strong> / {tokenBudget} approx tokens
              </span>
            </div>

            <div className="mt-3 grid gap-2 font-mono text-[11px] text-[#C9C6BE] sm:grid-cols-3">
              <div className="rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] px-3 py-2">
                Quarantined:{" "}
                <strong className="text-[#FAF8F4]">{pipeline.quarantinedCount}</strong>
              </div>
              <div className="rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] px-3 py-2">
                Stale Filtered:{" "}
                <strong className="text-[#FAF8F4]">
                  {includeHistorical ? 0 : pipeline.supersededFiltered}
                </strong>
              </div>
              <div className="rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] px-3 py-2">
                Selected Facts:{" "}
                <strong className="text-[#C8F135]">{pipeline.selected.length}</strong>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              {pipeline.selected.length === 0 ? (
                <div className="flex items-center gap-2 rounded-sm border border-[#E84A27]/50 bg-[#1E1D1B] p-3 text-xs text-[#FAF8F4]">
                  <AlertTriangle className="h-4 w-4 text-[#E84A27]" />
                  <span>
                    Token budget too low for top candidate—increase above{" "}
                    {pipeline.scored[0]?.tokens ?? 20} tokens.
                  </span>
                </div>
              ) : (
                pipeline.selected.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="text-[#C8F135]">
                        [{item.slot}] · {item.source}
                      </span>
                      <span className="text-[#B5B2AA]">
                        BM25={item.bm25Score} · Sem={item.semanticScore} · Final={item.activeScore} · {item.tokens} tok
                      </span>
                    </div>
                    <p className="mt-1 text-[#FAF8F4]">{item.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
