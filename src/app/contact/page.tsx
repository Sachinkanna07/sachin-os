import { buildMetadata } from "@/lib/seo";
import { ContactPanel } from "@/components/contact/ContactPanel";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Sachin Kanna M via email, GitHub, LinkedIn, LeetCode, or download role-targeted resumes.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#253247] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
          CONTACT · COMMUNICATION CHANNELS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Connect &amp; Collaborate
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#94A3B8]">
          Reach out regarding software engineering internships, applied AI
          engineering opportunities, or technical systems work.
        </p>
      </header>

      <ContactPanel />
    </div>
  );
}
