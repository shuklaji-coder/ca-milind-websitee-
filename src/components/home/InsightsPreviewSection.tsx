import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightCategory,
} from '../../data/insights';
import { EditorialCover, HairlineDraw, MaskWords } from '../ScrollPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const InsightsPreviewSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedTab, setSelectedTab] = useState<'Featured' | InsightCategory>('Featured');

  const visibleArticles = useMemo(() => {
    if (selectedTab === 'Featured') {
      return INSIGHT_ARTICLES.slice(0, 3);
    }
    return INSIGHT_ARTICLES.filter((a) => a.category === selectedTab);
  }, [selectedTab]);

  const leadArticle = visibleArticles[0];
  const secondaryArticles = visibleArticles.slice(1);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lead = section.querySelector('.insight-lead-card');
      const cards = section.querySelectorAll('.insight-secondary-card');
      const covers = section.querySelectorAll('.insight-cover-mask');

      if (lead) {
        gsap.fromTo(
          lead,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: lead,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (covers.length) {
        gsap.fromTo(
          covers,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: section.querySelector('.insights-showcase'),
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="insights-heading"
      className="bg-pearl py-24 sm:py-32"
    >
      <div className="editorial-container">
        {/* Top Editorial Header */}
        <div className="flex flex-col items-start justify-between gap-8 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-4">
              <span className="block h-px w-10 bg-gold" />
              <p className="eyebrow-label">Insights &amp; Updates</p>
            </div>
            <MaskWords
              as="h2"
              text="Educational Notes on Taxation, Assurance & Stewardship"
              className="font-serif text-3xl font-medium leading-[1.18] text-navy sm:text-4xl lg:text-[2.65rem]"
            />
          </div>

          <Link to="/insights" className="btn-outline-navy shrink-0">
            <span>Browse Knowledge Library</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </div>

        <HairlineDraw color="gold" scrub />

        {/* Interactive Category Switcher Strip */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter educational briefs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'Featured'}
            onClick={() => setSelectedTab('Featured')}
            className={`border px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
              selectedTab === 'Featured'
                ? 'border-gold bg-navy text-gold'
                : 'border-navy/15 bg-pearl text-charcoal/75 hover:border-gold hover:text-navy'
            }`}
          >
            Featured Briefs
          </button>
          {INSIGHT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedTab === category}
              onClick={() => setSelectedTab(category)}
              className={`border px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                selectedTab === category
                  ? 'border-gold bg-navy text-gold'
                  : 'border-navy/15 bg-pearl text-charcoal/75 hover:border-gold hover:text-navy'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Magazine Showcase: Lead Split Feature + Secondary Editorial Grid */}
        <div className="insights-showcase mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {leadArticle && (
                <article className="insight-lead-card group relative overflow-hidden border border-navy/15 bg-pearl-warm/55 transition-all duration-500 hover:border-gold hover:shadow-[0_24px_60px_-30px_rgba(16,42,67,0.28)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <Link
                      to={`/insights/${leadArticle.slug}`}
                      className="insight-cover-mask block overflow-hidden lg:col-span-6"
                    >
                      <EditorialCover
                        indexLabel="01"
                        category={leadArticle.category}
                        titleHint={leadArticle.title}
                        readTime={leadArticle.readTime}
                      />
                    </Link>

                    <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-4 text-xs text-charcoal/65">
                          <span className="inline-flex items-center gap-2 font-medium uppercase tracking-[0.18em] text-gold-muted">
                            <BookOpen className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Lead Educational Brief</span>
                          </span>
                          <time dateTime={leadArticle.publishedDate}>
                            {leadArticle.publishedDate}
                          </time>
                        </div>

                        <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-navy transition-colors group-hover:text-navy-soft sm:text-3xl">
                          <Link to={`/insights/${leadArticle.slug}`}>{leadArticle.title}</Link>
                        </h3>

                        <p className="mt-4 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                          {leadArticle.summary}
                        </p>

                        <ul className="mt-5 space-y-2">
                          {leadArticle.keyTakeaways.slice(0, 2).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal/80"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                                strokeWidth={1.7}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-navy/10 pt-5">
                        <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-charcoal/60">
                          {leadArticle.readTime}
                        </span>
                        <Link
                          to={`/insights/${leadArticle.slug}`}
                          className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.18em] text-navy transition-colors group-hover:text-gold-muted"
                        >
                          <span>Read Full Brief</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={1.6}
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {secondaryArticles.length > 0 && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {secondaryArticles.map((article, idx) => (
                    <article
                      key={article.slug}
                      className="insight-secondary-card group relative flex flex-col justify-between border border-navy/12 bg-pearl transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_48px_-28px_rgba(16,42,67,0.24)]"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute left-0 right-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                      />

                      <div>
                        <Link to={`/insights/${article.slug}`} className="block">
                          <div className="insight-cover-mask overflow-hidden">
                            <EditorialCover
                              indexLabel={`0${idx + 2}`}
                              category={article.category}
                              titleHint={article.title}
                              readTime={article.readTime}
                            />
                          </div>
                        </Link>

                        <div className="p-7">
                          <div className="flex items-center justify-between text-xs text-charcoal/65">
                            <span className="font-medium uppercase tracking-[0.16em] text-gold-muted">
                              {article.category}
                            </span>
                            <time dateTime={article.publishedDate}>{article.publishedDate}</time>
                          </div>

                          <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-navy transition-colors group-hover:text-navy-soft sm:text-2xl">
                            <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                          </h3>

                          <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                            {article.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-navy/10 px-7 py-4">
                        <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-charcoal/60">
                          {article.readTime}
                        </span>
                        <Link
                          to={`/insights/${article.slug}`}
                          className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.18em] text-navy transition-colors group-hover:text-gold-muted"
                        >
                          <span>Read Brief</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={1.6}
                          />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
