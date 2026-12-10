import { Layers, Hexagon, ShieldAlert, Clock, Binary, Search, Unlock } from 'lucide-react';
import { COMPETITION_ROUNDS, type RoundItem, type RoundLevel } from '../config/eventConfig';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeader } from './SectionHeader';

const LEVEL_ICONS: Record<RoundLevel['icon'], typeof Binary> = {
  code: Binary,
  clue: Search,
  unlock: Unlock,
};

const ROUND_THEMES: Record<
  RoundItem['accent'],
  {
    border: string;
    glow: string;
    badge: string;
    bar: string;
    icon: string;
  }
> = {
  blue: {
    border: 'border-cyan-400/35 hover:border-cyan-300/75',
    glow: 'hover:shadow-[0_0_36px_rgba(34,211,238,0.24)]',
    badge: 'text-cyan-300 border-cyan-400/45 bg-cyan-500/10',
    bar: 'from-cyan-400 via-blue-500 to-transparent',
    icon: 'text-cyan-400',
  },
  purple: {
    border: 'border-blue-500/40 hover:border-blue-400/75',
    glow: 'hover:shadow-[0_0_36px_rgba(37,99,235,0.25)]',
    badge: 'text-blue-300 border-blue-500/45 bg-blue-500/10',
    bar: 'from-blue-400 via-cyan-400 to-transparent',
    icon: 'text-blue-400',
  },
  red: {
    border: 'border-amber-400/35 hover:border-amber-300/75',
    glow: 'hover:shadow-[0_0_36px_rgba(251,191,36,0.2)]',
    badge: 'text-amber-300 border-amber-400/45 bg-amber-400/10',
    bar: 'from-amber-400 via-cyan-400 to-transparent',
    icon: 'text-amber-400',
  },
};

export function RoundsSection() {
  return (
    <section id="rounds" className="relative py-9 sm:py-14 overflow-hidden">
      {/* Subtle section lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] bg-blue-600/12 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionHeader
            index="05"
            eyebrow="Battle Stages"
            title="Competition Rounds"
            accent="purple"
          />
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {COMPETITION_ROUNDS.slice(0, 3).map((round, idx) => {
            const theme = ROUND_THEMES[round.accent];
            const hasName = round.name.trim().length > 0;
            const hasDesc = round.description.trim().length > 0;
            const hasLevels = Boolean(round.levels && round.levels.length > 0);
            const hasDuration = Boolean(round.duration && round.duration.trim().length > 0);
            const hasTagline = Boolean(round.tagline && round.tagline.trim().length > 0);
            const isActive = hasName && (hasDesc || hasLevels);

            return (
              <RevealOnScroll key={round.id} delayMs={idx * 120}>
                <article
                  className={`group relative h-full p-6 sm:p-7 rounded-2xl border bg-[#071029]/85 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${theme.border} ${theme.glow}`}
                >
                  {/* Animated subtle scanline */}
                  <div
                    className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent pointer-events-none animate-scan-sweep"
                    aria-hidden="true"
                  />

                  {/* Top gradient bar */}
                  <div
                    className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${theme.bar}`}
                  />

                  <div>
                    {/* Card Header */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-md border font-mono text-xs tracking-[0.2em] uppercase ${theme.badge}`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        {round.code}
                      </span>

                      {hasDuration ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-cyan-400/35 bg-[#040c24]/90 font-mono text-[11px] tracking-[0.14em] uppercase text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.16)]">
                          <Clock className="w-3 h-3 text-amber-400" />
                          {round.duration}
                        </span>
                      ) : (
                        <Hexagon
                          className={`w-7 h-7 opacity-60 group-hover:rotate-90 transition-transform duration-500 ${theme.icon}`}
                        />
                      )}
                    </div>

                    {/* Round Name Slot */}
                    {hasName ? (
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-wider uppercase text-white mb-4 leading-snug">
                        {round.name}
                      </h3>
                    ) : (
                      <div className="mb-5 space-y-2" aria-label={`${round.code} name pending`}>
                        <div className="h-7 w-3/4 rounded bg-slate-800/70 border border-slate-700/60" />
                      </div>
                    )}

                    {/* Connected Mission Levels (when configured) */}
                    {hasLevels && round.levels ? (
                      <div className="space-y-4">
                        <div className="relative pl-1 space-y-3">
                          {/* Vertical glowing connector line */}
                          <div
                            className="absolute left-[18px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-400/70 via-blue-500/70 to-cyan-300/70 shadow-[0_0_10px_rgba(34,211,238,0.45)] pointer-events-none"
                            aria-hidden="true"
                          />

                          {round.levels.map((level) => {
                            const LevelIcon = LEVEL_ICONS[level.icon];
                            return (
                              <div
                                key={level.number}
                                className="relative flex items-center gap-3 p-2.5 rounded-xl border border-cyan-400/30 bg-[#040b22]/90 hover:border-cyan-300/70 hover:shadow-[0_0_18px_rgba(34,211,238,0.18)] transition-all duration-300"
                              >
                                <span className="relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full border border-cyan-300/70 bg-[#071436] font-mono text-[11px] font-bold text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.35)] shrink-0">
                                  {level.number}
                                </span>

                                <span className="font-hud text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-slate-100 flex-1 min-w-0">
                                  {level.label}
                                </span>

                                <LevelIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                              </div>
                            );
                          })}
                        </div>

                        {hasTagline && (
                          <p className="pt-2 border-t border-cyan-500/20 font-hud text-sm italic tracking-wide text-cyan-200/90 leading-relaxed">
                            &ldquo;{round.tagline}&rdquo;
                          </p>
                        )}
                      </div>
                    ) : hasDesc ? (
                      <div className="space-y-3.5">
                        <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                          {round.description}
                        </p>

                        {round.howItWorks && round.howItWorks.length > 0 && (
                          <div className="rounded-xl border border-blue-500/25 bg-[#040b22]/80 p-3 space-y-1.5">
                            <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-cyan-300">
                              How It Works
                            </span>
                            <ul className="space-y-1 text-xs text-slate-300">
                              {round.howItWorks.map((step) => (
                                <li key={step} className="flex items-start gap-2">
                                  <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-400 shrink-0" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {round.skillsTested && (
                          <p className="text-xs text-slate-300 leading-relaxed">
                            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-blue-300 mr-1.5">
                              Skills Tested:
                            </span>
                            {round.skillsTested}
                          </p>
                        )}

                        {hasTagline && (
                          <p className="pt-2 border-t border-blue-500/20 font-hud text-sm italic tracking-wide text-cyan-200/90 leading-relaxed">
                            &ldquo;{round.tagline}&rdquo;
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2.5" aria-label={`${round.code} description pending`}>
                        <div className="h-3.5 w-full rounded bg-slate-800/50" />
                        <div className="h-3.5 w-5/6 rounded bg-slate-800/40" />
                        <div className="h-3.5 w-2/3 rounded bg-slate-800/30" />
                      </div>
                    )}
                  </div>

                  {/* Footer HUD Status & Challenge Designer Credit */}
                  <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-3">
                    {round.designedBy && (
                      <div className="rounded-lg border border-cyan-400/20 bg-[#040b22]/75 px-3 py-2">
                        <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-cyan-300/80">
                          CHALLENGE DESIGNED BY
                        </span>
                        <span className="block mt-0.5 font-hud text-sm font-semibold tracking-wide text-slate-100">
                          {round.designedBy}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-slate-400 flex items-center gap-2">
                        <ShieldAlert className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                        {isActive ? 'Briefing Active' : 'Details Pending'}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        0{round.id} / 03
                      </span>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

