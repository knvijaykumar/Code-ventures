import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../config/eventConfig';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string, isPopulated: boolean) => {
    if (!isPopulated) return;
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative py-9 sm:py-14 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionHeader
            index="04"
            eyebrow="Mission Intel"
            title="Frequently Asked Questions"
            subtitle="Answers to common questions about participation, rules, and event logistics."
            accent="purple"
          />
        </RevealOnScroll>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const hasQuestion = item.question.trim().length > 0;
            const hasAnswer = item.answer.trim().length > 0;
            const isPopulated = hasQuestion && hasAnswer;
            const isOpen = isPopulated && openId === item.id;

            return (
              <RevealOnScroll key={item.id} delayMs={idx * 80}>
                <div className="rounded-2xl border border-cyan-400/30 bg-[#071029]/85 backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.14)] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id, isPopulated)}
                    aria-expanded={isOpen}
                    disabled={!isPopulated}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left disabled:cursor-default"
                  >
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      <div className="w-9 h-9 rounded-lg border border-blue-500/40 bg-blue-500/10 flex items-center justify-center shrink-0">
                        <HelpCircle className="w-4 h-4 text-cyan-400" />
                      </div>

                      {hasQuestion ? (
                        <span className="font-hud text-base sm:text-lg font-semibold tracking-wide text-white">
                          {item.question}
                        </span>
                      ) : (
                        <div className="flex-1 max-w-md space-y-1.5" aria-label={`FAQ ${idx + 1} pending`}>
                          <div className="h-4 w-3/4 rounded bg-slate-800/70 border border-slate-700/50" />
                        </div>
                      )}
                    </div>

                    {isPopulated ? (
                      <ChevronDown
                        className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    ) : (
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500 shrink-0">
                        Pending
                      </span>
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 border-t border-slate-800/80 text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      {item.answer}
                    </div>
                  )}
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

