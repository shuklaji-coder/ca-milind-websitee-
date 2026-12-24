export type InsightCategory =
  | 'Income Tax'
  | 'GST'
  | 'Accounting'
  | 'Auditing'
  | 'Regulatory Updates'
  | 'Financial Awareness';

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'Income Tax',
  'GST',
  'Accounting',
  'Auditing',
  'Regulatory Updates',
  'Financial Awareness',
];

export interface OfficialReference {
  label: string;
  url: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  publishedDate: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
  references: OfficialReference[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'annual-income-tax-reconciliation-ais-26as',
    title: 'Pre-Filing Discipline: Reconciling AIS, TIS, and Form 26AS Before Income Tax Submission',
    category: 'Income Tax',
    publishedDate: '2026-04-15',
    readTime: '4 min read',
    summary:
      'A structured educational overview of why comparing books of account against the Annual Information Statement (AIS) and Form 26AS prevents avoidable return mismatches.',
    keyTakeaways: [
      'Form 26AS reflects tax deducted or collected at source (TDS/TCS) and verified tax payments.',
      'AIS and TIS capture wider reported financial transactions from banks, depositories, and reporting entities.',
      'Discrepancies should be verified against primary bank statements and submitted via portal feedback where factually incorrect.',
    ],
    body: [
      'Accurate income tax return preparation begins well before selecting an ITR form. Under current Indian tax administration, information reported by deductors, financial institutions, and registrars flows automatically into the taxpayer’s Annual Information Statement (AIS), Taxpayer Information Summary (TIS), and Form 26AS.',
      'When figures declared in a return differ from third-party data visible on the e-filing portal, automated processing systems may flag adjustments or issue intimation notices. Conducting a line-by-line reconciliation between primary accounting ledgers, bank interest certificates, capital gain statements, and AIS entries helps identify omissions or duplicate reporting early.',
      'Where an entry in the AIS appears inaccurate—such as a transaction pertaining to another period or a duplicated reporting line—the portal provides a structured feedback mechanism. Retaining documentary evidence such as TDS certificates (Form 16/16A), bank statements, and contract notes ensures every figure in the return remains verifiable.',
    ],
    references: [
      {
        label: 'Income Tax Department e-Filing Portal',
        url: 'https://www.incometax.gov.in',
      },
      {
        label: 'Central Board of Direct Taxes (CBDT)',
        url: 'https://www.incometaxindia.gov.in',
      },
    ],
  },
  {
    slug: 'gst-input-tax-credit-gstr2b-discipline',
    title: 'Understanding GSTR-2B Reconciliation and Input Tax Credit Documentation',
    category: 'GST',
    publishedDate: '2026-04-10',
    readTime: '5 min read',
    summary:
      'An educational guide to monthly purchase register reconciliation against GSTR-2B and statutory conditions governing Input Tax Credit under the CGST Act, 2017.',
    keyTakeaways: [
      'GSTR-2B serves as an auto-drafted static statement indicating eligible and ineligible ITC per period.',
      'Eligibility under Section 16 of the CGST Act requires possession of a valid tax invoice, receipt of goods or services, supplier tax payment, and return filing.',
      'Consistent vendor follow-up before monthly filing reduces working-capital lockup and interest exposure.',
    ],
    body: [
      'Under the Goods and Services Tax framework, claiming Input Tax Credit (ITC) is a conditional statutory right governed primarily by Section 16 of the CGST Act, 2017 and associated rules. While businesses record purchase invoices continuously in their accounting software, eligibility in a given tax period depends heavily on what appears in the auto-drafted GSTR-2B statement.',
      'A disciplined monthly close compares the internal purchase register against GSTR-2B across three buckets: matched invoices, invoices recorded in books but missing from GSTR-2B (often due to delayed supplier GSTR-1 filing), and entries appearing in GSTR-2B that are absent from internal books.',
      'Addressing mismatches early allows businesses to communicate with vendors before statutory cut-off dates and ensures that GSTR-3B filings reflect reconciled, document-backed credit claims.',
    ],
    references: [
      {
        label: 'Goods and Services Tax Portal (GSTN)',
        url: 'https://www.gst.gov.in',
      },
      {
        label: 'Central Board of Indirect Taxes and Customs (CBIC)',
        url: 'https://www.cbic.gov.in',
      },
    ],
  },
  {
    slug: 'accrual-accounting-and-audit-ready-ledgers',
    title: 'Closing the Books Cleanly: Accrual Principles and Audit-Ready Ledger Hygiene',
    category: 'Accounting',
    publishedDate: '2026-04-06',
    readTime: '4 min read',
    summary:
      'Why systematic cut-off procedures, bank reconciliations, and supporting schedules transform year-end financial statement compilation from a scramble into clarity.',
    keyTakeaways: [
      'Period-end cut-off ensures revenue and expenses are recognized in the period to which they relate.',
      'Monthly bank and statutory payable reconciliations catch posting errors while source context is fresh.',
      'Indexed digital and physical vouchers create a transparent trail from trial balance to primary evidence.',
    ],
    body: [
      'Financial statements are only as reliable as the underlying bookkeeping discipline practiced throughout the year. Many reporting delays arise not from complex accounting standards, but from unverified suspense balances, un-reconciled bank accounts, and missing cut-off entries at period end.',
      'Applying consistent accrual principles means verifying prepaid expenses, accrued liabilities, and unbilled or deferred revenues at each reporting interval. Equally important is reconciling statutory ledgers—such as TDS payable, GST input/output control accounts, and employee statutory dues—against actual challans and returns.',
      'When every balance sheet line item is supported by a clear schedule and cross-referenced documentation, management gains timely visibility into margins and liquidity, and statutory reviews proceed smoothly.',
    ],
    references: [
      {
        label: 'Institute of Chartered Accountants of India (ICAI)',
        url: 'https://www.icai.org',
      },
      {
        label: 'Ministry of Corporate Affairs (MCA)',
        url: 'https://www.mca.gov.in',
      },
    ],
  },
  {
    slug: 'standards-on-auditing-reasonable-assurance',
    title: 'What an Audit Evaluates: Reasonable Assurance, Materiality, and Internal Controls',
    category: 'Auditing',
    publishedDate: '2026-04-03',
    readTime: '5 min read',
    summary:
      'Clarifying the purpose and boundaries of an independent audit under ICAI Standards on Auditing, including management responsibility and audit evidence.',
    keyTakeaways: [
      'Preparation of financial statements remains the responsibility of management; the auditor expresses an independent opinion.',
      'Standards on Auditing (SAs) govern planning, risk assessment, sampling, and documentation.',
      'Strong internal controls reduce error risk and support reliable financial reporting.',
    ],
    body: [
      'Stakeholders sometimes assume that an audit checks every single transaction or guarantees the absence of all irregularities. In reality, independent audits conducted under the Standards on Auditing (SAs) issued by the ICAI are designed to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement.',
      'To form an independent opinion, an auditor assesses entity-level risks, understands internal control environments, evaluates accounting estimates, and gathers sufficient appropriate audit evidence through inspection, observation, external confirmation, and analytical procedures.',
      'Organizations that maintain clear authorization matrices, segregation of duties where feasible, and documented reconciliation trails enable more focused, insightful assurance engagements.',
    ],
    references: [
      {
        label: 'ICAI Auditing and Assurance Standards Board',
        url: 'https://www.icai.org',
      },
    ],
  },
  {
    slug: 'icai-revised-code-of-ethics-13th-edition-2026',
    title: 'ICAI Revised Code of Ethics (13th Edition, 2026): Principles of Professional Conduct',
    category: 'Regulatory Updates',
    publishedDate: '2026-04-01',
    readTime: '4 min read',
    summary:
      'An educational overview of the fundamental ethical principles under the ICAI Revised Code of Ethics, 13th Edition (2026), applicable from 1 April 2026.',
    keyTakeaways: [
      'Applicable from 1 April 2026, the 13th Edition updates ethical standards governing Chartered Accountants in India.',
      'Core principles emphasize integrity, objectivity, professional competence, confidentiality, and professional behaviour.',
      'Public communications and practice websites must remain factual, dignified, and free from solicitation.',
    ],
    body: [
      'The Institute of Chartered Accountants of India (ICAI) issued the Revised Code of Ethics, 13th Edition (2026), applicable from 1 April 2026. The Code establishes the ethical framework expected of every member in practice and in service, reinforcing public trust in the accountancy profession.',
      'At the heart of the Code are five fundamental principles: Integrity, Objectivity, Professional Competence and Due Care, Confidentiality, and Professional Behaviour. Alongside independence requirements for assurance engagements, the Code sets clear guardrails on how Chartered Accountancy firms present information publicly, including websites.',
      'Accordingly, practice communications must prioritize verified factual particulars and educational clarity over promotional claims—ensuring that visitors receive transparent, non-misleading information.',
    ],
    references: [
      {
        label: 'ICAI Notice — Revised Code of Ethics, 13th Edition (2026)',
        url: 'https://ethics.icai.org/notice/revised-code-of-ethics-13th-edition-2026',
      },
      {
        label: 'Ethical Standards Board, ICAI',
        url: 'https://ethics.icai.org',
      },
    ],
  },
  {
    slug: 'separating-profit-from-cash-flow-financial-clarity',
    title: 'Financial Awareness: Why Operating Cash Flow Matters as Much as Accounting Profit',
    category: 'Financial Awareness',
    publishedDate: '2026-03-28',
    readTime: '4 min read',
    summary:
      'A foundational guide for business owners and professionals on reading the cash flow statement alongside the profit and loss account.',
    keyTakeaways: [
      'Accounting profit includes non-cash items and timing differences from credit sales and payables.',
      'Working capital expansion—such as rising receivables or inventory—absorbs cash even in profitable periods.',
      'Reviewing cash conversion cycles regularly supports prudent liquidity management.',
    ],
    body: [
      'A healthy profit and loss statement does not automatically guarantee comfortable bank balances. Because accrual accounting records revenue when earned and expenses when incurred, rapid growth in credit sales or inventory build-up can strain cash reserves even when reported margins appear strong.',
      'Reading the cash flow statement in three segments—operating, investing, and financing activities—reveals how day-to-day operations generate liquidity, how capital expenditure is funded, and how debt or equity movements bridge shortfalls.',
      'Regularly monitoring debtor aging, inventory turnover, and upcoming statutory tax outflows empowers business owners to make grounded financial decisions rather than reacting to sudden cash crunches.',
    ],
    references: [
      {
        label: 'ICAI Financial Literacy & Accounting Resources',
        url: 'https://www.icai.org',
      },
    ],
  },
];
