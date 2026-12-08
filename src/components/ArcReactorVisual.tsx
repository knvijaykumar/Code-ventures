export function ArcReactorVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Ambient tri-color cosmic glow */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-cyan-500/15 blur-3xl animate-pulse-core" />
      <div className="absolute -top-6 -right-6 w-56 h-56 rounded-full bg-purple-600/15 blur-3xl" />
      <div className="absolute -bottom-6 -left-6 w-56 h-56 rounded-full bg-rose-600/15 blur-3xl" />

      <svg
        viewBox="0 0 360 360"
        className="w-full h-full max-w-[380px] max-h-[380px] drop-shadow-[0_0_25px_rgba(34,211,238,0.28)]"
        fill="none"
      >
        <defs>
          <linearGradient id="cv-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
          <radialGradient id="cv-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#22d3ee" stopOpacity="0.65" />
            <stop offset="75%" stopColor="#7c3aed" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#060811" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer dashed orbital ring */}
        <g className="origin-center animate-spin-slow">
          <circle
            cx="180"
            cy="180"
            r="164"
            stroke="url(#cv-ring-grad)"
            strokeWidth="1.5"
            strokeDasharray="10 8 2 8"
            opacity="0.7"
          />
          <circle
            cx="180"
            cy="16"
            r="4"
            fill="#22d3ee"
          />
          <circle
            cx="180"
            cy="344"
            r="4"
            fill="#ef4444"
          />
        </g>

        {/* Mid segmented tech ring */}
        <g className="origin-center animate-spin-reverse-slow">
          <circle
            cx="180"
            cy="180"
            r="134"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeDasharray="36 16 12 16"
            opacity="0.65"
          />
          <circle
            cx="180"
            cy="180"
            r="120"
            stroke="#a855f7"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.75"
          />
        </g>

        {/* Hexagonal tech frame */}
        <polygon
          points="180,76 270,128 270,232 180,284 90,232 90,128"
          stroke="url(#cv-ring-grad)"
          strokeWidth="1.5"
          opacity="0.6"
        />

        {/* Inner reactor ring */}
        <circle
          cx="180"
          cy="180"
          r="76"
          stroke="#22d3ee"
          strokeWidth="2.5"
          opacity="0.85"
        />

        {/* Core energy */}
        <circle cx="180" cy="180" r="64" fill="url(#cv-core-glow)" />

        {/* Original geometric chevron / emblem */}
        <path
          d="M180 124 L216 206 L194 206 L180 170 L166 206 L144 206 Z"
          stroke="#e0f2fe"
          strokeWidth="2"
          fill="rgba(34, 211, 238, 0.18)"
        />
        <line
          x1="154"
          y1="216"
          x2="206"
          y2="216"
          stroke="#ef4444"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* HUD crosshair ticks */}
        <line x1="180" y1="0" x2="180" y2="24" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />
        <line x1="180" y1="336" x2="180" y2="360" stroke="#ef4444" strokeWidth="1.5" opacity="0.6" />
        <line x1="0" y1="180" x2="24" y2="180" stroke="#a855f7" strokeWidth="1.5" opacity="0.6" />
        <line x1="336" y1="180" x2="360" y2="180" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />
      </svg>
    </div>
  );
}

