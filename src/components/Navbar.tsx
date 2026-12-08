import { useEffect, useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { EVENT_META, GOOGLE_FORM_URL, WHATSAPP_COMMUNITY_URL } from '../config/eventConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Chief Guest', href: '#chief-guest' },
  { label: 'Register', href: '#register' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Rounds', href: '#rounds' },
  { label: 'Coordinators', href: '#coordinators' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#about');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 animate-logo-enter ${
        scrolled
          ? 'bg-[#04091b]/90 backdrop-blur-xl border-b border-cyan-400/30 shadow-[0_8px_32px_rgba(2,6,23,0.75),0_1px_18px_rgba(34,211,238,0.16)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="w-full px-3 sm:px-4 lg:px-5">
        <div className="flex items-center justify-between gap-2 h-14 sm:h-16">
          {/* Brand (Full Left) */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden bg-[#02081b] border border-cyan-400/60 ring-1 ring-blue-500/40 shadow-[0_0_14px_rgba(34,211,238,0.28)] group-hover:border-cyan-300 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.45)] transition-all p-0.5 shrink-0">
              <img
                src="/code-ventures-logo.jpg"
                alt="CODE VENTURES official logo"
                className="w-full h-full object-contain rounded-full"
              />
              <span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xs sm:text-sm font-bold tracking-[0.16em] text-white group-hover:text-cyan-300 transition-colors whitespace-nowrap">
                {EVENT_META.name}
              </span>
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-cyan-200/80 whitespace-nowrap">
                CSBS &bull; {EVENT_META.institution}
              </span>
            </div>
          </a>

          {/* Desktop Futuristic HUD Pill Navigation (Compact Center) */}
          <nav
            aria-label="Primary Navigation"
            className="relative hidden lg:flex items-center gap-0.5 px-1.5 py-1 rounded-full border border-cyan-400/35 bg-[#050d26]/85 backdrop-blur-xl shadow-[0_0_24px_rgba(34,211,238,0.16)] overflow-hidden"
          >
            {/* Subtle Continuous Ambient Shine Across HUD Nav */}
            <div
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/15 to-transparent animate-logo-shine"
              aria-hidden="true"
            />

            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`group relative px-2.5 xl:px-3 py-1 rounded-full font-hud text-[11px] xl:text-xs font-bold tracking-[0.1em] uppercase transition-all duration-200 whitespace-nowrap border overflow-hidden active:scale-95 active:border-amber-300/80 active:shadow-[0_0_20px_rgba(34,211,238,0.6)] ${
                    isActive
                      ? 'text-cyan-100 border-cyan-400/60 bg-gradient-to-r from-blue-600/40 to-cyan-500/30 shadow-[0_0_14px_rgba(34,211,238,0.3)]'
                      : 'text-slate-300 border-transparent hover:text-cyan-200 hover:border-cyan-400/45 hover:bg-cyan-400/12 hover:shadow-[0_0_14px_rgba(34,211,238,0.2)]'
                  }`}
                >
                  {/* Hover / Touch Shine Sweep */}
                  <span
                    className="pointer-events-none absolute inset-y-0 -left-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] transition-transform duration-500 group-hover:translate-x-[200%] group-active:translate-x-[200%]"
                    aria-hidden="true"
                  />

                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24] animate-pulse" />
                    )}
                    {link.label}
                  </span>
                  <span
                    className={`pointer-events-none absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 transition-all duration-300 ${
                      isActive ? 'w-3/5 opacity-95' : 'w-0 opacity-0 group-hover:w-3/5 group-hover:opacity-85'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTAs (Full Right) + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden hidden lg:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-md font-hud text-[11px] xl:text-xs font-bold tracking-[0.1em] uppercase text-cyan-200 bg-[#050d26]/75 hover:bg-cyan-500/12 border border-cyan-400/50 hover:border-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.18)] hover:shadow-[0_0_22px_rgba(34,211,238,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-cyan-300 group-hover:text-amber-300 transition-colors" />
              <span>Join Community</span>
            </a>

            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden hidden sm:inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-1.5 rounded-md font-hud text-[11px] xl:text-xs font-bold tracking-[0.12em] uppercase text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-cyan-500 hover:to-cyan-400 border border-cyan-300/40 shadow-[0_0_18px_rgba(37,99,235,0.45)] hover:shadow-[0_0_26px_rgba(34,211,238,0.68)] active:scale-95 transition-all duration-200 whitespace-nowrap"
            >
              <span
                className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-logo-shine"
                aria-hidden="true"
              />
              <span className="relative z-10">Register Now</span>
              <ExternalLink className="relative z-10 w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-cyan-400/35 bg-[#050d26]/90 text-cyan-200 hover:text-white hover:border-cyan-300/70 hover:shadow-[0_0_16px_rgba(34,211,238,0.3)] active:scale-90 active:bg-cyan-400/20 transition-all duration-200"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-cyan-400/25 bg-[#050b1f]/95 backdrop-blur-xl px-4 py-4 space-y-2 shadow-[0_12px_32px_rgba(2,6,23,0.85)]">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  handleNavClick();
                }}
                className={`group relative overflow-hidden flex items-center justify-between px-4 py-2.5 rounded-lg font-hud text-base font-bold tracking-[0.14em] uppercase border transition-all duration-200 active:scale-[0.98] active:bg-cyan-400/20 active:border-cyan-300/60 active:shadow-[0_0_18px_rgba(34,211,238,0.35)] ${
                  isActive
                    ? 'text-cyan-200 border-cyan-400/45 bg-gradient-to-r from-blue-600/30 to-cyan-500/20 shadow-[0_0_14px_rgba(34,211,238,0.2)]'
                    : 'text-slate-200 border-transparent hover:text-cyan-300 hover:bg-white/5 hover:border-cyan-400/25'
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                  )}
                  {link.label}
                </span>
              </a>
            );
          })}
          <a
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
            className="mt-2 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg font-hud text-base font-bold tracking-[0.14em] uppercase text-cyan-200 bg-[#050d26]/80 border border-cyan-400/50 hover:border-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.2)] hover:shadow-[0_0_26px_rgba(34,211,238,0.4)] active:scale-[0.98] transition-all duration-200"
          >
            <WhatsAppIcon className="w-4 h-4 text-cyan-300" />
            <span>Join Community</span>
          </a>

          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
            className="relative overflow-hidden mt-3 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg font-hud text-base font-bold tracking-[0.14em] uppercase text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 border border-cyan-300/40 shadow-[0_0_22px_rgba(37,99,235,0.45)] active:scale-[0.98] transition-transform duration-200"
          >
            <span
              className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-logo-shine"
              aria-hidden="true"
            />
            <span className="relative z-10">Register Now</span>
            <ExternalLink className="relative z-10 w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}

