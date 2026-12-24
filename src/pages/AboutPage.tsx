import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin, Mail, MessageCircle, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero, PageCtaBanner } from '../components/PageHero';
import { HairlineDraw, MaskWords, ParallaxDepth } from '../components/ScrollPrimitives';
import { FirmLogo } from '../components/FirmLogo';
import { ABOUT_THEMES, APPROACH_PILLARS, FIRM_INFO } from '../data/firm';

gsap.registerPlugin(ScrollTrigger);

export const AboutPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const blocks = el.querySelectorAll('.about-page-reveal');
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const ledgerRows = el.querySelectorAll('.ledger-row-reveal');
      gsap.fromTo(
        ledgerRows,
        { x: -18, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el.querySelector('.particulars-ledger'),
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const particulars = [
    { label: 'Firm Name', value: FIRM_INFO.name },
    { label: 'Designation', value: FIRM_INFO.designation },
    { label: 'Principal Professional', value: FIRM_INFO.principal },
    { label: 'Telephone', value: FIRM_INFO.phoneDisplay, href: FIRM_INFO.phoneHref },
    {
      label: 'WhatsApp',
      value: FIRM_INFO.whatsappDisplay,
      href: FIRM_INFO.whatsappHref,
      external: true,
    },
    { label: 'Electronic Mail', value: FIRM_INFO.email, href: FIRM_INFO.emailHref },
    { label: 'Official Website', value: FIRM_INFO.website },
    { label: 'Practice Office', value: FIRM_INFO.address.full },
    {
      label: 'Ethical Framework',
      value: 'ICAI Revised Code of Ethics, 13th Edition (2026)',
      href: FIRM_INFO.ethicsReferenceUrl,
      external: true,
    },
  ];

  return (
    <div ref={pageRef}>
      <PageMeta
        title="About the Firm"
        description="Corporate profile, professional philosophy, verified particulars, and Borivali East Mumbai office information for GOTHAL & CO., Chartered Accountants."
        path="/about"
      />

      <PageHero
        eyebrow="Corporate Profile"
        title="About GOTHAL & CO."
        subtitle="A Chartered Accountancy practice led by CA. Milind G. Gothal in Borivali East, Mumbai—dedicated to precision, ethical integrity, and financial clarity."
        breadcrumb="About"
      />

      {/* Section 1: Firm Overview */}
      <section className="bg-pearl py-24">
        <div className="editorial-container grid grid-cols-1 gap-14 lg:grid-cols-12">
          <ParallaxDepth offset={22} className="about-page-reveal lg:col-span-5">
            <p className="eyebrow-label">01 / Firm Overview</p>
            <MaskWords
              as="h2"
              text="Measured Stewardship in Financial & Statutory Matters"
              className="mt-4 font-serif text-3xl font-medium leading-tight text-navy sm:text-4xl"
            />
            <HairlineDraw className="my-7" color="gold" scrub />
            <div className="border border-navy/12 bg-pearl p-7 text-center">
              <FirmLogo variant="dark" layout="card" />
              <p className="mt-5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold-muted">
                {FIRM_INFO.tagline}
              </p>
            </div>
          </ParallaxDepth>

          <div className="about-page-reveal space-y-6 text-base leading-relaxed text-charcoal/85 lg:col-span-7">
            <div className="mb-8 overflow-hidden border border-navy/15 bg-navy">
              <img
                src="/images/firm-architecture.jpg"
                alt="Architectural interior aesthetic reflecting the calm, disciplined environment of GOTHAL & CO."
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <p>
              <strong className="font-medium text-navy">{FIRM_INFO.name}</strong> is an Indian
              Chartered Accountancy firm practising from Borivali East, Mumbai, under the leadership
              of <strong className="font-medium text-navy">{FIRM_INFO.principal}</strong>.
            </p>
            <p>
              The firm approaches accounting, audit, taxation compliance, and permitted financial
              guidance as interconnected disciplines. Rather than treating statutory filings as
              isolated events, each engagement is grounded in clean underlying records, timely
              reconciliations, and clear documentation.
            </p>
            <p>
              All client engagements and communications are governed by the statutory obligations of
              the Chartered Accountants Act, 1949 and the ICAI Revised Code of Ethics, 13th Edition
              (2026).
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Professional Philosophy */}
      <section className="border-t border-navy/10 bg-pearl-warm py-24">
        <div className="editorial-container">
          <div className="about-page-reveal max-w-2xl">
            <p className="eyebrow-label">02 / Professional Philosophy</p>
            <MaskWords
              as="h2"
              text="Three Interlocking Pillars of Practice"
              className="mt-4 font-serif text-3xl font-medium text-navy sm:text-4xl"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ABOUT_THEMES.map((theme) => (
              <div
                key={theme.number}
                className="about-page-reveal border border-navy/12 bg-pearl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold"
              >
                <span className="font-serif text-3xl text-gold">{theme.number}</span>
                <h3 className="mt-5 font-serif text-2xl font-medium text-navy">
                  {theme.title}
                </h3>
                <HairlineDraw className="my-5" color="navy" />
                <p className="text-sm leading-relaxed text-charcoal/80">{theme.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Professional Approach */}
      <section className="bg-navy py-24 text-pearl">
        <div className="editorial-container">
          <div className="about-page-reveal max-w-2xl">
            <p className="eyebrow-label">03 / Professional Approach</p>
            <MaskWords
              as="h2"
              text="Standards Guiding Every Assignment"
              className="mt-4 font-serif text-3xl font-medium text-pearl sm:text-4xl"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {APPROACH_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="about-page-reveal border border-gold/25 bg-navy-deep/40 p-7 transition-colors duration-300 hover:border-gold/70"
              >
                <span className="font-serif text-sm tracking-[0.2em] text-gold">
                  {pillar.code}.
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium text-pearl">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pearl/75">{pillar.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: CA. Milind G. Gothal & Verified Particulars */}
      <section className="bg-pearl py-24">
        <div className="editorial-container grid grid-cols-1 gap-14 lg:grid-cols-12">
          <ParallaxDepth offset={24} className="about-page-reveal lg:col-span-5">
            <p className="eyebrow-label">04 / Principal</p>
            <div className="mt-5 border border-navy/15 bg-navy p-10 text-pearl">
              <div className="architectural-grid-dark border border-gold/30 p-8 text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center border border-gold/60 bg-navy-deep font-serif text-3xl text-pearl">
                  MG
                </div>
                <p className="mt-6 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
                  Principal Chartered Accountant
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-pearl">
                  {FIRM_INFO.principal}
                </h3>
                <p className="mt-2 text-xs tracking-[0.14em] text-pearl/70">
                  {FIRM_INFO.name} — {FIRM_INFO.designation}
                </p>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-pearl/70">
                Note: In compliance with factual accuracy standards, only verified identity and
                practice particulars are published. No unverified credentials or third-party
                claims are presented.
              </p>
            </div>
          </ParallaxDepth>

          <div className="about-page-reveal lg:col-span-7">
            <p className="eyebrow-label">05 / Verified Professional Particulars</p>
            <MaskWords
              as="h2"
              text="Official Firm Directory"
              className="mt-3 font-serif text-3xl font-medium text-navy"
            />

            <dl className="particulars-ledger mt-8 divide-y divide-navy/12 border-y border-navy/15">
              {particulars.map((item) => (
                <div
                  key={item.label}
                  className="ledger-row-reveal grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-charcoal/65 sm:col-span-4">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-navy sm:col-span-8">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-muted"
                      >
                        <span>{item.value}</span>
                        {item.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Section 5: Office Information */}
      <section className="border-t border-navy/12 bg-pearl py-20">
        <div className="editorial-container">
          <div className="about-page-reveal border border-navy/15 bg-pearl-warm p-8 sm:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow-label">06 / Office Information</p>
                <h2 className="mt-3 font-serif text-2xl font-medium text-navy sm:text-3xl">
                  Borivali East, Mumbai
                </h2>
                <div className="mt-5 flex items-start gap-3 text-charcoal/85">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <p className="text-base leading-relaxed">{FIRM_INFO.address.full}</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap gap-3">
                  <a href={FIRM_INFO.phoneHref} className="btn-outline-navy">
                    <Phone className="h-4 w-4" strokeWidth={1.6} />
                    <span>{FIRM_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={FIRM_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-navy"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                    <span>WhatsApp</span>
                  </a>
                  <a href={FIRM_INFO.emailHref} className="btn-outline-navy">
                    <Mail className="h-4 w-4" strokeWidth={1.6} />
                    <span>Email</span>
                  </a>
                </div>
                <a
                  href={FIRM_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-1"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCtaBanner />
    </div>
  );
};
