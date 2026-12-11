import { ExternalLink, Calendar, MapPin, Zap, Users, GraduationCap } from 'lucide-react';
import { EVENT_META, GOOGLE_FORM_URL } from '../config/eventConfig';
import { RevealOnScroll } from './RevealOnScroll';

export function RegistrationSection() {
  return (
    <section id="register" className="relative py-9 sm:py-14 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-cyan-400/80 via-blue-500/80 to-amber-400/75 shadow-[0_0_60px_rgba(34,211,238,0.22)]">
            <div className="relative rounded-3xl bg-[#060d24]/95 backdrop-blur-2xl px-6 py-10 sm:px-12 sm:py-14 text-center overflow-hidden">
              {/* Ambient Glows */}
              <div
                className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute top-1/2 right-10 w-44 h-44 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-2xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/10 mb-6">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="font-mono text-xs tracking-[0.22em] uppercase text-cyan-200">
                    03 &bull; ENLISTMENT PORTAL
                  </span>
                </div>

                <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-black tracking-wider uppercase text-white leading-tight">
                  REGISTER YOUR TEAM
                </h2>

                <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
                  Assemble your squad for <strong className="text-white">{EVENT_META.name}</strong> and
                  bring your mindset, business acumen, and technical edge to the arena.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#07122e]/90 border border-blue-500/40 font-hud tracking-wider uppercase">
                    <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
                    {EVENT_META.date}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#07122e]/90 border border-cyan-400/40 font-hud tracking-wider uppercase">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                    {EVENT_META.institution}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#07122e]/90 border border-cyan-400/40 font-hud tracking-wider uppercase">
                    <Users className="w-4 h-4 text-cyan-400 shrink-0" />
                    Team Size: 2&ndash;4 Members
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#07122e]/90 border border-blue-500/40 font-hud tracking-wider uppercase">
                    <GraduationCap className="w-4 h-4 text-amber-400 shrink-0" />
                    Open to All Colleges in Davangere
                  </span>
                </div>

                <div className="mt-8">
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-10 py-5 rounded-xl font-display text-base sm:text-lg font-bold tracking-[0.16em] uppercase text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 border border-cyan-300/40 shadow-[0_0_35px_rgba(37,99,235,0.5)] hover:shadow-[0_0_55px_rgba(34,211,238,0.75)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <span>Register Now</span>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

