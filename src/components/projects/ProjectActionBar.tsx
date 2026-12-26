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
    button: "min-h-[44px] px-4 py-2 text-xs",
    icon: "h-3.5 w-3.5",
    gap: "gap-2.5",
  },
  card: {
    button: "min-h-[38px] px-3 py-1.5 text-xs",
    icon: "h-3.5 w-3.5",
    gap: "gap-2",
  },
  compact: {
    button: "min-h-[34px] px-2.5 py-1 text-[11px]",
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
      {!hideCaseStudy && (
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="CASE →"
          className={`swiss-btn-primary inline-flex items-center gap-1.5 border border-[#0047FF] bg-[#0047FF] font-mono font-semibold uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors ${sizing.button}`}
        >
          <span>Case Study</span>
          <ArrowUpRight className={sizing.icon} aria-hidden="true" />
        </Link>
      )}

      {hasPublicDemo && project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor={project.statusKind === "DEMO" ? "DEMO ↗" : "LIVE ↗"}
          className={`inline-flex items-center gap-1.5 rounded border font-mono font-semibold uppercase tracking-[0.1em] transition-colors ${
            project.statusKind === "DEMO"
              ? "border-[#0F141C] bg-[#FFFFFF] text-[#0F141C] hover:bg-[#E8ECF2]"
              : "border-[#0F141C] bg-[#0F141C] text-[#F3F5F8] hover:border-[#0047FF] hover:bg-[#0047FF]"
          } ${sizing.button}`}
        >
          <ExternalLink className={sizing.icon} aria-hidden="true" />
          <span>
            {project.statusKind === "DEMO" ? "Interactive Demo" : "Live Demo"}
          </span>
        </a>
      )}

      {project.deploymentVisibility === "sso-protected" && (
        <StatusBadge kind="PROTECTED PREVIEW" size={badgeSize} />
      )}

      {project.repoVisibility === "public" && project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded border border-[#CBD2DF] bg-[#FFFFFF] font-mono font-medium uppercase tracking-[0.1em] text-[#0F141C] transition-colors duration-150 hover:border-[#0F141C] hover:bg-[#E8ECF2] ${sizing.button}`}
        >
          <FolderGit2 className={sizing.icon} aria-hidden="true" />
          <span>Source</span>
        </a>
      ) : (
        <StatusBadge kind="PRIVATE REPO" size={badgeSize} />
      )}

      {project.releaseUrl && (
        <a
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded border border-[#CBD2DF] bg-[#E8ECF2] font-mono font-medium uppercase tracking-[0.1em] text-[#0F141C] transition-colors duration-150 hover:border-[#0F141C] hover:bg-[#FFFFFF] ${sizing.button}`}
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

      {shouldShowLab && labHref && (
        <Link
          href={labHref}
          className={`inline-flex items-center gap-1.5 rounded border border-[#CBD2DF] bg-[#FFFFFF] font-mono font-medium uppercase tracking-[0.1em] text-[#0035C5] transition-colors duration-150 hover:border-[#0047FF] hover:bg-[#E8ECF2] ${sizing.button}`}
        >
          <FlaskConical
            className={`${sizing.icon} text-[#0035C5]`}
            aria-hidden="true"
          />
          <span>
            {variant === "showcase"
              ? (project.labLabel ?? "Interactive Lab")
              : "Interactive Lab"}
          </span>
        </Link>
      )}
    </div>
  );
}
