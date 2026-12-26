"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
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

const HEADER_CONTROL_CHARS_RE = /[\r\n\x00-\x1f\x7f]/;
const MESSAGE_DISALLOWED_CONTROL_CHARS_RE = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/;

// Disable Zod v4 JIT `new Function` schema compilation so strict CSP (`script-src` without `'unsafe-eval'`) logs 0 violations.
z.config({ jitless: true });

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer.")
    .refine(
      (value) => !HEADER_CONTROL_CHARS_RE.test(value),
      "Control characters and line breaks are not allowed."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer.")
    .refine(
      (value) => !HEADER_CONTROL_CHARS_RE.test(value),
      "Control characters are not allowed."
    ),
  inquiryType: z
    .string()
    .trim()
    .min(2, "Please provide a brief inquiry topic.")
    .max(100, "Inquiry topic must be 100 characters or fewer.")
    .refine(
      (value) => !HEADER_CONTROL_CHARS_RE.test(value),
      "Control characters and line breaks are not allowed."
    ),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer.")
    .refine(
      (value) => !MESSAGE_DISALLOWED_CONTROL_CHARS_RE.test(value),
      "Disallowed control characters are not allowed."
    ),
  companyWebsite: z.string().max(200).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const INQUIRY_PRESETS = [
  {
    id: "swe",
    label: "Software Engineering Role",
    inquiryType: "Software Engineering Internship / Role Inquiry",
  },
  {
    id: "ai",
    label: "AI Systems Collaboration",
    inquiryType: "Applied AI & Systems Engineering Collaboration",
  },
  {
    id: "arch",
    label: "Project Architecture Inquiry",
    inquiryType: "Project Architecture / Case Study Inquiry",
  },
] as const;

interface SubmissionStatus {
  kind: "success" | "fallback" | "error";
  text: string;
}

type RelayCapability = "resend" | "mailto-fallback";

export interface ContactPanelProps {
  variant?: "closing" | "page";
  initialRelayConfigured?: boolean;
}

function assembleContactEmail(): string {
  const local = String.fromCharCode(...EMAIL_CHAR_PARTS[0]);
  const domain = String.fromCharCode(...EMAIL_CHAR_PARTS[1]);
  return `${local}@${domain}`;
}

export function ContactPanel({
  variant = "closing",
  initialRelayConfigured = false,
}: ContactPanelProps) {
  const clientEmail = useClientEmail();
  const [copied, setCopied] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus | null>(null);
  const [relayCapability, setRelayCapability] = useState<RelayCapability>(
    initialRelayConfigured ? "resend" : "mailto-fallback"
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/api/contact", { method: "GET", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { relayConfigured?: boolean } | null) => {
        if (cancelled) return;
        setRelayCapability(
          data?.relayConfigured ? "resend" : "mailto-fallback"
        );
      })
      .catch(() => {
        if (!cancelled) setRelayCapability("mailto-fallback");
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
        : "Software Engineering Role";
  const terminalFrom = watchedEmail?.trim()
    ? watchedEmail.trim().slice(0, 42)
    : "";
  const terminalCommand =
    relayCapability === "resend"
      ? terminalFrom
        ? `POST /api/contact --relay resend --topic "${terminalTopic}" --from "${terminalFrom}"`
        : `POST /api/contact --relay resend --topic "${terminalTopic}"`
      : terminalFrom
        ? `POST /api/contact --topic "${terminalTopic}" --from "${terminalFrom}" --fallback mailto`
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
    window.location.assign(
      `mailto:${target}?subject=${encodeURIComponent("[SACHIN.OS] Direct Inquiry")}`
    );
  };

  // Audit #11: Any field edit or preset switch immediately clears stale preparedMailto & status
  const clearPreparedDraft = () => {
    setPreparedMailto(null);
    setStatus(null);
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
        setRelayCapability("resend");
        setStatus({
          kind: "success",
          text:
            payload.message ||
            "Direct relay active: inquiry validated and delivered via Resend.",
        });
        return;
      }

      setRelayCapability("mailto-fallback");
      setPreparedMailto(mailtoHref);
      setStatus({
        kind: "fallback",
        text:
          payload.message ||
          "Validated via server API; mailto: fallback is active—complete delivery via your email client below.",
      });
    } catch {
      setRelayCapability("mailto-fallback");
      setPreparedMailto(mailtoHref);
      setStatus({
        kind: "fallback",
        text: "Could not reach /api/contact; mailto: fallback is active—open the pre-addressed draft below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isDirectRelay = relayCapability === "resend";

  return (
    <div
      id={variant === "closing" ? "contact-spread" : undefined}
      className={
        variant === "closing"
          ? "relative rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 sm:p-10 lg:p-12"
          : "relative rounded border border-[#CBD2DF] bg-[#FFFFFF] p-6 sm:p-9"
      }
    >
      {/* Blueprint Cobalt top registration accent bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] rounded-t bg-[#0047FF]"
      />

      {variant === "closing" && (
        <div className="mb-10 border-b border-[#CBD2DF] pb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            07 // CLOSING DISPATCH · COIMBATORE, IN
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-[clamp(2rem,4.4vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#0F141C]">
            Have an interesting problem?{" "}
            <span className="font-serif font-normal italic text-[#0035C5]">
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
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0035C5]">
                Direct Channels
              </p>
              {variant === "closing" ? (
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0F141C]">
                  {`Reach ${profile.name}`}
                </h3>
              ) : (
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0F141C]">
                  {`Connect with ${profile.name}`}
                </h2>
              )}
              <p className="mt-2 text-sm leading-relaxed text-[#46505E]">
                Open to software engineering internships, applied AI roles, and
                thoughtful technical collaborations. Use the validated form or
                direct email below.
              </p>
            </div>

            {/* Client-Assembled Email Plate */}
            <div className="rounded border border-[#CBD2DF] bg-[#F3F5F8] p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#46505E]">
                Primary Email (Client-Assembled)
              </span>
              <div className="mt-2 flex min-h-[40px] items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={openDirectEmailClient}
                  title={clientEmail ?? undefined}
                  className="min-w-0 flex-1 truncate py-1 text-left font-mono text-xs font-semibold text-[#0035C5] underline decoration-[#CBD2DF] underline-offset-4 transition-colors hover:decoration-[#0035C5]"
                >
                  {clientEmail ?? "sachin [at] open via mail client"}
                </button>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded border border-[#0F141C] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F141C] transition-colors hover:bg-[#0F141C] hover:text-[#FFFFFF]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3 w-3 text-[#0047FF]"
                        aria-hidden="true"
                      />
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
            <ul className="divide-y divide-[#CBD2DF] border-y border-[#CBD2DF]">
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
                    className="group flex items-center justify-between gap-3 py-3 text-xs transition-colors hover:text-[#0035C5]"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#46505E]">
                        {item.label}
                      </span>
                      <span className="truncate font-mono text-xs font-medium text-[#0F141C] group-hover:text-[#0035C5]">
                        {item.handle}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#46505E] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0035C5]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/resume"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded border border-[#0F141C] bg-[#0F141C] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F5F8] transition-colors hover:border-[#0047FF] hover:bg-[#0047FF]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume Centre (3 Targeted PDFs)</span>
          </Link>
        </div>

        {/* Right: Server-Validated Contact & Relay/Mailto Fallback */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="min-w-0 space-y-5 rounded border border-[#CBD2DF] bg-[#F3F5F8] p-5 sm:p-7 lg:col-span-7"
        >
          <div className="flex items-start justify-between gap-3 border-b border-[#CBD2DF] pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F141C]">
                Validated Contact Composer
              </p>
              <p className="mt-1 min-h-[2.25rem] text-xs leading-relaxed text-[#46505E]">
                {isDirectRelay
                  ? "Direct Resend relay is active on /api/contact."
                  : "Validates fields via /api/contact and prepares a mailto: draft fallback when outbound SMTP/Resend is unconfigured."}
              </p>
            </div>
            <Mail
              className="h-4 w-4 shrink-0 text-[#0035C5]"
              aria-hidden="true"
            />
          </div>

          {/* Interactive Payload Preview (#0F141C Deep Graphite Plate) */}
          <div
            aria-label="Live request preview for selected inquiry intent"
            className="overflow-hidden rounded border border-[#0F141C] bg-[#0F141C] text-[#F3F5F8]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#273142] bg-[#161D28] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B3BDCC]">
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#C8320F]"
                />
                <span>request preview</span>
              </div>
              <span className="whitespace-nowrap font-semibold text-[#7AA2FF]">
                {isDirectRelay
                  ? "direct relay active (resend)"
                  : "mailto: fallback mode"}
              </span>
            </div>
            <div className="overflow-x-auto px-3.5 py-2.5 font-mono text-[11px] leading-relaxed">
              <span className="select-none text-[#7AA2FF]">$ </span>
              <span className="break-all text-[#F3F5F8]">
                {terminalCommand}
              </span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[13px] w-[7px] translate-y-[2px] bg-[#7AA2FF] animate-pulse motion-reduce:animate-none"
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
                    clearPreparedDraft();
                    setActivePreset(preset.id);
                    setValue("inquiryType", preset.inquiryType, {
                      shouldValidate: true,
                    });
                  }}
                  className={`min-h-[38px] rounded border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-[#0F141C] bg-[#0F141C] text-[#F3F5F8]"
                      : "border-[#CBD2DF] bg-[#FFFFFF] text-[#46505E] hover:border-[#0F141C] hover:text-[#0F141C]"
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
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F141C]"
              >
                Your Name
              </label>
              <input
                id={`contact-name-${variant}`}
                type="text"
                autoComplete="name"
                maxLength={120}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? `contact-name-err-${variant}` : undefined
                }
                {...register("name", { onChange: clearPreparedDraft })}
                onInput={clearPreparedDraft}
                placeholder="Recruiter or Engineer Name"
                className="mt-1.5 w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0F141C] placeholder:text-[#46505E]/75 focus-visible:border-[#0047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]/25"
              />
              {errors.name && (
                <p
                  id={`contact-name-err-${variant}`}
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#C8320F]"
                >
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`contact-email-${variant}`}
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F141C]"
              >
                Your Email
              </label>
              <input
                id={`contact-email-${variant}`}
                type="email"
                autoComplete="email"
                maxLength={254}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? `contact-email-err-${variant}` : undefined
                }
                {...register("email", { onChange: clearPreparedDraft })}
                onInput={clearPreparedDraft}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0F141C] placeholder:text-[#46505E]/75 focus-visible:border-[#0047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]/25"
              />
              {errors.email && (
                <p
                  id={`contact-email-err-${variant}`}
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#C8320F]"
                >
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`contact-inquiry-${variant}`}
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F141C]"
            >
              Inquiry Type / Subject
            </label>
            <input
              id={`contact-inquiry-${variant}`}
              type="text"
              autoComplete="off"
              maxLength={100}
              aria-required="true"
              aria-invalid={Boolean(errors.inquiryType)}
              aria-describedby={
                errors.inquiryType
                  ? `contact-inquiry-err-${variant}`
                  : undefined
              }
              {...register("inquiryType", { onChange: clearPreparedDraft })}
              onInput={clearPreparedDraft}
              placeholder="Software Engineering Role / Architecture Inquiry"
              className="mt-1.5 w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0F141C] placeholder:text-[#46505E]/75 focus-visible:border-[#0047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]/25"
            />
            {errors.inquiryType && (
              <p
                id={`contact-inquiry-err-${variant}`}
                role="alert"
                className="mt-1 text-xs font-medium text-[#C8320F]"
              >
                {errors.inquiryType.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`contact-message-${variant}`}
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F141C]"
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
              {...register("message", { onChange: clearPreparedDraft })}
              onInput={clearPreparedDraft}
              placeholder="Share role details, project questions, or collaboration ideas..."
              className="mt-1.5 w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0F141C] placeholder:text-[#46505E]/75 focus-visible:border-[#0047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]/25"
            />
            {errors.message && (
              <p
                id={`contact-message-err-${variant}`}
                role="alert"
                className="mt-1 text-xs font-medium text-[#C8320F]"
              >
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="swiss-btn-primary inline-flex min-h-[46px] items-center gap-2 bg-[#0047FF] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {submitting
                  ? "Validating..."
                  : isDirectRelay
                    ? "Validate & Send"
                    : "Validate & Prepare"}
              </span>
            </button>

            {preparedMailto && (
              <a
                href={preparedMailto}
                className="inline-flex min-h-[46px] items-center gap-2 rounded border border-[#0F141C] bg-[#FFFFFF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0F141C] transition-colors hover:bg-[#0F141C] hover:text-[#FFFFFF]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Email Client</span>
              </a>
            )}
          </div>

          <div aria-live="polite" aria-atomic="true" className="min-h-[1.25rem]">
            {status && (
              <p
                role="status"
                className={`rounded border px-3.5 py-2.5 font-mono text-xs leading-relaxed ${
                  status.kind === "error"
                    ? "border-[#C8320F] bg-[#FFFFFF] text-[#C8320F]"
                    : status.kind === "success"
                      ? "border-[#0047FF] bg-[#FFFFFF] text-[#0035C5]"
                      : "border-[#0F141C] bg-[#FFFFFF] text-[#0F141C]"
                }`}
              >
                <strong className="mr-2 uppercase tracking-[0.1em]">
                  {status.kind === "error"
                    ? "[Validation Error]"
                    : status.kind === "success"
                      ? "[Direct Relay]"
                      : "[Mailto Fallback]"}
                </strong>
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
