"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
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

const EMAIL_CHAR_PARTS = [
  [115, 97, 99, 104, 105, 110, 107, 97, 110, 110, 97, 115, 97, 110, 107, 97, 114],
  [103, 109, 97, 105, 108, 46, 99, 111, 109],
] as const;

const emptySubscribe = () => () => {};
function useClientEmail(): string | null {
  return useSyncExternalStore(
    emptySubscribe,
    () => assembleContactEmail(),
    () => null
  );
}

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  inquiryType: z
    .string()
    .trim()
    .min(2, "Please provide a brief inquiry topic.")
    .max(100, "Inquiry topic must be 100 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  companyWebsite: z.string().max(200).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const INQUIRY_PRESETS = [
  {
    id: "swe",
    label: "SWE Internship",
    inquiryType: "Software Engineering Internship Inquiry",
  },
  {
    id: "ai",
    label: "Applied AI",
    inquiryType: "Applied AI / Retrieval Engineering Discussion",
  },
  {
    id: "fullstack",
    label: "Full-Stack Role",
    inquiryType: "Full-Stack Product Engineering Opportunity",
  },
  {
    id: "arch",
    label: "Architecture Review",
    inquiryType: "Feedback / Question on SACHIN.OS Case Studies",
  },
] as const;

interface SubmissionStatus {
  kind: "success" | "fallback" | "error";
  text: string;
}

export interface ContactPanelProps {
  variant?: "closing" | "page";
}

function assembleContactEmail(): string {
  const local = String.fromCharCode(...EMAIL_CHAR_PARTS[0]);
  const domain = String.fromCharCode(...EMAIL_CHAR_PARTS[1]);
  return `${local}@${domain}`;
}

export function ContactPanel({ variant = "closing" }: ContactPanelProps) {
  const clientEmail = useClientEmail();
  const [copied, setCopied] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      companyWebsite: "",
    },
  });

  const watchedInquiryType = useWatch({ control, name: "inquiryType" });
  const watchedEmail = useWatch({ control, name: "email" });

  const activePresetObj = INQUIRY_PRESETS.find((p) => p.id === activePreset);
  const terminalTopic =
    activePresetObj && watchedInquiryType === activePresetObj.inquiryType
      ? activePresetObj.label
      : watchedInquiryType?.trim()
        ? watchedInquiryType.trim().slice(0, 48)
        : "SWE Internship";
  const terminalFrom = watchedEmail?.trim() ? watchedEmail.trim().slice(0, 42) : "";
  const terminalCommand = terminalFrom
    ? `POST /api/contact --topic "${terminalTopic}" --from "${terminalFrom}"`
    : `POST /api/contact --topic "${terminalTopic}" --fallback mailto`;

  const copyEmail = async () => {
    try {
      const target = assembleContactEmail();
      await navigator.clipboard.writeText(target);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const openDirectEmailClient = () => {
    const target = assembleContactEmail();
    window.location.assign(`mailto:${target}?subject=${encodeURIComponent("[SACHIN.OS] Direct Inquiry")}`);
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitting(true);
    setStatus(null);
    setPreparedMailto(null);

    const targetEmail = assembleContactEmail();
    const body = `From: ${values.name} (${values.email})\nInquiry Type: ${values.inquiryType}\n\n${values.message}`;
    const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(
      `[SACHIN.OS] ${values.inquiryType}`
    )}&body=${encodeURIComponent(body)}`;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          inquiryType: values.inquiryType,
          message: values.message,
          companyWebsite: values.companyWebsite ?? "",
        }),
      });

      const payload = (await response.json()) as {
        accepted?: boolean;
        deliveredVia?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.accepted) {
        setStatus({
          kind: "error",
          text:
            payload.error ||
            "Server validation could not accept this submission. Please review your entries.",
        });
        return;
      }

      if (payload.deliveredVia === "resend") {
        setStatus({
          kind: "success",
          text:
            payload.message ||
            "Inquiry validated and delivered via configured email relay.",
        });
        return;
      }

      setPreparedMailto(mailtoHref);
      setStatus({
        kind: "fallback",
        text:
          payload.message ||
          "Validated via server API; no outbound SMTP/Resend relay is configured in this deployment, please complete delivery via your email client.",
      });
    } catch {
      setPreparedMailto(mailtoHref);
      setStatus({
        kind: "fallback",
        text: "Could not reach /api/contact; you can open a pre-addressed draft in your email client below.",
      });
    } finally {
      setSubmitting(false);
    }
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
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A82E12]">
            07 · CLOSING DISPATCH · COIMBATORE, IN
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-[clamp(2rem,4.6vw,3.9rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#141413]">
            Have an interesting problem?{" "}
            <span className="font-serif font-normal italic text-[#A82E12]">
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
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A82E12]">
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

            {/* Obfuscated Client-Assembled Email Plate */}
            <div className="border border-[#141413]/25 bg-[#F6F3EC] p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E5C57]">
                Primary Email (Client-Assembled)
              </span>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={openDirectEmailClient}
                  className="break-all text-left font-mono text-xs font-semibold text-[#141413] underline decoration-[#DAD6CC] underline-offset-4 transition-colors hover:text-[#A82E12] hover:decoration-[#A82E12]"
                >
                  {clientEmail ?? "sachin [at] open via mail client"}
                </button>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border border-[#141413] bg-[#FAF8F4] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF8F4]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#A82E12]" aria-hidden="true" />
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
                    className="group flex items-center justify-between gap-3 py-3 text-xs transition-colors hover:text-[#A82E12]"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5C57]">
                        {item.label}
                      </span>
                      <span className="truncate font-mono text-xs font-medium text-[#141413] group-hover:text-[#A82E12]">
                        {item.handle}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#5E5C57] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A82E12]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/resume"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#141413] bg-[#141413] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:border-[#B83214] hover:bg-[#B83214]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume Centre (3 Targeted PDFs)</span>
          </Link>
        </div>

        {/* Right: Server-Validated Contact & Mailto Fallback */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="min-w-0 space-y-5 border border-[#DAD6CC] bg-[#F6F3EC] p-5 sm:p-7 lg:col-span-7"
        >
          <div className="flex items-start justify-between gap-3 border-b border-[#DAD6CC] pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141413]">
                Validated Contact Composer
              </p>
              <p className="mt-1 text-xs text-[#5E5C57]">
                Validates fields via <code className="font-mono">/api/contact</code>.
                If no outbound SMTP/Resend relay is configured in this
                deployment, prepares a clean mailto draft for your email client.
              </p>
            </div>
            <Mail className="h-4 w-4 shrink-0 text-[#A82E12]" aria-hidden="true" />
          </div>

          {/* Interactive Payload Preview (honest validation & fallback mode) */}
          <div
            aria-label="Live request preview for selected inquiry intent"
            className="overflow-hidden rounded-sm border border-[#141413] bg-[#141413] text-[#FAF8F4]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#2B2A27] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF8F4]/75">
              <div className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#E84A27]" />
                <span>request preview</span>
              </div>
              <span className="text-[#C8F135]">api validate + mailto fallback</span>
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
              const active =
                activePreset === preset.id &&
                watchedInquiryType === preset.inquiryType;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActivePreset(preset.id);
                    setValue("inquiryType", preset.inquiryType, {
                      shouldValidate: true,
                    });
                  }}
                  className={`min-h-[36px] border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27] ${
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

          {/* Hidden Honeypot Field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor={`contact-company-${variant}`}>Company Website</label>
            <input
              id={`contact-company-${variant}`}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("companyWebsite")}
            />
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
                maxLength={120}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? `contact-name-err-${variant}` : undefined
                }
                {...register("name")}
                placeholder="Recruiter or Engineer Name"
                className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#595751] focus-visible:border-[#E84A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]/35"
              />
              {errors.name && (
                <p
                  id={`contact-name-err-${variant}`}
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#A82E12]"
                >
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
                maxLength={254}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? `contact-email-err-${variant}` : undefined
                }
                {...register("email")}
                placeholder="you@company.com"
                className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#595751] focus-visible:border-[#E84A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]/35"
              />
              {errors.email && (
                <p
                  id={`contact-email-err-${variant}`}
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#A82E12]"
                >
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`contact-inquiry-${variant}`}
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413]"
            >
              Inquiry Type / Subject
            </label>
            <input
              id={`contact-inquiry-${variant}`}
              type="text"
              maxLength={100}
              aria-required="true"
              aria-invalid={Boolean(errors.inquiryType)}
              aria-describedby={
                errors.inquiryType ? `contact-inquiry-err-${variant}` : undefined
              }
              {...register("inquiryType")}
              placeholder="Internship Opportunity / Technical Discussion"
              className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#595751] focus-visible:border-[#E84A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]/35"
            />
            {errors.inquiryType && (
              <p
                id={`contact-inquiry-err-${variant}`}
                role="alert"
                className="mt-1 text-xs font-medium text-[#A82E12]"
              >
                {errors.inquiryType.message}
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
              maxLength={2000}
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? `contact-message-err-${variant}` : undefined
              }
              {...register("message")}
              placeholder="Share role details, project questions, or collaboration ideas..."
              className="mt-1.5 w-full border border-[#DAD6CC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#595751] focus-visible:border-[#E84A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E84A27]/35"
            />
            {errors.message && (
              <p
                id={`contact-message-err-${variant}`}
                role="alert"
                className="mt-1 text-xs font-medium text-[#A82E12]"
              >
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#B83214] bg-[#B83214] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:border-[#141413] hover:bg-[#141413] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{submitting ? "Validating..." : "Validate & Prepare"}</span>
            </button>

            {preparedMailto && (
              <a
                href={preparedMailto}
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#141413] bg-[#FAF8F4] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF8F4]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Email Client</span>
              </a>
            )}
          </div>

          <div aria-live="polite" aria-atomic="true" className="min-h-[1.25rem]">
            {status && (
              <p
                className={`border px-3.5 py-2.5 font-mono text-xs leading-relaxed ${
                  status.kind === "error"
                    ? "border-[#A82E12] bg-[#FAF8F4] text-[#A82E12]"
                    : "border-[#141413] bg-[#FAF8F4] text-[#141413]"
                }`}
              >
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
