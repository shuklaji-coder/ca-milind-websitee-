import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { APPROACH_PILLARS } from '../../data/firm';
import { MaskWords } from '../ScrollPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const ApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgWatermarkRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const rows = section.querySelectorAll('.approach-row');

      rows.forEach((row, idx) => {
        const divider = row.querySelector('.approach-divider');
        const content = row.querySelector('.approach-row-content');

        ScrollTrigger.create({
          trigger: row,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        if (content) {
          gsap.fromTo(
            content,
            { y: 26, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 86%',
                end: 'top 54%',
                scrub: 0.6,
              },
            }
          );
        }

        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
                end: 'top 52%',
                scrub: 0.5,
              },
            }
          );
        }
      });

      if (bgWatermarkRef.current) {
        gsap.fromTo(
          bgWatermarkRef.current,
          { y: -60 },
          {
            y: 75,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const activePillar = APPROACH_PILLARS[activeIndex] ?? APPROACH_PILLARS[0];
  const dialProgress = ((activeIndex + 1) / APPROACH_PILLARS.length) * 289;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="approach-heading"
      className="relative bg-navy py-24 text-pearl sm:py-32"
    >
      <div className="architectural-grid-dark pointer-events-none absolute inset-0 opacity-45" />

      {/* Subtle Parallax Typographic Watermark */}
      <div
        ref={bgWatermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-2%] top-12 select-none font-serif text-[7rem] font-semibold leading-none tracking-tight text-pearl/[0.03] sm:text-[12rem]"
      >
        ETHOS
      </div>

      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Sticky Editorial Column + Live Roman Numeral Dial */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-4">
                <span className="block h-px w-10 bg-gold" />
                <p className="eyebrow-label">Professional Approach</p>
              </div>
              <MaskWords
                as="h2"
                text="Precision in every ledger. Integrity in every judgment."
                className="font-serif text-3xl font-medium leading-[1.16] text-pearl sm:text-4xl"
              />
              <p className="mt-5 text-sm leading-relaxed text-pearl/75 sm:text-base">
                Our practice standards reflect the enduring obligations of a Chartered
                Accountant—combining rigorous verification with clear, confidential stewardship.
              </p>

              {/* Architectural Roman Numeral Progress Dial */}
              <div className="mt-10 hidden items-center gap-6 border border-gold/25 bg-navy-deep/60 p-6 lg:flex">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="50"
                      cy="50"
                      r="46"
                      fill="none"
                      stroke="#C5A46D"
                      strokeOpacity="0.2"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="46"
                      fill="none"
                      stroke="#C5A46D"
                      strokeWidth="2"
                      strokeDasharray="289"
                      strokeDashoffset={289 - dialProgress}
                      className="transition-all duration-500 ease-editorial"
                    />
                  </svg>
                  <span className="absolute font-serif text-2xl font-medium text-gold">
                    {activePillar.code}
                  </span>
                </div>

                <div>
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-gold/80">
                    Pillar 0{activeIndex + 1} of 0{APPROACH_PILLARS.length}
                  </p>
                  <p className="mt-1.5 font-serif text-xl text-pearl transition-all duration-300">
                    {activePillar.title}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling 5-Pillar Ledger */}
          <div className="approach-list border-t border-gold/25 lg:col-span-7">
            {APPROACH_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={pillar.code} className="approach-row relative py-9 sm:py-11">
                  <div className="approach-row-content grid grid-cols-1 items-baseline gap-4 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-2">
                      <span
                        className={`font-serif text-xl transition-colors duration-300 ${
                          isActive ? 'text-gold' : 'text-gold/55'
                        }`}
                      >
                        {pillar.code}.
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3
                        className={`font-serif text-2xl font-medium transition-colors duration-300 sm:text-[1.75rem] ${
                          isActive ? 'text-pearl' : 'text-pearl/80'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-pearl/80 sm:text-base">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="approach-divider absolute bottom-0 left-0 right-0 h-px origin-left bg-gold/45"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
