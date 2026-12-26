"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Shield, Smartphone } from "lucide-react";

const SCREENS = [
  {
    id: "today",
    role: "Student Workspace",
    title: "Today Dashboard & Academic Overrides",
    src: "/images/projects/civora/student-today.png",
    alt: "Civora Android app Student Today dashboard emulator screenshot",
    highlights: [
      "Resolves the student's next class from semester timetables plus date-specific `academicOverrides` (`CLASS` / `CANCEL`).",
      "Surfaces Food, Bus, Events, Timetable, and Report quick actions with saved bottom-tab state.",
      "Displays real-time bus trip status safely without fabricating live telemetry when inactive.",
    ],
    securityNote:
      "Reads bounded department-scoped Firestore queries; missing data shows clean empty states rather than inventing classes.",
  },
  {
    id: "profile",
    role: "Accessibility & Preferences",
    title: "Dark Theme & Crash Opt-In Controls",
    src: "/images/projects/civora/student-dark.png",
    alt: "Civora Android app Dark mode profile settings emulator screenshot",
    highlights: [
      "Material 3 dark/light appearance toggle paired with boarding-stop & cohort personalization.",
      "Explicit opt-in toggle for optional crash diagnostics without attaching location history.",
    ],
    securityNote:
      "User profile edits cannot elevate `role`; privileged staff roles derive solely from server-issued Firebase custom claims.",
  },
  {
    id: "vendor",
    role: "Canteen Vendor Workspace",
    title: "Single-Canteen Order Fulfillment",
    src: "/images/projects/civora/vendor-order.png",
    alt: "Civora Android app Vendor order queue emulator screenshot",
    highlights: [
      "Scoped strictly to canteens assigned to the authenticated vendor UID.",
      "Displays server-priced integer paise totals (`pay at counter` pickup tokens).",
    ],
    securityNote:
      "Orders are created through Cloud Functions (`userId_requestId` idempotency key); direct client `foodOrders` writes are denied in `firestore.rules`.",
  },
  {
    id: "admin",
    role: "Administrator Workspace",
    title: "Staff Lifecycle & Operations Audit",
    src: "/images/projects/civora/admin-workspace.png",
    alt: "Civora Android app Admin operations workspace emulator screenshot",
    highlights: [
      "Supports admission approvals, staff invitation, and named responsibility transfer.",
      "Logs every privileged invitation or deactivation into an immutable `roleAudit` trail.",
    ],
    securityNote:
      "Supports large-font accessibility verification (`API 35` emulator tested) and token revocation on staff disablement.",
  },
];

export function CivoraWalkthroughLab({
  id = "civora-lab",
}: { id?: string } = {}) {
  const [activeId, setActiveId] = useState(SCREENS[0].id);
  const current = SCREENS.find((s) => s.id === activeId) ?? SCREENS[0];

  return (
    <div
      id={id || undefined}
      className="swiss-plate-dark scroll-mt-24 rounded p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#273142] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
            <span className="rounded bg-[#0047FF] px-2 py-0.5 font-semibold uppercase tracking-wider text-[#FFFFFF]">
              05 · Exhibition Plate · API 35 Emulator
            </span>
            <Link
              href="/projects/civora"
              className="inline-flex items-center gap-1 text-[#7AA2FF] hover:underline"
            >
              <span>Read Civora Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F3F5F8] sm:text-3xl">
            Civora Android{" "}
            <span className="font-serif font-normal italic swiss-italic-buffer">
              Guided Walkthrough
            </span>
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#B3BDCC]">
            Inspect actual Kotlin/Jetpack Compose emulator screens across
            Student, Vendor, and Admin workspaces alongside their Firestore and
            Cloud Functions authorization boundaries. Independently developed
            prototype targeting KPRIET (live Firestore API disabled; institutional
            endorsement unconfirmed).
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-2.5 lg:col-span-4">
          {SCREENS.map((screen, idx) => {
            const active = screen.id === current.id;
            return (
              <button
                key={screen.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveId(screen.id)}
                className={`w-full rounded border p-3.5 text-left transition-colors ${
                  active
                    ? "border-[#7AA2FF] bg-[#161D28]"
                    : "border-[#273142] bg-[#0F141C] hover:border-[#7AA2FF]/60"
                }`}
              >
                <div
                  className={`flex items-center justify-between font-mono text-[10px] uppercase tracking-wider ${
                    active ? "text-[#7AA2FF]" : "text-[#B3BDCC]"
                  }`}
                >
                  <span>
                    0{idx + 1} · {screen.role}
                  </span>
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[#F3F5F8]">
                  {screen.title}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid min-w-0 gap-5 rounded border border-[#273142] bg-[#161D28] p-5 md:grid-cols-12 lg:col-span-8">
          <div className="flex justify-center md:col-span-5">
            <div className="relative aspect-[9/19] w-52 overflow-hidden rounded-xl border-2 border-[#273142] bg-[#0F141C]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="208px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4 md:col-span-7">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7AA2FF]">
                {current.role}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F3F5F8]">
                {current.title}
              </h3>

              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#F3F5F8]/90">
                {current.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#7AA2FF]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-[#FF7A59]/50 bg-[#0F141C] p-4 text-xs text-[#F3F5F8]">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF7A59]">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Server &amp; Rules Boundary</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#B3BDCC]">
                {current.securityNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
