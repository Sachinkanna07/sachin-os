import { Lock } from "lucide-react";
import type { ProjectStatusKind } from "@/data/projects";

export type StatusBadgeKind =
  | ProjectStatusKind
  | "DEMO"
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
    classes: "border-[#0047FF] bg-[#0047FF] text-[#FFFFFF]",
    defaultLabel: "LIVE",
    showLiveDot: true,
  },
  SOURCE: {
    classes: "border-[#CBD2DF] bg-[#FFFFFF] text-[#0F141C]",
    defaultLabel: "SOURCE",
  },
  ANDROID: {
    classes: "border-[#0F141C] bg-[#0F141C] text-[#F3F5F8]",
    defaultLabel: "ANDROID",
  },
  LOCAL: {
    classes: "border-[#CBD2DF] bg-[#E8ECF2] text-[#0F141C]",
    defaultLabel: "LOCAL",
  },
  DEMO: {
    classes: "border-[#0035C5]/35 bg-[#FFFFFF] text-[#0035C5]",
    defaultLabel: "DEMO",
  },
  PROTOTYPE: {
    classes: "border-[#C8320F]/55 bg-[#FFFFFF] text-[#C8320F]",
    defaultLabel: "PROTOTYPE",
  },
  "PRIVATE REPO": {
    classes: "border-[#CBD2DF] bg-[#E8ECF2] text-[#46505E]",
    defaultLabel: "PRIVATE REPO",
    showLock: true,
  },
  "PROTECTED PREVIEW": {
    classes: "border-[#C8320F]/55 bg-[#FFFFFF] text-[#C8320F]",
    defaultLabel: "PROTECTED PREVIEW",
    showLock: true,
  },
  PLANNED: {
    classes: "border-[#CBD2DF] bg-[#F3F5F8] text-[#46505E]",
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
      className={`inline-flex select-none items-center rounded border font-mono font-semibold uppercase tracking-[0.12em] ${sizeClasses} ${style.classes} ${className}`.trim()}
    >
      {style.showLiveDot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]"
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
