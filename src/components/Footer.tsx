import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FirmLogo } from './FirmLogo';
import { FIRM_INFO } from '../data/firm';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = el.querySelectorAll('.footer-reveal');
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-gold/30 bg-navy text-pearl"
    >
      <div className="architectural-grid-dark pointer-events-none absolute inset-0 opacity-40" />

      <div className="editorial-container relative z-10 pb-12 pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-gold/20 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Firm Identity */}
          <div className="footer-reveal lg:col-span-5">
            <FirmLogo variant="light" />
            <p className="mt-6 font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
              {FIRM_INFO.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-pearl/75">
              Practice led by <span className="text-pearl">{FIRM_INFO.principal}</span>. Providing
              Chartered Accountancy services rooted in professional diligence, confidentiality, and
              adherence to statutory standards.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-reveal lg:col-span-3">
            <p className="eyebrow-label mb-5">Navigation</p>
            <ul className="space-y-3 text-sm text-pearl/80">
              <li>
                <Link to="/" className="transition-colors hover:text-gold">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-gold">
                  About the Firm
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-gold">
                  Professional Services
                </Link>
              </li>
              <li>
                <Link to="/insights" className="transition-colors hover:text-gold">
                  Insights &amp; Updates
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-gold">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-gold">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Office & Direct Contact */}
          <div className="footer-reveal lg:col-span-4">
            <p className="eyebrow-label mb-5">Practice Office</p>
            <div className="space-y-4 text-sm text-pearl/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <div>
                  <p className="leading-relaxed">
                    {FIRM_INFO.address.line1}
                    <br />
                    {FIRM_INFO.address.line2}
                    <br />
                    {FIRM_INFO.address.cityStatePin}
                  </p>
                  <a
                    href={FIRM_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-gold transition-colors hover:text-pearl"
                  >
                    <span>Google Maps Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <a
                  href={FIRM_INFO.phoneHref}
                  className="transition-colors hover:text-gold"
                >
                  {FIRM_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <a
                  href={FIRM_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  WhatsApp: {FIRM_INFO.whatsappDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <a
                  href={FIRM_INFO.emailHref}
                  className="transition-colors hover:text-gold"
                >
                  {FIRM_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ICAI Compliance & Copyright */}
        <div className="footer-reveal mt-10 space-y-5">
          <p className="max-w-5xl text-xs leading-relaxed text-pearl/60">
            <span className="font-medium text-gold/90">Professional Notice: </span>
            {FIRM_INFO.icaiComplianceNotice}
          </p>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-gold/15 pt-6 text-xs text-pearl/60 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {FIRM_INFO.name} {FIRM_INFO.designation}. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="transition-colors hover:text-gold">
                Privacy Policy
              </Link>
              <a
                href={FIRM_INFO.ethicsReferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                ICAI Code of Ethics (2026)
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
