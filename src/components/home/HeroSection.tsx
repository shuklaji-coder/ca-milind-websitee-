import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { FirmLogo } from '../FirmLogo';
import { FIRM_INFO } from '../../data/firm';
import { SERVICE_CATEGORIES } from '../../data/services';
import { usePreloaderStatus } from '../../context/PreloaderContext';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const { preloaderDone } = usePreloaderStatus();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgLayerFarRef = useRef<HTMLDivElement>(null);
  const bgLayerNearRef = useRef<SVGSVGElement>(null);
  const compassRef = useRef<HTMLDivElement>(null);
  const compassOuterRingRef = useRef<SVGGElement>(null);
  const compassInnerRingRef = useRef<SVGGElement>(null);
  const ambientRingRef = useRef<SVGGElement>(null);

  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const headlineChars = 'GOTHAL & CO.'.split('');

  // Entrance animations trigger right as preloader finishes so mobile & desktop users see them live
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !preloaderDone) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ delay: 0.25, defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-logo-reveal',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 }
      )
        .fromTo(
          '.hero-char',
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.03,
            ease: 'power4.out',
          },
          '-=0.35'
        )
        .fromTo(
          '.hero-designation',
          { y: 14, opacity: 0, letterSpacing: '0.2em' },
          { y: 0, opacity: 1, letterSpacing: '0.32em', duration: 0.75 },
          '-=0.45'
        )
        .fromTo(
          '.hero-gold-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, stagger: 0.12, ease: 'power3.inOut' },
          '-=0.55'
        )
        .fromTo(
          '.hero-arch-stroke',
          { strokeDashoffset: 920 },
          { strokeDashoffset: 0, duration: 1.4, stagger: 0.15, ease: 'power2.out' },
          '-=0.8'
        )
        .fromTo(
          '.hero-compass-reveal',
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' },
          '-=1.0'
        )
        .fromTo(
          '.hero-fade-up',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          '-=0.85'
        );
    });

    return () => mm.revert();
  }, [preloaderDone]);

  // Continuous ambient & scroll-linked parallax effects
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (ambientRingRef.current) {
        gsap.to(ambientRingRef.current, {
          rotation: 360,
          transformOrigin: '220px 220px',
          duration: 42,
          repeat: -1,
          ease: 'none',
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -65,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (compassRef.current) {
        gsap.to(compassRef.current, {
          y: -55,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (compassOuterRingRef.current) {
        gsap.to(compassOuterRingRef.current, {
          rotation: 42,
          transformOrigin: '220px 220px',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (compassInnerRingRef.current) {
        gsap.to(compassInnerRingRef.current, {
          rotation: -32,
          transformOrigin: '220px 220px',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (bgLayerFarRef.current) {
        gsap.to(bgLayerFarRef.current, {
          y: 95,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (bgLayerNearRef.current) {
        gsap.to(bgLayerNearRef.current, {
          y: -45,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });

    const handlePointerMove = (e: MouseEvent) => {
      if (!compassRef.current || window.innerWidth < 1024) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(compassRef.current, {
        x: nx * 20,
        y: ny * 16,
        rotateY: nx * 9,
        rotateX: -ny * 9,
        transformPerspective: 950,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const handlePointerLeave = () => {
      if (!compassRef.current) return;
      gsap.to(compassRef.current, {
        x: 0,
        y: 0,
        rotateY: 0,
        rotateX: 0,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    section.addEventListener('mousemove', handlePointerMove);
    section.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      section.removeEventListener('mousemove', handlePointerMove);
      section.removeEventListener('mouseleave', handlePointerLeave);
      mm.revert();
    };
  }, []);

  const activeOrbitService = hoveredNode !== null ? SERVICE_CATEGORIES[hoveredNode] : null;

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-navy pb-16 pt-24 text-pearl sm:pb-20 sm:pt-28"
    >
      {/* Subtle Architectural Interior Texture */}
      <img
        src="/images/firm-architecture.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16] mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/75 via-navy/80 to-navy"
      />

      {/* Far Parallax Architectural Grid */}
      <div
        ref={bgLayerFarRef}
        className="architectural-grid-dark pointer-events-none absolute -inset-12 opacity-60"
        aria-hidden="true"
      />

      {/* Near Parallax Architectural Framing */}
      <svg
        ref={bgLayerNearRef}
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect
          x="64"
          y="72"
          width="1312"
          height="756"
          stroke="#C5A46D"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <line
          x1="72"
          y1="628"
          x2="1368"
          y2="628"
          stroke="#C5A46D"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
      </svg>

      {/* Main Split Editorial Layout */}
      <div className="editorial-container relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typography & Identity (Optimized for Phone & Desktop) */}
          <div ref={contentRef} className="lg:col-span-7">
            <div className="hero-logo-reveal mb-6 inline-block sm:mb-9">
              <FirmLogo variant="light" compact />
            </div>

            <div className="mb-4 flex items-center gap-3 sm:mb-6 sm:gap-4">
              <span className="hero-gold-line block h-px w-8 origin-left bg-gold sm:w-12" />
              <p className="hero-fade-up font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-gold sm:text-[11px] sm:tracking-[0.28em]">
                {FIRM_INFO.tagline}
              </p>
            </div>

            <h1
              aria-label={`${FIRM_INFO.name} — ${FIRM_INFO.designation}`}
              className="font-serif text-[2.2rem] font-semibold leading-[1.06] tracking-[0.04em] text-pearl sm:text-6xl lg:text-[4.85rem]"
            >
              <span className="block whitespace-nowrap">
                {headlineChars.map((char, idx) => (
                  <span key={idx} className="mask-line">
                    <span className="hero-char inline-block">
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  </span>
                ))}
              </span>
              <span className="hero-designation mt-2.5 block font-sans text-xs font-medium uppercase tracking-[0.26em] text-gold sm:mt-3 sm:text-base sm:tracking-[0.32em] md:text-lg">
                {FIRM_INFO.designation}
              </span>
            </h1>

            <div className="hero-gold-line my-6 h-px w-full max-w-xl origin-left bg-gold/40 sm:my-8" />

            <div className="hero-fade-up grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-10">
              <div>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold/90 sm:text-[11px]">
                  Principal
                </p>
                <p className="mt-1 font-serif text-lg text-pearl sm:mt-1.5 sm:text-xl">
                  {FIRM_INFO.principal}
                </p>
              </div>
              <div>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold/90 sm:text-[11px]">
                  Office Location
                </p>
                <p className="mt-1 text-sm leading-relaxed text-pearl/80 sm:mt-1.5">
                  Borivali East, Mumbai 400066
                </p>
              </div>
            </div>

            <p className="hero-fade-up mt-6 max-w-xl text-sm leading-relaxed text-pearl/75 sm:mt-7 sm:text-lg">
              Disciplined Chartered Accountancy practice committed to accurate financial reporting,
              methodical statutory compliance, and objective financial clarity.
            </p>

            <div className="hero-fade-up mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <Link to="/services" className="btn-outline-gold">
                <span>Explore Practice Areas</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-3 py-3 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-pearl/85 transition-colors hover:text-gold sm:px-4 sm:py-3.5 sm:text-[13px]"
              >
                <span>Office &amp; Contact</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          {/* Right Interactive 3D Architectural Astrolabe Seal (Desktop Luxury Centerpiece) */}
          <div
            ref={compassRef}
            className="hero-compass-reveal relative hidden items-center justify-center lg:col-span-5 lg:flex"
          >
            <div className="relative flex h-[450px] w-[450px] items-center justify-center">
              <svg
                viewBox="0 0 440 440"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-full"
                aria-hidden="true"
              >
                <g ref={ambientRingRef}>
                  <circle
                    cx="220"
                    cy="220"
                    r="212"
                    stroke="#C5A46D"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                    strokeDasharray="2 10"
                  />
                  <path
                    d="M 220 8 A 212 212 0 0 1 369.9 70.1"
                    stroke="#C5A46D"
                    strokeOpacity="0.7"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 220 432 A 212 212 0 0 1 70.1 369.9"
                    stroke="#C5A46D"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                </g>

                <g ref={compassOuterRingRef}>
                  <circle
                    className="hero-arch-stroke"
                    cx="220"
                    cy="220"
                    r="194"
                    stroke="#C5A46D"
                    strokeOpacity="0.34"
                    strokeWidth="1"
                    strokeDasharray="920"
                  />
                  <line x1="220" y1="16" x2="220" y2="34" stroke="#C5A46D" strokeWidth="1.5" />
                  <line x1="220" y1="406" x2="220" y2="424" stroke="#C5A46D" strokeWidth="1.5" />
                  <line x1="16" y1="220" x2="34" y2="220" stroke="#C5A46D" strokeWidth="1.5" />
                  <line x1="406" y1="220" x2="424" y2="220" stroke="#C5A46D" strokeWidth="1.5" />
                </g>

                <g ref={compassInnerRingRef}>
                  <circle
                    className="hero-arch-stroke"
                    cx="220"
                    cy="220"
                    r="156"
                    stroke="#FAFAF7"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="920"
                  />
                  <rect
                    x="110"
                    y="110"
                    width="220"
                    height="220"
                    stroke="#C5A46D"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                    transform="rotate(45 220 220)"
                  />
                </g>

                <circle
                  cx="220"
                  cy="220"
                  r="114"
                  fill="#0B1E30"
                  fillOpacity="0.92"
                  stroke="#C5A46D"
                  strokeOpacity="0.6"
                  strokeWidth="1.2"
                />
                <circle
                  cx="220"
                  cy="220"
                  r="107"
                  stroke="#C5A46D"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                />
              </svg>

              {SERVICE_CATEGORIES.map((srv, idx) => {
                const angleDeg = idx * 60 - 90;
                const rad = (angleDeg * Math.PI) / 180;
                const leftPct = 50 + 44 * Math.cos(rad);
                const topPct = 50 + 44 * Math.sin(rad);
                const isHovered = hoveredNode === idx;

                return (
                  <Link
                    key={srv.id}
                    to={`/services#${srv.id}`}
                    onMouseEnter={() => setHoveredNode(idx)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onFocus={() => setHoveredNode(idx)}
                    onBlur={() => setHoveredNode(null)}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    aria-label={`${srv.number}. ${srv.title} — ${srv.purpose}`}
                    className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-sans text-[10px] font-medium tracking-wider transition-all duration-300 ${
                      isHovered
                        ? 'scale-125 border-gold bg-gold text-navy shadow-[0_0_20px_rgba(197,164,109,0.55)]'
                        : 'border-gold/50 bg-navy-deep/95 text-gold hover:border-gold'
                    }`}
                  >
                    {srv.number}
                  </Link>
                );
              })}

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-16 text-center">
                {activeOrbitService ? (
                  <>
                    <span className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-gold">
                      {activeOrbitService.number} &bull; Practice Pillar
                    </span>
                    <span className="mt-2 font-serif text-xl font-semibold tracking-[0.06em] text-pearl">
                      {activeOrbitService.title}
                    </span>
                    <span className="my-2.5 block h-px w-10 bg-gold/70" />
                    <span className="max-w-[165px] font-sans text-[10px] leading-snug text-pearl/80">
                      {activeOrbitService.purpose}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-sans text-[8.5px] font-medium uppercase tracking-[0.18em] text-gold">
                      Chartered Accountants
                    </span>
                    <span className="mt-2 font-serif text-[1.75rem] font-semibold tracking-[0.1em] text-pearl">
                      G &amp; CO.
                    </span>
                    <span className="my-2.5 block h-px w-12 bg-gold/65" />
                    <span className="font-sans text-[8.5px] uppercase tracking-[0.18em] text-pearl/75">
                      Borivali East &bull; Mumbai
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Cue (Hidden on very small screens so buttons stay spacious) */}
      <div className="hero-fade-up pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:bottom-8 sm:block">
        <div className="flex flex-col items-center gap-2 text-pearl/60">
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em]">
            Scroll to Explore
          </span>
          <ArrowDown className="h-4 w-4 animate-bounce text-gold" strokeWidth={1.4} />
        </div>
      </div>
    </section>
  );
};
