import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FIRM_INFO } from '../data/firm';
import { usePreloaderStatus } from '../context/PreloaderContext';

export const Preloader: React.FC = () => {
  const { markPreloaderDone } = usePreloaderStatus();
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      markPreloaderDone();
      return;
    }

    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 1450;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          markPreloaderDone();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [visible, markPreloaderDone]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = '';
        ScrollTrigger.refresh();
      }}
    >
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading GOTHAL & CO."
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden border-b-2 border-gold bg-navy-deep px-6 py-8 text-pearl select-none sm:px-14 sm:py-12"
        >
          {/* Subtle Midnight Navy Architectural Vertical Column Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,42,67,0.85)_0%,rgba(11,30,48,1)_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/4 hidden w-px bg-gold/10 sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gold/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3/4 hidden w-px bg-gold/10 sm:block"
          />

          {/* Top Editorial Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-gold/20 pb-4 text-[10px] font-medium uppercase tracking-[0.26em] text-pearl/70">
            <span className="text-gold">{FIRM_INFO.principal}</span>
            <span>Borivali East &bull; Mumbai</span>
          </div>

          {/* Center Architectural Typographic Monolith (No circle/diamond shapes) */}
          <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-gold/90 sm:text-xs"
            >
              {FIRM_INFO.tagline}
            </motion.p>

            {/* Masked Main Firm Title */}
            <div className="mt-5 overflow-hidden">
              <motion.h2
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl font-semibold tracking-[0.12em] text-pearl sm:text-6xl"
              >
                {FIRM_INFO.name}
              </motion.h2>
            </div>

            {/* Horizon Champagne Gold Progress Line */}
            <div className="relative mx-auto my-6 h-[2px] w-full max-w-md overflow-hidden bg-gold/15">
              <div
                className="h-full origin-left bg-gradient-to-r from-gold-muted via-gold to-gold-pale"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            {/* Masked Designation */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-sans text-xs font-medium uppercase tracking-[0.36em] text-gold sm:text-sm"
              >
                {FIRM_INFO.designation}
              </motion.p>
            </div>
          </div>

          {/* Bottom Bar with Tabular Gold Percentage */}
          <div className="relative z-10 flex items-end justify-between border-t border-gold/20 pt-4">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-pearl/55">
              Establishing Experience
            </span>
            <span className="font-serif text-3xl font-medium tracking-wider text-gold sm:text-4xl">
              {String(progress).padStart(2, '0')}
              <span className="ml-0.5 text-sm text-gold/70">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
