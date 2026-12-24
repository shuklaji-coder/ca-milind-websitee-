import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { FirmLogo } from './FirmLogo';
import { FIRM_INFO } from '../data/firm';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Transparent over hero on Home until scrolled; solid pearl or navy elsewhere
  const useDarkHeader = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ease-editorial ${
          useDarkHeader
            ? 'border-b border-gold/15 bg-navy/25 backdrop-blur-sm'
            : 'border-b border-navy/10 bg-pearl/95 shadow-[0_6px_30px_-18px_rgba(16,42,67,0.18)] backdrop-blur-md'
        }`}
      >
        <div className="editorial-container flex h-20 items-center justify-between">
          <Link
            to="/"
            aria-label="GOTHAL & CO. Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            <FirmLogo variant={useDarkHeader ? 'light' : 'dark'} compact />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative py-1 font-sans text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    useDarkHeader
                      ? active
                        ? 'text-gold'
                        : 'text-pearl/85 hover:text-pearl'
                      : active
                      ? 'text-navy'
                      : 'text-charcoal/75 hover:text-navy'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}

            <a
              href={FIRM_INFO.phoneHref}
              className={`inline-flex items-center gap-2 border px-4 py-2 font-sans text-[12px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                useDarkHeader
                  ? 'border-gold/60 text-pearl hover:border-gold hover:bg-gold hover:text-navy'
                  : 'border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-pearl'
              }`}
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{FIRM_INFO.phoneDisplay}</span>
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
              useDarkHeader
                ? 'border-gold/40 text-pearl hover:bg-gold/15'
                : 'border-navy/20 text-navy hover:bg-navy/5'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-navy px-6 pb-10 pt-28 text-pearl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => {
                const active =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname === item.to || pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-baseline justify-between border-b border-gold/15 py-4 font-serif text-2xl transition-colors ${
                      active ? 'text-gold' : 'text-pearl/90 hover:text-gold'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-gold/70">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-gold/25 pt-6">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                {FIRM_INFO.principal}
              </p>
              <div className="flex flex-col gap-2 text-sm text-pearl/80">
                <a href={FIRM_INFO.phoneHref} className="hover:text-gold">
                  Phone: {FIRM_INFO.phoneDisplay}
                </a>
                <a href={FIRM_INFO.emailHref} className="hover:text-gold">
                  Email: {FIRM_INFO.email}
                </a>
              </div>
              <p className="text-xs leading-relaxed text-pearl/65">
                {FIRM_INFO.address.full}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
