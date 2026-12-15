import { z } from "zod";
import type { DifficultyLevel, GrillQuestion } from "./question-bank";
import { evaluateAnswerRuleBased, type GrillEvaluation } from "./evaluator";

const aiResponseSchema = z.object({
  score: z.number().min(0).max(10),
  understandingLevel: z.enum([
    "Insufficient",
    "Partial Understanding",
    "Strong Understanding",
    "Complete Understanding",
  ]),
  breakdown: z.object({
    technicalCorrectness: z.number().min(0).max(2),
    depthOfUnderstanding: z.number().min(0).max(2),
    reasoning: z.number().min(0).max(2),
    practicalImplementation: z.number().min(0).max(2),
    clarity: z.number().min(0).max(2),
  }),
  whatWasCorrect: z.array(z.string()).min(1).max(6),
  whatWasMissing: z.array(z.string()).min(1).max(6),
  incorrectAssumptions: z.array(z.string()).max(6),
  improvedExplanation: z.string().min(10).max(1800),
  followUpQuestion: z.string().min(5).max(500),
  suggestedConcepts: z.array(z.string()).min(1).max(6),
});

export function getServerAIStatus(): {
  aiConfigured: boolean;
  providerLabel: string;
} {
  if (process.env.GEMINI_API_KEY) {
    return { aiConfigured: true, providerLabel: "Server Gemini API" };
  }
  if (process.env.OPENAI_API_KEY) {
    return { aiConfigured: true, providerLabel: "Server OpenAI API" };
  }
  return {
    aiConfigured: false,
    providerLabel: "Deterministic Rule-Based Evaluator",
  };
}

export async function evaluateWithOptionalAI(
  question: GrillQuestion,
  answer: string,
  difficulty: DifficultyLevel
): Promise<GrillEvaluation> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (!geminiKey && !openaiKey) {
    return evaluateAnswerRuleBased(question, answer, difficulty);
  }

  const systemPrompt = `You are a strict principal software engineer conducting a technical interview at difficulty "${difficulty}".
Evaluate the candidate's answer strictly against the verified question rubric below.
Return ONLY valid JSON matching this schema:
{
  "score": number (0-10 integer),
  "understandingLevel": "Insufficient" | "Partial Understanding" | "Strong Understanding" | "Complete Understanding",
  "breakdown": { "technicalCorrectness": 0..2, "depthOfUnderstanding": 0..2, "reasoning": 0..2, "practicalImplementation": 0..2, "clarity": 0..2 },
  "whatWasCorrect": string[],
  "whatWasMissing": string[],
  "incorrectAssumptions": string[],
  "improvedExplanation": string,
  "followUpQuestion": string,
  "suggestedConcepts": string[]
}
Question: ${question.prompt}
Expected Concepts: ${question.requiredConcepts.map((c) => c.label).join("; ")}
Reference Explanation: ${question.idealExplanation}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    let rawJsonText = "";
    let providerName = "Server AI Evaluator";

    if (geminiKey) {
      providerName = "Server Gemini API";
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: `${systemPrompt}\n\nCandidate Answer:\n${answer}` }],
              },
            ],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
          signal: controller.signal,
        }
      );
      clearTimeout(timeout);
      if (!res.ok) throw new Error(`Gemini status ${res.status}`);
      const json = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      rawJsonText = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    } else if (openaiKey) {
      providerName = "Server OpenAI API";
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: answer },
          ],
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) throw new Error(`OpenAI status ${res.status}`);
      const json = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      rawJsonText = json.choices?.[0]?.message?.content ?? "";
    }

    const parsed = aiResponseSchema.parse(JSON.parse(rawJsonText));
    return {
      ...parsed,
      score: Math.round(parsed.score),
      evaluatorType: "ai-provider",
      evaluatorNote: `Evaluated via ${providerName} using server-side credentials and structured rubric validation.`,
    };
  } catch {
    const fallback = evaluateAnswerRuleBased(question, answer, difficulty);
    return {
      ...fallback,
      evaluatorNote:
        "Server AI provider was unavailable or timed out; safely fell back to the deterministic rule-based evaluator.",
    };
  }
}
