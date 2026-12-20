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
    classes: "border-[#141413] bg-[#C8F135] text-[#141413]",
    defaultLabel: "LIVE",
    showLiveDot: true,
  },
  SOURCE: {
    classes: "border-[#141413]/25 bg-[#FAF8F4] text-[#141413]",
    defaultLabel: "SOURCE",
  },
  ANDROID: {
    classes: "border-[#141413] bg-[#141413] text-[#FAF8F4]",
    defaultLabel: "ANDROID",
  },
  LOCAL: {
    classes: "border-[#DAD6CC] bg-[#EFECE3] text-[#595751]",
    defaultLabel: "LOCAL",
  },
  DEMO: {
    classes: "border-[#141413] bg-[#EFECE3] text-[#141413]",
    defaultLabel: "DEMO",
  },
  PROTOTYPE: {
    classes: "border-[#E84A27]/45 bg-[#E84A27]/10 text-[#A82E12]",
    defaultLabel: "PROTOTYPE",
  },
  "PRIVATE REPO": {
    classes: "border-[#DAD6CC] bg-[#EFECE3] text-[#595751]",
    defaultLabel: "PRIVATE REPO",
    showLock: true,
  },
  "PROTECTED PREVIEW": {
    classes: "border-[#A82E12]/45 bg-[#E84A27]/10 text-[#A82E12]",
    defaultLabel: "PROTECTED PREVIEW",
    showLock: true,
  },
  PLANNED: {
    classes: "border-[#DAD6CC] bg-[#F6F3EC] text-[#595751]",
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
      className={`inline-flex select-none items-center rounded-sm border font-mono font-semibold uppercase tracking-[0.12em] ${sizeClasses} ${style.classes} ${className}`.trim()}
    >
      {style.showLiveDot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#141413]"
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
