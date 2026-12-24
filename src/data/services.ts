export type ServiceIconKey =
  | 'BookOpenCheck'
  | 'ShieldCheck'
  | 'FileCheck2'
  | 'Landmark'
  | 'TrendingUp'
  | 'Umbrella';

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  purpose: string;
  shortDescription: string;
  detailedDescription: string;
  icon: ServiceIconKey;
  imagePath: string;
  imageAlt: string;
  activities: string[];
  regulatoryContext: string;
  educationalNote: string;
  scopeCaveat: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'accounts',
    number: '01',
    title: 'ACCOUNTS',
    purpose: 'Informed Decisions',
    shortDescription:
      'Accounting, bookkeeping and financial statement-related services, subject to the firm’s actual scope.',
    detailedDescription:
      'Accurate financial records form the foundation of every sound enterprise and personal balance sheet. Accounting support focuses on systematic ledger maintenance, period-end reconciliations, and the structured presentation of financial statements so principals can read their financial position clearly.',
    icon: 'BookOpenCheck',
    imagePath: '/images/service-accounts.jpg',
    imageAlt: 'Minimalist linen financial ledger and brushed gold drafting ruler on slate surface',
    activities: [
      'Structuring of chart of accounts and periodic bookkeeping reviews',
      'Preparation and compilation of financial statements in line with applicable accounting frameworks',
      'Bank, receivable, payable, and inventory ledger reconciliations',
      'MIS and periodic financial summaries for internal review',
    ],
    regulatoryContext:
      'Guided by Accounting Standards (AS) / Indian Accounting Standards (Ind AS), Schedule III of the Companies Act, 2013 where applicable, and ICAI technical guidance.',
    educationalNote:
      'Consistent accrual tracking and timely reconciliation reduce year-end adjustments and strengthen audit readiness.',
    scopeCaveat:
      'Subject to the firm’s confirmed scope of engagement and applicable statutory requirements.',
  },
  {
    id: 'audits',
    number: '02',
    title: 'AUDITS',
    purpose: 'Transform uncertainty into confidence',
    shortDescription:
      'Audit and assurance-related services, subject to applicable statutory and professional requirements.',
    detailedDescription:
      'Independent examination of financial records provides stakeholders, regulators, and management with disciplined assurance. Audit engagements follow documented verification procedures, materiality assessments, and objective reporting under Indian auditing standards.',
    icon: 'ShieldCheck',
    imagePath: '/images/service-audits.jpg',
    imageAlt: 'Precision brushed champagne gold geometric balance sculpture on midnight navy stone',
    activities: [
      'Statutory audits under applicable corporate and entity-specific legislation',
      'Tax audit procedures under the Income-tax Act, 1961 where threshold criteria apply',
      'Internal process and control reviews to identify reporting gaps',
      'Certification and verification assignments permitted under statute',
    ],
    regulatoryContext:
      'Conducted in accordance with Standards on Auditing (SAs) issued by the ICAI, the Companies Act, 2013, the Income-tax Act, 1961, and the ICAI Code of Ethics (13th Edition, 2026).',
    educationalNote:
      'An audit evaluates reasonable assurance against material misstatement; maintaining supporting vouchers and digital audit trails throughout the year streamlines verification.',
    scopeCaveat:
      'Acceptance and execution depend on statutory eligibility, independence checks, and formal engagement confirmation.',
  },
  {
    id: 'tax-compliances',
    number: '03',
    title: 'TAX COMPLIANCES',
    purpose: 'Peace of Mind',
    shortDescription:
      'Income tax, GST, taxation compliance and return-related services, where applicable.',
    detailedDescription:
      'Timely and accurate tax compliance helps individuals, firms, and businesses fulfill statutory obligations orderly. Assistance covers return preparation, input credit and TDS reconciliations, and procedural compliance in accordance with prevailing tax legislation.',
    icon: 'FileCheck2',
    imagePath: '/images/service-tax.jpg',
    imageAlt: 'Structured midnight navy archival document folios with champagne gold edges',
    activities: [
      'Income tax computation and return filing preparation for eligible assessees',
      'TDS / TCS deduction reviews, challan tracking, and quarterly statement compliance',
      'GST registration formalities, periodic return reconciliations (GSTR-1 / 2B / 3B), and annual return reviews',
      'Procedural assistance with statutory notices, clarifications, and factual submissions',
    ],
    regulatoryContext:
      'Governed by the Income-tax Act, 1961, the Central Goods and Services Tax (CGST) Act, 2017, State GST / IGST Acts, and notifications issued by CBDT and CBIC.',
    educationalNote:
      'Reconciling Form 26AS, AIS, and GSTR-2B prior to filing helps prevent avoidable mismatch notices and interest liabilities.',
    scopeCaveat:
      'Provided strictly where applicable and confirmed under the firm’s professional engagement terms.',
  },
  {
    id: 'finance',
    number: '04',
    title: 'FINANCE',
    purpose: 'Empower Financial Understanding',
    shortDescription:
      'Financial consultancy within the permitted professional scope.',
    detailedDescription:
      'Clarity on cash flows, working capital cycles, and financial projections supports disciplined stewardship. Financial consultancy within permitted professional boundaries translates historical data and operational assumptions into clear financial models and reviews.',
    icon: 'Landmark',
    imagePath: '/images/service-finance.jpg',
    imageAlt: 'Minimalist modern architectural colonnade in midnight navy and warm pearl limestone',
    activities: [
      'Preparation of structured financial projections and cash-flow statements',
      'Working capital and ratio analysis to clarify liquidity and solvency indicators',
      'Project report documentation for internal assessment and institutional review',
      'Financial literacy and structure reviews for businesses and families',
    ],
    regulatoryContext:
      'Carried out strictly within the consultancy boundaries permitted to practising Chartered Accountants under the Chartered Accountants Act, 1949 and ICAI Code of Ethics (13th Edition, 2026).',
    educationalNote:
      'Separating operating cash flow from financing movements gives a clearer view of business resilience than net profit alone.',
    scopeCaveat:
      'Strictly within permitted professional consultancy scope; does not guarantee lending, funding, or commercial outcomes.',
  },
  {
    id: 'investment',
    number: '05',
    title: 'INVESTMENT',
    purpose: 'Create Wealth',
    shortDescription:
      'Investment-related professional guidance only where authorized and permitted by applicable regulations.',
    detailedDescription:
      'Long-term financial stewardship requires understanding risk horizons, tax implications, and asset allocation principles. Any investment-related professional perspective is offered strictly within authorized regulatory boundaries and aligned with tax and compliance considerations.',
    icon: 'TrendingUp',
    imagePath: '/images/service-investment.jpg',
    imageAlt: 'Ascending stepped architectural monolith blocks in brushed champagne gold and slate',
    activities: [
      'Evaluation of tax implications across capital gains and asset classes under prevailing law',
      'Structured review of personal net-worth statements and liquidity horizons',
      'Alignment of financial record-keeping with long-term wealth stewardship goals',
      'General educational guidance on financial discipline, subject to regulatory authorization',
    ],
    regulatoryContext:
      'Subject to the SEBI (Investment Advisers) Regulations where applicable, the Chartered Accountants Act, 1949, and the ICAI Code of Ethics (13th Edition, 2026).',
    educationalNote:
      'Understanding post-tax, inflation-adjusted returns is essential before evaluating any long-term financial allocation.',
    scopeCaveat:
      'Provided only where explicitly authorized and permitted under applicable law and ICAI regulations; no guaranteed returns or regulated product distribution is implied.',
  },
  {
    id: 'insurance',
    number: '06',
    title: 'INSURANCE',
    purpose: 'Manage Financial Risk',
    shortDescription:
      'Insurance-related guidance within the permitted professional scope.',
    detailedDescription:
      'Sound financial planning accounts for contingencies before they disrupt personal or enterprise stability. Risk-management discussions focus on assessing financial exposure, evaluating coverage adequacy conceptually, and understanding statutory tax provisions around protection.',
    icon: 'Umbrella',
    imagePath: '/images/service-insurance.jpg',
    imageAlt: 'Protective architectural stone arch in midnight navy framed by champagne gold inlay',
    activities: [
      'Conceptual review of enterprise and family financial risk exposure',
      'Accounting and tax treatment of insurance premiums and policy proceeds under law',
      'Evaluating contingency reserves alongside existing balance sheet commitments',
      'Educational guidance on risk transfer principles within permitted professional limits',
    ],
    regulatoryContext:
      'Bounded by IRDAI regulatory norms and the ICAI Code of Ethics (13th Edition, 2026), which distinguish independent professional guidance from regulated insurance solicitation.',
    educationalNote:
      'Reviewing coverage adequacy periodically as liabilities and dependents evolve is an important part of financial hygiene.',
    scopeCaveat:
      'Strictly within permitted professional guidance scope; the firm does not act as an insurer or solicit regulated insurance policies outside permitted frameworks.',
  },
];
