import React, { useEffect, useState } from 'react';
import { useScroll, useSpring, useMotionValueEvent, motion } from 'framer-motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setVisible(latest > 0.015);
    setPercent(Math.round(latest * 100));
  });

  useEffect(() => {
    setPercent(Math.round(scrollYProgress.get() * 100));
  }, [scrollYProgress]);

  return (
    <>
      {/* Top Champagne Gold Scroll Bar */}
      <div
        className={`pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-navy/10 transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <motion.div className="h-full origin-left bg-gold" style={{ scaleX }} />
      </div>

      {/* Subtle Desktop Architectural Scroll Depth Rail (positioned above floating guide) */}
      <div
        className={`pointer-events-none fixed bottom-28 right-8 z-30 hidden flex-col items-center gap-2.5 transition-opacity duration-500 xl:flex ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <div className="relative h-20 w-px bg-gold/25">
          <motion.div
            className="absolute left-0 top-0 w-full origin-top bg-gold"
            style={{ height: '100%', scaleY }}
          />
        </div>
        <span className="rounded-sm border border-gold/40 bg-navy/90 px-2 py-1 font-sans text-[10px] font-medium tracking-[0.18em] text-gold backdrop-blur-sm">
          {String(percent).padStart(2, '0')}%
        </span>
      </div>
    </>
  );
};
