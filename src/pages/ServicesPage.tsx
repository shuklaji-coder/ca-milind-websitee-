import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BookOpen, CheckCircle2, Scale } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero, PageCtaBanner } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { HairlineDraw, MaskWords, ParallaxDepth } from '../components/ScrollPrimitives';
import { SERVICE_CATEGORIES, type ServiceCategory } from '../data/services';
import { FIRM_INFO } from '../data/firm';

gsap.registerPlugin(ScrollTrigger);

const RELATED_INSIGHT_BY_SERVICE: Record<string, { slug: string; label: string }> = {
  accounts: {
    slug: 'accrual-accounting-and-audit-ready-ledgers',
    label: 'Accrual Principles & Audit-Ready Ledger Hygiene',
  },
  audits: {
    slug: 'standards-on-auditing-reasonable-assurance',
    label: 'Reasonable Assurance, Materiality & Internal Controls',
  },
  'tax-compliances': {
    slug: 'annual-income-tax-reconciliation-ais-26as',
    label: 'Reconciling AIS, TIS, and Form 26AS Before Filing',
  },
  finance: {
    slug: 'separating-profit-from-cash-flow-financial-clarity',
    label: 'Why Operating Cash Flow Matters as Much as Accounting Profit',
  },
  investment: {
    slug: 'separating-profit-from-cash-flow-financial-clarity',
    label: 'Foundations of Financial Awareness & Cash Discipline',
  },
  insurance: {
    slug: 'icai-revised-code-of-ethics-13th-edition-2026',
    label: 'ICAI Revised Code of Ethics (13th Edition, 2026)',
  },
};

export const ServicesPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const sections = el.querySelectorAll('.service-editorial-section');
      sections.forEach((section) => {
        const headerRule = section.querySelector('.service-header-rule');
        const activities = section.querySelectorAll('.service-activity-item');
        const iconBox = section.querySelector('.service-icon-box');

        if (headerRule) {
          gsap.fromTo(
            headerRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'top 45%',
                scrub: 0.6,
              },
            }
          );
        }

        if (iconBox) {
          gsap.fromTo(
            iconBox,
            { scale: 0.78, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'back.out(1.5)',
              scrollTrigger: {
                trigger: section,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        if (activities.length) {
          gsap.fromTo(
            activities,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: activities[0],
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  const renderEditorialLayout = (service: ServiceCategory, index: number) => {
    const related = RELATED_INSIGHT_BY_SERVICE[service.id];
    const layoutVariant = index % 6;
    const isDarkPanel = layoutVariant === 1 || layoutVariant === 4;

    return (
      <section
        key={service.id}
        id={service.id}
        aria-labelledby={`service-heading-${service.id}`}
        className={`service-editorial-section scroll-mt-24 border-t ${
          isDarkPanel
            ? 'border-gold/25 bg-navy text-pearl'
            : layoutVariant === 2 || layoutVariant === 5
            ? 'border-navy/10 bg-pearl-warm text-charcoal'
            : 'border-navy/10 bg-pearl text-charcoal'
        } py-20 sm:py-28`}
      >
        <div className="editorial-container">
          {/* Header Strip */}
          <div className="relative flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div className="flex items-start gap-5">
              <div
                className={`service-icon-box flex h-14 w-14 shrink-0 items-center justify-center border ${
                  isDarkPanel
                    ? 'border-gold/50 bg-navy-deep text-gold'
                    : 'border-navy/20 bg-pearl text-navy'
                }`}
              >
                <ServiceIcon name={service.icon} className="h-6 w-6" />
              </div>
              <div>
                <p className="font-sans text-xs font-medium uppercase tracking-[0.24em] text-gold">
                  {service.number} — {service.purpose}
                </p>
                <MaskWords
                  as="h2"
                  text={service.title}
                  className={`mt-2 font-serif text-3xl font-medium sm:text-4xl ${
                    isDarkPanel ? 'text-pearl' : 'text-navy'
                  }`}
                />
              </div>
            </div>

            <p
              className={`max-w-md text-xs leading-relaxed ${
                isDarkPanel ? 'text-pearl/70' : 'text-charcoal/70'
              }`}
            >
              {service.scopeCaveat}
            </p>

            <div
              aria-hidden="true"
              className="service-header-rule absolute bottom-0 left-0 right-0 h-px origin-left bg-gold/45"
            />
          </div>

          {/* 6 Distinct Editorial Arrangements */}
          <div
            className={`mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 ${
              layoutVariant % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            {/* Primary Overview & Activities */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  Service Overview
                </p>
                <p
                  className={`mt-3 text-lg leading-relaxed ${
                    isDarkPanel ? 'text-pearl/90' : 'text-navy'
                  }`}
                >
                  {service.shortDescription}
                </p>
                <p
                  className={`mt-4 text-sm leading-relaxed sm:text-base ${
                    isDarkPanel ? 'text-pearl/75' : 'text-charcoal/80'
                  }`}
                >
                  {service.detailedDescription}
                </p>
              </div>

              <HairlineDraw color={isDarkPanel ? 'gold' : 'navy'} scrub />

              <div>
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  Relevant Professional Activities
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.activities.map((activity) => (
                    <li
                      key={activity}
                      className={`service-activity-item flex items-start gap-3 border p-4 text-sm leading-relaxed transition-colors duration-300 ${
                        isDarkPanel
                          ? 'border-gold/20 bg-navy-deep/50 text-pearl/85 hover:border-gold/60'
                          : 'border-navy/10 bg-pearl text-charcoal/85 hover:border-gold'
                      }`}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        strokeWidth={1.6}
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Regulatory Context & Educational Reference Column */}
            <ParallaxDepth offset={18} className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden border border-gold/40 bg-navy">
                <img
                  src={service.imagePath}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div
                className={`border p-7 ${
                  isDarkPanel
                    ? 'border-gold/30 bg-navy-deep/70'
                    : 'border-navy/15 bg-pearl'
                }`}
              >
                <div className="flex items-center gap-3 text-gold">
                  <Scale className="h-4 w-4" strokeWidth={1.6} />
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em]">
                    Applicable Regulatory Context
                  </span>
                </div>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isDarkPanel ? 'text-pearl/80' : 'text-charcoal/85'
                  }`}
                >
                  {service.regulatoryContext}
                </p>
              </div>

              <div
                className={`border p-7 ${
                  isDarkPanel
                    ? 'border-gold/20 bg-navy-soft/30'
                    : 'border-gold/45 bg-pearl-warm/70'
                }`}
              >
                <div className="flex items-center gap-3 text-gold">
                  <BookOpen className="h-4 w-4" strokeWidth={1.6} />
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em]">
                    Educational Note
                  </span>
                </div>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isDarkPanel ? 'text-pearl/80' : 'text-charcoal/85'
                  }`}
                >
                  {service.educationalNote}
                </p>

                {related && (
                  <Link
                    to={`/insights/${related.slug}`}
                    className={`mt-6 inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                      isDarkPanel
                        ? 'text-gold hover:text-pearl'
                        : 'text-navy hover:text-gold-muted'
                    }`}
                  >
                    <span>Read: {related.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </Link>
                )}
              </div>
            </ParallaxDepth>
          </div>
        </div>
      </section>
    );
  };

  return (
    <div ref={containerRef}>
      <PageMeta
        title="Professional Services"
        description="Overview of Accounts, Audits, Tax Compliances, Finance, Investment, and Insurance guidance categories within ICAI professional regulations at GOTHAL & CO."
        path="/services"
      />

      <PageHero
        eyebrow="Practice Scope"
        title="Professional Services"
        subtitle="Informational overview of practice disciplines, statutory context, and educational considerations. Availability and engagement scope are confirmed directly with CA. Milind G. Gothal."
        breadcrumb="Services"
      />

      <nav aria-label="Service Categories" className="border-b border-navy/12 bg-pearl py-4">
        <div className="editorial-container flex flex-wrap items-center gap-3 sm:gap-6">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold-muted">
            Jump to:
          </span>
          {SERVICE_CATEGORIES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-navy/80 transition-colors hover:text-gold-muted"
            >
              {s.number}. {s.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="bg-pearl-warm py-6">
        <div className="editorial-container flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-charcoal/80 sm:text-sm">
            <strong className="font-medium text-navy">ICAI Code of Ethics Notice: </strong>
            {FIRM_INFO.icaiComplianceNotice}
          </p>
        </div>
      </div>

      {SERVICE_CATEGORIES.map((service, index) => renderEditorialLayout(service, index))}

      <PageCtaBanner />
    </div>
  );
};
