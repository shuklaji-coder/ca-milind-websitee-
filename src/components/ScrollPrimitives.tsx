import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MaskWordsProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  scrollTrigger?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Word-by-word masked typographic reveal powered by GSAP & ScrollTrigger.
 * Falls back cleanly when prefers-reduced-motion is enabled.
 */
export const MaskWords: React.FC<MaskWordsProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
  scrollTrigger = true,
  delay = 0,
  stagger = 0.05,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(' ');

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = el.querySelectorAll('.mask-word-inner');
      if (!targets.length) return;

      gsap.set(targets, { yPercent: 115, opacity: 0 });

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger,
        delay,
        ease: 'power3.out',
      };

      if (scrollTrigger) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.to(targets, animConfig);
    });

    return () => mm.revert();
  }, [text, scrollTrigger, delay, stagger]);

  return (
    <div ref={containerRef}>
      <Tag className={className} aria-label={text}>
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="mask-line">
              <span className="mask-word mask-word-inner">{word}</span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </Tag>
    </div>
  );
};

interface HairlineDrawProps {
  className?: string;
  origin?: 'left' | 'center';
  color?: 'gold' | 'navy';
  scrub?: boolean;
}

export const HairlineDraw: React.FC<HairlineDrawProps> = ({
  className = '',
  origin = 'left',
  color = 'gold',
  scrub = false,
}) => {
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = lineRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: scrub ? undefined : 1.0,
          ease: scrub ? 'none' : 'power3.inOut',
          scrollTrigger: {
            trigger: el,
            start: scrub ? 'top 92%' : 'top 90%',
            end: scrub ? 'top 55%' : undefined,
            scrub: scrub ? 0.6 : false,
            once: !scrub,
          },
        }
      );
    });

    return () => mm.revert();
  }, [scrub]);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      className={`h-px w-full ${
        origin === 'center' ? 'origin-center' : 'origin-left'
      } ${color === 'gold' ? 'bg-gold/55' : 'bg-navy/15'} ${className}`}
    />
  );
};

interface ParallaxDepthProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Scroll-scrubbed vertical parallax container for layered editorial depth.
 */
export const ParallaxDepth: React.FC<ParallaxDepthProps> = ({
  children,
  offset = 36,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { y: offset },
        {
          y: -offset,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    });

    return () => mm.revert();
  }, [offset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

interface ScrollRevealCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered upward reveal with subtle scale & gold hairline settle.
 */
export const ScrollRevealCard: React.FC<ScrollRevealCardProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

interface EditorialCoverProps {
  indexLabel: string;
  category: string;
  titleHint: string;
  readTime?: string;
}

const COVER_IMAGE_BY_CATEGORY: Record<string, string> = {
  'Income Tax': '/images/service-tax.jpg',
  GST: '/images/service-tax.jpg',
  Accounting: '/images/service-accounts.jpg',
  Auditing: '/images/service-audits.jpg',
  'Regulatory Updates': '/images/firm-architecture.jpg',
  'Financial Awareness': '/images/service-finance.jpg',
};

/**
 * Architectural editorial cover art combining bespoke photography with geometric linework.
 * Displays clean metadata badges without duplicating the card title below.
 */
export const EditorialCover: React.FC<EditorialCoverProps> = ({
  indexLabel,
  category,
  titleHint,
  readTime,
}) => {
  const bgImage = COVER_IMAGE_BY_CATEGORY[category] ?? '/images/firm-architecture.jpg';

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
      <img
        src={bgImage}
        alt={`${category} — ${titleHint}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 ease-editorial group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/30" />
      <div className="architectural-grid-dark absolute inset-0 opacity-45" />
      <svg
        viewBox="0 0 400 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="16"
          width="368"
          height="218"
          stroke="#C5A46D"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
        <circle
          cx="328"
          cy="148"
          r="54"
          stroke="#C5A46D"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <circle
          cx="328"
          cy="148"
          r="30"
          stroke="#FAFAF7"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="border border-gold/55 bg-navy/85 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
            {category}
          </span>
          <span className="font-serif text-xs tracking-[0.16em] text-pearl/80">
            BRIEF {indexLabel}
          </span>
        </div>

        <div className="flex items-end justify-between">
          <span className="block h-px w-14 bg-gold/70 transition-all duration-500 group-hover:w-24" />
          {readTime && (
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-pearl/80">
              {readTime}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
