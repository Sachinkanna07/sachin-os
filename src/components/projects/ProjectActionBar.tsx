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
    button: "min-h-[40px] px-4 py-2 text-xs",
    icon: "h-3.5 w-3.5",
    gap: "gap-2.5",
  },
  card: {
    button: "min-h-[36px] px-3 py-1.5 text-xs",
    icon: "h-3.5 w-3.5",
    gap: "gap-2",
  },
  compact: {
    button: "min-h-[32px] px-2.5 py-1 text-[11px]",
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
          data-cursor={project.statusKind === "DEMO" ? "DEMO ↗" : "LIVE ↗"}
          className={`inline-flex items-center gap-1.5 rounded-sm border font-mono font-semibold uppercase tracking-wider transition-colors ${
            project.statusKind === "DEMO"
              ? "border-[#141413] bg-[#EFECE3] text-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4]"
              : "border-[#141413] bg-[#C8F135] text-[#141413] hover:bg-[#b8e222]"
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

      {!hideCaseStudy && (
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="CASE →"
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#141413] bg-[#141413] font-mono font-semibold uppercase tracking-wider text-[#FAF8F4] transition-colors duration-150 hover:border-[#E84A27] hover:bg-[#B83214] ${sizing.button}`}
        >
          <span>Case Study</span>
          <ArrowUpRight className={sizing.icon} aria-hidden="true" />
        </Link>
      )}

      {project.repoVisibility === "public" && project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#141413]/30 bg-[#FAF8F4] font-mono font-medium uppercase tracking-wider text-[#141413] transition-colors duration-150 hover:border-[#141413] hover:bg-[#EFECE3] ${sizing.button}`}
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
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#141413]/30 bg-[#EFECE3] font-mono font-medium uppercase tracking-wider text-[#141413] transition-colors duration-150 hover:border-[#141413] ${sizing.button}`}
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
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#C4BEB2] bg-transparent font-mono font-medium uppercase tracking-wider text-[#595751] transition-colors duration-150 hover:border-[#A82E12] hover:bg-[#FAF8F4] hover:text-[#A82E12] ${sizing.button}`}
        >
          <FlaskConical
            className={`${sizing.icon} text-[#A82E12]`}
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
