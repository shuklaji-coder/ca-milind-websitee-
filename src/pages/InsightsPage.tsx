import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Search } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { EditorialCover, HairlineDraw } from '../components/ScrollPrimitives';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightCategory,
} from '../data/insights';

gsap.registerPlugin(ScrollTrigger);

export const InsightsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | InsightCategory>('All');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHT_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.body.some((p) => p.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = grid.querySelectorAll('.insight-library-card');
      const covers = grid.querySelectorAll('.insight-library-cover');

      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 88%',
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
            duration: 0.85,
            stagger: 0.09,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: grid,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [filteredArticles]);

  return (
    <>
      <PageMeta
        title="Insights & Updates"
        description="Static educational knowledge library on Income Tax, GST, Accounting, Auditing, Regulatory Updates, and Financial Awareness from GOTHAL & CO."
        path="/insights"
      />

      <PageHero
        eyebrow="Knowledge Library"
        title="Insights & Educational Updates"
        subtitle="Curated static educational notes on Indian accounting principles, taxation procedures, auditing standards, and professional ethics."
        breadcrumb="Insights"
      />

      <section className="bg-pearl py-16 sm:py-24">
        <div className="editorial-container">
          <div className="mb-12 border border-gold/45 bg-pearl-warm p-6 text-xs leading-relaxed text-charcoal/85 sm:text-sm">
            <strong className="font-medium text-navy">Educational Reference Notice: </strong>
            Articles below are general educational notes maintained locally and do not constitute
            statutory advice or personalized tax opinions. Always verify current statutory
            notifications on official government portals or consult the firm directly prior to
            acting.
          </div>

          <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/55"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, standards, or keywords..."
                aria-label="Search educational articles"
                className="w-full border border-navy/20 bg-pearl py-3 pl-11 pr-4 text-sm text-navy placeholder:text-charcoal/50 focus:border-gold focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`border px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                  selectedCategory === 'All'
                    ? 'border-navy bg-navy text-pearl'
                    : 'border-navy/15 bg-pearl text-charcoal hover:border-gold'
                }`}
              >
                All ({INSIGHT_ARTICLES.length})
              </button>
              {INSIGHT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`border px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                    selectedCategory === category
                      ? 'border-navy bg-navy text-pearl'
                      : 'border-navy/15 bg-pearl text-charcoal hover:border-gold'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <HairlineDraw color="navy" />

          {filteredArticles.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl text-navy">
                No educational briefs matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="btn-outline-navy mt-6"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredArticles.map((article, idx) => (
                <article
                  key={article.slug}
                  className="insight-library-card group flex flex-col justify-between border border-navy/12 bg-pearl transition-all duration-500 hover:-translate-y-1 hover:border-gold"
                >
                  <div>
                    <Link to={`/insights/${article.slug}`} className="block">
                      <div className="insight-library-cover overflow-hidden">
                        <EditorialCover
                          indexLabel={`0${idx + 1}`}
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
                        <div className="flex items-center gap-3">
                          <time dateTime={article.publishedDate}>{article.publishedDate}</time>
                          <span>&bull;</span>
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      <h2 className="mt-4 font-serif text-xl font-medium leading-snug text-navy">
                        <Link
                          to={`/insights/${article.slug}`}
                          className="transition-colors group-hover:text-navy-soft"
                        >
                          {article.title}
                        </Link>
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                        {article.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-navy/10 px-7 py-4">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.18em] text-navy transition-colors group-hover:text-gold-muted"
                    >
                      <span>Read Article</span>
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
        </div>
      </section>
    </>
  );
};
