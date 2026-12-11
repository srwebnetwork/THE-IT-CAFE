import React, { useEffect, useState } from 'react';
import { X, Send, CheckCircle2, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../../data/qulandData';
import { LeadInquiry } from '../../types';

interface FloatingChatWidgetsProps {
  onNewLead?: (lead: LeadInquiry) => void;
}

interface ChatMessage {
  id: string;
  sender: 'agent' | 'visitor';
  text: string;
  time: string;
}

declare global {
  interface Window {
    Tawk_API?: {
      toggle?: () => void;
      maximize?: () => void;
      minimize?: () => void;
    };
    Tawk_LoadStart?: Date;
  }
}

const TAWK_DIRECT_CHAT_URL =
  'https://tawk.to/chat/565aa7705ced5f6455f49510/default?layout=modern';

const QUICK_TOPICS = [
  'Web Development',
  'Domain & Hosting',
  'SEO & Marketing',
  'Custom Quote'
];

function getCurrentTimeLabel(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const FloatingChatWidgets: React.FC<FloatingChatWidgetsProps> = ({ onNewLead }) => {
  const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  const tawkPropertyId = viteEnv?.VITE_TAWK_PROPERTY_ID?.trim() || '';
  const tawkWidgetId = viteEnv?.VITE_TAWK_WIDGET_ID?.trim() || '';
  const hasRealTawkConfig = Boolean(tawkPropertyId && tawkWidgetId);

  const [isTawkOpen, setIsTawkOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('Web Development');
  const [visitorName, setVisitorName] = useState('');
  const [visitorContact, setVisitorContact] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [hasSubmittedContact, setHasSubmittedContact] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'agent',
      text: 'Welcome to THE IT CAFE! Leave a message below and our support specialist will assist you shortly.',
      time: getCurrentTimeLabel()
    }
  ]);

  const phoneDigits = COMPANY_INFO.phone.replace(/[^0-9]/g, '');
  const whatsappNumber = phoneDigits.startsWith('91') ? phoneDigits : `91${phoneDigits}`;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello THE IT CAFE team, I would like to discuss a project or service.'
  )}`;

  // Load real Tawk.to embed script when configured via Vite environment variables
  useEffect(() => {
    if (!hasRealTawkConfig) return;

    const existingScript = document.getElementById('tawk-to-embed-script');
    if (existingScript) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement('script');
    script.id = 'tawk-to-embed-script';
    script.async = true;
    script.src = `https://embed.tawk.to/${encodeURIComponent(tawkPropertyId)}/${encodeURIComponent(tawkWidgetId)}`;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    document.head.appendChild(script);

    return () => {
      const injected = document.getElementById('tawk-to-embed-script');
      if (injected) {
        injected.remove();
      }
    };
  }, [hasRealTawkConfig, tawkPropertyId, tawkWidgetId]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage) return;

    const now = getCurrentTimeLabel();
    const visitorMsg: ChatMessage = {
      id: `v-${Date.now()}`,
      sender: 'visitor',
      text: trimmedMessage,
      time: now
    };

    const nextMessages: ChatMessage[] = [...messages, visitorMsg];

    if (!hasSubmittedContact) {
      const contactVal = visitorContact.trim();
      const isEmail = contactVal.includes('@');

      if (onNewLead) {
        onNewLead({
          id: `LEAD-${Math.floor(1000 + Math.random() * 9000)}`,
          clientName: visitorName.trim() || 'Website Visitor',
          email: isEmail ? contactVal : 'livechat@visitor.theitcafe.in',
          phone: !isEmail && contactVal ? contactVal : `+91 ${COMPANY_INFO.phone}`,
          service: selectedTopic,
          message: trimmedMessage,
          date: `Today, ${now}`,
          status: 'New',
          budget: 'Live Chat Inquiry',
          source: 'Tawk.to Live Chat'
        });
      }

      nextMessages.push({
        id: `a-${Date.now() + 1}`,
        sender: 'agent',
        text: `Thanks${visitorName.trim() ? `, ${visitorName.trim()}` : ''}! Your ${selectedTopic} inquiry has been logged with our team. You can also reach us directly at +91 ${COMPANY_INFO.phone}.`,
        time: now
      });
      setHasSubmittedContact(true);
    }

    setMessages(nextMessages);
    setMessageInput('');
  };

  return (
    <>
      {/* LEFT SIDE — Vertically Centered Floating WhatsApp Chat Button */}
      <div className="fixed top-1/2 -translate-y-1/2 left-4 sm:left-5 z-40 flex items-center group">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat on WhatsApp"
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(37,211,102,0.42)] hover:shadow-[0_10px_28px_rgba(37,211,102,0.52)] hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
        >
          {/* Official WhatsApp Icon SVG */}
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16.004 3.2C8.947 3.2 3.208 8.938 3.208 15.995c0 2.256.59 4.458 1.71 6.398L3.1 28.9l6.678-1.751a12.74 12.74 0 0 0 6.226 1.622h.005c7.056 0 12.795-5.74 12.795-12.796 0-3.418-1.331-6.632-3.748-9.048A12.712 12.712 0 0 0 16.004 3.2Zm0 23.404h-.004a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-3.963 1.039 1.058-3.864-.253-.402a10.563 10.563 0 0 1-1.623-5.672c0-5.853 4.763-10.616 10.62-10.616 2.835 0 5.5 1.105 7.504 3.11a10.548 10.548 0 0 1 3.106 7.51c-.002 5.854-4.766 10.605-10.652 10.605Zm5.822-7.951c-.319-.16-1.888-.932-2.181-1.038-.293-.107-.506-.16-.719.16-.213.319-.825 1.038-1.012 1.251-.186.213-.373.24-.692.08-.319-.16-1.348-.497-2.567-1.585-.949-.846-1.59-1.891-1.776-2.21-.186-.32-.02-.493.14-.652.144-.143.32-.373.479-.559.16-.186.213-.32.32-.533.106-.213.053-.399-.027-.559-.08-.16-.719-1.73-.985-2.37-.259-.622-.523-.538-.719-.548a12.3 12.3 0 0 0-.612-.01c-.213 0-.559.08-.852.399-.293.32-1.118 1.092-1.118 2.663 0 1.571 1.145 3.09 1.304 3.303.16.213 2.253 3.44 5.458 4.824.762.329 1.357.526 1.821.673.765.243 1.462.209 2.012.127.614-.092 1.888-.772 2.154-1.517.266-.746.266-1.385.186-1.518-.08-.133-.293-.213-.612-.373Z"
            />
          </svg>
        </a>

        {/* Subtle Hover Label */}
        <span className="pointer-events-none hidden sm:inline-block ml-3 px-3 py-1.5 rounded-lg bg-[#101828] text-white text-xs font-semibold shadow-lg opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
          WhatsApp Us
        </span>
      </div>

      {/* RIGHT SIDE — Vertically Centered Floating Tawk.to Live Chat Widget */}
      {!hasRealTawkConfig && (
        <>
          {/* Tawk.to Style Chat Window */}
          {isTawkOpen && (
            <div
              role="dialog"
              aria-label="Tawk.to Live Support Chat"
              className="fixed top-1/2 -translate-y-1/2 right-4 left-4 sm:left-auto sm:right-22 z-50 mx-auto sm:mx-0 max-w-[355px] max-h-[85vh] rounded-2xl bg-white border border-slate-200/90 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.28)] overflow-hidden flex flex-col"
            >
              {/* Tawk.to Signature Green Header */}
              <div className="bg-[#03A84E] text-white px-5 py-4 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B9F6CA] shrink-0" />
                    <h3 className="text-sm font-bold tracking-tight">THE IT CAFE Support</h3>
                  </div>
                  <p className="text-xs text-emerald-50 leading-snug">
                    Ask us about web design, domains, hosting, or SEO.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTawkOpen(false)}
                  aria-label="Close live chat"
                  className="p-1.5 rounded-lg text-white/90 hover:text-white hover:bg-white/15 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Conversation Thread */}
              <div className="p-4 bg-slate-50 max-h-60 overflow-y-auto space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'visitor' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                        msg.sender === 'visitor'
                          ? 'bg-[#03A84E] text-white rounded-br-sm'
                          : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 text-[10px] text-slate-400 px-1">{msg.time}</span>
                  </div>
                ))}

                {hasSubmittedContact && (
                  <div className="flex items-center gap-2 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 rounded-xl px-3 py-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#03A84E]" />
                    <span>Message received. Need urgent help?</span>
                    <a
                      href={`tel:+${whatsappNumber}`}
                      className="ml-auto inline-flex items-center gap-1 font-bold text-[#03A84E] hover:underline whitespace-nowrap"
                    >
                      <Phone className="w-3 h-3" />
                      Call
                    </a>
                  </div>
                )}
              </div>

              {/* Quick Topic Selectors + Message Form */}
              <form onSubmit={handleSendChat} className="p-4 bg-white border-t border-slate-100 space-y-2.5">
                {!hasSubmittedContact && (
                  <>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                            selectedTopic === topic
                              ? 'bg-[#03A84E] text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Your name"
                        required
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#03A84E]"
                      />
                      <input
                        type="text"
                        value={visitorContact}
                        onChange={(e) => setVisitorContact(e.target.value)}
                        placeholder="Email or phone"
                        required
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#03A84E]"
                      />
                    </div>
                  </>
                )}

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Write your message..."
                    required
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#03A84E]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="w-10 h-10 rounded-xl bg-[#03A84E] hover:bg-[#029243] text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Tawk.to Footer */}
              <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 text-center">
                <a
                  href={TAWK_DIRECT_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium text-slate-500 hover:text-[#03A84E] transition-colors"
                >
                  Powered by <span className="font-bold text-slate-700">tawk.to</span>
                </a>
              </div>
            </div>
          )}

          {/* Circular Tawk.to Floating Button — Centered Vertically on Right Edge */}
          <div className="fixed top-1/2 -translate-y-1/2 right-4 sm:right-5 z-40 flex items-center group">
            {!isTawkOpen && (
              <span className="pointer-events-none hidden sm:inline-block mr-3 px-3 py-1.5 rounded-lg bg-[#101828] text-white text-xs font-semibold shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
                Live Chat
              </span>
            )}

            <button
              type="button"
              onClick={() => setIsTawkOpen((prev) => !prev)}
              aria-label={isTawkOpen ? 'Close live chat' : 'Open Tawk.to live chat'}
              aria-expanded={isTawkOpen}
              title="Live Chat (tawk.to)"
              className="w-14 h-14 rounded-full bg-[#03A84E] hover:bg-[#029243] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(3,168,78,0.42)] hover:shadow-[0_10px_28px_rgba(3,168,78,0.52)] hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#03A84E]/40"
            >
              {isTawkOpen ? (
                <X className="w-6 h-6" />
              ) : (
                /* Iconic Tawk.to Round Speech Bubble SVG */
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M16 4.5C9.649 4.5 4.5 9.18 4.5 14.95c0 2.53.99 4.85 2.635 6.66-.16 1.66-.82 3.31-1.76 4.55-.19.25-.01.61.3.57 2.27-.28 4.35-1.1 5.83-2.06 1.38.47 2.89.73 4.495.73 6.351 0 11.5-4.68 11.5-10.45S22.351 4.5 16 4.5Z"
                  />
                </svg>
              )}
            </button>
          </div>
        </>
      )}
    </>
  );
};
