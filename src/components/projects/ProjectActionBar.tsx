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
          data-cursor="LIVE ↗"
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#141413] bg-[#C8F135] font-mono font-semibold uppercase tracking-wider text-[#141413] transition-colors hover:bg-[#b8e222] ${sizing.button}`}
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
          className={`inline-flex items-center gap-1.5 rounded-sm font-mono font-semibold uppercase tracking-wider transition-colors ${sizing.button} ${
            hasPublicDemo
              ? "border border-[#141413] bg-[#FAF8F4] text-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4]"
              : "border border-[#141413] bg-[#141413] text-[#FAF8F4] hover:border-[#C93818] hover:bg-[#C93818]"
          }`}
        >
          <span>Case Study</span>
          <ArrowUpRight className={sizing.icon} aria-hidden="true" />
        </Link>
      )}

      {shouldShowLab && labHref && (
        <Link
          href={labHref}
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#E84A27]/45 bg-[#E84A27]/8 font-mono font-medium uppercase tracking-wider text-[#C93818] transition-colors hover:border-[#C93818] hover:bg-[#E84A27]/15 ${sizing.button}`}
        >
          <FlaskConical
            className={`${sizing.icon} text-[#C93818]`}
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
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] font-mono font-medium uppercase tracking-wider text-[#141413] transition-colors hover:border-[#141413] ${sizing.button}`}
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
          className={`inline-flex items-center gap-1.5 rounded-sm border border-[#DAD6CC] bg-[#EFECE3] font-mono font-medium uppercase tracking-wider text-[#141413] transition-colors hover:border-[#141413] ${sizing.button}`}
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
