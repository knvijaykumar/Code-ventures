import { User } from 'lucide-react';
import { EVENT_COORDINATORS } from '../config/eventConfig';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function EventCoordinatorsSection() {
  return (
    <section id="event-coordinators" className="relative py-9 sm:py-14 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionHeader
            index="04"
            eyebrow="Faculty Leadership"
            title="EVENT COORDINATORS"
            subtitle="Faculty coordinators overseeing the execution and organization of CODE VENTURES."
            accent="blue"
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-6 lg:gap-8">
          {EVENT_COORDINATORS.map((coord, idx) => {
            const hasPhoto = coord.photoUrl.trim().length > 0;

            return (
              <RevealOnScroll key={coord.id} delayMs={idx * 120}>
                <article className="group relative h-full p-6 sm:p-7 rounded-2xl border border-cyan-400/35 hover:border-cyan-300/75 bg-[#071029]/85 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_32px_rgba(34,211,238,0.22)] flex flex-col items-center text-center">
                  {/* Top Electric Blue & Cyan Bar */}
                  <div className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent" />

                  {/* Circular Photo Placeholder */}
                  <div className="relative w-24 h-24 rounded-full border-2 border-cyan-400/55 ring-2 ring-blue-500/30 bg-[#040a1d] flex items-center justify-center overflow-hidden mb-5 shadow-[0_0_20px_rgba(34,211,238,0.18)] group-hover:border-cyan-300 group-hover:shadow-[0_0_26px_rgba(34,211,238,0.34)] transition-all duration-300">
                    {hasPhoto ? (
                      <img
                        src={coord.photoUrl}
                        alt={coord.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <User className="w-10 h-10 text-cyan-400/70" />
                    )}
                  </div>

                  {/* Name & Designation */}
                  <h3 className="font-display text-xl font-bold tracking-wide text-white mb-2">
                    {coord.name}
                  </h3>
                  <p className="mt-auto pt-3 border-t border-cyan-500/20 w-full font-hud text-sm sm:text-base font-semibold tracking-wider uppercase text-cyan-300">
                    {coord.designation}
                  </p>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

