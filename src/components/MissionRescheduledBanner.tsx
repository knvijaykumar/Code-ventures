import { CalendarClock, ShieldAlert } from 'lucide-react';

export function MissionRescheduledBanner() {
  return (
    <div
      role="status"
      aria-label="Mission Rescheduled Announcement"
      className="mt-6 max-w-2xl mx-auto lg:mx-0 animate-[logo-enter_0.75s_ease-out_both]"
    >
      <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-r from-amber-400/75 via-cyan-400/80 to-purple-500/75 shadow-[0_0_32px_rgba(34,211,238,0.22),0_0_40px_rgba(251,191,36,0.14)] overflow-hidden">
        {/* Subtle cinematic light sweep */}
        <div
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-[teaser-sweep_7s_ease-in-out_infinite]"
          aria-hidden="true"
        />

        <div className="relative rounded-[14.5px] bg-[#050d24]/92 backdrop-blur-xl px-4 py-4 sm:px-5 sm:py-5">
          {/* HUD Header */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pb-3 border-b border-cyan-400/20">
            <div className="inline-flex items-center gap-2">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-amber-400/50 bg-amber-400/10 text-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.3)]">
                <ShieldAlert className="w-4 h-4 animate-pulse" />
              </span>
              <span className="font-display text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.55)]">
                MISSION RESCHEDULED
              </span>
            </div>
          </div>

          {/* Prominent New Date */}
          <div className="mt-3.5 flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-2 sm:gap-3">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-cyan-300/85">
              NEW MISSION DATE
            </span>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-cyan-400/50 bg-gradient-to-r from-blue-600/25 via-cyan-500/20 to-amber-500/20 shadow-[0_0_22px_rgba(34,211,238,0.28)]">
              <CalendarClock className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="font-display text-sm sm:text-base font-black tracking-[0.16em] uppercase bg-gradient-to-r from-amber-200 via-cyan-200 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(34,211,238,0.75)]">
                26 FEBRUARY 2027
              </span>
            </div>
          </div>

          {/* Official Announcement Message */}
          <div className="mt-3.5 space-y-2.5 font-hud text-sm sm:text-base text-slate-200 leading-relaxed text-center lg:text-left">
            <p className="font-display text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.45)]">
              SOME MISSIONS ARE WORTH THE WAIT.
            </p>
            <p className="text-slate-200">
              The preparation continues. The stakes are rising. The challenge is evolving.
            </p>
            <p className="text-slate-300">
              We&apos;re not stepping back. We&apos;re preparing for something bigger.
            </p>
            <p className="font-display text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.5)] pt-0.5">
              CODE VENTURES &mdash; 26 FEBRUARY 2027
            </p>
            <p className="text-cyan-100/95 font-medium">
              Your moment is coming. Be ready.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

