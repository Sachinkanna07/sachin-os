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
import {
  DEFAULT_RRF_K,
  RRF_K_OPTIONS,
  SEMANTIC_HONESTY_LABEL,
  computeRrfPipeline,
  type FusedRrfResult,
  type RrfKOption,
  type RrfRetrievalMode,
} from "@/lib/rrf";

interface SimMemory {
  id: string;
  slot: string;
  text: string;
  tokens: number;
  status: "ACTIVE" | "SUPERSEDED" | "QUARANTINED";
  source: string;
  supersedesId?: string;
  keywords?: string[];
  semanticTags?: string[];
}

const INITIAL_MEMORIES: SimMemory[] = [
  {
    id: "m1",
    slot: "user.explanation_style",
    text: "User prefers concise technical explanations with concrete trade-offs.",
    tokens: 14,
    status: "ACTIVE",
    source: "cli:remember",
    keywords: ["concise", "technical", "explanation", "trade-offs", "prefers"],
    semanticTags: ["style", "preference", "communication", "brief", "format"],
  },
  {
    id: "m2",
    slot: "project.contextos.storage",
    text: "ContextOS v0 prototype used JSON files before migrating to SQLite.",
    tokens: 14,
    status: "SUPERSEDED",
    source: "session:early",
    keywords: ["json", "sqlite", "prototype", "storage"],
    semanticTags: ["persistence", "database", "history"],
  },
  {
    id: "m3",
    slot: "project.contextos.storage",
    text: "ContextOS persists durable memories and provenance events in SQLite Schema v7 (WAL mode).",
    tokens: 18,
    status: "ACTIVE",
    source: "docs:architecture",
    supersedesId: "m2",
    keywords: ["sqlite", "wal", "schema", "provenance", "durable", "storage"],
    semanticTags: ["persistence", "database", "local-first", "offline", "durable"],
  },
  {
    id: "m4",
    slot: "project.contextos.retrieval",
    text: "Hybrid retrieval merges BM25 lexical scores and dense vector similarity via Reciprocal Rank Fusion (RRF, k=60).",
    tokens: 21,
    status: "ACTIVE",
    source: "docs:retrieval",
    keywords: ["hybrid", "bm25", "dense", "vector", "rrf", "fusion", "retrieval"],
    semanticTags: ["retrieval", "search", "ranking", "rag", "cosine", "similarity"],
  },
  {
    id: "m5",
    slot: "project.contextos.graph",
    text: "Graph-assisted retrieval stays opt-in because synthetic benchmarks showed higher latency and lower Recall@5.",
    tokens: 19,
    status: "ACTIVE",
    source: "docs:benchmark",
    keywords: ["graph", "opt-in", "benchmark", "latency", "recall@5", "retrieval"],
    semanticTags: ["graph", "knowledge", "relations", "default", "slower"],
  },
];

const PRESET_QUERIES = [
  "How does ContextOS store memories and retrieve context?",
  "What explanation style do I prefer?",
  "Why is graph retrieval not enabled by default?",
];

const SECRET_PATTERNS = [
  /demo_not_a_real_key_[a-zA-Z0-9_-]*/i,
  /sk-[a-zA-Z0-9_-]{8,}/i,
  /ghp_[a-zA-Z0-9]{8,}/i,
  /(api[_-]?key|password|secret|token)\s*[:=]\s*\S+/i,
];

function estimateTokens(text: string): number {
  return Math.max(4, Math.ceil(text.trim().split(/\s+/).length * 1.35));
}

export function ContextOSPlayground({ id = "contextos-lab" }: { id?: string } = {}) {
  const [memories, setMemories] = useState<SimMemory[]>(INITIAL_MEMORIES);
  const [newSlot, setNewSlot] = useState("project.stack");
  const [newText, setNewText] = useState("");
  const [scanAlert, setScanAlert] = useState<string | null>(null);
  const [query, setQuery] = useState(PRESET_QUERIES[0]);
  const [retrievalMode, setRetrievalMode] = useState<RrfRetrievalMode>("hybrid");
  const [rrfK, setRrfK] = useState<RrfKOption>(DEFAULT_RRF_K);
  const [includeHistorical, setIncludeHistorical] = useState(false);
  const [tokenBudget, setTokenBudget] = useState(50);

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
    const words = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 2);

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
          keywords: words,
          semanticTags: words,
        },
        ...updated,
      ];
    });
    setNewText("");
  };

  const pipeline = useMemo(() => {
    const eligible = memories.filter((m) => {
      if (m.status === "QUARANTINED") return false;
      if (!includeHistorical && m.status === "SUPERSEDED") return false;
      return true;
    });

    const rrf = computeRrfPipeline(eligible, query, {
      k: rrfK,
      mode: retrievalMode,
    });

    const selected: FusedRrfResult<SimMemory>[] = [];
    let usedTokens = 0;
    for (const entry of rrf.activeRanking) {
      if (usedTokens + entry.item.tokens <= tokenBudget) {
        selected.push(entry);
        usedTokens += entry.item.tokens;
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
      rrf,
      selected,
      usedTokens,
      relationships,
    };
  }, [memories, query, retrievalMode, rrfK, includeHistorical, tokenBudget]);

  const kGuidance =
    rrfK === 20
      ? "Steep curve: top #1/#2 ranks strongly dominate fused score."
      : rrfK === 60
        ? "ContextOS default (settings rrf_k=60): balanced damping across ranks."
        : "Flat curve: rewards consensus across both channels over single #1 spikes.";

  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-sm border border-[#141413] bg-[#FAF8F4] p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DAD6CC] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
            <span className="rounded-sm border border-[#141413] bg-[#EFECE3] px-2 py-0.5 font-semibold uppercase tracking-wider text-[#141413]">
              01 · Client-Side RRF Simulation
            </span>
            <Link
              href="/projects/contextos"
              className="inline-flex items-center gap-1 font-medium text-[#A82E12] hover:underline"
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
            Browser simulation mirroring ContextOS&apos;s{" "}
            <code className="font-mono text-xs text-[#141413]">
              HybridRetrievalEngine._rank
            </code>{" "}
            Reciprocal Rank Fusion formula (
            <code className="font-mono text-xs text-[#141413]">
              1/(k+r_lex) + 1/(k+r_sem)
            </code>
            ), privacy quarantine, temporal slot supersession, and token-budget
            compilation. Not connected to a live local Python/SQLite daemon.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMemories(INITIAL_MEMORIES);
            setScanAlert(null);
            setQuery(PRESET_QUERIES[0]);
            setRetrievalMode("hybrid");
            setRrfK(DEFAULT_RRF_K);
            setIncludeHistorical(false);
            setTokenBudget(50);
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
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A82E12]">
              <Database className="h-3.5 w-3.5" />
              <span>1. Ingest Memory + Privacy Scan</span>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <label
                  htmlFor="contextos-slot-input"
                  className="block font-mono text-[11px] text-[#5E5C57]"
                >
                  Slot Key (same slot supersedes older active memory)
                </label>
                <input
                  id="contextos-slot-input"
                  type="text"
                  value={newSlot}
                  onChange={(e) => setNewSlot(e.target.value)}
                  placeholder="e.g. project.contextos.storage"
                  className="mt-1 w-full rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-2 font-mono text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contextos-memory-textarea"
                  className="block font-mono text-[11px] text-[#5E5C57]"
                >
                  Memory Text (try `demo_not_a_real_key_XXXX` to test quarantine)
                </label>
                <textarea
                  id="contextos-memory-textarea"
                  rows={2}
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="e.g. ContextOS uses SQLite WAL or API_KEY=demo_placeholder_XXXX..."
                  className="mt-1 w-full rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#141413] bg-[#141413] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF8F4] transition-colors hover:border-[#B83214] hover:bg-[#B83214]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Ingest Through Boundary</span>
              </button>
            </div>

            {scanAlert && (
              <div className="mt-3 flex items-start gap-2 rounded-sm border border-[#A82E12] bg-[#E84A27]/10 p-2.5 text-xs text-[#9E2A12]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#A82E12]" />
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
            <div
              tabIndex={0}
              role="region"
              aria-label="Simulated SQLite memory store entries"
              className="mt-3 max-h-60 space-y-2 overflow-y-auto pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]"
            >
              {memories.map((mem) => (
                <div
                  key={mem.id}
                  className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="truncate font-semibold text-[#A82E12]">
                      {mem.slot}
                    </span>
                    <span
                      className={`shrink-0 rounded-sm border px-1.5 py-0.5 font-semibold ${
                        mem.status === "ACTIVE"
                          ? "border-[#141413] bg-[#141413] text-[#C8F135]"
                          : mem.status === "SUPERSEDED"
                            ? "border-[#DAD6CC] bg-[#EFECE3] text-[#5E5C57]"
                            : "border-[#B83214] bg-[#B83214] text-[#FAF8F4]"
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
                <GitMerge className="h-3.5 w-3.5 text-[#A82E12]" />
                <span>Temporal Slot Relationships</span>
              </div>
              <div className="mt-2 space-y-2">
                {pipeline.relationships.map((rel, i) => (
                  <div
                    key={i}
                    className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-2.5"
                  >
                    <div className="font-mono text-[10px] font-semibold text-[#A82E12]">
                      [{rel.from}] ACTIVE SUPERSEDES OLDER:
                    </div>
                    <p className="mt-1 text-[#141413]">✓ {rel.newer}</p>
                    <p className="mt-0.5 text-[#595751] line-through">
                      {rel.older}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Retrieval Controls + Pre-Fusion Rankings + Post-Fusion RRF Compiler */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          <div className="rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A82E12]">
                <Search className="h-3.5 w-3.5" />
                <span>2. Retrieval Strategy, RRF k &amp; Budget</span>
              </div>
              <div className="inline-flex rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-0.5 font-mono text-[11px]">
                {(
                  [
                    ["lexical", "Lexical (BM25)"],
                    ["semantic", "Sim-Semantic"],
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

            <p className="mt-3 rounded-sm border-l-2 border-[#E84A27] bg-[#EFECE3] px-3 py-2 font-mono text-[11px] text-[#5E5C57]">
              <strong className="text-[#141413]">Honesty Disclosure:</strong>{" "}
              {SEMANTIC_HONESTY_LABEL}. RRF combines ranks rather than adding
              incomparable BM25 and cosine scores.
            </p>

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

            <div className="mt-3 grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <label
                  htmlFor="contextos-query-input"
                  className="block font-mono text-[11px] text-[#5E5C57]"
                >
                  Query
                </label>
                <input
                  id="contextos-query-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <span className="block font-mono text-[11px] text-[#5E5C57]">
                  RRF k Constant
                </span>
                <div className="mt-1 grid grid-cols-3 gap-1">
                  {RRF_K_OPTIONS.map((kVal) => (
                    <button
                      key={kVal}
                      type="button"
                      onClick={() => setRrfK(kVal)}
                      className={`rounded-sm border py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        rrfK === kVal
                          ? "border-[#B83214] bg-[#B83214] text-[#FAF8F4]"
                          : "border-[#DAD6CC] bg-[#FAF8F4] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                      }`}
                    >
                      {kVal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="contextos-token-budget"
                  className="block font-mono text-[11px] text-[#5E5C57]"
                >
                  Budget: <strong className="text-[#141413]">{tokenBudget} tok</strong>
                </label>
                <input
                  id="contextos-token-budget"
                  type="range"
                  min={18}
                  max={100}
                  step={5}
                  value={tokenBudget}
                  onChange={(e) => setTokenBudget(Number(e.target.value))}
                  className="mt-3 w-full accent-[#B83214]"
                />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="contextos-include-historical"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#5E5C57]"
              >
                <input
                  id="contextos-include-historical"
                  type="checkbox"
                  checked={includeHistorical}
                  onChange={(e) => setIncludeHistorical(e.target.checked)}
                  className="accent-[#B83214]"
                />
                <span>Include SUPERSEDED historical facts</span>
              </label>
              <span className="font-mono text-[10px] text-[#5E5C57]">{kGuidance}</span>
            </div>
          </div>

          {/* Pre-Fusion Separate Candidate Rankings */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-3.5">
              <div className="flex items-center justify-between border-b border-[#DAD6CC] pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#141413]">
                <span>Pre-Fusion · Lexical Rank (BM25)</span>
                <span className="text-[#5E5C57]">
                  {pipeline.rrf.lexicalRanking.length} matched
                </span>
              </div>
              {pipeline.rrf.lexicalRanking.length === 0 ? (
                <p className="mt-2 font-mono text-[11px] text-[#595751]">
                  No lexical overlap — all docs receive rank=null, contribution=0.
                </p>
              ) : (
                <ol className="mt-2 space-y-1.5 font-mono text-[10px]">
                  {pipeline.rrf.lexicalRanking.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between gap-2 rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] px-2.5 py-1.5"
                    >
                      <span className="min-w-0 truncate text-[#141413]">
                        <strong className="text-[#A82E12]">#{entry.rank}</strong>{" "}
                        {entry.slot}
                      </span>
                      <span className="shrink-0 text-[#5E5C57]">
                        BM25 {entry.rawScore.toFixed(2)} →{" "}
                        <strong className="text-[#141413]">
                          1/{rrfK + entry.rank}={entry.rrfContribution.toFixed(4)}
                        </strong>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            <div className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] p-3.5">
              <div className="flex items-center justify-between border-b border-[#DAD6CC] pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#141413]">
                <span>Pre-Fusion · Sim-Semantic Rank</span>
                <span className="text-[#5E5C57]">
                  {pipeline.rrf.simulatedSemanticRanking.length} matched
                </span>
              </div>
              {pipeline.rrf.simulatedSemanticRanking.length === 0 ? (
                <p className="mt-2 font-mono text-[11px] text-[#595751]">
                  No synonym-map match — all docs receive rank=null, contribution=0.
                </p>
              ) : (
                <ol className="mt-2 space-y-1.5 font-mono text-[10px]">
                  {pipeline.rrf.simulatedSemanticRanking.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between gap-2 rounded-sm border border-[#DAD6CC] bg-[#F6F3EC] px-2.5 py-1.5"
                    >
                      <span className="min-w-0 truncate text-[#141413]">
                        <strong className="text-[#A82E12]">#{entry.rank}</strong>{" "}
                        {entry.slot}
                      </span>
                      <span className="shrink-0 text-[#5E5C57]">
                        Sim {entry.rawScore.toFixed(2)} →{" "}
                        <strong className="text-[#141413]">
                          1/{rrfK + entry.rank}={entry.rrfContribution.toFixed(4)}
                        </strong>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>

          {/* Dark Charcoal Post-Fusion Compiled Output Plate */}
          <div className="rounded-sm border border-[#141413] bg-[#141413] p-4 text-[#FAF8F4]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E2D2A] pb-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#C8F135]">
                <Cpu className="h-3.5 w-3.5" />
                <span>
                  3. Post-Fusion RRF ({retrievalMode.toUpperCase()} · k={rrfK})
                </span>
              </div>
              <span className="font-mono text-xs text-[#E6E3DC]">
                Budget: <strong className="text-[#C8F135]">{pipeline.usedTokens}</strong> /{" "}
                {tokenBudget} approx tokens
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
              {pipeline.rrf.activeRanking.length === 0 ? (
                <div className="flex items-center gap-2 rounded-sm border border-[#E84A27]/50 bg-[#1E1D1B] p-3 text-xs text-[#FAF8F4]">
                  <AlertTriangle className="h-4 w-4 text-[#E84A27]" />
                  <span>
                    No eligible memories matched this query in the{" "}
                    <strong className="font-mono">{retrievalMode}</strong> channel.
                  </span>
                </div>
              ) : pipeline.selected.length === 0 ? (
                <div className="flex items-center gap-2 rounded-sm border border-[#E84A27]/50 bg-[#1E1D1B] p-3 text-xs text-[#FAF8F4]">
                  <AlertTriangle className="h-4 w-4 text-[#E84A27]" />
                  <span>
                    Token budget too low for top candidate—increase above{" "}
                    {pipeline.rrf.activeRanking[0]?.item.tokens ?? 20} tokens.
                  </span>
                </div>
              ) : (
                pipeline.selected.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="text-[#C8F135]">
                        #{entry.rank} · [{entry.item.slot}] · {entry.item.source}
                      </span>
                      <span className="font-semibold text-[#FAF8F4]">
                        RRF = {entry.rrfScore.toFixed(4)} · {entry.item.tokens} tok
                      </span>
                    </div>
                    <p className="mt-1 text-[#FAF8F4]">{entry.item.text}</p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#2E2D2A] pt-1.5 font-mono text-[10px] text-[#B5B2AA]">
                      <span>
                        Lex:{" "}
                        {entry.lexicalRank !== null
                          ? `#${entry.lexicalRank} (1/${rrfK + entry.lexicalRank}=${entry.lexicalContribution.toFixed(4)})`
                          : "rank=null (0.0000)"}
                      </span>
                      <span>
                        Sim-Sem:{" "}
                        {entry.simulatedSemanticRank !== null
                          ? `#${entry.simulatedSemanticRank} (1/${rrfK + entry.simulatedSemanticRank}=${entry.simulatedSemanticContribution.toFixed(4)})`
                          : "rank=null (0.0000)"}
                      </span>
                    </div>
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
