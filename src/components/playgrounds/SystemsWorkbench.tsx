"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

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

const DynamicSystemsComparisonAndGraph = dynamic(
  () =>
    import("@/components/playgrounds/SystemsComparisonAndGraph").then(
      (m) => m.SystemsComparisonAndGraph
    ),
  {
    loading: () => (
      <LabSkeleton
        title="Loading 3D Systems Topology & Architecture Matrix..."
        minHeightClass="min-h-[1450px]"
      />
    ),
  }
);

function LabSkeleton({
  title,
  minHeightClass = "min-h-[540px]",
}: {
  title: string;
  minHeightClass?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between rounded border border-[#CBD2DF] bg-[#E8ECF2] p-6 font-mono text-xs text-[#46505E] ${minHeightClass}`}
    >
      <span>{title}</span>
      <span className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#0F141C]">
        Viewport-Gated
      </span>
    </div>
  );
}

function ViewportLabSlot({
  id,
  placeholderTitle,
  forced,
  minHeightClass,
  children,
}: {
  id?: string;
  placeholderTitle: string;
  forced?: boolean;
  minHeightClass?: string;
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const shouldMount = Boolean(forced || inView);

  useEffect(() => {
    if (shouldMount) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div ref={hostRef} id={id} className={id ? "scroll-mt-24" : undefined}>
      {shouldMount ? (
        children
      ) : (
        <LabSkeleton title={placeholderTitle} minHeightClass={minHeightClass} />
      )}
    </div>
  );
}

export function DeferredSystemsComparisonAndGraph() {
  return (
    <ViewportLabSlot
      placeholderTitle="3D Systems Topology & Architecture Matrix (scroll to load)"
      minHeightClass="min-h-[380px]"
    >
      <DynamicSystemsComparisonAndGraph />
    </ViewportLabSlot>
  );
}

const LAB_ITEMS = [
  {
    id: "contextos-lab",
    href: "#contextos-lab",
    label: "01. ContextOS Lab",
    skeleton: "01. ContextOS Memory & RRF Lab (scroll or jump to load)",
  },
  {
    id: "agentshield-lab",
    href: "#agentshield-lab",
    label: "02. AgentShield Policy",
    skeleton: "02. AgentShield 7-Stage Policy Lab (scroll or jump to load)",
  },
  {
    id: "kish-lab",
    href: "#kish-lab",
    label: "03. KISH Bilingual",
    skeleton: "03. KISH Bilingual Procurement Lab (scroll or jump to load)",
  },
  {
    id: "giggle-gallery-lab",
    href: "#giggle-gallery-lab",
    label: "04. Giggle Gallery",
    skeleton: "04. Giggle Gallery Marketplace Demo (scroll or jump to load)",
  },
  {
    id: "civora-lab",
    href: "#civora-lab",
    label: "05. Civora Walkthrough",
    skeleton: "05. Civora Android Walkthrough (scroll or jump to load)",
  },
] as const;

export function SystemsWorkbench() {
  const [forcedLabs, setForcedLabs] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const [jumpTargetId, setJumpTargetId] = useState<string | null>(null);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (LAB_ITEMS.some((item) => item.id === hash)) {
        setForcedLabs((prev) => (prev[hash] ? prev : { ...prev, [hash]: true }));
        setJumpTargetId(hash);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (!jumpTargetId) return;
    const container = sectionRef.current;
    const alignTarget = () => {
      const el = document.getElementById(jumpTargetId);
      el?.scrollIntoView({ behavior: "auto", block: "start" });
    };

    const rafId = window.requestAnimationFrame(alignTarget);
    let ro: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(alignTarget);
      ro.observe(container);
    }
    const timer = window.setTimeout(() => {
      ro?.disconnect();
      setJumpTargetId(null);
    }, 900);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.clearTimeout(timer);
    };
  }, [jumpTargetId]);

  const handleJump = (id: string) => {
    setForcedLabs((prev) => ({ ...prev, [id]: true }));
    setJumpTargetId(id);
  };

  return (
    <div className="space-y-10">
      <nav
        aria-label="Engineering playground sections"
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-wrap items-center gap-2 rounded border border-[#CBD2DF] bg-[#E8ECF2] p-3">
          <span className="mr-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0035C5]">
            Jump to Lab:
          </span>
          {LAB_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleJump(item.id)}
              className="inline-flex min-h-[36px] items-center rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs font-medium text-[#0F141C] transition-colors hover:border-[#0047FF] hover:bg-[#0047FF] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Audit #14: Anchor IDs live EXCLUSIVELY on ViewportLabSlot; child labs receive id="" */}
      <section
        ref={sectionRef}
        className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-8"
      >
        <ViewportLabSlot
          id="contextos-lab"
          placeholderTitle={LAB_ITEMS[0].skeleton}
          forced={forcedLabs["contextos-lab"]}
        >
          <ContextOSPlayground id="" />
        </ViewportLabSlot>

        <ViewportLabSlot
          id="agentshield-lab"
          placeholderTitle={LAB_ITEMS[1].skeleton}
          forced={forcedLabs["agentshield-lab"]}
        >
          <AgentShieldPlayground id="" />
        </ViewportLabSlot>

        <ViewportLabSlot
          id="kish-lab"
          placeholderTitle={LAB_ITEMS[2].skeleton}
          forced={forcedLabs["kish-lab"]}
        >
          <KishWorkflowLab id="" />
        </ViewportLabSlot>

        <ViewportLabSlot
          id="giggle-gallery-lab"
          placeholderTitle={LAB_ITEMS[3].skeleton}
          forced={forcedLabs["giggle-gallery-lab"]}
        >
          <GiggleGalleryDemoLab id="" />
        </ViewportLabSlot>

        <ViewportLabSlot
          id="civora-lab"
          placeholderTitle={LAB_ITEMS[4].skeleton}
          forced={forcedLabs["civora-lab"]}
        >
          <CivoraWalkthroughLab id="" />
        </ViewportLabSlot>
      </section>
    </div>
  );
}
