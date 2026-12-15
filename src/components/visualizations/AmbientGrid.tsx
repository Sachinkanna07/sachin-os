"use client";

export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 engineering-grid opacity-50" />
      <div className="absolute inset-0 engineering-grid-radial" />
      {/* Subtle geometric network nodes */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.18]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="sachin-nodes"
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 48 L 148 92 L 204 34 M 148 92 L 108 188 L 40 48"
              fill="none"
              stroke="#253247"
              strokeWidth="1"
            />
            <circle cx="40" cy="48" r="2" fill="#67E8F9" opacity="0.55" />
            <circle cx="148" cy="92" r="2.2" fill="#8B5CF6" opacity="0.45" />
            <circle cx="204" cy="34" r="1.8" fill="#67E8F9" opacity="0.4" />
            <circle cx="108" cy="188" r="1.8" fill="#94A3B8" opacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sachin-nodes)" />
      </svg>
    </div>
  );
}
