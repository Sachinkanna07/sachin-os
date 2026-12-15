import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  DIFFICULTY_LEVELS,
  GRILL_QUESTION_BANK,
  INTERVIEW_MODES,
  toPublicQuestion,
  type DifficultyLevel,
  type GrillQuestion,
  type InterviewMode,
} from "@/lib/grillme/question-bank";
import {
  evaluateWithOptionalAI,
  getServerAIStatus,
} from "@/lib/grillme/ai-provider";

// Sliding-window in-memory rate limit (per server instance)
const rateBuckets = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return true;
}

const nextSchema = z.object({
  action: z.literal("next"),
  mode: z.enum([
    "PROJECT_GRILL",
    "SOFTWARE_ENGINEERING",
    "AI_ENGINEERING",
    "BACKEND_ENGINEERING",
    "CYBERSECURITY",
    "RESUME_CROSS_EXAMINATION",
    "MOCK_PLACEMENT_INTERVIEW",
  ]),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced", "Expert"]),
  projectSlug: z.string().max(80).optional(),
  random: z.boolean().optional(),
  askedIds: z.array(z.string().max(80)).max(100).default([]),
});

const evaluateSchema = z.object({
  action: z.literal("evaluate"),
  questionId: z.string().min(2).max(80),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced", "Expert"]),
  answer: z
    .string()
    .trim()
    .min(5, "Please provide at least 5 characters in your technical response.")
    .max(3000, "Response must be 3000 characters or fewer."),
});

const requestSchema = z.discriminatedUnion("action", [
  nextSchema,
  evaluateSchema,
]);

function pickQuestion(params: {
  mode: InterviewMode;
  difficulty: DifficultyLevel;
  projectSlug?: string;
  random?: boolean;
  askedIds: string[];
}): { question: GrillQuestion; exactMatch: boolean } {
  const askedSet = new Set(params.askedIds);
  const unasked = GRILL_QUESTION_BANK.filter((q) => !askedSet.has(q.id));
  const pool = unasked.length > 0 ? unasked : GRILL_QUESTION_BANK;

  if (params.random) {
    const idx = Math.floor(Math.random() * pool.length);
    return { question: pool[idx], exactMatch: true };
  }

  // 1. Exact mode + project + difficulty
  if (params.projectSlug) {
    const byProjectDiff = pool.filter(
      (q) =>
        q.projectSlug === params.projectSlug &&
        q.difficulty === params.difficulty
    );
    if (byProjectDiff.length > 0) {
      return { question: byProjectDiff[0], exactMatch: true };
    }
    const byProject = pool.filter((q) => q.projectSlug === params.projectSlug);
    if (byProject.length > 0) {
      return { question: byProject[0], exactMatch: false };
    }
  }

  // 2. Exact mode + difficulty
  const byModeDiff = pool.filter(
    (q) => q.mode === params.mode && q.difficulty === params.difficulty
  );
  if (byModeDiff.length > 0) {
    return { question: byModeDiff[0], exactMatch: true };
  }

  // 3. Same mode, closest difficulty
  const byMode = pool.filter((q) => q.mode === params.mode);
  if (byMode.length > 0) {
    return { question: byMode[0], exactMatch: false };
  }

  // 4. Fallback to any remaining question in pool
  return { question: pool[0], exactMatch: false };
}

export function GET() {
  const status = getServerAIStatus();
  return NextResponse.json({
    ...status,
    modes: INTERVIEW_MODES,
    difficulties: DIFFICULTY_LEVELS,
    totalQuestions: GRILL_QUESTION_BANK.length,
    projects: [
      { slug: "contextos", name: "ContextOS" },
      { slug: "giggle-gallery", name: "Giggle Gallery" },
      { slug: "agentshield", name: "AgentShield" },
      { slug: "civora", name: "Civora" },
      { slug: "vsecure", name: "VSecure Networks" },
    ],
  });
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a minute before continuing." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid request parameters.",
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.action === "next") {
    const picked = pickQuestion(data);
    return NextResponse.json({
      question: toPublicQuestion(picked.question),
      exactMatch: picked.exactMatch,
      aiStatus: getServerAIStatus(),
    });
  }

  const question = GRILL_QUESTION_BANK.find((q) => q.id === data.questionId);
  if (!question) {
    return NextResponse.json(
      { error: "Unknown question identifier." },
      { status: 404 }
    );
  }

  const evaluation = await evaluateWithOptionalAI(
    question,
    data.answer,
    data.difficulty
  );

  return NextResponse.json({
    questionId: question.id,
    topic: question.topic,
    evaluation,
  });
}
