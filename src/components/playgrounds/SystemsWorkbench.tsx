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
    <div className="rounded-2xl border border-[#263449] bg-[#121D2E]/60 p-6 font-mono text-xs text-[#9AA9BD]">
      {title}
    </div>
  );
}

export function SystemsWorkbench() {
  const labNav = [
    { href: "#contextos-lab", label: "01. ContextOS Lab" },
    { href: "#agentshield-lab", label: "02. AgentShield Policy Lab" },
    { href: "#kish-lab", label: "03. KISH Bilingual Lab" },
    { href: "#giggle-gallery-lab", label: "04. Giggle Gallery Demo" },
    { href: "#civora-lab", label: "05. Civora Walkthrough" },
  ];

  return (
    <div className="space-y-10">
      <nav
        aria-label="Engineering playground sections"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="flex flex-wrap gap-2 rounded-xl border border-[#263449] bg-[#0E1625] p-3">
          {labNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg border border-[#263449] bg-[#121D2E] px-3 py-1.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#67E8F9]/60 hover:text-[#67E8F9]"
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
