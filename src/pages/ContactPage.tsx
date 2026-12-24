import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { HairlineDraw, MaskWords, ParallaxDepth } from '../components/ScrollPrimitives';
import { FIRM_INFO } from '../data/firm';

gsap.registerPlugin(ScrollTrigger);

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Scope / Appointment Enquiry');
  const [message, setMessage] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const blocks = el.querySelectorAll('.contact-page-card');
      gsap.fromTo(
        blocks,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedBody = [
      `Dear ${FIRM_INFO.principal},`,
      '',
      message.trim() || 'I would like to enquire regarding professional services.',
      '',
      name.trim() ? `Regards,\n${name.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `${FIRM_INFO.emailHref}?subject=${encodeURIComponent(
      `[GOTHAL & CO. Website] ${subject}`
    )}&body=${encodeURIComponent(formattedBody)}`;

    window.location.href = mailtoUrl;
  };

  const handleComposeWhatsApp = () => {
    const formattedText = [
      `Hello ${FIRM_INFO.principal},`,
      `Subject: ${subject}`,
      message.trim() || 'I would like to enquire regarding professional services.',
      name.trim() ? `Name: ${name.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/918104021076?text=${encodeURIComponent(formattedText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageMeta
        title="Contact"
        description="Contact CA. Milind G. Gothal at GOTHAL & CO., Chartered Accountants, Borivali East, Mumbai. Phone 7045651742, Email cagothal@gmail.com."
        path="/contact"
      />

      <PageHero
        eyebrow="Office & Correspondence"
        title="Contact GOTHAL & CO."
        subtitle="Verified office particulars, direct telephone and email links, and directions to our Borivali East, Mumbai practice office."
        breadcrumb="Contact"
      />

      <section ref={sectionRef} className="bg-pearl py-20 sm:py-28">
        <div className="editorial-container grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div>
              <p className="eyebrow-label">Principal &amp; Firm</p>
              <MaskWords
                as="h2"
                text={FIRM_INFO.principal}
                className="mt-3 font-serif text-3xl font-medium text-navy"
              />
              <p className="mt-1 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold-muted">
                {FIRM_INFO.name} &mdash; {FIRM_INFO.designation}
              </p>
            </div>

            <HairlineDraw color="gold" scrub />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <a
                href={FIRM_INFO.phoneHref}
                className="contact-page-card group border border-navy/15 bg-pearl-warm p-5 transition-colors hover:border-gold"
              >
                <Phone className="h-5 w-5 text-gold" strokeWidth={1.5} />
                <p className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/65">
                  Click to Call
                </p>
                <p className="mt-1.5 font-serif text-xl text-navy group-hover:text-gold-muted">
                  {FIRM_INFO.phoneDisplay}
                </p>
              </a>

              <a
                href={FIRM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-page-card group border border-navy/15 bg-pearl-warm p-5 transition-colors hover:border-gold"
              >
                <MessageCircle className="h-5 w-5 text-gold" strokeWidth={1.5} />
                <p className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/65">
                  WhatsApp Chat
                </p>
                <p className="mt-1.5 font-serif text-xl text-navy group-hover:text-gold-muted">
                  {FIRM_INFO.whatsappDisplay}
                </p>
              </a>

              <a
                href={FIRM_INFO.emailHref}
                className="contact-page-card group border border-navy/15 bg-pearl-warm p-5 transition-colors hover:border-gold"
              >
                <Mail className="h-5 w-5 text-gold" strokeWidth={1.5} />
                <p className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/65">
                  Click to Email
                </p>
                <p className="mt-1.5 break-all font-serif text-lg text-navy group-hover:text-gold-muted">
                  {FIRM_INFO.email}
                </p>
              </a>
            </div>

            <div className="contact-page-card border border-navy/15 bg-pearl p-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/65">
                    Practice Office Address
                  </p>
                  <address className="mt-2 font-serif text-lg not-italic leading-relaxed text-navy">
                    {FIRM_INFO.address.line1}
                    <br />
                    {FIRM_INFO.address.line2}
                    <br />
                    {FIRM_INFO.address.cityStatePin}
                  </address>
                  <a
                    href={FIRM_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-6"
                  >
                    <span>Verified Google Maps Directions</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Google Map Embed */}
            <div className="contact-page-card overflow-hidden border border-gold/45 bg-navy">
              <div className="flex items-center justify-between border-b border-gold/25 px-5 py-3 text-pearl">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                  Interactive Map &mdash; Borivali East, Mumbai
                </span>
                <a
                  href={FIRM_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-pearl/80 hover:text-gold"
                >
                  <span>Open Larger Map</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title="GOTHAL & CO. Office Location — Borivali East, Mumbai"
                src={FIRM_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[300px] w-full border-0"
              />
            </div>
          </div>

          <ParallaxDepth offset={20} className="lg:col-span-6">
            <div className="contact-page-card border border-navy/15 bg-pearl-warm p-8 sm:p-10">
              <p className="eyebrow-label">Direct Email Composer</p>
              <h2 className="mt-3 font-serif text-2xl font-medium text-navy sm:text-3xl">
                Draft Correspondence
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                To safeguard confidentiality and avoid unnecessary third-party data storage, this
                composer opens your own email client addressed directly to{' '}
                <span className="font-medium text-navy">{FIRM_INFO.email}</span>.
              </p>

              <form onSubmit={handleComposeEmail} className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-navy"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name or organization"
                    className="mt-2 w-full border border-navy/20 bg-pearl px-4 py-3 text-sm text-navy placeholder:text-charcoal/45 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-navy"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-2 w-full border border-navy/20 bg-pearl px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
                  >
                    <option value="Scope / Appointment Enquiry">
                      Scope / Appointment Enquiry
                    </option>
                    <option value="Accounting & Financial Statements">
                      Accounting &amp; Financial Statements
                    </option>
                    <option value="Audit & Assurance Enquiry">Audit &amp; Assurance Enquiry</option>
                    <option value="Income Tax / GST Compliance">
                      Income Tax / GST Compliance
                    </option>
                    <option value="General Correspondence">General Correspondence</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-navy"
                  >
                    Brief Summary (Avoid sharing confidential documents here)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="State your general query or preferred callback time..."
                    className="mt-2 w-full border border-navy/20 bg-pearl px-4 py-3 text-sm text-navy placeholder:text-charcoal/45 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <Send className="h-4 w-4" strokeWidth={1.6} />
                    <span>Open in Email Client</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleComposeWhatsApp}
                    className="btn-outline-navy w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </ParallaxDepth>
        </div>
      </section>
    </>
  );
};
