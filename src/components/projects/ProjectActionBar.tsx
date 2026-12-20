import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  Tag,
} from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";

export interface ProjectActionBarProps {
  project: PortfolioProject;
  variant?: "showcase" | "card" | "compact";
  showLab?: boolean;
  labUseHashOnSystems?: boolean;
  hideCaseStudy?: boolean;
  className?: string;
}

const VARIANT_SIZES: Record<
  NonNullable<ProjectActionBarProps["variant"]>,
  { button: string; icon: string; gap: string }
> = {
  showcase: {
    button: "min-h-[38px] px-3.5 py-2 text-xs",
    icon: "h-3.5 w-3.5",
    gap: "gap-2.5",
  },
  card: {
    button: "min-h-[36px] px-3 py-1.5 text-xs",
    icon: "h-3.5 w-3.5",
    gap: "gap-2",
  },
  compact: {
    button: "min-h-[30px] px-2.5 py-1 text-[11px]",
    icon: "h-3 w-3",
    gap: "gap-1.5",
  },
};

export function ProjectActionBar({
  project,
  variant = "card",
  showLab,
  labUseHashOnSystems = false,
  hideCaseStudy = false,
  className = "",
}: ProjectActionBarProps) {
  const sizing = VARIANT_SIZES[variant];
  const shouldShowLab = showLab ?? variant !== "compact";
  const hasPublicDemo =
    project.deploymentVisibility === "public-live" && Boolean(project.demoUrl);
  const badgeSize = variant === "compact" ? "xs" : "sm";

  const labHref =
    project.labAnchor && labUseHashOnSystems && project.labAnchor.includes("#")
      ? `#${project.labAnchor.split("#")[1]}`
      : project.labAnchor;

  const releaseTag = project.releaseUrl?.split("/").pop();

  return (
    <div
      className={`flex flex-wrap items-center ${sizing.gap} ${className}`.trim()}
    >
      {hasPublicDemo && project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="LIVE ↗"
          className={`inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 font-semibold text-[#080D18] shadow-sm shadow-emerald-500/20 transition-colors hover:bg-emerald-300 ${sizing.button}`}
        >
          <ExternalLink className={sizing.icon} aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      )}

      {project.deploymentVisibility === "sso-protected" && (
        <StatusBadge kind="PROTECTED PREVIEW" size={badgeSize} />
      )}

      {!hideCaseStudy && (
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="CASE →"
          className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors ${sizing.button} ${
            hasPublicDemo
              ? "border border-[#67E8F9]/50 bg-[#67E8F9]/12 text-[#67E8F9] hover:bg-[#67E8F9]/22"
              : "bg-[#67E8F9] text-[#080D18] hover:bg-[#a5f3fc]"
          }`}
        >
          <span>Case Study</span>
          <ArrowUpRight className={sizing.icon} aria-hidden="true" />
        </Link>
      )}

      {shouldShowLab && labHref && (
        <Link
          href={labHref}
          className={`inline-flex items-center gap-1.5 rounded-lg border border-[#A78BFA]/45 bg-[#A78BFA]/15 font-medium text-[#EDE9FE] transition-colors hover:bg-[#A78BFA]/25 ${sizing.button}`}
        >
          <FlaskConical
            className={`${sizing.icon} text-[#A78BFA]`}
            aria-hidden="true"
          />
          <span>
            {variant === "showcase"
              ? (project.labLabel ?? "Interactive Lab")
              : "Lab"}
          </span>
        </Link>
      )}

      {project.repoVisibility === "public" && project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] font-medium text-[#F8FAFC] transition-colors hover:border-[#67E8F9]/60 ${sizing.button}`}
        >
          <FolderGit2 className={sizing.icon} aria-hidden="true" />
          <span>GitHub</span>
        </a>
      ) : (
        <StatusBadge kind="PRIVATE REPO" size={badgeSize} />
      )}

      {project.releaseUrl && (
        <a
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] font-mono font-medium text-[#67E8F9] transition-colors hover:border-[#67E8F9]/60 ${sizing.button}`}
        >
          <Tag className={sizing.icon} aria-hidden="true" />
          <span>
            {variant === "compact"
              ? (releaseTag ?? "Release")
              : releaseTag
                ? `Release ${releaseTag}`
                : "Release"}
          </span>
        </a>
      )}
    </div>
  );
}
