import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FIRM_INFO } from '../../data/firm';
import { HairlineDraw, MaskWords, ParallaxDepth } from '../ScrollPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const ContactCinematicSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = section.querySelectorAll('.contact-reveal-card');
      gsap.fromTo(
        items,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-contact-heading"
      className="border-t border-navy/12 bg-pearl-warm py-24 sm:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <ParallaxDepth offset={20} className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-4">
              <span className="block h-px w-10 bg-gold" />
              <p className="eyebrow-label">Office &amp; Correspondence</p>
            </div>
            <MaskWords
              as="h2"
              text="Connect with GOTHAL & CO."
              className="font-serif text-3xl font-medium leading-[1.15] text-navy sm:text-4xl"
            />
            <p className="mt-5 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              For enquiries regarding scope of engagement, compliance appointments, or statutory
              documentation, reach the office of{' '}
              <span className="font-medium text-navy">{FIRM_INFO.principal}</span> directly.
            </p>

            <HairlineDraw className="my-8" color="gold" scrub />

            <Link to="/contact" className="btn-primary">
              <span>Full Contact Details</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </ParallaxDepth>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div className="contact-reveal-card border border-navy/12 bg-pearl p-6 transition-colors duration-300 hover:border-gold">
              <Phone className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <p className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/65">
                Telephone
              </p>
              <a
                href={FIRM_INFO.phoneHref}
                className="mt-2 block font-serif text-xl text-navy transition-colors hover:text-gold-muted xl:text-2xl"
              >
                {FIRM_INFO.phoneDisplay}
              </a>
              <p className="mt-2 text-xs text-charcoal/70">Direct office line</p>
            </div>

            <div className="contact-reveal-card border border-navy/12 bg-pearl p-6 transition-colors duration-300 hover:border-gold">
              <MessageCircle className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <p className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/65">
                WhatsApp
              </p>
              <a
                href={FIRM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block font-serif text-xl text-navy transition-colors hover:text-gold-muted xl:text-2xl"
              >
                {FIRM_INFO.whatsappDisplay}
              </a>
              <p className="mt-2 text-xs text-charcoal/70">Direct WhatsApp chat</p>
            </div>

            <div className="contact-reveal-card border border-navy/12 bg-pearl p-6 transition-colors duration-300 hover:border-gold">
              <Mail className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <p className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/65">
                Electronic Mail
              </p>
              <a
                href={FIRM_INFO.emailHref}
                className="mt-2 block break-all font-serif text-lg text-navy transition-colors hover:text-gold-muted xl:text-xl"
              >
                {FIRM_INFO.email}
              </a>
              <p className="mt-2 text-xs text-charcoal/70">Official email</p>
            </div>

            {/* Address + Live Interactive Google Map */}
            <div className="contact-reveal-card overflow-hidden border border-navy/15 bg-navy text-pearl sm:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="flex flex-col justify-between p-7 md:col-span-6">
                  <div>
                    <MapPin className="h-5 w-5 text-gold" strokeWidth={1.5} />
                    <p className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                      Borivali East Practice Office
                    </p>
                    <address className="mt-2 font-serif text-lg not-italic leading-relaxed text-pearl">
                      {FIRM_INFO.address.line1} {FIRM_INFO.address.line2}{' '}
                      {FIRM_INFO.address.cityStatePin}
                    </address>
                  </div>

                  <a
                    href={FIRM_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-gold mt-6 w-fit"
                  >
                    <span>Google Maps Directions</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </a>
                </div>

                {/* Live Interactive Google Map Embed */}
                <div className="relative min-h-[250px] border-t border-gold/25 bg-navy-deep md:col-span-6 md:min-h-[290px] md:border-l md:border-t-0">
                  <iframe
                    title="GOTHAL & CO. Practice Office — Borivali East, Mumbai on Google Maps"
                    src={FIRM_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-full min-h-[250px] w-full border-0 md:min-h-[290px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
