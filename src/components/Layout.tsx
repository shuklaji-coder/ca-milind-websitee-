import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressBar } from './ScrollProgressBar';
import { WebsiteAssistant } from './WebsiteAssistant';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        ScrollTrigger.refresh();
      }, 150);
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 420);
      return () => {
        window.clearTimeout(timer);
        window.clearTimeout(refreshTimer);
      };
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 140);
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 420);
      return () => {
        window.clearTimeout(timer);
        window.clearTimeout(refreshTimer);
      };
    }
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-pearl text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-widest focus:text-pearl"
        >
          Skip to main content
        </a>
        <ScrollProgressBar />
        <Navbar />
        <motion.main
          id="main-content"
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1"
        >
          {children}
        </motion.main>
        <Footer />
        <WebsiteAssistant />
      </div>
    </MotionConfig>
  );
};
