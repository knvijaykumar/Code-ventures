import { useEffect, useState } from 'react';
import { EVENT_COUNTDOWN } from '../config/eventConfig';

interface TimeRemaining {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isFinished: boolean;
}

function getTargetEpochIst(): number {
  const timePart = EVENT_COUNTDOWN.startTimeIst.trim() || '00:00:00';
  // Asia/Kolkata (IST) is permanently UTC+05:30 with no daylight saving transitions
  return new Date(`${EVENT_COUNTDOWN.date}T${timePart}+05:30`).getTime();
}

function calculateRemaining(targetEpochMs: number): TimeRemaining {
  const diffMs = targetEpochMs - Date.now();
  if (!Number.isFinite(diffMs) || diffMs <= 0) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      isFinished: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isFinished: false,
  };
}

export function CountdownTimer() {
  const targetEpochMs = getTargetEpochIst();
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(targetEpochMs)
  );

  useEffect(() => {
    const initial = calculateRemaining(targetEpochMs);
    setRemaining(initial);
    if (initial.isFinished) return;

    const timerId = window.setInterval(() => {
      const next = calculateRemaining(targetEpochMs);
      setRemaining(next);
      if (next.isFinished) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetEpochMs]);

  const segments = [
    { label: 'DAYS', value: remaining.days },
    { label: 'HRS', value: remaining.hours },
    { label: 'MIN', value: remaining.minutes },
    { label: 'SEC', value: remaining.seconds },
  ];

  return (
    <div
      className="mt-6 flex flex-col items-center lg:items-start w-full"
      aria-label="Countdown to CODE VENTURES"
    >
      <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-cyan-300/90 mb-2">
        T-MINUS // COUNTDOWN (IST)
      </span>

      <div className="relative inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border border-cyan-400/35 bg-[#040b22]/90 backdrop-blur-xl shadow-[0_0_32px_rgba(37,99,235,0.28),0_0_48px_rgba(168,85,247,0.18)] max-w-full">
        {/* Subtle Purple, Electric-Blue & Cyan Ambient Glow */}
        <div
          className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600/20 via-blue-500/20 to-cyan-400/20 blur-md"
          aria-hidden="true"
        />

        {segments.map((seg, idx) => (
          <div key={seg.label} className="relative z-10 flex items-center gap-1.5 sm:gap-2.5">
            <div className="flex flex-col items-center justify-center w-[60px] sm:w-[78px] lg:w-[82px] py-2 sm:py-2.5 rounded-xl border border-cyan-400/45 bg-gradient-to-b from-[#0a173d]/95 to-[#040a1d]/95 shadow-[inset_0_0_16px_rgba(34,211,238,0.12),0_0_18px_rgba(59,130,246,0.25)] transition-all duration-300">
              <span className="font-display text-xl sm:text-3xl font-black tracking-wider tabular-nums text-white drop-shadow-[0_0_14px_rgba(34,211,238,0.65)] transition-opacity duration-200">
                {seg.value}
              </span>
              <span className="mt-0.5 font-mono text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-cyan-300/85">
                {seg.label}
              </span>
            </div>

            {idx < segments.length - 1 && (
              <span
                className="font-display text-lg sm:text-2xl font-black text-cyan-300 drop-shadow-[0_0_12px_rgba(168,85,247,0.8)] animate-pulse select-none"
                aria-hidden="true"
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

