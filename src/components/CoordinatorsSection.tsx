import { User, Phone, Mail } from 'lucide-react';
import { STUDENT_COORDINATORS, type Coordinator } from '../config/eventConfig';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeader } from './SectionHeader';

const CARD_ACCENTS: Record<
  Coordinator['accent'],
  {
    border: string;
    ring: string;
    roleText: string;
    glow: string;
  }
> = {
  blue: {
    border: 'border-cyan-400/35 hover:border-cyan-300/75',
    ring: 'border-cyan-400/45 bg-cyan-500/10 text-cyan-300',
    roleText: 'text-cyan-400',
    glow: 'hover:shadow-[0_0_32px_rgba(34,211,238,0.22)]',
  },
  purple: {
    border: 'border-blue-500/40 hover:border-blue-400/75',
    ring: 'border-blue-400/45 bg-blue-500/10 text-blue-300',
    roleText: 'text-blue-400',
    glow: 'hover:shadow-[0_0_32px_rgba(37,99,235,0.24)]',
  },
  red: {
    border: 'border-amber-400/35 hover:border-amber-300/75',
    ring: 'border-amber-400/45 bg-amber-400/10 text-amber-300',
    roleText: 'text-amber-400',
    glow: 'hover:shadow-[0_0_32px_rgba(251,191,36,0.2)]',
  },
};

export function CoordinatorsSection() {
  return (
    <section id="coordinators" className="relative py-9 sm:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionHeader
            index="07"
            eyebrow="Command Roster"
            title="Student Coordinators"
            subtitle="Reach out to the organizing team at BIET, Davangere for event queries and team coordination."
            accent="blue"
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {STUDENT_COORDINATORS.map((coord, idx) => {
            const theme = CARD_ACCENTS[coord.accent];
            const displayName = coord.name.trim() || 'Coordinator Name';
            const displayRole = coord.role.trim() || 'Student Coordinator';
            const rawPhone = coord.phone.trim();
            const displayPhone = rawPhone || '+91 00000 00000';
            const telHref = rawPhone ? `tel:${rawPhone.replace(/\s+/g, '')}` : undefined;
            const displayEmail = coord.email.trim();

            return (
              <RevealOnScroll key={coord.id} delayMs={Math.min(idx, 3) * 80}>
                <article
                  className={`group relative h-full p-6 rounded-2xl border bg-[#071029]/85 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center ${theme.border} ${theme.glow}`}
                >
                  {/* CODE VENTURES Card Brand Badge */}
                  <div
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full overflow-hidden bg-[#02081b] border border-cyan-400/50 p-0.5 shadow-[0_0_12px_rgba(34,211,238,0.25)]"
                    aria-hidden="true"
                  >
                    <img
                      src="/code-ventures-logo.jpg"
                      alt=""
                      className="w-full h-full object-contain rounded-full select-none"
                    />
                  </div>

                  {/* Photo / Placeholder Avatar */}
                  <div
                    className={`relative w-24 h-24 rounded-full border-2 flex items-center justify-center overflow-hidden mb-4 transition-shadow duration-300 ${
                      coord.photoUrl.trim()
                        ? 'border-cyan-400/75 ring-2 ring-blue-500/35 shadow-[0_0_22px_rgba(34,211,238,0.28)] group-hover:shadow-[0_0_30px_rgba(34,211,238,0.45)]'
                        : theme.ring
                    }`}
                  >
                    {coord.photoUrl.trim() ? (
                      <img
                        src={coord.photoUrl}
                        alt={displayName}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <User className="w-10 h-10 opacity-75" />
                    )}
                  </div>

                  {/* Role & Name */}
                  <span
                    className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-1.5 ${theme.roleText}`}
                  >
                    {displayRole}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-wide text-white mb-4">
                    {displayName}
                  </h3>

                  {/* Contact Details */}
                  <div className="w-full mt-auto pt-4 border-t border-cyan-500/20 space-y-2 text-sm text-slate-300">
                    {telHref ? (
                      <div className="flex items-center justify-center gap-2.5">
                        <a
                          href={telHref}
                          aria-label={`Call ${displayName}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-400/20 hover:border-cyan-300 hover:scale-110 transition-all duration-200 shrink-0"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={telHref}
                          className="font-mono text-sm tracking-wide text-slate-200 hover:text-cyan-300 transition-colors"
                        >
                          {displayPhone}
                        </a>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2.5 text-slate-400">
                        <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                        <span className="font-mono text-sm tracking-wide">
                          {displayPhone}
                        </span>
                      </div>
                    )}

                    {displayEmail && (
                      <div className="flex items-center justify-center gap-2.5 text-slate-400">
                        <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                        <span className="font-mono text-xs sm:text-sm truncate max-w-[220px]">
                          {displayEmail}
                        </span>
                      </div>
                    )}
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

