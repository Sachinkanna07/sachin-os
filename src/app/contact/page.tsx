import { buildMetadata } from "@/lib/seo";
import { ContactPanel } from "@/components/contact/ContactPanel";
import {
  KineticHeadline,
  MaskedTextReveal,
  TextScramble,
} from "@/components/motion/TypographyPrimitives";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Sachin Kanna M via validated contact form, email client fallback, GitHub, LinkedIn, LeetCode, or download targeted 1-page résumés.",
  path: "/contact",
});

export default function ContactPage() {
  const initialRelayConfigured = Boolean(process.env.RESEND_API_KEY?.trim());

  return (
    <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-12 md:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-[#CBD2DF] pb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F141C]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#C8320F]"
            aria-hidden="true"
          />
          <TextScramble
            text="08 // CONTACT & INQUIRIES"
            trigger="mount"
            durationMs={260}
          />
        </div>

        <KineticHeadline
          as="h1"
          ariaLabel="Have an interesting problem? Let's build something."
          trigger="mount"
          wordStaggerMs={28}
          className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,4.2vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#0F141C]"
          segments={[
            { text: "Have an interesting problem?" },
            {
              text: "Let's build something.",
              className: "font-serif font-normal italic text-[#0035C5]",
            },
          ]}
        />

        <MaskedTextReveal trigger="mount" delayMs={60} yPx={8}>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.68] text-[#46505E]">
            Reach out regarding software engineering internships, applied AI
            engineering roles, full-stack product builds, or feedback on any
            SACHIN.OS case study.
          </p>
        </MaskedTextReveal>
      </header>

      <ContactPanel
        variant="page"
        initialRelayConfigured={initialRelayConfigured}
      />
    </div>
  );
}
