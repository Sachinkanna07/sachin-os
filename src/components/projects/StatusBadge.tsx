import { Lock } from "lucide-react";
import type { ProjectStatusKind } from "@/data/projects";

export type StatusBadgeKind =
  | ProjectStatusKind
  | "PRIVATE REPO"
  | "PROTECTED PREVIEW";

export interface StatusBadgeProps {
  kind: StatusBadgeKind;
  label?: string;
  size?: "xs" | "sm";
  className?: string;
}

interface BadgeStyle {
  classes: string;
  defaultLabel: string;
  showLock?: boolean;
  showLiveDot?: boolean;
}

const BADGE_STYLES: Record<StatusBadgeKind, BadgeStyle> = {
  LIVE: {
    classes:
      "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
    defaultLabel: "LIVE",
    showLiveDot: true,
  },
  SOURCE: {
    classes:
      "border-[#67E8F9]/35 bg-[#67E8F9]/10 text-[#67E8F9]",
    defaultLabel: "SOURCE",
  },
  ANDROID: {
    classes:
      "border-[#A78BFA]/45 bg-[#A78BFA]/15 text-[#C4B5FD]",
    defaultLabel: "ANDROID",
  },
  LOCAL: {
    classes:
      "border-[#67E8F9]/25 bg-[#0E1625] text-[#9AA9BD]",
    defaultLabel: "LOCAL",
  },
  PROTOTYPE: {
    classes:
      "border-amber-400/35 bg-gradient-to-r from-amber-500/15 to-[#A78BFA]/15 text-amber-200",
    defaultLabel: "PROTOTYPE",
  },
  "PRIVATE REPO": {
    classes:
      "border-slate-600/50 bg-slate-800/75 text-slate-300",
    defaultLabel: "PRIVATE REPO",
    showLock: true,
  },
  "PROTECTED PREVIEW": {
    classes:
      "border-amber-400/40 bg-amber-500/12 text-amber-200",
    defaultLabel: "PROTECTED PREVIEW",
    showLock: true,
  },
  PLANNED: {
    classes:
      "border-slate-600/45 bg-slate-900/80 text-slate-300",
    defaultLabel: "PLANNED",
  },
};

export function StatusBadge({
  kind,
  label,
  size = "sm",
  className = "",
}: StatusBadgeProps) {
  const style = BADGE_STYLES[kind];
  const sizeClasses =
    size === "xs"
      ? "px-2 py-0.5 text-[10px] gap-1"
      : "px-2.5 py-0.5 text-[11px] gap-1.5";

  return (
    <span
      className={`inline-flex select-none items-center rounded-full border font-mono font-medium uppercase tracking-wider ${sizeClasses} ${style.classes} ${className}`.trim()}
    >
      {style.showLiveDot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
        />
      )}
      {style.showLock && (
        <Lock
          aria-hidden="true"
          className={size === "xs" ? "h-2.5 w-2.5 shrink-0" : "h-3 w-3 shrink-0"}
        />
      )}
      <span>{label ?? style.defaultLabel}</span>
    </span>
  );
}
