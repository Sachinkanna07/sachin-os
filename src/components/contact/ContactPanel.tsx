"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Copy, Download, ExternalLink, Mail, Send } from "lucide-react";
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

export function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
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
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-[#253247] bg-[#111B2C]/85 p-6 lg:col-span-5">
        <p className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
          DIRECT CHANNELS
        </p>
        <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Connect with {profile.name}
        </h3>
        <p className="text-sm text-[#94A3B8]">
          Open to software engineering internships, applied AI engineering
          roles, and technical collaborations. Phone number is intentionally
          reserved for downloadable resumes.
        </p>

        <div className="rounded-xl border border-[#253247] bg-[#080D18]/80 p-4">
          <span className="font-mono text-[10px] uppercase text-[#94A3B8]">
            Primary Email
          </span>
          <div className="mt-1 flex items-center justify-between gap-2">
            <a
              href={`mailto:${profile.contact.email}`}
              className="truncate font-mono text-xs text-[#67E8F9] hover:underline"
            >
              {profile.contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex shrink-0 items-center gap-1 rounded border border-[#253247] bg-[#111B2C] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC] hover:border-[#67E8F9]/60"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {[
            { label: "GitHub", value: "github.com/Sachinkanna07", href: profile.contact.github },
            { label: "LinkedIn", value: "linkedin.com/in/sachinkanna12", href: profile.contact.linkedin },
            { label: "LeetCode", value: "leetcode.com/u/sachinkanna12", href: profile.contact.leetcode },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#253247] bg-[#080D18]/75 px-4 py-3 text-xs transition-colors hover:border-[#67E8F9]/50"
            >
              <div>
                <span className="block font-mono text-[10px] uppercase text-[#94A3B8]">
                  {item.label}
                </span>
                <span className="font-mono text-[#F8FAFC]">{item.value}</span>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-[#67E8F9]" />
            </a>
          ))}
        </div>

        <Link
          href="/resume"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#67E8F9]/45 bg-[#67E8F9]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#67E8F9] hover:bg-[#67E8F9]/20"
        >
          <Download className="h-4 w-4" />
          <span>Go to Resume Centre (3 Targeted PDFs)</span>
        </Link>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-2xl border border-[#253247] bg-[#111B2C]/85 p-6 lg:col-span-7"
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#253247] pb-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#67E8F9]">
              SIGNAL TRANSMISSION COMPOSER
            </p>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Pick an intent preset or write directly; validates fields
              client-side and launches a mailto draft to {profile.contact.email}.
            </p>
          </div>
          <Mail className="h-4 w-4 text-[#67E8F9]" />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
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
                className={`rounded-md border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                  active
                    ? "border-[#67E8F9]/60 bg-[#67E8F9]/15 text-[#67E8F9]"
                    : "border-[#253247] bg-[#080D18] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                + {preset.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-xs text-[#94A3B8]">
              Your Name
            </label>
            <input
              type="text"
              {...register("name")}
              placeholder="Recruiter or Engineer Name"
              className="mt-1.5 w-full rounded-lg border border-[#253247] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#67E8F9] focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="block font-mono text-xs text-[#94A3B8]">
              Your Email
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-lg border border-[#253247] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#67E8F9] focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block font-mono text-xs text-[#94A3B8]">
            Subject
          </label>
          <input
            type="text"
            {...register("subject")}
            placeholder="Internship Opportunity / Technical Discussion"
            className="mt-1.5 w-full rounded-lg border border-[#253247] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#67E8F9] focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>
          )}
        </div>

        <div>
          <label className="block font-mono text-xs text-[#94A3B8]">
            Message
          </label>
          <textarea
            rows={4}
            {...register("message")}
            placeholder="Share role details, project questions, or collaboration ideas..."
            className="mt-1.5 w-full rounded-lg border border-[#253247] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#67E8F9] focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#67E8F9] px-5 py-2.5 text-sm font-semibold text-[#080D18] transition-colors hover:bg-[#a5f3fc]"
        >
          <Send className="h-4 w-4" />
          <span>Open Email Draft</span>
        </button>

        {preparedMailto && (
          <p className="font-mono text-xs text-[#67E8F9]">
            Draft prepared! If your mail client did not open automatically,{" "}
            <a href={preparedMailto} className="underline">
              click here to launch mailto
            </a>
            .
          </p>
        )}
      </form>
    </div>
  );
}
