import { User, Award } from 'lucide-react';
import { CHIEF_GUEST } from '../config/eventConfig';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function ChiefGuestSection() {
  const hasName = CHIEF_GUEST.name.trim().length > 0;
  const hasDesignation = CHIEF_GUEST.designation.trim().length > 0;
  const hasPhoto = CHIEF_GUEST.photoUrl.trim().length > 0;
  const hasDescription = CHIEF_GUEST.description.trim().length > 0;

  return (
    <section id="chief-guest" className="relative py-9 sm:py-14 overflow-hidden">
      {/* Subtle Ambient Lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[320px] bg-blue-600/12 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionHeader
            index="02"
            eyebrow="Keynote Dignitary"
            title="Chief Guest"
            subtitle="Honoring the visionary leader joining us to inspire the next generation of builders and strategists."
            accent="blue"
          />
        </RevealOnScroll>

        <RevealOnScroll delayMs={120}>
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-cyan-400/75 via-blue-500/75 to-amber-400/60 shadow-[0_0_50px_rgba(34,211,238,0.18)]">
            <article className="relative rounded-3xl bg-[#060d24]/95 backdrop-blur-2xl p-6 sm:p-9 overflow-hidden">
              {/* Background tech dots */}
              <div className="absolute inset-0 bg-tech-dots opacity-35 pointer-events-none" />

              {/* Corner HUD Brackets */}
              <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-cyan-400/75" />
              <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-amber-400/70" />
              <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-blue-400/75" />
              <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-cyan-400/75" />

              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                {/* Circular Guest Photo / Placeholder */}
                <div className="relative shrink-0">
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 border-cyan-400/70 ring-2 ring-blue-500/35 bg-[#040a1d] shadow-[0_0_32px_rgba(34,211,238,0.25)] overflow-hidden flex items-center justify-center">
                    {hasPhoto ? (
                      <img
                        src={CHIEF_GUEST.photoUrl}
                        alt={hasName ? CHIEF_GUEST.name : 'Chief Guest'}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <User className="w-16 h-16 text-cyan-400/60" />
                    )}
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/45 bg-[#07122e] shadow-md whitespace-nowrap">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-amber-200">
                      Chief Guest
                    </span>
                  </div>
                </div>

                {/* Guest Details / Editable Placeholders */}
                <div className="flex-1 w-full text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-cyan-400/35 bg-cyan-500/10 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan-200">
                      {hasName ? 'Guest Confirmed' : 'Guest Profile Standby'}
                    </span>
                  </div>

                  {/* Guest Name */}
                  {hasName ? (
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wider uppercase text-white mb-2">
                      {CHIEF_GUEST.name}
                    </h3>
                  ) : (
                    <div className="mb-3 flex justify-center md:justify-start" aria-label="Chief guest name pending">
                      <div className="h-8 w-64 max-w-full rounded-md bg-slate-800/70 border border-slate-700/60" />
                    </div>
                  )}

                  {/* Guest Designation */}
                  {hasDesignation ? (
                    <p className="font-hud text-base sm:text-lg font-semibold tracking-wider uppercase text-cyan-300 mb-4">
                      {CHIEF_GUEST.designation}
                    </p>
                  ) : (
                    <div className="mb-5 flex justify-center md:justify-start" aria-label="Chief guest designation pending">
                      <div className="h-4 w-48 max-w-full rounded bg-slate-800/55 border border-slate-700/40" />
                    </div>
                  )}

                  {/* Guest Description */}
                  {hasDescription ? (
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      {CHIEF_GUEST.description}
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-w-xl mx-auto md:mx-0" aria-label="Chief guest description pending">
                      <div className="h-3.5 w-full rounded bg-slate-800/45" />
                      <div className="h-3.5 w-11/12 rounded bg-slate-800/35" />
                      <div className="h-3.5 w-3/4 rounded bg-slate-800/30" />
                    </div>
                  )}
                </div>
              </div>
            </article>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

