import { buildMetadata } from "@/lib/seo";
import { GrillMeRoom } from "@/components/grillme/GrillMeRoom";
import { GRILL_QUESTION_BANK, toPublicQuestion } from "@/lib/grillme/question-bank";

export const metadata = buildMetadata({
  title: "GRILLME — Engineering Interrogation Room",
  description:
    "Challenge Sachin Kanna M's engineering decisions, test architectural depth across ContextOS, Giggle Gallery, AgentShield, and CS fundamentals.",
  path: "/grillme",
});

export default function GrillMePage() {
  const initialQuestion = toPublicQuestion(GRILL_QUESTION_BANK[0]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#263449] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
          INTERACTIVE INTERROGATION ROOM · SACHIN.OS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          GRILLME — The Engineering Interrogation Room
        </h1>
        <p className="mt-2 max-w-3xl text-base text-[#CBD5E1]">
          &ldquo;Your portfolio claims are now on trial. Pick a project,
          challenge an engineering decision, and see how well it stands up.&rdquo;
        </p>
        <p className="mt-2 max-w-3xl text-xs text-[#9AA9BD]">
          Privacy &amp; transparency notice: Sessions are stored strictly in
          your browser&apos;s localStorage. When no server LLM API key is
          configured, answers are evaluated deterministically by the server
          rubric engine rather than pretending to be a live LLM.
        </p>
      </header>

      <GrillMeRoom initialQuestion={initialQuestion} />
    </div>
  );
}
