import type { DifficultyLevel, GrillQuestion } from "./question-bank";

export interface ScoreBreakdown {
  technicalCorrectness: number; // 0-2
  depthOfUnderstanding: number; // 0-2
  reasoning: number; // 0-2
  practicalImplementation: number; // 0-2
  clarity: number; // 0-2
}

export interface GrillEvaluation {
  score: number; // 0-10
  understandingLevel: "Insufficient" | "Partial Understanding" | "Strong Understanding" | "Complete Understanding";
  breakdown: ScoreBreakdown;
  whatWasCorrect: string[];
  whatWasMissing: string[];
  incorrectAssumptions: string[];
  improvedExplanation: string;
  followUpQuestion: string;
  suggestedConcepts: string[];
  evaluatorType: "rule-based" | "ai-provider";
  evaluatorNote: string;
}

const REASONING_MARKERS = [
  "because",
  "therefore",
  "trade-off",
  "tradeoff",
  "whereas",
  "instead",
  "however",
  "prevents",
  "ensures",
  "so that",
  "latency",
  "failure",
];

const PRACTICAL_MARKERS = [
  "sqlite",
  "postgres",
  "postgresql",
  "wal",
  "transaction",
  "lock",
  "prisma",
  "drizzle",
  "jwt",
  "session",
  "cookie",
  "webhook",
  "zabbix",
  "seceon",
  "firestore",
  "mcp",
  "bm25",
  "rrf",
  "token",
  "paise",
  "csp",
  "httponly",
  "samesite",
  "o(1)",
  "o(n)",
  "explain",
];

const DIFFICULTY_WEIGHT: Record<DifficultyLevel, number> = {
  Beginner: 0.75,
  Intermediate: 0.9,
  Advanced: 1.0,
  Expert: 1.1,
};

export function evaluateAnswerRuleBased(
  question: GrillQuestion,
  answer: string,
  requestedDifficulty: DifficultyLevel
): GrillEvaluation {
  const normalized = answer.trim();
  const lower = normalized.toLowerCase();
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;

  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];

  for (const rule of question.requiredConcepts) {
    const hit = rule.keywords.some((kw) => lower.includes(kw.toLowerCase()));
    if (hit) {
      matchedConcepts.push(rule.label);
    } else {
      missingConcepts.push(rule.label);
    }
  }

  const incorrectAssumptions: string[] = [];
  for (const misc of question.misconceptions) {
    if (misc.pattern.test(normalized)) {
      incorrectAssumptions.push(misc.correction);
    }
  }

  const totalConcepts = Math.max(1, question.requiredConcepts.length);
  const conceptRatio = matchedConcepts.length / totalConcepts;
  const penalty = Math.min(1.0, incorrectAssumptions.length * 0.5);

  const rawCorrectness = Math.max(0, Math.min(2, conceptRatio * 2.2 - penalty));
  const reasoningHits = REASONING_MARKERS.filter((m) => lower.includes(m)).length;
  const practicalHits = PRACTICAL_MARKERS.filter((m) => lower.includes(m)).length;

  const difficultyScale = DIFFICULTY_WEIGHT[requestedDifficulty];
  const depthRaw =
    ((matchedConcepts.length >= 2 ? 1 : 0.4) + (wordCount >= 35 ? 1 : wordCount >= 18 ? 0.5 : 0)) /
    difficultyScale;
  const depthOfUnderstanding = Math.min(2, Number(depthRaw.toFixed(1)));
  const technicalCorrectness = Math.min(2, Number(rawCorrectness.toFixed(1)));
  const reasoning = Math.min(2, Number((Math.min(2, reasoningHits * 0.7) * (conceptRatio > 0 ? 1 : 0.4)).toFixed(1)));
  const practicalImplementation = Math.min(
    2,
    Number((Math.min(2, practicalHits * 0.65) * (conceptRatio > 0 ? 1 : 0.5)).toFixed(1))
  );
  const clarity =
    wordCount < 10
      ? 0.4
      : wordCount < 22
        ? 1.1
        : wordCount <= 180
          ? 2.0
          : 1.6;

  const rawSum =
    technicalCorrectness +
    depthOfUnderstanding +
    reasoning +
    practicalImplementation +
    clarity;

  const score = Math.max(0, Math.min(10, Math.round(rawSum)));

  let understandingLevel: GrillEvaluation["understandingLevel"] =
    "Insufficient";
  if (score >= 9 && missingConcepts.length === 0 && incorrectAssumptions.length === 0) {
    understandingLevel = "Complete Understanding";
  } else if (score >= 7) {
    understandingLevel = "Strong Understanding";
  } else if (score >= 4) {
    understandingLevel = "Partial Understanding";
  }

  const whatWasCorrect =
    matchedConcepts.length > 0
      ? matchedConcepts.map((c) => `Addressed: ${c}.`)
      : [
          "Attempted the problem, though key architectural mechanisms from the rubric were not explicitly identified.",
        ];

  const whatWasMissing =
    missingConcepts.length > 0
      ? missingConcepts.map((c) => `Missing concept: ${c}.`)
      : ["All core rubric concepts were covered."];

  const followUpQuestion =
    missingConcepts.length > 0
      ? `You skipped "${missingConcepts[0]}". ${question.followUpPrompt}`
      : question.followUpPrompt;

  return {
    score,
    understandingLevel,
    breakdown: {
      technicalCorrectness,
      depthOfUnderstanding,
      reasoning,
      practicalImplementation,
      clarity,
    },
    whatWasCorrect,
    whatWasMissing,
    incorrectAssumptions,
    improvedExplanation: question.idealExplanation,
    followUpQuestion,
    suggestedConcepts: question.studyConcepts,
    evaluatorType: "rule-based",
    evaluatorNote:
      "Evaluated deterministically on the server using rubric concept matching (no live LLM API key configured).",
  };
}
