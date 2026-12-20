"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Please provide a brief subject."),
  message: z.string().min(10, "Message should be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const INQUIRY_PRESETS = [
  {
    id: "swe",
    label: "SWE Internship",
    subject: "Software Engineering Internship Inquiry",
  },
  {
    id: "ai",
    label: "Applied AI",
    subject: "Applied AI / Retrieval Engineering Discussion",
  },
  {
    id: "fullstack",
    label: "Full-Stack Role",
    subject: "Full-Stack Product Engineering Opportunity",
  },
  {
    id: "arch",
    label: "Architecture Review",
    subject: "Feedback / Question on SACHIN.OS Case Studies",
  },
] as const;

export interface ContactPanelProps {
  variant?: "closing" | "page";
}

export function ContactPanel({ variant = "closing" }: ContactPanelProps) {
  const [copied, setCopied] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const watchedSubject = useWatch({ control, name: "subject" });
  const watchedEmail = useWatch({ control, name: "email" });

  const activePresetObj = INQUIRY_PRESETS.find((p) => p.id === activePreset);
  const terminalTopic =
    activePresetObj && watchedSubject === activePresetObj.subject
      ? activePresetObj.label
      : watchedSubject?.trim()
        ? watchedSubject.trim().slice(0, 48)
        : "SWE Internship";
  const terminalFrom = watchedEmail?.trim() ? watchedEmail.trim().slice(0, 42) : "";
  const terminalCommand = terminalFrom
    ? `contact --to ${profile.contact.email} --topic "${terminalTopic}" --from "${terminalFrom}"`
    : `contact --to ${profile.contact.email} --topic "${terminalTopic}"`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const onSubmit = (values: ContactFormValues) => {
    const body = `From: ${values.name} (${values.email})\n\n${values.message}`;
    const href = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
      `[SACHIN.OS] ${values.subject}`
    )}&body=${encodeURIComponent(body)}`;
    setPreparedMailto(href);
    window.location.assign(href);
  };

  return (
    <div
      id={variant === "closing" ? "contact-spread" : undefined}
      className={
        variant === "closing"
          ? "relative border border-[#141413] bg-[#FAF8F4] p-6 sm:p-10 lg:p-12"
          : "relative border border-[#DAD6CC] bg-[#FAF8F4] p-6 sm:p-9"
      }
    >
      {/* Vermilion editorial registration accent bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[4px] bg-[#E84A27]"
      />

      {variant === "closing" && (
        <div className="mb-10 border-b border-[#DAD6CC] pb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C93818]">
            07 · CLOSING DISPATCH · COIMBATORE, IN
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-[clamp(2rem,4.6vw,3.9rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#141413]">
            Have an interesting problem?{" "}
            <span className="font-serif font-normal italic text-[#C93818]">
              Let&apos;s build something.
            </span>
          </h2>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Direct Channels */}
        <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-5">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C93818]">
                Direct Channels
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#141413]">
                {variant === "closing"
                  ? `Reach ${profile.name}`
                  : `Connect with ${profile.name}`}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5C57]">
                Open to software engineering internships, applied AI roles, and
                thoughtful technical collaborations. Phone number is reserved
                for downloadable PDF résumés.
              </p>
            </div>

            {/* Copyable Email Plate */}
            <div className="border border-[#141413]/25 bg-[#F6F3EC] p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E5C57]">
                Primary Email
              </span>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="break-all font-mono text-xs font-semibold text-[#141413] hover:text-[#C93818]"
                >
                  {profile.contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border border-[#141413] bg-[#FAF8F4] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF8F4]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#C93818]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Verified External Profiles */}
            <ul className="divide-y divide-[#DAD6CC] border-y border-[#DAD6CC]">
              {[
                {
                  label: "GitHub",
                  handle: "github.com/Sachinkanna07",
                  href: profile.contact.github,
                },
                {
                  label: "LinkedIn",
                  handle: "linkedin.com/in/sachinkanna12",
                  href: profile.contact.linkedin,
                },
                {
                  label: "LeetCode",
                  handle: "leetcode.com/u/sachinkanna12",
                  href: profile.contact.leetcode,
                },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-3 text-xs transition-colors hover:text-[#C93818]"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5C57]">
                        {item.label}
                      </span>
                      <span className="truncate font-mono text-xs font-medium text-[#141413] group-hover:text-[#C93818]">
                        {item.handle}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#5E5C57] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C93818]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/resume"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#141413] bg-[#141413] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:border-[#E84A27] hover:bg-[#E84A27]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume Centre (3 Targeted PDFs)</span>
          </Link>
        </div>

        {/* Right: Validated Mailto Composer */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="min-w-0 space-y-5 border border-[#DAD6CC] bg-[#F6F3EC] p-5 sm:p-7 lg:col-span-7"
        >
          <div className="flex items-start justify-between gap-3 border-b border-[#DAD6CC] pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141413]">
                Mailto Composer
              </p>
              <p className="mt-1 text-xs text-[#5E5C57]">
                Client-side validation prepares a pre-addressed email draft to{" "}
                {profile.contact.email}. No server tracking or third-party form
                storage.
              </p>
            </div>
            <Mail className="h-4 w-4 shrink-0 text-[#C93818]" aria-hidden="true" />
          </div>

          {/* Interactive Terminal Command Preview (client-side mailto formatter only) */}
          <div
            aria-label="Live command preview for selected inquiry intent"
            className="overflow-hidden rounded-sm border border-[#141413] bg-[#141413] text-[#FAF8F4]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#2B2A27] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF8F4]/60">
              <div className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#E84A27]" />
                <span>dispatch preview</span>
              </div>
              <span className="text-[#C8F135]">local mailto</span>
            </div>
            <div className="overflow-x-auto px-3.5 py-2.5 font-mono text-[11px] leading-relaxed">
              <span className="select-none text-[#C8F135]">$ </span>
              <span className="break-all text-[#FAF8F4]">{terminalCommand}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[13px] w-[7px] translate-y-[2px] bg-[#C8F135] animate-pulse motion-reduce:animate-none"
              />
            </div>
          </div>

          {/* Intent Presets */}
          <div className="flex flex-wrap gap-2">
            {INQUIRY_PRESETS.map((preset) => {
              const active = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setActivePreset(preset.id);
                    setValue("subject", preset.subject, { shouldValidate: true });
                  }}
                  className={`min-h-[32px] border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-[#141413] bg-[#141413] text-[#FAF8F4]"
                      : "border-[#DAD6CC] bg-[#FAF8F4] text-[#5E5C57] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  + {preset.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`contact-name-${variant}`}
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413]"
              >
                Your Name
              </label>
              <input
                id={`contact-name-${variant}`}
                type="text"
                {...register("name")}
                placeholder="Recruiter or Engineer Name"
                className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#77756F] focus:border-[#E84A27] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs font-medium text-[#C93818]">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`contact-email-${variant}`}
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413]"
              >
                Your Email
              </label>
              <input
                id={`contact-email-${variant}`}
                type="email"
                {...register("email")}
                placeholder="you@company.com"
                className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#77756F] focus:border-[#E84A27] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-[#C93818]">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`contact-subject-${variant}`}
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413]"
            >
              Subject
            </label>
            <input
              id={`contact-subject-${variant}`}
              type="text"
              {...register("subject")}
              placeholder="Internship Opportunity / Technical Discussion"
              className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#77756F] focus:border-[#E84A27] focus:outline-none"
            />
            {errors.subject && (
              <p className="mt-1 text-xs font-medium text-[#C93818]">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`contact-message-${variant}`}
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413]"
            >
              Message
            </label>
            <textarea
              id={`contact-message-${variant}`}
              rows={4}
              {...register("message")}
              placeholder="Share role details, project questions, or collaboration ideas..."
              className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#77756F] focus:border-[#E84A27] focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1 text-xs font-medium text-[#C93818]">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#E84A27] bg-[#E84A27] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:border-[#141413] hover:bg-[#141413]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Email Draft</span>
            </button>

            {preparedMailto && (
              <p className="font-mono text-xs text-[#C93818]">
                Draft ready —{" "}
                <a href={preparedMailto} className="underline">
                  launch mail client
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
