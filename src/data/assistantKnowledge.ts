import { ABOUT_THEMES, APPROACH_PILLARS, FIRM_INFO } from './firm';
import { INSIGHT_ARTICLES } from './insights';
import { SERVICE_CATEGORIES } from './services';

export interface AssistantAction {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
}

export interface AssistantReply {
  text: string;
  actions?: AssistantAction[];
  suggestions?: string[];
}

export const QUICK_PROMPTS = [
  'Guided Website Tour',
  'About GOTHAL & CO.',
  '6 Practice Areas',
  'Office Address & Map',
  'Phone & Email',
  'Insights & Articles',
] as const;

export const TOUR_STEPS: {
  step: string;
  title: string;
  summary: string;
  to: string;
  cta: string;
}[] = [
  {
    step: '01 / 05',
    title: 'About the Firm',
    summary:
      'Learn about GOTHAL & CO., principal CA. Milind G. Gothal, and our three core pillars: Professional Accounting, Regulatory Compliance, and Financial Understanding.',
    to: '/about',
    cta: 'Visit About Page',
  },
  {
    step: '02 / 05',
    title: 'Six Practice Areas',
    summary:
      'Explore Accounts, Audits, Tax Compliances, Finance, Investment, and Insurance—each presented with relevant activities, regulatory context, and ICAI scope notes.',
    to: '/services',
    cta: 'Explore Services',
  },
  {
    step: '03 / 05',
    title: 'Professional Approach',
    summary:
      'Discover how Accuracy, Integrity, Professional Responsibility, Financial Clarity, and Confidentiality guide every engagement.',
    to: '/about',
    cta: 'View Approach',
  },
  {
    step: '04 / 05',
    title: 'Educational Knowledge Library',
    summary:
      'Read locally curated educational notes on Income Tax (AIS/26AS), GST (GSTR-2B), Accounting, Auditing, and the ICAI Revised Code of Ethics (2026).',
    to: '/insights',
    cta: 'Open Insights',
  },
  {
    step: '05 / 05',
    title: 'Office & Direct Contact',
    summary:
      'Access verified telephone (7045651742), WhatsApp (8104021076), email (cagothal@gmail.com), and Google Maps directions to our Borivali East, Mumbai office.',
    to: '/contact',
    cta: 'Go to Contact',
  },
];

export function getPageWelcomeContext(pathname: string): string {
  if (pathname === '/') {
    return 'Welcome to GOTHAL & CO. You are on the Home page—scroll down to experience the pinned About story and the 6-Service Scroll Cycle, or ask me to guide you anywhere on the site.';
  }
  if (pathname === '/about') {
    return 'You are viewing About the Firm. I can summarize our practice philosophy, verified particulars, or help you locate our Borivali East office.';
  }
  if (pathname === '/services') {
    return 'You are on Professional Services. Ask me about Accounts, Audits, Tax Compliances, Finance, Investment, or Insurance scope and regulatory context.';
  }
  if (pathname.startsWith('/insights')) {
    return 'You are in the Insights & Updates library. Ask me about any topic—Income Tax, GST, Accounting, Auditing, Ethics, or Cash Flow.';
  }
  if (pathname === '/contact') {
    return 'You are on the Contact page. You can click to call 7045651742, email cagothal@gmail.com, or open Google Maps directions.';
  }
  if (pathname === '/privacy-policy') {
    return 'You are viewing our Privacy Policy. This static site collects no tracking cookies or database records.';
  }
  return 'Welcome to GOTHAL & CO. Ask me about our practice areas, verified office details, or educational insights.';
}

export function resolveAssistantQuery(rawInput: string): AssistantReply {
  const q = rawInput.trim().toLowerCase();

  if (!q) {
    return {
      text: 'Please enter a question or pick one of the guided topics below.',
      suggestions: [...QUICK_PROMPTS],
    };
  }

  // Fee / commercial offer guard (ICAI Code of Ethics 13th Edition, 2026)
  if (
    q.includes('fee') ||
    q.includes('charge') ||
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('kitna') ||
    q.includes('discount') ||
    q.includes('offer')
  ) {
    return {
      text: 'In accordance with professional standards under the ICAI Code of Ethics, fee schedules and promotional offers are not published online. Engagement scope and terms are discussed directly with CA. Milind G. Gothal after reviewing your requirements.',
      actions: [
        { label: 'Contact Office', to: '/contact' },
        { label: `Call ${FIRM_INFO.phoneDisplay}`, href: FIRM_INFO.phoneHref },
      ],
      suggestions: ['6 Practice Areas', 'Phone & Email'],
    };
  }

  // Address / Location / Map
  if (
    q.includes('address') ||
    q.includes('location') ||
    q.includes('office') ||
    q.includes('map') ||
    q.includes('borivali') ||
    q.includes('mumbai') ||
    q.includes('where') ||
    q.includes('kaha') ||
    q.includes('pata')
  ) {
    return {
      text: `Our practice office is located at:\n${FIRM_INFO.address.full}`,
      actions: [
        {
          label: 'Google Maps Directions',
          href: FIRM_INFO.mapsDirectionsUrl,
          external: true,
        },
        { label: 'Open Contact Page', to: '/contact' },
      ],
      suggestions: ['Phone & Email', 'About GOTHAL & CO.'],
    };
  }

  // Contact / Phone / WhatsApp / Email / Appointment
  if (
    q.includes('contact') ||
    q.includes('phone') ||
    q.includes('whatsapp') ||
    q.includes('wa') ||
    q.includes('call') ||
    q.includes('number') ||
    q.includes('email') ||
    q.includes('mail') ||
    q.includes('appointment') ||
    q.includes('baat') ||
    q.includes('milind')
  ) {
    return {
      text: `You can reach ${FIRM_INFO.principal} directly:\n• Telephone: ${FIRM_INFO.phoneDisplay}\n• WhatsApp: ${FIRM_INFO.whatsappDisplay}\n• Email: ${FIRM_INFO.email}\n• Office: Borivali East, Mumbai 400066`,
      actions: [
        { label: `Call ${FIRM_INFO.phoneDisplay}`, href: FIRM_INFO.phoneHref },
        {
          label: `WhatsApp ${FIRM_INFO.whatsappDisplay}`,
          href: FIRM_INFO.whatsappHref,
          external: true,
        },
        { label: 'Send Email', href: FIRM_INFO.emailHref },
        { label: 'Contact Page', to: '/contact' },
      ],
      suggestions: ['Office Address & Map', '6 Practice Areas'],
    };
  }

  // Specific service matching
  const matchedService = SERVICE_CATEGORIES.find(
    (s) =>
      q.includes(s.id.replace('-', ' ')) ||
      q.includes(s.title.toLowerCase()) ||
      (s.id === 'tax-compliances' && (q.includes('tax') || q.includes('gst') || q.includes('itr') || q.includes('tds'))) ||
      (s.id === 'accounts' && (q.includes('account') || q.includes('bookkeeping') || q.includes('ledger'))) ||
      (s.id === 'audits' && (q.includes('audit') || q.includes('assurance'))) ||
      (s.id === 'finance' && (q.includes('finance') || q.includes('cash flow') || q.includes('working capital'))) ||
      (s.id === 'investment' && q.includes('invest')) ||
      (s.id === 'insurance' && (q.includes('insur') || q.includes('risk')))
  );

  if (matchedService && !q.includes('6') && !q.includes('all service')) {
    return {
      text: `${matchedService.number}. ${matchedService.title} — Purpose: ${matchedService.purpose}.\n\n${matchedService.shortDescription}\n\nNote: ${matchedService.scopeCaveat}`,
      actions: [
        { label: `Open ${matchedService.title} Section`, to: `/services#${matchedService.id}` },
        { label: 'Contact Firm to Confirm Scope', to: '/contact' },
      ],
      suggestions: ['6 Practice Areas', 'Insights & Articles'],
    };
  }

  // All 6 Practice Areas
  if (q.includes('service') || q.includes('practice') || q.includes('6') || q.includes('kya karte')) {
    const list = SERVICE_CATEGORIES.map((s) => `• ${s.number}. ${s.title} (${s.purpose})`).join('\n');
    return {
      text: `The website outlines six practice disciplines (subject to confirmed engagement scope and statutory rules):\n${list}`,
      actions: [{ label: 'Explore All Services', to: '/services' }],
      suggestions: ['Accounts', 'Audits', 'Tax Compliances', 'Finance'],
    };
  }

  // About / Philosophy / Approach / Ethics
  if (
    q.includes('about') ||
    q.includes('firm') ||
    q.includes('approach') ||
    q.includes('ethic') ||
    q.includes('icai') ||
    q.includes('philosophy')
  ) {
    const themes = ABOUT_THEMES.map((t) => `${t.number}. ${t.title}`).join(' • ');
    const pillars = APPROACH_PILLARS.map((p) => p.title).join(', ');
    return {
      text: `${FIRM_INFO.name} (${FIRM_INFO.designation}) is led by ${FIRM_INFO.principal}.\n\nCore Themes: ${themes}.\nProfessional Approach: ${pillars}.\n\nAll communications follow the ICAI Revised Code of Ethics (13th Edition, 2026).`,
      actions: [{ label: 'Read Full Firm Profile', to: '/about' }],
      suggestions: ['6 Practice Areas', 'Office Address & Map'],
    };
  }

  // Insights / Articles / Educational Library
  if (
    q.includes('insight') ||
    q.includes('article') ||
    q.includes('blog') ||
    q.includes('update') ||
    q.includes('ais') ||
    q.includes('26as') ||
    q.includes('gstr') ||
    q.includes('read')
  ) {
    const matchingArticles = INSIGHT_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    );
    const topList = (matchingArticles.length ? matchingArticles : INSIGHT_ARTICLES.slice(0, 3))
      .map((a) => `• [${a.category}] ${a.title}`)
      .join('\n');

    return {
      text: `Our static Knowledge Library provides educational notes verified for general awareness:\n${topList}`,
      actions: [{ label: 'Open Insights Library', to: '/insights' }],
      suggestions: ['About GOTHAL & CO.', '6 Practice Areas'],
    };
  }

  // Privacy / Data / Website architecture
  if (q.includes('privacy') || q.includes('cookie') || q.includes('data')) {
    return {
      text: 'This website is 100% static with no database, user accounts, or tracking cookies. Voluntary phone or email correspondence is treated with Chartered Accountancy confidentiality.',
      actions: [{ label: 'Read Privacy Policy', to: '/privacy-policy' }],
      suggestions: ['Phone & Email', 'About GOTHAL & CO.'],
    };
  }

  // Fallback comprehensive website directory answer
  return {
    text: `Here is how I can guide you around ${FIRM_INFO.name}:\n• Home (/): Scroll-driven firm story & 6-Service Cycle\n• About (/about): Firm profile & verified particulars of ${FIRM_INFO.principal}\n• Services (/services): Accounts, Audits, Tax Compliances, Finance, Investment & Insurance\n• Insights (/insights): Static educational notes on Tax, GST, Accounting & Auditing\n• Contact (/contact): Direct call, email & Borivali East Google Maps directions`,
    actions: [
      { label: 'About Firm', to: '/about' },
      { label: 'Services', to: '/services' },
      { label: 'Contact', to: '/contact' },
    ],
    suggestions: [...QUICK_PROMPTS],
  };
}
