import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MaskWords } from '../components/ScrollPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -48,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (svgRef.current) {
        gsap.to(svgRef.current, {
          y: 40,
          rotation: 8,
          transformOrigin: '80% 50%',
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-navy pb-20 pt-36 text-pearl sm:pb-24 sm:pt-44"
    >
      <div className="architectural-grid-dark pointer-events-none absolute inset-0 opacity-55" />
      <svg
        ref={svgRef}
        viewBox="0 0 1440 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <line
          x1="980"
          y1="0"
          x2="980"
          y2="420"
          stroke="#C5A46D"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <circle
          cx="1160"
          cy="220"
          r="180"
          stroke="#C5A46D"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>

      <div ref={contentRef} className="editorial-container relative z-10">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-pearl/65">
          <Link to="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span aria-hidden="true" className="text-gold/60">
            /
          </span>
          <span className="text-gold">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-4">
            <span className="block h-px w-10 bg-gold" />
            <p className="eyebrow-label">{eyebrow}</p>
          </div>

          <MaskWords
            as="h1"
            scrollTrigger={false}
            text={title}
            className="font-serif text-4xl font-medium leading-[1.12] text-pearl sm:text-5xl lg:text-6xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-pearl/80 sm:text-lg"
          >
            {subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export const PageCtaBanner: React.FC = () => {
  const bannerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = bannerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el.querySelector('.cta-banner-inner'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={bannerRef} className="border-t border-navy/12 bg-pearl-warm py-20">
      <div className="cta-banner-inner editorial-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Direct Correspondence</p>
          <h2 className="mt-3 font-serif text-2xl font-medium text-navy sm:text-3xl">
            Confirm scope and particulars with CA. Milind G. Gothal
          </h2>
        </div>
        <Link to="/contact" className="btn-primary shrink-0">
          <span>Contact Office</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
        </Link>
      </div>
    </section>
  );
};
