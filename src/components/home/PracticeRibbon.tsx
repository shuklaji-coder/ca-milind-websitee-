import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const RIBBON_ITEMS = [
  '01. ACCOUNTS',
  '02. AUDITS',
  '03. TAX COMPLIANCES',
  '04. FINANCE',
  '05. INVESTMENT',
  '06. INSURANCE',
];

/**
 * Scroll-scrubbed architectural discipline band bridging the Hero and About sections.
 */
export const PracticeRibbon: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        track,
        { xPercent: 0 },
        {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const repeated = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-gold/30 bg-navy-deep py-4 text-pearl select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-10 whitespace-nowrap px-6"
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-pearl/85">
              {item}
            </span>
            <span className="h-1 w-1 rotate-45 bg-gold" />
          </div>
        ))}
      </div>
    </div>
  );
};
