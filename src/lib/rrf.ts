/**
 * Genuine Reciprocal Rank Fusion (RRF) engine for browser-side ContextOS simulations.
 *
 * Mirrors the rank-fusion formula in ContextOS:
 *   E:\WEBSITE\ContextOS\src\contextos\services\retrieval.py -> HybridRetrievalEngine._rank
 *
 *   "RRF combines ranks rather than adding incomparable BM25 and cosine scores."
 *
 *   rrfScore(d) = (lexRank !== null ? 1 / (k + lexRank) : 0)
 *               + (semRank !== null ? 1 / (k + semRank) : 0)
 *
 * Default smoothing constant: k = 60 (matching ContextOS RetrievalConfig.rrf_k = 60).
 *
 * HONESTY NOTICE:
 * The second channel is a **Simulated Semantic Match (Browser Synonym Map — NOT
 * neural embedding inference)**. It uses a deterministic synonym/concept cluster
 * lookup in the browser so visitors can inspect how independent candidate rankings
 * fuse via RRF without claiming live vector embeddings run in client JS.
 */

export const DEFAULT_RRF_K = 60;
export const RRF_K_OPTIONS = [20, 60, 100] as const;
export type RrfKOption = (typeof RRF_K_OPTIONS)[number];

export type RrfRetrievalMode = "lexical" | "semantic" | "hybrid";

export const SEMANTIC_HONESTY_LABEL =
  "Simulated Semantic Match (Browser Synonym Map — NOT neural embedding inference)";

export interface RrfCandidateInput {
  id: string;
  slot: string;
  text: string;
  keywords?: string[];
  semanticTags?: string[];
}

export interface RankedChannelEntry {
  id: string;
  slot: string;
  rawScore: number;
  rank: number;
  rrfContribution: number;
}

export interface FusedRrfResult<T extends RrfCandidateInput = RrfCandidateInput> {
  item: T;
  lexicalScore: number;
  lexicalRank: number | null;
  lexicalContribution: number;
  simulatedSemanticScore: number;
  simulatedSemanticRank: number | null;
  simulatedSemanticContribution: number;
  rrfScore: number;
  /** Score used for sorting in the currently selected view mode. */
  modeScore: number;
  rank: number;
  sources: Array<"lexical" | "simulated-semantic">;
}

export interface RrfPipelineOutput<T extends RrfCandidateInput = RrfCandidateInput> {
  k: number;
  mode: RrfRetrievalMode;
  queryTerms: string[];
  lexicalRanking: RankedChannelEntry[];
  simulatedSemanticRanking: RankedChannelEntry[];
  fusedRanking: FusedRrfResult<T>[];
  activeRanking: FusedRrfResult<T>[];
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "do",
  "does",
  "for",
  "from",
  "how",
  "in",
  "is",
  "it",
  "my",
  "not",
  "of",
  "on",
  "or",
  "that",
  "the",
  "this",
  "to",
  "via",
  "was",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
]);

/**
 * Deterministic browser-side synonym / concept clusters used ONLY for the
 * Simulated Semantic Match channel (NOT neural embeddings).
 */
const CONCEPT_CLUSTERS: Record<string, readonly string[]> = {
  persistence: [
    "store",
    "stores",
    "storage",
    "persist",
    "persists",
    "persistence",
    "durable",
    "database",
    "db",
    "sqlite",
    "wal",
    "schema",
    "local",
    "local-first",
    "offline",
    "disk",
    "json",
    "provenance",
    "save",
    "saved",
    "keep",
    "memory",
    "memories",
    "fact",
    "facts",
  ],
  retrieval: [
    "retrieve",
    "retrieval",
    "search",
    "query",
    "lookup",
    "find",
    "fetch",
    "rank",
    "ranking",
    "ranks",
    "rrf",
    "reciprocal",
    "fusion",
    "fuse",
    "merge",
    "merges",
    "hybrid",
    "bm25",
    "lexical",
    "keyword",
    "dense",
    "vector",
    "embedding",
    "embeddings",
    "cosine",
    "similarity",
    "semantic",
    "rag",
    "recall",
    "context",
  ],
  graph: [
    "graph",
    "graph-assisted",
    "knowledge",
    "edge",
    "edges",
    "node",
    "nodes",
    "relation",
    "relations",
    "relationship",
    "opt-in",
    "benchmark",
    "benchmarks",
    "synthetic",
    "latency",
    "slow",
    "slower",
    "recall@5",
    "default",
    "disabled",
  ],
  style: [
    "style",
    "explanation",
    "explanations",
    "explain",
    "concise",
    "brief",
    "short",
    "technical",
    "trade-off",
    "trade-offs",
    "tradeoff",
    "prefer",
    "prefers",
    "preference",
    "preferences",
    "tone",
    "format",
    "answer",
    "answers",
    "communication",
  ],
  location: [
    "city",
    "location",
    "where",
    "live",
    "lives",
    "based",
    "residence",
    "address",
    "coimbatore",
    "chennai",
    "kpriet",
    "university",
    "college",
    "student",
    "studying",
    "cse",
    "cgpa",
    "campus",
    "india",
  ],
  privacy: [
    "privacy",
    "secret",
    "secrets",
    "credential",
    "credentials",
    "key",
    "keys",
    "token",
    "tokens",
    "password",
    "quarantine",
    "quarantined",
    "scanner",
    "boundary",
    "security",
    "redact",
    "redacted",
    "blocked",
  ],
  runtime: [
    "fastapi",
    "loopback",
    "daemon",
    "cli",
    "mcp",
    "stdio",
    "server",
    "process",
    "lock",
    "locks",
    "budget",
    "compile",
    "compiled",
    "knapsack",
    "python",
  ],
};

function lightStem(token: string): string {
  if (token.length <= 3) return token;
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith("ing") && token.length > 5) return token.slice(0, -3);
  if (token.endsWith("ed") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("es") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("s") && !token.endsWith("ss") && token.length > 3) {
    return token.slice(0, -1);
  }
  return token;
}

export function tokenizeText(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9@_-]+/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[-_]+|[-_]+$/g, ""))
    .filter((t) => t.length >= 2);
}

export function tokenizeQuery(query: string): string[] {
  const unique = new Set<string>();
  for (const token of tokenizeText(query)) {
    if (STOP_WORDS.has(token)) continue;
    unique.add(token);
  }
  return Array.from(unique);
}

function buildDocTokens(item: RrfCandidateInput): string[] {
  const parts = [
    item.slot.replace(/[._-]/g, " "),
    item.text,
    ...(item.keywords ?? []),
  ];
  return tokenizeText(parts.join(" "));
}

function conceptVectorForTerms(terms: string[]): Map<string, number> {
  const vec = new Map<string, number>();
  const stems = new Set(terms.map(lightStem));
  const rawSet = new Set(terms);

  for (const [cluster, members] of Object.entries(CONCEPT_CLUSTERS)) {
    let hits = 0;
    for (const member of members) {
      if (rawSet.has(member) || stems.has(lightStem(member))) {
        hits += 1;
      }
    }
    if (hits > 0) {
      // Sublinear weight prevents long docs with repeated synonyms from dominating unfairly.
      vec.set(cluster, 1 + Math.log(hits));
    }
  }
  return vec;
}

function cosineSimilarity(
  a: Map<string, number>,
  b: Map<string, number>
): number {
  if (a.size === 0 || b.size === 0) return 0;
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const [key, val] of a) {
    magA += val * val;
    const other = b.get(key);
    if (other !== undefined) {
      dot += val * other;
    }
  }
  for (const val of b.values()) {
    magB += val * val;
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function rrfTerm(rank: number | null, k: number): number {
  if (rank === null || rank <= 0) return 0;
  return 1 / (k + rank);
}

/**
 * Runs two genuinely separate candidate rankings (BM25-style lexical + browser
 * synonym-map simulated semantic) over the supplied eligible items, then combines
 * their 1-based ranks using true Reciprocal Rank Fusion: 1/(k + r_lex) + 1/(k + r_sem).
 *
 * Documents with 0 score in a channel receive rank = null and contribution = 0.
 */
export function computeRrfPipeline<T extends RrfCandidateInput>(
  items: readonly T[],
  query: string,
  options?: {
    k?: number;
    mode?: RrfRetrievalMode;
    /** Optional explicit query tokens (used by preset buttons on the homepage). */
    explicitTerms?: readonly string[];
  }
): RrfPipelineOutput<T> {
  const k = options?.k ?? DEFAULT_RRF_K;
  const mode = options?.mode ?? "hybrid";
  const queryTerms =
    options?.explicitTerms && options.explicitTerms.length > 0
      ? Array.from(new Set(options.explicitTerms.map((t) => t.toLowerCase())))
      : tokenizeQuery(query);

  if (items.length === 0 || queryTerms.length === 0) {
    return {
      k,
      mode,
      queryTerms,
      lexicalRanking: [],
      simulatedSemanticRanking: [],
      fusedRanking: [],
      activeRanking: [],
    };
  }

  // -------------------------------------------------------------------------
  // Channel 1: BM25-style lexical ranking (TF saturation + IDF + length norm)
  // -------------------------------------------------------------------------
  const docTokensList = items.map((item) => buildDocTokens(item));
  const avgDocLen =
    docTokensList.reduce((sum, toks) => sum + toks.length, 0) /
    Math.max(1, docTokensList.length);
  const N = items.length;
  const k1 = 1.2;
  const b = 0.75;

  const queryStems = queryTerms.map(lightStem);
  const docFreq = new Map<string, number>();

  for (const qStem of new Set(queryStems)) {
    let df = 0;
    for (const docToks of docTokensList) {
      if (docToks.some((t) => lightStem(t) === qStem || t.includes(qStem))) {
        df += 1;
      }
    }
    docFreq.set(qStem, df);
  }

  const lexicalRawScores = new Map<string, number>();
  const lexicalCandidates: { id: string; slot: string; rawScore: number }[] = [];

  items.forEach((item, idx) => {
    const docToks = docTokensList[idx];
    const dl = docToks.length;
    let score = 0;

    for (const qTerm of queryTerms) {
      const qStem = lightStem(qTerm);
      let tf = 0;
      for (const tok of docToks) {
        if (tok === qTerm) {
          tf += 1;
        } else if (lightStem(tok) === qStem && qStem.length >= 3) {
          tf += 0.85;
        }
      }
      if (tf === 0) continue;

      const df = docFreq.get(qStem) ?? 0;
      // BM25+ style smoothed IDF keeps positive signal on small demo corpora.
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      const denom = tf + k1 * (1 - b + b * (dl / Math.max(1, avgDocLen)));
      score += idf * ((tf * (k1 + 1)) / denom);
    }

    const rounded = Number(score.toFixed(4));
    lexicalRawScores.set(item.id, rounded);
    if (rounded > 0) {
      lexicalCandidates.push({ id: item.id, slot: item.slot, rawScore: rounded });
    }
  });

  lexicalCandidates.sort((a, bItem) =>
    bItem.rawScore !== a.rawScore
      ? bItem.rawScore - a.rawScore
      : a.id.localeCompare(bItem.id)
  );

  const lexicalRanking: RankedChannelEntry[] = lexicalCandidates.map((entry, idx) => {
    const rank = idx + 1;
    return {
      ...entry,
      rank,
      rrfContribution: rrfTerm(rank, k),
    };
  });

  const lexRankMap = new Map(lexicalRanking.map((e) => [e.id, e]));

  // -------------------------------------------------------------------------
  // Channel 2: Simulated Semantic Match (Browser Synonym Map — NOT embeddings)
  // -------------------------------------------------------------------------
  const queryConceptVec = conceptVectorForTerms(queryTerms);
  const semanticRawScores = new Map<string, number>();
  const semanticCandidates: { id: string; slot: string; rawScore: number }[] = [];

  for (const item of items) {
    const semanticSourceTerms = tokenizeText(
      [
        item.slot.replace(/[._-]/g, " "),
        item.text,
        ...(item.keywords ?? []),
        ...(item.semanticTags ?? []),
      ].join(" ")
    );
    const docConceptVec = conceptVectorForTerms(semanticSourceTerms);
    let sim = cosineSimilarity(queryConceptVec, docConceptVec);

    // Also allow explicit semanticTags overlap for custom browser-ingested notes.
    if (item.semanticTags && item.semanticTags.length > 0) {
      const tagSet = new Set(item.semanticTags.map((t) => lightStem(t.toLowerCase())));
      const tagHits = queryStems.filter((qs) => tagSet.has(qs)).length;
      if (tagHits > 0) {
        const tagBonus = (tagHits / Math.max(1, queryStems.length)) * 0.25;
        sim = Math.min(1, sim + tagBonus);
      }
    }

    const rounded = Number(sim.toFixed(4));
    semanticRawScores.set(item.id, rounded);
    if (rounded > 0) {
      semanticCandidates.push({ id: item.id, slot: item.slot, rawScore: rounded });
    }
  }

  semanticCandidates.sort((a, bItem) =>
    bItem.rawScore !== a.rawScore
      ? bItem.rawScore - a.rawScore
      : a.id.localeCompare(bItem.id)
  );

  const simulatedSemanticRanking: RankedChannelEntry[] = semanticCandidates.map(
    (entry, idx) => {
      const rank = idx + 1;
      return {
        ...entry,
        rank,
        rrfContribution: rrfTerm(rank, k),
      };
    }
  );

  const semRankMap = new Map(simulatedSemanticRanking.map((e) => [e.id, e]));

  // -------------------------------------------------------------------------
  // Post-fusion: Genuine Reciprocal Rank Fusion over union of ranked sets
  // -------------------------------------------------------------------------
  const fusedBase: Omit<FusedRrfResult<T>, "rank" | "modeScore">[] = items.map(
    (item) => {
      const lexEntry = lexRankMap.get(item.id) ?? null;
      const semEntry = semRankMap.get(item.id) ?? null;

      const lexicalRank = lexEntry?.rank ?? null;
      const simulatedSemanticRank = semEntry?.rank ?? null;

      const lexicalContribution = rrfTerm(lexicalRank, k);
      const simulatedSemanticContribution = rrfTerm(simulatedSemanticRank, k);
      const rrfScore = lexicalContribution + simulatedSemanticContribution;

      const sources: Array<"lexical" | "simulated-semantic"> = [];
      if (lexicalRank !== null) sources.push("lexical");
      if (simulatedSemanticRank !== null) sources.push("simulated-semantic");

      return {
        item,
        lexicalScore: lexicalRawScores.get(item.id) ?? 0,
        lexicalRank,
        lexicalContribution,
        simulatedSemanticScore: semanticRawScores.get(item.id) ?? 0,
        simulatedSemanticRank,
        simulatedSemanticContribution,
        rrfScore,
        sources,
      };
    }
  );

  const fusedSorted = [...fusedBase]
    .filter((entry) => entry.rrfScore > 0)
    .sort((a, bItem) =>
      bItem.rrfScore !== a.rrfScore
        ? bItem.rrfScore - a.rrfScore
        : a.item.id.localeCompare(bItem.item.id)
    )
    .map((entry, idx) => ({
      ...entry,
      modeScore: entry.rrfScore,
      rank: idx + 1,
    }));

  let activeRanking: FusedRrfResult<T>[];
  if (mode === "lexical") {
    activeRanking = fusedBase
      .filter((entry) => entry.lexicalRank !== null)
      .sort((a, bItem) => (a.lexicalRank ?? Infinity) - (bItem.lexicalRank ?? Infinity))
      .map((entry, idx) => ({
        ...entry,
        modeScore: entry.lexicalContribution,
        rank: idx + 1,
      }));
  } else if (mode === "semantic") {
    activeRanking = fusedBase
      .filter((entry) => entry.simulatedSemanticRank !== null)
      .sort(
        (a, bItem) =>
          (a.simulatedSemanticRank ?? Infinity) -
          (bItem.simulatedSemanticRank ?? Infinity)
      )
      .map((entry, idx) => ({
        ...entry,
        modeScore: entry.simulatedSemanticContribution,
        rank: idx + 1,
      }));
  } else {
    activeRanking = fusedSorted;
  }

  return {
    k,
    mode,
    queryTerms,
    lexicalRanking,
    simulatedSemanticRanking,
    fusedRanking: fusedSorted,
    activeRanking,
  };
}

export function formatRrfFormula(rank: number | null, k: number): string {
  if (rank === null) return "— (0.0000)";
  const contribution = rrfTerm(rank, k);
  return `#${rank} · 1/(${k}+${rank})=${contribution.toFixed(4)}`;
}
