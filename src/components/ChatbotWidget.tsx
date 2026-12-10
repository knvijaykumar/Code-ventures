import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import {
  COMPETITION_ROUNDS,
  EVENT_META,
  FAQ_ITEMS,
  FOOTER_CONTACT,
  GOOGLE_FORM_URL,
  STUDENT_COORDINATORS,
  WHATSAPP_COMMUNITY_URL,
} from '../config/eventConfig';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

function getBotReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();

  // Exact or close match against configured FAQ_ITEMS
  for (const item of FAQ_ITEMS) {
    if (item.question.toLowerCase() === q) {
      return item.answer;
    }
  }

  if (q.includes('participate') || q.includes('eligib') || q.includes('who can') || q.includes('college')) {
    return `${FAQ_ITEMS[0].answer} Eligibility: Open to students from all colleges in Davangere.`;
  }

  if (q.includes('team') || q.includes('size') || q.includes('member')) {
    return FAQ_ITEMS[1].answer;
  }

  if (q.includes('register') || q.includes('form') || q.includes('sign up') || q.includes('enlist')) {
    return `${FAQ_ITEMS[2].answer} Direct link: ${GOOGLE_FORM_URL}`;
  }

  if (q.includes('bring') || q.includes('offline') || q.includes('id') || q.includes('laptop')) {
    return FAQ_ITEMS[3].answer;
  }

  if (q.includes('date') || q.includes('when') || q.includes('venue') || q.includes('where') || q.includes('location')) {
    return `${EVENT_META.name} takes place on ${EVENT_META.date} at ${FOOTER_CONTACT.venue}, organised by the Department of Computer Science and Business Systems (CSBS).`;
  }

  if (q.includes('round') || q.includes('mindlock') || q.includes('corporate') || q.includes('re:engineer') || q.includes('reengineer')) {
    const roundSummary = COMPETITION_ROUNDS.map(
      (r) => `${r.code}: ${r.name}${r.duration ? ` (${r.duration})` : ''}`
    ).join(' | ');
    return `There are 3 competition rounds — ${roundSummary}.`;
  }

  if (q.includes('coordinator') || q.includes('contact') || q.includes('phone') || q.includes('help') || q.includes('whatsapp')) {
    const lead = STUDENT_COORDINATORS[2];
    return `You can reach ${lead.name} (${lead.phone}), email ${FOOTER_CONTACT.emailPlaceholder}, or join our WhatsApp community: ${WHATSAPP_COMMUNITY_URL}`;
  }

  return `I can help with ${EVENT_META.name} details! Try asking about participation, team size, registration, what to bring, event date & venue, or competition rounds.`;
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Hi! I'm the ${EVENT_META.name} Assistant. Tap a suggested FAQ below or ask me anything about the event.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: getBotReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {open && (
        <div className="mb-3 w-[calc(100vw-2rem)] sm:w-[380px] max-h-[75vh] rounded-2xl border border-cyan-400/50 bg-[#050d26]/95 backdrop-blur-2xl shadow-[0_0_40px_rgba(34,211,238,0.28)] flex flex-col overflow-hidden animate-logo-enter">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-cyan-400/25 bg-gradient-to-r from-blue-600/30 via-[#071436] to-cyan-500/20">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full border border-cyan-400/60 bg-[#02081b] flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.35)]">
                <Bot className="w-4 h-4 text-cyan-300" />
              </div>
              <div>
                <h3 className="font-display text-xs sm:text-sm font-bold tracking-wider uppercase text-white">
                  {EVENT_META.name} AI
                </h3>
                <span className="font-mono text-[10px] tracking-widest uppercase text-cyan-300/85">
                  FAQ &amp; Event Assistant
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[220px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed break-words ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_14px_rgba(34,211,238,0.25)]'
                      : 'border border-cyan-400/25 bg-[#07122e]/90 text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Suggested FAQ Quick Chips */}
          <div className="px-3.5 py-2.5 border-t border-cyan-400/15 bg-[#040a1d]/90">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan-300/85">
                Suggested FAQs
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FAQ_ITEMS.map((faq) => (
                <button
                  key={faq.id}
                  type="button"
                  onClick={() => sendQuery(faq.question)}
                  className="text-left px-2.5 py-1 rounded-full border border-cyan-400/35 bg-[#07122e] hover:bg-cyan-500/15 hover:border-cyan-300 text-[11px] font-hud font-semibold text-cyan-200 transition-colors"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 p-3 border-t border-cyan-400/25 bg-[#04091b]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 min-w-0 rounded-lg border border-cyan-400/30 bg-[#07122e] px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-300"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-[0_0_16px_rgba(34,211,238,0.5)] active:scale-95 transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close FAQ Chatbot' : 'Open FAQ Chatbot'}
        className="group relative inline-flex items-center gap-2.5 px-4 py-3 rounded-full border border-cyan-400/60 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-[0_0_26px_rgba(34,211,238,0.45)] hover:shadow-[0_0_36px_rgba(34,211,238,0.7)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
      >
        <Bot className="w-5 h-5" />
        <span className="font-hud text-xs sm:text-sm font-bold tracking-[0.14em] uppercase">
          {open ? 'Close' : 'Ask AI / FAQ'}
        </span>
      </button>
    </div>
  );
}

