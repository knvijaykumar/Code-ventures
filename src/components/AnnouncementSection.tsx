import { useEffect, useRef, useState } from 'react';
import { RevealOnScroll } from './RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function AnnouncementSection() {
  const posterRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = posterRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="announcement" className="relative py-9 sm:py-14 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionHeader
            index="06"
            eyebrow="Classified Transmission"
            title="SPECIAL ANNOUNCEMENT"
            accent="red"
          />
        </RevealOnScroll>

        <div
          ref={posterRef}
          className={`mx-auto max-w-[1100px] transition-all duration-700 ease-out ${
            visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.96] translate-y-6'
          }`}
        >
          <div className="rounded-2xl p-[1.5px] bg-gradient-to-r from-cyan-400/75 via-blue-500/70 to-amber-400/75 shadow-[0_0_42px_rgba(34,211,238,0.2),0_0_55px_rgba(251,191,36,0.12)]">
            <div className="rounded-[15px] overflow-hidden bg-[#02081b]">
              <img
                src="/special-announcement-teaser.jpg"
                alt="CODE VENTURES Special Announcement"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
