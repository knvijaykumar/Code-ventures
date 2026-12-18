import { Calendar, MapPin, ArrowRight, Users } from 'lucide-react';
import { EVENT_META, GOOGLE_FORM_URL } from '../config/eventConfig';
import { CountdownTimer } from './CountdownTimer';
import { HeroLogoShowcase } from './HeroLogoShowcase';
import { MissionRescheduledBanner } from './MissionRescheduledBanner';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex items-center pt-24 pb-10 sm:pt-28 sm:pb-14 overflow-hidden"
    >
      {/* Ambient Hero Lighting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-blue-600/22 blur-[140px]" />
        <div className="absolute top-1/4 right-0 w-[540px] h-[540px] rounded-full bg-cyan-400/18 blur-[145px]" />
        <div className="absolute bottom-8 right-1/4 w-[320px] h-[320px] rounded-full bg-amber-400/10 blur-[120px]" />
        <div className="absolute inset-0 bg-hud-grid opacity-55" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#04091b] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center px-3.5 sm:px-4 py-1.5 rounded-full border border-cyan-400/40 bg-[#07122e]/80 backdrop-blur-md shadow-[0_0_24px_rgba(34,211,238,0.18)] mb-5">
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase text-cyan-200">
                Bapuji Institute of Engineering and Technology,Davangere
              </span>
            </div>

            {/* Event Title — Neon Script "Welcome to" + Bold Gradient Display + "2026" */}
            <div className="relative inline-block pt-4 sm:pt-5">
              <span
                className="pointer-events-none block lg:inline-block lg:absolute lg:-top-2 lg:-left-1 text-2xl sm:text-3xl lg:text-4xl text-cyan-300 -rotate-6 drop-shadow-[0_0_16px_rgba(34,211,238,0.9)] select-none mb-1 lg:mb-0"
                style={{ fontFamily: '"Yellowtail", cursive' }}
              >
                Welcome to
              </span>

              <h1 className="font-display text-[clamp(2.2rem,5.2vw,4rem)] font-black tracking-[0.06em] uppercase leading-[0.98]">
                <span className="inline-flex items-start gap-2 sm:gap-2.5">
                  <span className="bg-gradient-to-b from-yellow-200 via-orange-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(251,146,60,0.38)]">
                    CODE
                  </span>
                  <span className="text-sm sm:text-lg lg:text-xl font-black tracking-widest bg-gradient-to-b from-cyan-300 via-indigo-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(168,85,247,0.6)] mt-1">
                    2026
                  </span>
                </span>
                <span className="block bg-gradient-to-b from-yellow-200 via-orange-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(236,72,153,0.38)]">
                  VENTURES
                </span>
              </h1>
            </div>

            {/* Department Branding */}
            <div className="mt-4 space-y-1">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.24em] uppercase text-slate-300">
                ORGANISED BY
              </p>
              <p className="font-hud text-sm sm:text-base lg:text-lg font-bold tracking-[0.16em] uppercase text-cyan-300">
                DEPARTMENT OF COMPUTER SCIENCE AND BUSINESS SYSTEMS (CSBS)
              </p>
              <p className="font-mono text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-amber-300/90">
                BIET, DAVANGERE
              </p>
            </div>

            {/* Tagline */}
            <p className="mt-4 font-hud text-xl sm:text-2xl font-medium tracking-wide text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {EVENT_META.tagline}
            </p>

            {/* Date & Venue Telemetry */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-blue-500/40 bg-[#07122e]/80 backdrop-blur-md shadow-[0_0_16px_rgba(37,99,235,0.15)]">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span className="font-hud text-sm sm:text-base font-semibold tracking-wider uppercase text-slate-100">
                  {EVENT_META.date}
                </span>
              </div>

              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-cyan-400/40 bg-[#07122e]/80 backdrop-blur-md shadow-[0_0_16px_rgba(34,211,238,0.15)]">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span className="font-hud text-sm sm:text-base font-semibold tracking-wider uppercase text-slate-100">
                  {EVENT_META.institution}
                </span>
              </div>

              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-blue-500/40 bg-[#07122e]/80 backdrop-blur-md shadow-[0_0_16px_rgba(37,99,235,0.15)]">
                <Users className="w-4 h-4 text-cyan-400" />
                <span className="font-hud text-sm sm:text-base font-semibold tracking-wider uppercase text-slate-100">
                  Team Size: 2&ndash;4 Members
                </span>
              </div>
            </div>

            {/* Mission Rescheduled Announcement */}
            <MissionRescheduledBanner />

            {/* Live Event Countdown */}
            <CountdownTimer />

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-display text-sm sm:text-base font-bold tracking-[0.16em] uppercase text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 border border-cyan-300/40 shadow-[0_0_30px_rgba(37,99,235,0.5)] hover:shadow-[0_0_45px_rgba(34,211,238,0.75)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Register Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-lg font-hud text-base font-semibold tracking-[0.14em] uppercase text-cyan-200 border border-cyan-400/45 bg-[#07122e]/70 hover:bg-cyan-500/15 hover:border-amber-400/60 hover:text-white transition-all duration-300"
              >
                <span>Explore Mission</span>
              </a>
            </div>
          </div>

          {/* Right Circular 3D Rotating Logo Showcase (BIET -> CSBS -> CODE VENTURES) */}
          <div className="lg:col-span-5 flex justify-center py-4 lg:py-0">
            <HeroLogoShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}

