export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
    >
      {/* 48px x 48px Architectural Drafting Grid (#CBD2DF at 0.35 opacity) */}
      <div className="swiss-grid absolute inset-0 opacity-35" />

      {/* Subtle architectural monograph margin hairlines on wide screens */}
      <div className="mx-auto hidden h-full w-full max-w-[1440px] border-x border-[#CBD2DF]/50 2xl:block" />
    </div>
  );
}
