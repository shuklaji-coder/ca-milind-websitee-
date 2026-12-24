import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  QUICK_PROMPTS,
  TOUR_STEPS,
  getPageWelcomeContext,
  resolveAssistantQuery,
  type AssistantAction,
} from '../data/assistantKnowledge';
import { FIRM_INFO } from '../data/firm';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
  suggestions?: string[];
}

/**
 * Renders the user's high-resolution circular robot avatar cleanly inside a round frame.
 */
const ConciergeAvatarIcon: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <div
    style={{ width: size, height: size }}
    className="shrink-0 overflow-hidden rounded-full bg-navy"
  >
    <img
      src="/images/chatbot-avatar.jpg"
      alt="Website Practice Guide Assistant"
      className="h-full w-full scale-[1.03] object-cover"
    />
  </div>
);

export const WebsiteAssistant: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [showLabelPill, setShowLabelPill] = useState(true);
  const [input, setInput] = useState('');
  const [tourStepIndex, setTourStepIndex] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-init',
      sender: 'assistant',
      text: getPageWelcomeContext(pathname),
      suggestions: [...QUICK_PROMPTS],
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const lastPathRef = useRef(pathname);

  useEffect(() => {
    if (lastPathRef.current !== pathname) {
      lastPathRef.current = pathname;
      if (isOpen) {
        setMessages((prev) => [
          ...prev,
          {
            id: `nav-${Date.now()}`,
            sender: 'assistant',
            text: getPageWelcomeContext(pathname),
          },
        ]);
      }
    }
  }, [pathname, isOpen]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, tourStepIndex, isOpen]);

  // Hide hover hint pill automatically after a few seconds once scrolled or opened
  useEffect(() => {
    if (isOpen) {
      setShowLabelPill(false);
    }
  }, [isOpen]);

  const handleActionClick = (action: AssistantAction) => {
    if (action.to) {
      navigate(action.to);
    } else if (action.href) {
      if (action.external) {
        window.open(action.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = action.href;
      }
    }
  };

  const handleSendQuery = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase().includes('guided website tour')) {
      setTourStepIndex(0);
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
        {
          id: `a-${Date.now() + 1}`,
          sender: 'assistant',
          text: 'Starting your 5-step Guided Website Tour. Use Next or Visit Page below anytime.',
        },
      ]);
      setInput('');
      return;
    }

    setTourStepIndex(null);
    const reply = resolveAssistantQuery(trimmed);

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        sender: 'assistant',
        text: reply.text,
        actions: reply.actions,
        suggestions: reply.suggestions,
      },
    ]);
    setInput('');
  };

  const handleReset = () => {
    setTourStepIndex(null);
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'assistant',
        text: getPageWelcomeContext(pathname),
        suggestions: [...QUICK_PROMPTS],
      },
    ]);
  };

  const currentTourStep = tourStepIndex !== null ? TOUR_STEPS[tourStepIndex] : null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end sm:bottom-6 sm:right-6">
      {/* Assistant Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label="GOTHAL & CO. Website Guide Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 flex h-[min(560px,calc(100vh-110px))] w-[min(395px,calc(100vw-32px))] flex-col overflow-hidden border border-gold/55 bg-pearl shadow-[0_28px_70px_-18px_rgba(16,42,67,0.45)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold/30 bg-navy px-4 py-3.5 text-pearl">
              <div className="flex items-center gap-3">
                <ConciergeAvatarIcon size={38} />
                <div>
                  <p className="font-serif text-base font-medium leading-none text-pearl">
                    Practice Guide
                  </p>
                  <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    {FIRM_INFO.name} Navigator
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Restart guide"
                  aria-label="Restart guide conversation"
                  className="inline-flex h-8 w-8 items-center justify-center border border-gold/25 text-pearl/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close website guide"
                  className="inline-flex h-8 w-8 items-center justify-center border border-gold/25 text-pearl/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Interactive Guided Tour Card (when active) */}
            {currentTourStep && (
              <div className="border-b border-gold/35 bg-navy-deep px-4 py-3.5 text-pearl">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Website Tour &bull; {currentTourStep.step}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setTourStepIndex(null)}
                    className="font-sans text-[10px] uppercase tracking-[0.16em] text-pearl/65 hover:text-gold"
                  >
                    Exit Tour
                  </button>
                </div>
                <p className="mt-1.5 font-serif text-lg text-pearl">{currentTourStep.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-pearl/75">
                  {currentTourStep.summary}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(currentTourStep.to)}
                    className="inline-flex items-center gap-1.5 border border-gold bg-gold px-3 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-navy transition-colors hover:bg-pearl"
                  >
                    <span>{currentTourStep.cta}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={tourStepIndex === 0}
                      onClick={() =>
                        setTourStepIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : 0))
                      }
                      className="border border-gold/35 px-2.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] text-pearl disabled:opacity-35"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTourStepIndex((prev) =>
                          prev !== null && prev < TOUR_STEPS.length - 1 ? prev + 1 : 0
                        )
                      }
                      className="border border-gold/60 px-2.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] text-gold hover:bg-gold hover:text-navy"
                    >
                      {tourStepIndex === TOUR_STEPS.length - 1 ? 'Restart' : 'Next'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Chat Feed */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-pearl p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      msg.sender === 'user'
                        ? 'bg-navy text-pearl'
                        : 'border border-navy/12 bg-pearl-warm text-charcoal'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((action) => (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => handleActionClick(action)}
                          className="inline-flex items-center gap-1 border border-navy/25 bg-pearl px-2.5 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-navy transition-colors hover:border-gold hover:bg-navy hover:text-gold"
                        >
                          <span>{action.label}</span>
                          {action.external ? (
                            <ArrowUpRight className="h-3 w-3" />
                          ) : (
                            <ArrowRight className="h-3 w-3" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.suggestions.map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => handleSendQuery(sug)}
                          className="border border-gold/45 bg-pearl px-2.5 py-1 font-sans text-[11px] font-medium text-navy transition-colors hover:border-gold hover:bg-gold/15"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={scrollEndRef} />
            </div>

            {/* ICAI Informational Disclaimer + Input */}
            <div className="border-t border-navy/12 bg-pearl-warm px-3.5 pb-3 pt-2">
              <p className="mb-2 text-[10px] leading-snug text-charcoal/65">
                Website navigation guide only. For engagement advice, contact {FIRM_INFO.principal}.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendQuery(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, office, insights..."
                  aria-label="Ask the website guide assistant"
                  className="flex-1 border border-navy/20 bg-pearl px-3 py-2 text-xs text-navy placeholder:text-charcoal/45 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center border border-gold bg-navy text-gold transition-colors hover:bg-gold hover:text-navy"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
              </form>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Circular Trigger (Matches reference silhouette in Midnight Navy & Champagne Gold) */}
      <div className="flex items-center gap-3">
        <AnimatePresence>
          {!isOpen && showLabelPill && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              onClick={() => setIsOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-gold/60 bg-navy/95 px-4 py-2 font-sans text-xs font-medium tracking-[0.06em] text-pearl shadow-lg backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:inline-flex"
            >
              <span>Guide &amp; Navigation</span>
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close Website Guide Assistant' : 'Open Website Guide Assistant'}
          aria-expanded={isOpen}
          className="group relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/75 bg-pearl p-1 shadow-[0_14px_34px_-8px_rgba(16,42,67,0.45)] transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          {/* Outer subtle ring matching reference */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full border border-gold/40 transition-transform duration-500 group-hover:scale-105"
          />
          <ConciergeAvatarIcon size={58} />
        </button>
      </div>
    </div>
  );
};
