import { useEffect } from 'react';
import { FIRM_INFO } from '../data/firm';

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
}

export const PageMeta: React.FC<PageMetaProps> = ({ title, description, path }) => {
  useEffect(() => {
    const fullTitle = `${title} | ${FIRM_INFO.name} — ${FIRM_INFO.designation}`;
    document.title = fullTitle;

    const canonicalUrl = `${FIRM_INFO.website}${path === '/' ? '/' : path}`;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
  }, [title, description, path]);

  return null;
};
