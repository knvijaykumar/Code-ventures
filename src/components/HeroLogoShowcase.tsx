import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface TriangleLogo {
  src: string;
  alt: string;
  bgClass: string;
  paddingClass: string;
}

const LOGOS: TriangleLogo[] = [
  {
    src: '/code-ventures-logo.jpg',
    alt: 'CODE VENTURES Official Logo',
    bgClass: 'bg-[#02081b]',
    paddingClass: 'p-2 sm:p-2.5',
  },
  {
    src: '/biet-logo.jpg',
    alt: 'Bapuji Institute of Engineering and Technology (BIET) Emblem',
    bgClass: 'bg-white',
    paddingClass: 'p-2.5 sm:p-3',
  },
  {
    src: '/csbs-logo.png',
    alt: 'Department of Computer Science and Business Systems (CSBS) Logo',
    bgClass: 'bg-white',
    paddingClass: 'p-1 sm:p-1.5',
  },
];

// Three vertices of the triangle (no lines, smooth animated movement between vertices)
const TRIANGLE_VERTICES = [
  { left: '50%', top: '25%', scaleClass: 'scale-110 z-20' },
  { left: '78%', top: '74%', scaleClass: 'scale-95 z-10' },
  { left: '22%', top: '74%', scaleClass: 'scale-95 z-10' },
];

export function HeroLogoShowcase() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setStep((prev) => (prev + 1) % TRIANGLE_VERTICES.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="animate-logo-enter w-full flex justify-center">
      <div className="relative w-[290px] h-[270px] sm:w-[370px] sm:h-[340px] lg:w-[410px] lg:h-[370px]">
        {/* Ambient Pulsating Shining Halo */}
        <div
          className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-600/40 via-cyan-400/35 to-amber-400/25 blur-3xl animate-pulse-glow pointer-events-none"
          aria-hidden="true"
        />

        {/* Three Circular Shining Logos Moving Smoothly in Triangle Shape */}
        {LOGOS.map((logo, idx) => {
          const vertex = TRIANGLE_VERTICES[(idx + step) % TRIANGLE_VERTICES.length];

          return (
            <div
              key={logo.src}
              style={{ left: vertex.left, top: vertex.top }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 aspect-square transition-all duration-[1200ms] ease-in-out ${vertex.scaleClass}`}
            >
              <div
                className="relative w-full h-full animate-float-slow"
                style={{ animationDelay: `${idx * 0.6}s` }}
              >
                {/* Strong Pulsing Neon Aura on All 3 Logos */}
                <div
                  className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-400/55 via-blue-500/45 to-amber-400/45 blur-lg animate-pulse-glow pointer-events-none"
                  style={{ animationDelay: `${idx * 0.5}s` }}
                  aria-hidden="true"
                />

                {/* Rotating Dashed Orbital Ring with Glowing Sparks on All 3 Logos */}
                <div
                  className="absolute -inset-3 rounded-full border border-dashed border-cyan-300/65 animate-spin-slow pointer-events-none"
                  style={{ animationDuration: `${14 + idx * 3}s` }}
                  aria-hidden="true"
                >
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_#fbbf24]" />
                </div>

                {/* Twinkling Sparkle Star on Top-Right of Each Logo */}
                <Sparkles
                  className="pointer-events-none absolute -top-2 -right-2 w-4 h-4 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.95)] animate-pulse z-30"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                  aria-hidden="true"
                />

                {/* Fast Rotating Shining Conic Light-Beam Rim */}
                <div
                  className={`absolute -inset-[3px] rounded-full pointer-events-none ${
                    idx % 2 === 0 ? 'animate-spin-slow' : 'animate-spin-reverse-slow'
                  }`}
                  style={{
                    animationDuration: '4s',
                    background:
                      'conic-gradient(from 0deg, rgba(34,211,238,1) 0deg, rgba(59,130,246,0.6) 65deg, transparent 140deg, rgba(251,191,36,0.95) 205deg, transparent 285deg, rgba(34,211,238,1) 360deg)',
                  }}
                  aria-hidden="true"
                />

                {/* Circular Logo Frame */}
                <div
                  className={`relative w-full h-full rounded-full overflow-hidden border border-cyan-300/85 shadow-[0_0_30px_rgba(34,211,238,0.55),0_0_48px_rgba(251,191,36,0.25)] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${logo.bgClass} ${logo.paddingClass}`}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-full h-full object-contain select-none"
                  />

                  {/* Crisp Shining Gloss Sweep Visible on Both Light & Dark Logos */}
                  <div
                    className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent animate-logo-shine"
                    style={{ animationDelay: `${idx * 0.9}s` }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
