import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services';
import { ServiceIcon } from '../ServiceIcon';
import { HairlineDraw, MaskWords } from '../ScrollPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const orbitRingRef = useRef<SVGGElement>(null);
  const mobileOrbitRingRef = useRef<SVGGElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollFraction, setScrollFraction] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned Scroll-Based Service Cycle (01 -> 06 as user scrolls)
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const total = SERVICE_CATEGORIES.length;

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=2400',
        pin: pinEl,
        scrub: 0.45,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollFraction(p);
          const nextIdx = Math.min(total - 1, Math.floor(p * total));
          setActiveIndex(nextIdx);
        },
      });

      stRef.current = st;

      if (orbitRingRef.current) {
        gsap.fromTo(
          orbitRingRef.current,
          { rotation: 0 },
          {
            rotation: 300,
            transformOrigin: '50% 50%',
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '+=2400',
              scrub: 0.45,
            },
          }
        );
      }

      return () => {
        stRef.current = null;
      };
    });

    // Mobile & Tablet: Smooth Scroll-Tracked Cycle (Sticky Orbital Dial + Animated Cards)
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const mobileCards = section.querySelectorAll('.mobile-service-card');
      const mobileContainer = section.querySelector('.mobile-cycle-list');

      mobileCards.forEach((card, idx) => {
        const img = card.querySelector('.mobile-service-img');
        const border = card.querySelector('.mobile-service-top-line');

        ScrollTrigger.create({
          trigger: card,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        gsap.fromTo(
          card,
          { y: 36, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { clipPath: 'inset(0 0 100% 0)', scale: 1.08 },
            {
              clipPath: 'inset(0 0 0% 0)',
              scale: 1,
              duration: 0.9,
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: card,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (border) {
          gsap.fromTo(
            border,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });

      if (mobileContainer) {
        ScrollTrigger.create({
          trigger: mobileContainer,
          start: 'top 55%',
          end: 'bottom 55%',
          scrub: 0.4,
          onUpdate: (self) => {
            setScrollFraction(self.progress);
          },
        });

        if (mobileOrbitRingRef.current) {
          gsap.fromTo(
            mobileOrbitRingRef.current,
            { rotation: 0 },
            {
              rotation: 300,
              transformOrigin: '50% 50%',
              ease: 'none',
              scrollTrigger: {
                trigger: mobileContainer,
                start: 'top 55%',
                end: 'bottom 55%',
                scrub: 0.4,
              },
            }
          );
        }
      }
    });

    return () => mm.revert();
  }, []);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (st && window.innerWidth >= 1024) {
      const targetProgress = (idx + 0.35) / SERVICE_CATEGORIES.length;
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else {
      const targetCard = document.getElementById(`mobile-service-card-${idx}`);
      if (targetCard) {
        const yOffset = -175;
        const y = targetCard.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const activeService = SERVICE_CATEGORIES[activeIndex] ?? SERVICE_CATEGORIES[0];
  const circleCircumference = 2 * Math.PI * 204; // Desktop ring
  const mobileCircumference = 2 * Math.PI * 24; // Mobile mini ring
  const cycleArcProgress = Math.max(
    1 / SERVICE_CATEGORIES.length,
    scrollFraction || (activeIndex + 1) / SERVICE_CATEGORIES.length
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative border-t border-navy/10 bg-pearl"
    >
      {/* DESKTOP PINNED SCROLL-BASED SERVICE CYCLE */}
      <div
        ref={pinRef}
        className="hidden min-h-screen flex-col justify-between py-20 lg:flex"
      >
        <div className="editorial-container flex flex-1 flex-col justify-center">
          {/* Top Header & Stepper Pills */}
          <div className="flex items-end justify-between gap-8 border-b border-navy/12 pb-6">
            <div>
              <div className="mb-2.5 flex items-center gap-4">
                <span className="block h-px w-10 bg-gold" />
                <p className="eyebrow-label">Scroll-Driven Practice Cycle</p>
              </div>
              <MaskWords
                as="h2"
                text="Six Pillars of Professional Practice"
                className="font-serif text-3xl font-medium leading-tight text-navy xl:text-[2.65rem]"
              />
            </div>

            {/* Interactive 01-06 Cycle Selector */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Service cycle steps">
              {SERVICE_CATEGORIES.map((srv, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectStep(idx)}
                    className={`group flex items-center gap-2 border px-3.5 py-2 font-sans text-xs font-medium tracking-[0.16em] transition-all duration-300 ${
                      isActive
                        ? 'border-gold bg-navy text-pearl shadow-sm'
                        : 'border-navy/15 bg-pearl text-charcoal/70 hover:border-gold hover:text-navy'
                    }`}
                  >
                    <span className={isActive ? 'text-gold' : 'text-gold-muted'}>
                      {srv.number}
                    </span>
                    <span className="hidden xl:inline">{srv.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Cycle Stage: Left Rotating Dial + Bespoke Image | Right Editorial Detail */}
          <div className="mt-10 grid grid-cols-12 items-center gap-12">
            {/* Left Orbital Image Dial */}
            <div className="relative col-span-5 flex items-center justify-center">
              <div className="relative flex h-[430px] w-[430px] items-center justify-center">
                <svg
                  viewBox="0 0 440 440"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="220"
                    cy="220"
                    r="204"
                    fill="none"
                    stroke="#102A43"
                    strokeOpacity="0.12"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="220"
                    cy="220"
                    r="204"
                    fill="none"
                    stroke="#C5A46D"
                    strokeWidth="2.5"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={circleCircumference * (1 - cycleArcProgress)}
                    transform="rotate(-90 220 220)"
                    className="transition-all duration-300 ease-out"
                  />

                  <g ref={orbitRingRef}>
                    {SERVICE_CATEGORIES.map((s, idx) => {
                      const angleDeg = idx * 60 - 90;
                      const rad = (angleDeg * Math.PI) / 180;
                      const cx = 220 + 204 * Math.cos(rad);
                      const cy = 220 + 204 * Math.sin(rad);
                      const isNodeActive = idx === activeIndex;
                      return (
                        <g key={s.id}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={isNodeActive ? 9 : 5}
                            fill={isNodeActive ? '#C5A46D' : '#102A43'}
                            stroke="#FAFAF7"
                            strokeWidth="2"
                          />
                        </g>
                      );
                    })}
                  </g>
                </svg>

                <div className="relative h-[320px] w-[320px] overflow-hidden rounded-full border-2 border-gold/65 bg-navy shadow-[0_26px_65px_-22px_rgba(16,42,67,0.45)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeService.id}
                      src={activeService.imagePath}
                      alt={activeService.imageAlt}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/30" />
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 border border-gold/60 bg-navy/90 px-4 py-1 backdrop-blur-sm">
                    <span className="font-serif text-sm tracking-[0.2em] text-gold">
                      {activeService.number} / 06
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Active Service Editorial Panel */}
            <div className="col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="border border-navy/12 bg-pearl-warm/60 p-9 shadow-[0_24px_60px_-34px_rgba(16,42,67,0.2)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold-muted">
                        Discipline {activeService.number} &mdash; Purpose: {activeService.purpose}
                      </span>
                      <h3 className="mt-2 font-serif text-4xl font-medium tracking-[0.02em] text-navy">
                        {activeService.title}
                      </h3>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/60 bg-navy text-gold">
                      <ServiceIcon name={activeService.icon} className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="my-6 h-px w-full bg-gold/40" />

                  <p className="text-base leading-relaxed text-navy">
                    {activeService.shortDescription}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {activeService.detailedDescription}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeService.activities.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal/85"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                          strokeWidth={1.7}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-6">
                    <p className="max-w-md text-[11px] leading-relaxed text-charcoal/70">
                      {activeService.scopeCaveat}
                    </p>
                    <Link to={`/services#${activeService.id}`} className="btn-primary shrink-0">
                      <span>Explore {activeService.title}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex items-center justify-between text-xs text-charcoal/65">
                <span>
                  Scroll smoothly to cycle through all 6 disciplines, or click any step above.
                </span>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.16em] text-navy hover:text-gold-muted"
                >
                  <span>Full Services Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET SCROLL-TRACKED SERVICE CYCLE */}
      <div className="editorial-container py-16 lg:hidden">
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-4">
            <span className="block h-px w-10 bg-gold" />
            <p className="eyebrow-label">Scroll-Driven Practice Cycle</p>
          </div>
          <h2
            id="services-heading"
            className="font-serif text-3xl font-medium leading-[1.15] text-navy sm:text-4xl"
          >
            Six Pillars of Professional Practice
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
            Scroll down to cycle through every discipline—each updates the orbital indicator below.
          </p>
        </div>

        {/* Sticky Mobile Cycle Dial Bar */}
        <div className="sticky top-20 z-20 -mx-6 mb-8 border-y border-gold/35 bg-pearl/95 px-6 py-3 shadow-[0_10px_28px_-16px_rgba(16,42,67,0.22)] backdrop-blur-md sm:-mx-10 sm:px-10">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              {/* Rotating Mobile Mini Orbital Ring */}
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
                  <circle
                    cx="30"
                    cy="30"
                    r="24"
                    fill="none"
                    stroke="#102A43"
                    strokeOpacity="0.14"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="30"
                    cy="30"
                    r="24"
                    fill="none"
                    stroke="#C5A46D"
                    strokeWidth="2.5"
                    strokeDasharray={mobileCircumference}
                    strokeDashoffset={mobileCircumference * (1 - cycleArcProgress)}
                    transform="rotate(-90 30 30)"
                    className="transition-all duration-300"
                  />
                  <g ref={mobileOrbitRingRef}>
                    {SERVICE_CATEGORIES.map((s, idx) => {
                      const angleDeg = idx * 60 - 90;
                      const rad = (angleDeg * Math.PI) / 180;
                      const cx = 30 + 24 * Math.cos(rad);
                      const cy = 30 + 24 * Math.sin(rad);
                      return (
                        <circle
                          key={s.id}
                          cx={cx}
                          cy={cy}
                          r={idx === activeIndex ? 3.2 : 1.8}
                          fill={idx === activeIndex ? '#C5A46D' : '#102A43'}
                        />
                      );
                    })}
                  </g>
                </svg>
                <span className="absolute font-serif text-xs font-semibold text-navy">
                  {activeService.number}
                </span>
              </div>

              <div className="min-w-0">
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold-muted">
                  Active Discipline ({activeService.number} / 06)
                </p>
                <p className="truncate font-serif text-lg font-medium text-navy">
                  {activeService.title}
                </p>
              </div>
            </div>

            {/* Quick 01-06 Jump Pills */}
            <div className="flex shrink-0 items-center gap-1">
              {SERVICE_CATEGORIES.map((srv, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-label={`Jump to ${srv.title}`}
                    className={`h-7 w-7 border font-sans text-[10px] font-medium transition-colors ${
                      isActive
                        ? 'border-gold bg-navy text-gold'
                        : 'border-navy/15 bg-pearl text-charcoal/70'
                    }`}
                  >
                    {srv.number}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Scroll-Triggered Cards */}
        <div className="mobile-cycle-list grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICE_CATEGORIES.map((service, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <article
                id={`mobile-service-card-${idx}`}
                key={service.id}
                className={`mobile-service-card relative overflow-hidden border bg-pearl transition-colors duration-500 ${
                  isCurrent
                    ? 'border-gold shadow-[0_20px_48px_-24px_rgba(16,42,67,0.3)]'
                    : 'border-navy/12'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="mobile-service-top-line absolute left-0 right-0 top-0 z-10 h-[2.5px] origin-left bg-gold"
                />

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy">
                  <img
                    src={service.imagePath}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="mobile-service-img h-full w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 border border-gold/70 bg-navy/90 px-3 py-1">
                    <span className="font-serif text-xs tracking-[0.18em] text-gold">
                      {service.number} / 06
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl font-medium text-navy">{service.title}</h3>
                    <div
                      className={`flex h-10 w-10 items-center justify-center border transition-colors ${
                        isCurrent
                          ? 'border-gold bg-navy text-gold'
                          : 'border-navy/15 text-navy'
                      }`}
                    >
                      <ServiceIcon name={service.icon} className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-muted">
                    Purpose: {service.purpose}
                  </p>
                  <HairlineDraw className="my-4" color="navy" />
                  <p className="text-sm leading-relaxed text-charcoal/85">
                    {service.shortDescription}
                  </p>
                  <Link
                    to={`/services#${service.id}`}
                    className="mt-5 inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.18em] text-navy"
                  >
                    <span>Regulatory Scope</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
