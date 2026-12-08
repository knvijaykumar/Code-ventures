import { useEffect, useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { EVENT_META, GOOGLE_FORM_URL } from '../config/eventConfig';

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#04091b]/90 backdrop-blur-xl border-b border-cyan-400/25 shadow-[0_8px_32px_rgba(2,6,23,0.75)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-[#02081b] border border-cyan-400/60 ring-1 ring-blue-500/40 shadow-[0_0_16px_rgba(34,211,238,0.28)] group-hover:border-cyan-300 group-hover:shadow-[0_0_22px_rgba(34,211,238,0.45)] transition-all p-0.5 shrink-0">
              <img
                src="/code-ventures-logo.jpg"
                alt="CODE VENTURES official logo"
                className="w-full h-full object-contain rounded-full"
              />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.18em] text-white group-hover:text-cyan-300 transition-colors">
                {EVENT_META.name}
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan-200/80 whitespace-nowrap">
                CSBS &bull; {EVENT_META.institution}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 xl:px-3.5 py-2 font-hud text-sm font-semibold tracking-[0.12em] uppercase text-slate-300 hover:text-cyan-300 rounded-md hover:bg-white/5 transition-all whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-md font-hud text-sm font-bold tracking-[0.14em] uppercase text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-cyan-500 hover:to-cyan-400 border border-cyan-300/30 shadow-[0_0_20px_rgba(37,99,235,0.45)] hover:shadow-[0_0_26px_rgba(34,211,238,0.6)] transition-all duration-300 whitespace-nowrap"
            >
              <span>Register Now</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-cyan-400/20 bg-[#050b1f]/95 backdrop-blur-xl px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block px-4 py-2.5 rounded-lg font-hud text-base font-semibold tracking-[0.14em] uppercase text-slate-200 hover:text-cyan-300 hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
            className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg font-hud text-base font-bold tracking-[0.14em] uppercase text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 border border-cyan-300/30 shadow-[0_0_20px_rgba(37,99,235,0.45)]"
          >
            <span>Register Now</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}

