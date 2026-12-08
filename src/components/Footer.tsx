import { MapPin, Mail, Phone } from 'lucide-react';
import { EVENT_META, FOOTER_CONTACT, WHATSAPP_COMMUNITY_URL } from '../config/eventConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  return (
    <footer className="relative border-t border-cyan-500/20 bg-[#030716] pt-8 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-slate-800/80">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-[#02081b] border border-cyan-400/55 shadow-[0_0_12px_rgba(34,211,238,0.2)] p-0.5 shrink-0">
                <img
                  src="/code-ventures-logo.jpg"
                  alt="CODE VENTURES logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <span className="font-display text-lg font-bold tracking-[0.18em] text-white">
                {EVENT_META.name}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              A student competition combining mindset, business, and technology.
            </p>
            <p className="mt-2.5 text-xs font-medium text-cyan-300/90 leading-relaxed max-w-xs">
              Organised by Department of Computer Science and Business Systems (CSBS),{' '}
              {FOOTER_CONTACT.venue}.
            </p>
          </div>

          {/* Venue */}
          <div>
            <h3 className="font-hud text-sm font-bold tracking-[0.2em] uppercase text-slate-300 mb-4">
              Venue & Date
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{FOOTER_CONTACT.venue}</span>
              </li>
              <li className="font-mono text-xs text-cyan-300 pl-6">
                {EVENT_META.date}
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div>
            <h3 className="font-hud text-sm font-bold tracking-[0.2em] uppercase text-slate-300 mb-2">
              Contact
            </h3>
            <p className="text-xs sm:text-sm text-cyan-200/85 mb-4 leading-relaxed">
              Need help with the website? Feel free to get in touch with us!
            </p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-mono text-xs sm:text-sm">
                  {FOOTER_CONTACT.emailPlaceholder}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="font-mono text-xs sm:text-sm">
                  {FOOTER_CONTACT.phonePlaceholder}
                </span>
              </li>
            </ul>

            <div className="mt-5">
              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg font-hud text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-cyan-200 bg-[#050d26]/75 hover:bg-cyan-500/12 border border-cyan-400/50 hover:border-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.2)] hover:shadow-[0_0_28px_rgba(34,211,238,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4 text-cyan-300 group-hover:text-amber-300 transition-colors shrink-0" />
                <span>JOIN OUR WHATSAPP COMMUNITY</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500">
          <span>
            &copy; 2026 {EVENT_META.name} &mdash; {FOOTER_CONTACT.venue}
          </span>
          <span className="tracking-widest uppercase">
            MINDSET &bull; BUSINESS &bull; TECHNOLOGY
          </span>
        </div>
      </div>
    </footer>
  );
}

