import React, { useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { INSIGHT_ARTICLES } from '../data/insights';
import { HairlineDraw, MaskWords } from '../components/ScrollPrimitives';
import { FIRM_INFO } from '../data/firm';

gsap.registerPlugin(ScrollTrigger);

export const InsightDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  const bodyRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el || !article) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const blocks = el.querySelectorAll('.detail-scroll-block');
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [article]);

  if (!article) {
    return (
      <section className="flex min-h-[70vh] items-center bg-pearl pt-24">
        <div className="editorial-container text-center">
          <p className="eyebrow-label">Knowledge Library</p>
          <h1 className="mt-4 font-serif text-4xl text-navy">Article Not Found</h1>
          <p className="mt-4 text-sm text-charcoal/75">
            The requested educational note could not be located.
          </p>
          <Link to="/insights" className="btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            <span>Return to Insights</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedArticles = INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <PageMeta
        title={article.title}
        description={article.summary}
        path={`/insights/${article.slug}`}
      />

      {/* Article Header */}
      <section className="bg-navy pb-20 pt-36 text-pearl sm:pt-44">
        <div className="editorial-container max-w-4xl">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-pearl"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>All Insights &amp; Updates</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-pearl/70">
            <span className="border border-gold/50 px-3 py-1 font-medium uppercase tracking-[0.18em] text-gold">
              {article.category}
            </span>
            <time dateTime={article.publishedDate}>{article.publishedDate}</time>
            <span>&bull;</span>
            <span>{article.readTime}</span>
          </div>

          <MaskWords
            as="h1"
            scrollTrigger={false}
            text={article.title}
            className="mt-6 font-serif text-3xl font-medium leading-[1.18] text-pearl sm:text-4xl lg:text-5xl"
          />

          <p className="mt-6 text-base leading-relaxed text-pearl/80 sm:text-lg">
            {article.summary}
          </p>
        </div>
      </section>

      {/* Article Body */}
      <article ref={bodyRef} className="bg-pearl py-16 sm:py-24">
        <div className="editorial-container max-w-4xl">
          {/* Key Takeaways */}
          <div className="detail-scroll-block border border-gold/45 bg-pearl-warm p-7 sm:p-9">
            <p className="eyebrow-label">Key Educational Takeaways</p>
            <ul className="mt-5 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-navy">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 space-y-6 text-base leading-[1.85] text-charcoal/90 sm:text-[17px]">
            {article.body.map((paragraph, i) => (
              <p key={i} className="detail-scroll-block">
                {paragraph}
              </p>
            ))}
          </div>

          <HairlineDraw className="my-12" color="navy" scrub />

          {/* Official Regulatory References */}
          <div className="detail-scroll-block">
            <p className="eyebrow-label">Official Regulatory References</p>
            <ul className="mt-4 space-y-2.5">
              {article.references.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-navy underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-muted"
                  >
                    <span>{ref.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mandatory Disclaimer */}
          <div className="detail-scroll-block mt-12 border border-navy/12 bg-pearl-warm p-6 text-xs leading-relaxed text-charcoal/80">
            <strong className="font-medium text-navy">Professional Disclaimer: </strong>
            This educational brief is published for general awareness and does not constitute
            legal, tax, or professional advice tailored to specific facts. Please verify current
            statutory notifications and consult {FIRM_INFO.principal} directly before acting.
          </div>

          {/* Related Articles */}
          <div className="detail-scroll-block mt-16 border-t border-navy/12 pt-14">
            <p className="eyebrow-label">Continue Reading</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-navy">Related Briefs</h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/insights/${rel.slug}`}
                  className="group border border-navy/12 bg-pearl p-6 transition-colors hover:border-gold"
                >
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-muted">
                    {rel.category}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-navy group-hover:text-navy-soft">
                    {rel.title}
                  </h3>
                  <div className="mt-5 inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-navy">
                    <span>Read Brief</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
};
