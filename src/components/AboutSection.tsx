import { Brain, Briefcase, Cpu, Flame, Zap, Rocket } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeader } from './SectionHeader';

const PILLARS = [
  {
    id: 'mindset',
    title: 'Mindset',
    tag: 'PILLAR 01 // STRATEGY',
    description:
      'Cultivate resilience, rapid decision-making, and bold problem-solving under high-stakes competitive pressure.',
    icon: Brain,
    border: 'border-blue-500/40 hover:border-blue-400/75',
    glow: 'group-hover:shadow-[0_0_32px_rgba(37,99,235,0.25)]',
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/10 border-blue-500/35',
    bar: 'from-blue-500 to-transparent',
  },
  {
    id: 'business',
    title: 'Business',
    tag: 'PILLAR 02 // VENTURE',
    description:
      'Transform raw ideas into viable ventures through sharp market thinking, value creation, and persuasive pitching.',
    icon: Briefcase,
    border: 'border-amber-400/35 hover:border-amber-300/75',
    glow: 'group-hover:shadow-[0_0_32px_rgba(251,191,36,0.2)]',
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-400/10 border-amber-400/30',
    bar: 'from-amber-400 to-transparent',
  },
  {
    id: 'technology',
    title: 'Technology',
    tag: 'PILLAR 03 // EXECUTION',
    description:
      'Engineer scalable, forward-looking solutions where modern software and technical execution power real impact.',
    icon: Cpu,
    border: 'border-cyan-400/40 hover:border-cyan-300/75',
    glow: 'group-hover:shadow-[0_0_32px_rgba(34,211,238,0.24)]',
    iconColor: 'text-cyan-400',
    iconBg: 'bg-cyan-500/10 border-cyan-400/35',
    bar: 'from-cyan-400 to-transparent',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-9 sm:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionHeader
            index="01"
            eyebrow="Mission Overview"
            title="Welcome to CODE VENTURES!"
            subtitle="Organised by the Department of Computer Science and Business Systems (CSBS), BIET, Davangere."
            accent="blue"
          />
        </RevealOnScroll>

        {/* Featured Story & CTA Card */}
        <RevealOnScroll delayMs={80}>
          <div className="mb-8 rounded-2xl p-[1px] bg-gradient-to-r from-blue-500/70 via-cyan-400/75 to-amber-400/65 shadow-[0_0_40px_rgba(34,211,238,0.16)]">
            <div className="relative rounded-[15px] bg-[#060d24]/95 backdrop-blur-xl p-6 sm:p-9 overflow-hidden">
              <div className="absolute inset-0 bg-tech-dots opacity-30 pointer-events-none" />

              <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/40 bg-amber-400/10">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-amber-200">
                    THE ULTIMATE ARENA
                  </span>
                </div>

                <p className="font-hud text-xl sm:text-2xl font-bold tracking-wide text-white leading-snug">
                  Where <span className="text-blue-400">mindset</span>,{' '}
                  <span className="text-amber-300">business</span>, and{' '}
                  <span className="text-cyan-300">technology</span> come together!
                </p>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
                  Get ready for a day full of fun challenges, teamwork, and fresh ideas. Test your
                  thinking, solve interesting problems, explore business ideas, and put your skills
                  to the test. Every challenge is a chance to learn something new and show what
                  your team can do.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm sm:text-base text-slate-200">
                  <span className="inline-flex items-center gap-2 font-hud font-semibold tracking-wide">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    Think you&apos;ve got what it takes?
                  </span>
                  <span className="inline-flex items-center gap-2 font-hud font-semibold tracking-wide">
                    <Rocket className="w-4 h-4 text-cyan-400 shrink-0" />
                    Bring your team, share your ideas, and take on the challenges together!
                  </span>
                </div>

                <p className="pt-2 font-display text-lg sm:text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-cyan-300 via-blue-300 to-amber-300 bg-clip-text text-transparent">
                  THINK BIG. TAKE THE CHALLENGE. MAKE IT COUNT.
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <RevealOnScroll key={pillar.id} delayMs={idx * 120}>
                <article
                  className={`group relative h-full p-6 sm:p-7 rounded-2xl border bg-[#071029]/85 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${pillar.border} ${pillar.glow}`}
                >
                  {/* Top HUD Accent Line */}
                  <div
                    className={`absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r ${pillar.bar}`}
                  />

                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center ${pillar.iconBg}`}
                    >
                      <Icon className={`w-6 h-6 ${pillar.iconColor}`} />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-slate-400">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-wider uppercase text-white mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                    {pillar.description}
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

