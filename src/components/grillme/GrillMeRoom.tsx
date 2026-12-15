"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Flame,
  History,
  Play,
  RotateCcw,
  Send,
  Shield,
  Shuffle,
  Sparkles,
  Square,
} from "lucide-react";
import {
  DIFFICULTY_LEVELS,
  INTERVIEW_MODES,
  type DifficultyLevel,
  type InterviewMode,
  type PublicGrillQuestion,
} from "@/lib/grillme/question-bank";
import type { GrillEvaluation } from "@/lib/grillme/evaluator";

interface TurnRecord {
  id: string;
  question: PublicGrillQuestion;
  answer: string;
  evaluation: GrillEvaluation;
  submittedAt: string;
}

interface AIStatusInfo {
  aiConfigured: boolean;
  providerLabel: string;
}

const STORAGE_KEY = "sachin-os-grillme-session-v1";
const PROJECT_FILTERS = [
  { slug: "", label: "All Topics / Modes" },
  { slug: "contextos", label: "ContextOS" },
  { slug: "giggle-gallery", name: "Giggle Gallery", label: "Giggle Gallery" },
  { slug: "agentshield", label: "AgentShield" },
  { slug: "civora", label: "Civora" },
  { slug: "vsecure", label: "VSecure Internship" },
];

export function GrillMeRoom({
  initialQuestion,
}: {
  initialQuestion: PublicGrillQuestion;
}) {
  const [mode, setMode] = useState<InterviewMode>(initialQuestion.mode);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(
    initialQuestion.difficulty
  );
  const [projectSlug, setProjectSlug] = useState<string>("");
  const [aiStatus, setAiStatus] = useState<AIStatusInfo>({
    aiConfigured: false,
    providerLabel: "Deterministic Rule-Based Evaluator",
  });

  const [currentQuestion, setCurrentQuestion] =
    useState<PublicGrillQuestion | null>(initialQuestion);
  const [exactMatchNote, setExactMatchNote] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [turns, setTurns] = useState<TurnRecord[]>([]);
  const [selectedTurnId, setSelectedTurnId] = useState<string | null>(null);
  const [sessionEnded, setSessionEnded] = useState(false);

  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Optional 15-minute timed mock interview
  const [timedMode, setTimedMode] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const hasHydratedRef = useRef(false);

  // Hydrate persisted browser session + fetch server AI status
  useEffect(() => {
    let active = true;
    fetch("/api/grillme")
      .then((r) => r.json())
      .then((d: AIStatusInfo) => {
        if (!active) return;
        if (typeof d.aiConfigured === "boolean" && d.providerLabel) {
          setAiStatus({
            aiConfigured: d.aiConfigured,
            providerLabel: d.providerLabel,
          });
        }
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (saved) {
            const parsed = JSON.parse(saved) as {
              mode?: InterviewMode;
              difficulty?: DifficultyLevel;
              projectSlug?: string;
              turns?: TurnRecord[];
              currentQuestion?: PublicGrillQuestion | null;
            };
            if (parsed.mode) setMode(parsed.mode);
            if (parsed.difficulty) setDifficulty(parsed.difficulty);
            if (typeof parsed.projectSlug === "string")
              setProjectSlug(parsed.projectSlug);
            if (Array.isArray(parsed.turns) && parsed.turns.length > 0) {
              setTurns(parsed.turns);
            }
            if (parsed.currentQuestion)
              setCurrentQuestion(parsed.currentQuestion);
          }
        } catch {
          // Ignore malformed storage
        } finally {
          hasHydratedRef.current = true;
        }
      })
      .catch(() => {
        hasHydratedRef.current = true;
      });
    return () => {
      active = false;
    };
  }, []);

  // Persist local session safely in browser storage only (after hydration)
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mode,
          difficulty,
          projectSlug,
          turns,
          currentQuestion,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [mode, difficulty, projectSlug, turns, currentQuestion]);

  // Countdown when timed mock mode is enabled
  useEffect(() => {
    if (!timedMode || sessionEnded) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSessionEnded(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timedMode, sessionEnded]);

  const fetchNextQuestion = useCallback(
    async (opts?: {
      random?: boolean;
      overrideMode?: InterviewMode;
      overrideDiff?: DifficultyLevel;
      overrideProject?: string;
      excludeIds?: string[];
    }) => {
      setLoadingQuestion(true);
      setErrorMsg(null);
      setSessionEnded(false);
      setSelectedTurnId(null);

      const askedIds = opts?.excludeIds ?? turns.map((t) => t.question.id);
      if (currentQuestion && !opts?.excludeIds) {
        askedIds.push(currentQuestion.id);
      }

      try {
        const res = await fetch("/api/grillme", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "next",
            mode: opts?.overrideMode ?? mode,
            difficulty: opts?.overrideDiff ?? difficulty,
            projectSlug: (opts?.overrideProject ?? projectSlug) || undefined,
            random: opts?.random ?? false,
            askedIds,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to fetch question.");
        }
        setCurrentQuestion(data.question);
        setExactMatchNote(
          data.exactMatch
            ? null
            : "No exact unseen match remained for this filter; loaded the closest unasked technical prompt."
        );
        if (data.aiStatus) setAiStatus(data.aiStatus);
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : "Failed to load question."
        );
      } finally {
        setLoadingQuestion(false);
      }
    },
    [mode, difficulty, projectSlug, turns, currentQuestion]
  );

  const handleSubmitAnswer = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!currentQuestion || evaluating) return;

    const trimmed = answer.trim();
    if (trimmed.length < 5) {
      setErrorMsg("Please enter at least 5 characters before submitting.");
      return;
    }

    setEvaluating(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/grillme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "evaluate",
          questionId: currentQuestion.id,
          difficulty,
          answer: trimmed,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Evaluation failed.");
      }

      const newTurn: TurnRecord = {
        id: `${currentQuestion.id}-${Date.now()}`,
        question: currentQuestion,
        answer: trimmed,
        evaluation: data.evaluation,
        submittedAt: new Date().toISOString(),
      };
      setTurns((prev) => [...prev, newTurn]);
      setSelectedTurnId(newTurn.id);
      setAnswer("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to evaluate answer."
      );
    } finally {
      setEvaluating(false);
    }
  };

  const handleRestart = () => {
    setTurns([]);
    setAnswer("");
    setSelectedTurnId(null);
    setSessionEnded(false);
    setSecondsLeft(15 * 60);
    setErrorMsg(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    fetchNextQuestion({ excludeIds: [] });
  };

  const sessionReport = useMemo(() => {
    if (turns.length === 0) return null;
    const total = turns.reduce((acc, t) => acc + t.evaluation.score, 0);
    const overallScore = Number((total / turns.length).toFixed(1));

    const topicMap = new Map<string, { sum: number; count: number }>();
    const missingFreq = new Map<string, number>();

    for (const t of turns) {
      const prev = topicMap.get(t.question.topic) ?? { sum: 0, count: 0 };
      topicMap.set(t.question.topic, {
        sum: prev.sum + t.evaluation.score,
        count: prev.count + 1,
      });
      for (const miss of t.evaluation.whatWasMissing) {
        if (!miss.startsWith("All core")) {
          missingFreq.set(miss, (missingFreq.get(miss) ?? 0) + 1);
        }
      }
    }

    const topicBreakdown = Array.from(topicMap.entries()).map(
      ([topic, stats]) => ({
        topic,
        avg: Number((stats.sum / stats.count).toFixed(1)),
        count: stats.count,
      })
    );

    const sortedTopics = [...topicBreakdown].sort((a, b) => b.avg - a.avg);
    const strongest = sortedTopics.filter((t) => t.avg >= 7).slice(0, 3);
    const weakest = sortedTopics
      .filter((t) => t.avg < 7)
      .reverse()
      .slice(0, 3);

    const repeatedMistakes = turns
      .flatMap((t) => t.evaluation.incorrectAssumptions)
      .slice(0, 5);

    const studyPriorities = Array.from(
      new Set(turns.flatMap((t) => t.evaluation.suggestedConcepts))
    ).slice(0, 6);

    return {
      overallScore,
      topicBreakdown,
      strongest,
      weakest,
      repeatedMistakes,
      studyPriorities,
      missingCount: missingFreq.size,
    };
  }, [turns]);

  const downloadReport = (format: "md" | "json") => {
    if (!sessionReport) return;
    let content = "";
    let mime = "text/plain";
    let ext = "md";

    if (format === "json") {
      content = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          evaluator: aiStatus.providerLabel,
          disclaimer:
            "Practice self-assessment report; scores are not externally validated certifications.",
          summary: sessionReport,
          turns,
        },
        null,
        2
      );
      mime = "application/json";
      ext = "json";
    } else {
      const lines = [
        "# SACHIN.OS — GRILLME INTERROGATION REPORT",
        `Exported: ${new Date().toISOString()}`,
        `Evaluator: ${aiStatus.providerLabel}`,
        `Overall Practice Score: ${sessionReport.overallScore} / 10 (${turns.length} questions)`,
        "",
        "> Note: Practice evaluation only; not an objectively validated certification result.",
        "",
        "## Topic Performance",
        ...sessionReport.topicBreakdown.map(
          (t) => `- ${t.topic}: ${t.avg}/10 (${t.count} question${t.count > 1 ? "s" : ""})`
        ),
        "",
        "## Recommended Study Priorities",
        ...sessionReport.studyPriorities.map((s) => `- ${s}`),
        "",
        "## Detailed Transcript",
        ...turns.flatMap((t, idx) => [
          `### Q${idx + 1}: ${t.question.topic} (${t.question.difficulty})`,
          `**Prompt:** ${t.question.prompt}`,
          `**Submitted Answer:** ${t.answer}`,
          `**Score:** ${t.evaluation.score}/10 (${t.evaluation.understandingLevel})`,
          `**Correct:** ${t.evaluation.whatWasCorrect.join(" ")}`,
          `**Missing:** ${t.evaluation.whatWasMissing.join(" ")}`,
          `**Improved Explanation:** ${t.evaluation.improvedExplanation}`,
          "",
        ]),
      ];
      content = lines.join("\n");
      mime = "text/markdown";
      ext = "md";
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sachin-os-grillme-report.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeTurn = selectedTurnId
    ? turns.find((t) => t.id === selectedTurnId) ?? null
    : turns[turns.length - 1] ?? null;

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="space-y-6">
      {/* Technical Status & Controls Bar */}
      <div className="rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#263449] pb-4">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-2.5 py-1 text-[#EDE9FE]">
              <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
              {aiStatus.providerLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#263449] bg-[#0E1625] px-2.5 py-1 text-[#9AA9BD]">
              <Shield className="h-3.5 w-3.5 text-[#4ADE80]" />
              Local Browser History Only
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setTimedMode((v) => !v);
                if (!timedMode) setSecondsLeft(15 * 60);
              }}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                timedMode
                  ? "border-[#67E8F9] bg-[#67E8F9]/15 text-[#67E8F9]"
                  : "border-[#263449] bg-[#0E1625] text-[#9AA9BD] hover:text-[#F8FAFC]"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>
                {timedMode ? `Timer: ${formatTimer(secondsLeft)}` : "Timed Mock (15m)"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => fetchNextQuestion({ random: true })}
              disabled={loadingQuestion}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#0E1625] px-3 py-1.5 font-mono text-xs text-[#F8FAFC] hover:border-[#67E8F9]/60"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#67E8F9]" />
              <span>Random Challenge</span>
            </button>

            <button
              type="button"
              onClick={() => setSessionEnded(true)}
              disabled={turns.length === 0}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#0E1625] px-3 py-1.5 font-mono text-xs text-[#67E8F9] hover:border-[#67E8F9]/60 disabled:opacity-40"
            >
              <Square className="h-3.5 w-3.5" />
              <span>End &amp; Report ({turns.length})</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-3 py-1.5 font-mono text-xs text-[#9AA9BD] hover:text-[#F8FAFC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Mode Selector (All 7 Modes) */}
        <div className="mt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#9AA9BD]">
            Interview Mode
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {INTERVIEW_MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMode(m.id);
                    fetchNextQuestion({ overrideMode: m.id });
                  }}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? "border-[#67E8F9] bg-[#0E1625]"
                      : "border-[#263449] bg-[#080D18]/75 hover:border-[#3b4f6e]"
                  }`}
                >
                  <div className="font-mono text-[11px] font-semibold text-[#67E8F9]">
                    {m.label}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#9AA9BD]">
                    {m.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty + Challenge by Project */}
        <div className="mt-4 grid gap-4 border-t border-[#263449] pt-4 md:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#9AA9BD]">
              Difficulty Level
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {DIFFICULTY_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setDifficulty(lvl);
                    fetchNextQuestion({ overrideDiff: lvl });
                  }}
                  className={`min-h-[36px] rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                    difficulty === lvl
                      ? "border-[#A78BFA] bg-[#A78BFA]/20 text-[#EDE9FE]"
                      : "border-[#263449] bg-[#080D18] text-[#9AA9BD] hover:text-[#F8FAFC]"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="project-grill-filter"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#9AA9BD]"
            >
              Challenge by Project / Domain
            </label>
            <select
              id="project-grill-filter"
              value={projectSlug}
              onChange={(e) => {
                const val = e.target.value;
                setProjectSlug(val);
                fetchNextQuestion({ overrideProject: val });
              }}
              className="mt-2 min-h-[38px] w-full rounded-lg border border-[#263449] bg-[#080D18] px-3 py-2 font-mono text-xs text-[#F8FAFC] focus:border-[#67E8F9]"
            >
              {PROJECT_FILTERS.map((pf) => (
                <option key={pf.slug} value={pf.slug}>
                  {pf.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Interrogation Layout: Question & Composer (Left) + History & Evaluation (Right) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Conversation & Answer Composer */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {sessionEnded && sessionReport ? (
            <div className="space-y-5 rounded-2xl border border-[#67E8F9]/50 bg-[#121D2E] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#263449] pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
                    END-OF-SESSION ASSESSMENT REPORT
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-bold text-[#F8FAFC]">
                    Overall Score: {sessionReport.overallScore} / 10
                  </h2>
                  <p className="mt-1 text-xs text-[#9AA9BD]">
                    Based on {turns.length} answered prompt{turns.length > 1 ? "s" : ""} ·{" "}
                    Practice evaluation only (not a validated certification).
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => downloadReport("md")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#67E8F9] px-3.5 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export .MD</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadReport("json")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#67E8F9]/60"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export .JSON</span>
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
                  Topic-Wise Performance
                </h3>
                <div className="mt-2 space-y-2">
                  {sessionReport.topicBreakdown.map((t) => (
                    <div
                      key={t.topic}
                      className="flex items-center justify-between rounded-lg border border-[#263449] bg-[#0E1625] px-3.5 py-2 text-xs"
                    >
                      <span className="text-[#F8FAFC]">{t.topic}</span>
                      <span className="font-mono font-semibold text-[#67E8F9]">
                        {t.avg} / 10
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#263449] bg-[#0E1625] p-4">
                  <h3 className="font-mono text-xs uppercase text-[#4ADE80]">
                    Strongest Areas
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#CBD5E1]">
                    {sessionReport.strongest.length > 0 ? (
                      sessionReport.strongest.map((s) => (
                        <li key={s.topic}>• {s.topic} ({s.avg}/10)</li>
                      ))
                    ) : (
                      <li>Keep iterating to lock in ≥7/10 scores.</li>
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#263449] bg-[#0E1625] p-4">
                  <h3 className="font-mono text-xs uppercase text-[#A78BFA]">
                    Weakest Areas &amp; Study Priorities
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#CBD5E1]">
                    {sessionReport.studyPriorities.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {sessionReport.repeatedMistakes.length > 0 && (
                <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs text-amber-100">
                  <p className="font-mono uppercase text-amber-300">
                    Incorrect Assumptions Flagged
                  </p>
                  <ul className="mt-2 space-y-1">
                    {sessionReport.repeatedMistakes.map((m, i) => (
                      <li key={i}>• {m}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSessionEnded(false);
                    fetchNextQuestion();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Continue Interview</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#F8FAFC]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Start Fresh Session</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#263449] pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#67E8F9]">
                  <Flame className="h-4 w-4 text-[#A78BFA]" />
                  <span>ACTIVE INTERROGATION PROMPT</span>
                </div>
                {currentQuestion && (
                  <span className="rounded border border-[#263449] bg-[#0E1625] px-2 py-0.5 font-mono text-[11px] text-[#9AA9BD]">
                    {currentQuestion.difficulty} · {currentQuestion.topic}
                  </span>
                )}
              </div>

              {exactMatchNote && (
                <p className="rounded-lg border border-[#263449] bg-[#0E1625] px-3 py-2 font-mono text-[11px] text-[#9AA9BD]">
                  {exactMatchNote}
                </p>
              )}

              <div aria-live="polite" className="min-h-[96px]">
                {loadingQuestion ? (
                  <p className="font-mono text-sm text-[#9AA9BD]">
                    Preparing challenge question...
                  </p>
                ) : currentQuestion ? (
                  <div>
                    <h2 className="font-display text-xl font-bold leading-snug text-[#F8FAFC] sm:text-2xl">
                      {currentQuestion.prompt}
                    </h2>
                    <p className="mt-2 font-mono text-xs text-[#9AA9BD]">
                      Hint: {currentQuestion.contextHint}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-[#9AA9BD]">
                    Select a mode or press Random Challenge to begin.
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmitAnswer} className="space-y-3">
                <label
                  htmlFor="grillme-answer"
                  className="block font-mono text-xs text-[#9AA9BD]"
                >
                  Your Technical Defense (Press Ctrl+Enter or Cmd+Enter to submit)
                </label>
                <textarea
                  id="grillme-answer"
                  rows={6}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                      e.preventDefault();
                      handleSubmitAnswer();
                    }
                  }}
                  placeholder="Explain the mechanism, architectural reasoning, implementation specifics, and trade-offs..."
                  className="w-full rounded-xl border border-[#263449] bg-[#080D18] p-3.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#67E8F9]"
                />

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#9AA9BD]">
                    {answer.trim().length} / 3000 chars · Ideal answer stays hidden until evaluated
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => fetchNextQuestion()}
                      disabled={loadingQuestion}
                      className="min-h-[40px] rounded-lg border border-[#263449] bg-[#0E1625] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#67E8F9]/60"
                    >
                      Skip / Next Prompt
                    </button>
                    <button
                      type="submit"
                      disabled={evaluating || !currentQuestion}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#67E8F9] px-5 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc] disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>
                        {evaluating ? "Evaluating..." : "Submit Defense"}
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Question History */}
          <div className="rounded-2xl border border-[#263449] bg-[#0E1625]/90 p-5">
            <div className="flex items-center justify-between border-b border-[#263449] pb-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9AA9BD]">
                <History className="h-3.5 w-3.5 text-[#67E8F9]" />
                <span>Session History ({turns.length})</span>
              </div>
              {sessionReport && (
                <span className="font-mono text-xs text-[#67E8F9]">
                  Avg: {sessionReport.overallScore} / 10
                </span>
              )}
            </div>

            {turns.length === 0 ? (
              <p className="mt-3 text-xs text-[#9AA9BD]">
                No evaluated answers yet. Submit your first response above to
                record feedback in this browser.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {turns.map((turn, idx) => {
                  const selected = activeTurn?.id === turn.id;
                  return (
                    <button
                      key={turn.id}
                      type="button"
                      onClick={() => setSelectedTurnId(turn.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                        selected
                          ? "border-[#67E8F9] bg-[#121D2E]"
                          : "border-[#263449] bg-[#080D18]/75 hover:border-[#3b4f6e]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <span className="block truncate font-mono text-[10px] text-[#67E8F9]">
                          Q{idx + 1} · {turn.question.topic}
                        </span>
                        <p className="truncate text-[#F8FAFC]">
                          {turn.question.prompt}
                        </p>
                      </div>
                      <span className="shrink-0 rounded border border-[#263449] bg-[#0E1625] px-2 py-0.5 font-mono text-xs font-bold text-[#67E8F9]">
                        {turn.evaluation.score}/10
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Structured Evaluation Output */}
        <div className="min-w-0 lg:col-span-5">
          <div
            aria-live="polite"
            className="rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5 sm:p-6"
          >
            <div className="border-b border-[#263449] pb-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
                EVALUATION DIAGNOSTIC
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                {activeTurn
                  ? `Score: ${activeTurn.evaluation.score} / 10 — ${activeTurn.evaluation.understandingLevel}`
                  : "Awaiting Your Technical Answer"}
              </h3>
            </div>

            {!activeTurn ? (
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#9AA9BD]">
                <p>
                  Answers are graded from 0–10 across five criteria (2 pts
                  each): Technical Correctness, Depth of Understanding,
                  Reasoning, Practical Implementation, and Clarity.
                </p>
                <p>
                  To protect interview integrity, the reference explanation stays
                  locked until you submit your defense.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-4 text-xs">
                <p className="rounded-lg border border-[#263449] bg-[#0E1625] px-3 py-2 font-mono text-[11px] text-[#9AA9BD]">
                  {activeTurn.evaluation.evaluatorNote}
                </p>

                {/* 5-Axis Score Grid */}
                <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                  {[
                    ["Correctness", activeTurn.evaluation.breakdown.technicalCorrectness],
                    ["Depth", activeTurn.evaluation.breakdown.depthOfUnderstanding],
                    ["Reasoning", activeTurn.evaluation.breakdown.reasoning],
                    ["Practicality", activeTurn.evaluation.breakdown.practicalImplementation],
                    ["Clarity", activeTurn.evaluation.breakdown.clarity],
                  ].map(([label, val]) => (
                    <div
                      key={String(label)}
                      className="flex items-center justify-between rounded-lg border border-[#263449] bg-[#080D18]/80 px-2.5 py-1.5"
                    >
                      <span className="text-[#9AA9BD]">{label}</span>
                      <span className="text-[#67E8F9]">{val} / 2</span>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-[#4ADE80]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>What Was Correct</span>
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[#CBD5E1]">
                    {activeTurn.evaluation.whatWasCorrect.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase text-amber-300">
                    What Was Missing
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[#CBD5E1]">
                    {activeTurn.evaluation.whatWasMissing.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>

                {activeTurn.evaluation.incorrectAssumptions.length > 0 && (
                  <div className="rounded-lg border border-rose-400/35 bg-rose-500/10 p-3">
                    <p className="font-mono text-[11px] uppercase text-rose-300">
                      Incorrect Assumptions
                    </p>
                    <ul className="mt-1.5 space-y-1 text-rose-100">
                      {activeTurn.evaluation.incorrectAssumptions.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-xl border border-[#263449] bg-[#080D18]/85 p-3.5">
                  <p className="font-mono text-[11px] uppercase text-[#67E8F9]">
                    Reference Technical Explanation
                  </p>
                  <p className="mt-1.5 leading-relaxed text-[#CBD5E1]">
                    {activeTurn.evaluation.improvedExplanation}
                  </p>
                </div>

                <div className="rounded-xl border border-[#A78BFA]/40 bg-[#A78BFA]/10 p-3.5">
                  <p className="font-mono text-[11px] uppercase text-[#EDE9FE]">
                    Challenging Follow-Up
                  </p>
                  <p className="mt-1.5 leading-relaxed text-[#F8FAFC]">
                    {activeTurn.evaluation.followUpQuestion}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase text-[#9AA9BD]">
                    Suggested Concepts to Review
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeTurn.evaluation.suggestedConcepts.map((c) => (
                      <span
                        key={c}
                        className="rounded border border-[#263449] bg-[#080D18] px-2 py-0.5 font-mono text-[10px] text-[#67E8F9]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
