interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: 'blue' | 'purple' | 'red';
}

const ACCENT_MAP = {
  blue: {
    text: 'text-cyan-400',
    border: 'border-cyan-400/40',
    glow: 'from-cyan-400 via-blue-500 to-transparent',
    dot: 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]',
  },
  purple: {
    text: 'text-blue-400',
    border: 'border-blue-500/45',
    glow: 'from-blue-400 via-cyan-400 to-transparent',
    dot: 'bg-blue-400 shadow-[0_0_10px_#60a5fa]',
  },
  red: {
    text: 'text-amber-400',
    border: 'border-amber-400/45',
    glow: 'from-amber-400 via-cyan-400 to-transparent',
    dot: 'bg-amber-400 shadow-[0_0_10px_#fbbf24]',
  },
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  accent = 'blue',
}: SectionHeaderProps) {
  const style = ACCENT_MAP[accent];

  return (
    <div className="mb-6 md:mb-8 text-center max-w-3xl mx-auto">
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full border ${style.border} bg-slate-900/70 backdrop-blur-md mb-4`}
      >
        <span className={`w-2 h-2 rounded-full ${style.dot}`} />
        <span className="font-mono text-xs tracking-[0.22em] uppercase text-slate-300">
          {index} &bull; {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-bold tracking-wider uppercase text-white leading-tight">
        {title}
      </h2>

      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="h-[1px] w-16 bg-gradient-to-l from-cyan-400/70 to-transparent" />
        <span className={`h-1.5 w-1.5 rotate-45 ${style.dot}`} />
        <span className={`h-[1px] w-24 bg-gradient-to-r ${style.glow}`} />
      </div>

      {subtitle && (
        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

