"use client";

import dynamic from "next/dynamic";

const ContextOSPlayground = dynamic(
  () =>
    import("@/components/playgrounds/ContextOSPlayground").then(
      (m) => m.ContextOSPlayground
    ),
  { loading: () => <LabSkeleton title="Loading ContextOS Lab..." /> }
);

const AgentShieldPlayground = dynamic(
  () =>
    import("@/components/playgrounds/AgentShieldPlayground").then(
      (m) => m.AgentShieldPlayground
    ),
  { loading: () => <LabSkeleton title="Loading AgentShield Policy Lab..." /> }
);

const KishWorkflowLab = dynamic(
  () =>
    import("@/components/playgrounds/KishWorkflowLab").then(
      (m) => m.KishWorkflowLab
    ),
  { loading: () => <LabSkeleton title="Loading KISH Bilingual Lab..." /> }
);

const GiggleGalleryDemoLab = dynamic(
  () =>
    import("@/components/playgrounds/GiggleGalleryDemoLab").then(
      (m) => m.GiggleGalleryDemoLab
    ),
  { loading: () => <LabSkeleton title="Loading Giggle Gallery Demo..." /> }
);

const CivoraWalkthroughLab = dynamic(
  () =>
    import("@/components/playgrounds/CivoraWalkthroughLab").then(
      (m) => m.CivoraWalkthroughLab
    ),
  { loading: () => <LabSkeleton title="Loading Civora Campus Walkthrough..." /> }
);

function LabSkeleton({ title }: { title: string }) {
  return (
    <div className="rounded-sm border border-[#DAD6CC] bg-[#EFECE3] p-6 font-mono text-xs text-[#5E5C57]">
      {title}
    </div>
  );
}

export function SystemsWorkbench() {
  const labNav = [
    { href: "#contextos-lab", label: "01. ContextOS Lab" },
    { href: "#agentshield-lab", label: "02. AgentShield Policy" },
    { href: "#kish-lab", label: "03. KISH Bilingual" },
    { href: "#giggle-gallery-lab", label: "04. Giggle Gallery" },
    { href: "#civora-lab", label: "05. Civora Walkthrough" },
  ];

  return (
    <div className="space-y-10">
      <nav
        aria-label="Engineering playground sections"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="flex flex-wrap items-center gap-2 rounded-sm border border-[#141413] bg-[#EFECE3] p-3">
          <span className="mr-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C93818]">
            Jump to Lab:
          </span>
          {labNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm border border-[#DAD6CC] bg-[#FAF8F4] px-3 py-1.5 font-mono text-xs text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF8F4]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        <ContextOSPlayground />
        <AgentShieldPlayground />
        <KishWorkflowLab />
        <GiggleGalleryDemoLab />
        <CivoraWalkthroughLab />
      </section>
    </div>
  );
}
