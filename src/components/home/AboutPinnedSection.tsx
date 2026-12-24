import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { ABOUT_THEMES, FIRM_INFO } from '../../data/firm';

gsap.registerPlugin(ScrollTrigger);

export const AboutPinnedSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const pinProgressRef = useRef<HTMLDivElement>(null);

  const headingWords = 'Stewardship anchored in clarity, diligence, and ethical discipline.'.split(' ');

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pinWrapper = pinWrapperRef.current;
    if (!section || !pinWrapper) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned cinematic scroll storytelling with Navy -> Pearl White background transition
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const words = section.querySelectorAll('.about-word');
      const themes = section.querySelectorAll('.about-theme-card');
      const lines = section.querySelectorAll('.about-gold-rule');
      const subCopy = section.querySelectorAll('.about-support-copy');
      const darkTextTargets = section.querySelectorAll('.about-theme-text-transition');
      const mutedTextTargets = section.querySelectorAll('.about-muted-transition');

      gsap.set(words, { yPercent: 110, opacity: 0 });
      gsap.set(themes, { y: 42, scale: 0.97, opacity: 0 });
      gsap.set(lines, { scaleX: 0 });
      gsap.set(subCopy, { y: 20, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=1350',
          pin: pinWrapper,
          scrub: 0.65,
          anticipatePin: 1,
        },
      });

      if (pinProgressRef.current) {
        tl.fromTo(
          pinProgressRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 2.35, ease: 'none' },
          0
        );
      }

      // Phase 1: Transition background smoothly from Midnight Navy (#102A43) to Warm Pearl White (#FAFAF7)
      tl.to(
        section,
        {
          backgroundColor: '#FAFAF7',
          duration: 1.0,
          ease: 'none',
        },
        0
      )
        .to(
          darkTextTargets,
          {
            color: '#102A43',
            duration: 0.9,
            ease: 'none',
          },
          0.08
        )
        .to(
          mutedTextTargets,
          {
            color: '#263746',
            duration: 0.9,
            ease: 'none',
          },
          0.08
        )
        // Phase 2: Word-by-word heading reveal
        .to(
          words,
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.6,
            ease: 'power3.out',
          },
          0.12
        )
        .to(
          lines,
          {
            scaleX: 1,
            stagger: 0.12,
            duration: 0.6,
            ease: 'power2.inOut',
          },
          0.45
        )
        .to(
          subCopy,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
          },
          0.55
        )
        // Phase 3: Sequential reveal of the three professional themes
        .to(
          themes,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            stagger: 0.42,
            duration: 0.75,
            ease: 'power3.out',
          },
          0.85
        );
    });

    // Tablet & Mobile: Smooth non-pinned scroll-triggered reveals (no scroll hijacking)
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(section, { backgroundColor: '#FAFAF7' });
      const darkTextTargets = section.querySelectorAll('.about-theme-text-transition');
      const mutedTextTargets = section.querySelectorAll('.about-muted-transition');
      gsap.set(darkTextTargets, { color: '#102A43' });
      gsap.set(mutedTextTargets, { color: '#263746' });

      const words = section.querySelectorAll('.about-word');
      const themes = section.querySelectorAll('.about-theme-card');

      gsap.fromTo(
        words,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.04,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      themes.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 26, opacity: 0 },
          {
            y: 0,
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
      });
    });

    // Reduced motion fallback
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(section, { backgroundColor: '#FAFAF7' });
      gsap.set(section.querySelectorAll('.about-theme-text-transition'), { color: '#102A43' });
      gsap.set(section.querySelectorAll('.about-muted-transition'), { color: '#263746' });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-firm-heading"
      className="relative bg-navy text-pearl"
    >
      <div
        ref={pinWrapperRef}
        className="relative flex min-h-screen items-center py-24 lg:py-28"
      >
        <div className="editorial-container relative w-full">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4">
                <span className="about-gold-rule block h-px w-10 origin-left bg-gold" />
                <p className="eyebrow-label">About the Firm</p>
              </div>

              <h2
                id="about-firm-heading"
                className="about-theme-text-transition mt-6 font-serif text-3xl font-medium leading-[1.18] tracking-tight text-pearl sm:text-4xl lg:text-[2.85rem]"
              >
                {headingWords.map((word, i) => (
                  <span key={i} className="mask-line mr-[0.26em]">
                    <span className="about-word inline-block">{word}</span>
                  </span>
                ))}
              </h2>

              <div className="about-gold-rule my-8 h-px w-full origin-left bg-gold/45" />

              <p className="about-support-copy about-muted-transition text-base leading-relaxed text-pearl/80 sm:text-[17px]">
                <strong className="font-medium text-gold">{FIRM_INFO.name}</strong> is a Chartered
                Accountancy practice led by{' '}
                <strong className="font-medium">{FIRM_INFO.principal}</strong> from Borivali East,
                Mumbai. Every engagement is structured around factual precision, statutory
                compliance, and transparent communication.
              </p>

              <p className="about-support-copy about-muted-transition mt-4 text-sm leading-relaxed text-pearl/70">
                Information presented across this site reflects verified practice particulars and
                educational perspectives in alignment with professional standards.
              </p>

              <div className="about-support-copy mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 border border-gold/60 px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold transition-all duration-300 hover:bg-gold hover:text-navy"
                >
                  <span>Firm Profile &amp; Particulars</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            {/* Right Three Sequential Themes + Pinned Vertical Gold Track */}
            <div className="relative flex flex-col justify-center gap-5 lg:col-span-6 lg:pl-6">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-0 top-4 hidden w-px bg-gold/20 lg:block"
              >
                <div ref={pinProgressRef} className="h-full w-full origin-top bg-gold" />
              </div>

              {ABOUT_THEMES.map((theme) => (
                <div
                  key={theme.number}
                  className="about-theme-card group border border-gold/30 bg-navy/5 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-gold"
                >
                  <div className="flex items-start gap-6">
                    <span className="font-serif text-2xl font-medium text-gold">
                      {theme.number}
                    </span>
                    <div>
                      <h3 className="about-theme-text-transition font-serif text-xl font-medium text-pearl">
                        {theme.title}
                      </h3>
                      <p className="about-muted-transition mt-2 text-sm leading-relaxed text-pearl/75">
                        {theme.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
