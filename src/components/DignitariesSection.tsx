import { User, Award } from 'lucide-react';
import { RESPECTED_DIGNITARIES } from '../config/eventConfig';
import { RevealOnScroll } from './RevealOnScroll';

export function DignitariesSection() {
  return (
    <section id="dignitaries" className="relative py-9 sm:py-14 overflow-hidden">
      {/* Distinguished Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[380px] bg-blue-600/16 blur-[150px]" />
        <div className="absolute top-1/3 left-1/4 w-[360px] h-[360px] bg-amber-400/10 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[360px] h-[360px] bg-cyan-400/12 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Distinguished Section Heading */}
        <RevealOnScroll>
          <div className="mb-6 md:mb-8 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-400/50 bg-[#07122e]/85 backdrop-blur-md shadow-[0_0_24px_rgba(251,191,36,0.18)] mb-4">
              <Award className="w-4 h-4 text-amber-400" />
              <span className="font-mono text-xs tracking-[0.24em] uppercase text-amber-200">
                03 &bull; Leadership &amp; Patronage
              </span>
            </div>

            <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-black tracking-wider uppercase text-white drop-shadow-[0_0_24px_rgba(34,211,238,0.28)] leading-tight">
              RESPECTED DIGNITARIES
            </h2>

            <div className="mt-5 flex items-center justify-center gap-3">
              <span className="h-[1px] w-20 bg-gradient-to-l from-amber-400/80 to-transparent" />
              <span className="h-2 w-2 rotate-45 bg-amber-400 shadow-[0_0_12px_#fbbf24]" />
              <span className="h-[1px] w-28 bg-gradient-to-r from-cyan-400 via-blue-500 to-transparent" />
            </div>

            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              Honoring the esteemed leadership guiding CODE VENTURES at BIET, Davangere.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {RESPECTED_DIGNITARIES.map((person, idx) => {
            const hasPhoto = person.photoUrl.trim().length > 0;

            return (
              <RevealOnScroll key={person.id} delayMs={idx * 110}>
                <div className="group relative h-full rounded-2xl p-[1px] bg-gradient-to-b from-cyan-400/75 via-blue-500/65 to-amber-400/55 shadow-[0_0_32px_rgba(34,211,238,0.14)] hover:shadow-[0_0_44px_rgba(34,211,238,0.32)] transition-all duration-300 hover:-translate-y-2">
                  <article className="relative h-full p-6 sm:p-7 rounded-[15px] bg-[#050d26]/95 backdrop-blur-2xl flex flex-col items-center text-center overflow-hidden">
                    {/* Subtle Tech Mesh & Top Golden-Cyan Glow */}
                    <div className="absolute inset-0 bg-tech-dots opacity-25 pointer-events-none" />
                    <div className="absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-amber-400/85 to-transparent" />

                    {/* Subtle Corner Accents */}
                    <div className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-amber-400/60" />
                    <div className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-cyan-400/60" />
                    <div className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-cyan-400/60" />
                    <div className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-amber-400/60" />

                    {/* Premium Circular Photo Placeholder */}
                    <div className="relative z-10 mb-6">
                      <div className="w-28 h-28 rounded-full p-[3px] bg-gradient-to-tr from-blue-500 via-cyan-400 to-amber-400 shadow-[0_0_26px_rgba(34,211,238,0.28)] group-hover:shadow-[0_0_36px_rgba(251,191,36,0.35)] transition-all duration-300 group-hover:scale-105">
                        <div className="w-full h-full rounded-full bg-[#03081a] overflow-hidden flex items-center justify-center">
                          {hasPhoto ? (
                            <img
                              src={person.photoUrl}
                              alt={person.name}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <User className="w-11 h-11 text-cyan-300/75" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Larger, Prominent Name Typography */}
                    <h3 className="relative z-10 font-display text-xl sm:text-[21px] font-bold tracking-wide text-white mb-3 leading-snug">
                      {person.name}
                    </h3>

                    {/* Clear Designation with Subtle Golden-Cyan Divider */}
                    <div className="relative z-10 mt-auto pt-4 border-t border-amber-400/25 w-full">
                      <p className="font-hud text-sm sm:text-base font-semibold tracking-wider uppercase text-cyan-300">
                        {person.designation}
                      </p>
                    </div>
                  </article>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
