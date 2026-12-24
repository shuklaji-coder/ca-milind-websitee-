import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { HairlineDraw } from '../components/ScrollPrimitives';
import { FIRM_INFO } from '../data/firm';

gsap.registerPlugin(ScrollTrigger);

export const PrivacyPolicyPage: React.FC = () => {
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const clauses = el.querySelectorAll('.privacy-clause');
      clauses.forEach((clause) => {
        gsap.fromTo(
          clause,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: clause,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Privacy Policy and client confidentiality statement for the static informational website of GOTHAL & CO., Chartered Accountants."
        path="/privacy-policy"
      />

      <PageHero
        eyebrow="Governance & Confidentiality"
        title="Privacy Policy"
        subtitle="How GOTHAL & CO. handles website access, voluntary correspondence, and professional confidentiality."
        breadcrumb="Privacy Policy"
      />

      <section className="bg-pearl py-20 sm:py-28">
        <div
          ref={listRef}
          className="editorial-container max-w-4xl space-y-10 text-sm leading-[1.85] text-charcoal/85 sm:text-base"
        >
          <div className="privacy-clause">
            <h2 className="font-serif text-2xl font-medium text-navy">
              1. Static Informational Website Architecture
            </h2>
            <p className="mt-3">
              The website of <strong>{FIRM_INFO.name}</strong> ({FIRM_INFO.website}) operates as a
              static informational portal. It does not require user registration, maintain user
              accounts, store form submissions in a server-side database, or deploy behavioural
              advertising trackers.
            </p>
          </div>

          <HairlineDraw color="navy" />

          <div className="privacy-clause">
            <h2 className="font-serif text-2xl font-medium text-navy">
              2. Voluntary Telephone &amp; Email Correspondence
            </h2>
            <p className="mt-3">
              When you choose to contact {FIRM_INFO.principal} via telephone (
              <a href={FIRM_INFO.phoneHref} className="text-navy underline decoration-gold">
                {FIRM_INFO.phoneDisplay}
              </a>
              ) or electronic mail (
              <a href={FIRM_INFO.emailHref} className="text-navy underline decoration-gold">
                {FIRM_INFO.email}
              </a>
              ), any details you voluntarily provide are used solely to respond to your enquiry and
              evaluate potential professional engagement.
            </p>
          </div>

          <HairlineDraw color="navy" />

          <div className="privacy-clause">
            <h2 className="font-serif text-2xl font-medium text-navy">
              3. Professional Confidentiality
            </h2>
            <p className="mt-3">
              As a Chartered Accountancy practice governed by the Chartered Accountants Act, 1949
              and the ICAI Revised Code of Ethics (13th Edition, 2026), client and prospective
              client communications are treated with strict confidentiality and are never sold or
              disclosed to unrelated third parties, except where required by applicable Indian law
              or statutory authority.
            </p>
          </div>

          <HairlineDraw color="navy" />

          <div className="privacy-clause">
            <h2 className="font-serif text-2xl font-medium text-navy">
              4. External Links &amp; Regulatory Portals
            </h2>
            <p className="mt-3">
              Pages on this website may link to third-party resources such as Google Maps for
              office directions or official statutory portals (including{' '}
              <span className="text-navy">incometax.gov.in</span>,{' '}
              <span className="text-navy">gst.gov.in</span>, and{' '}
              <span className="text-navy">icai.org</span>). Once you leave this site, the privacy
              practices of those respective platforms apply.
            </p>
          </div>

          <HairlineDraw color="navy" />

          <div className="privacy-clause">
            <h2 className="font-serif text-2xl font-medium text-navy">
              5. Contact Regarding This Policy
            </h2>
            <p className="mt-3">
              Questions regarding this Privacy Policy may be addressed to{' '}
              <strong>{FIRM_INFO.principal}</strong> at{' '}
              <a href={FIRM_INFO.emailHref} className="text-navy underline decoration-gold">
                {FIRM_INFO.email}
              </a>{' '}
              or by post to {FIRM_INFO.address.full}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
