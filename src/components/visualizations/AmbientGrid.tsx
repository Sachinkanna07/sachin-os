export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
    >
      {/* Static tactile cotton-paper grain (<= 4% opacity, zero shader animation) */}
      <div className="atelier-paper-grain absolute inset-0 opacity-[0.032]" />

      {/* Faint architectural drafting crosshair ticks */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.55]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="atelier-drafting-ticks"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 74 L 80 86 M 74 80 L 86 80"
              fill="none"
              stroke="#DAD6CC"
              strokeWidth="0.9"
            />
            <circle cx="0" cy="0" r="0.75" fill="#DAD6CC" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#atelier-drafting-ticks)" />
      </svg>

      {/* Subtle architectural monograph margin hairlines on wide screens */}
      <div className="mx-auto hidden h-full w-full max-w-[1440px] border-x border-[#DAD6CC]/45 2xl:block" />
    </div>
  );
}
