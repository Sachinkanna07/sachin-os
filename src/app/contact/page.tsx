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
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-[#DAD6CC] pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A82E12]">
          007 / Contact &amp; Inquiries
        </p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.02] tracking-tight text-[#141413] sm:text-5xl lg:text-6xl">
          Have an interesting problem?{" "}
          <span className="italic text-[#A82E12]">Let&apos;s build something.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#5E5C57]">
          Reach out regarding software engineering internships, applied AI
          engineering roles, full-stack product builds, or feedback on any
          SACHIN.OS case study.
        </p>
      </header>

      <ContactPanel variant="page" />
    </div>
  );
}
