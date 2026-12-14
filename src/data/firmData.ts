export interface BasicService {
  id: string;
  title: string;
  summary: string;
  startingFee: string;
  feeNote: string;
}

export interface ClientFocus {
  title: string;
  description: string;
}

export const FIRM = {
  name: 'Alder & Mercer CPAs',
  locationEyebrow: 'Medford, Oregon · Licensed CPAs & Enrolled Agents',
  heroHeadline:
    'Tax preparation and planning for Southern Oregon businesses and families.',
  heroSubheadline:
    'Small business tax planning, personal and multi-state return preparation, and IRS or Oregon DOR notice support from our office in downtown Medford.',
  phoneDisplay: '(541) 772-4180',
  phoneHref: 'tel:+15417724180',
  email: 'hello@aldermercercpa.com',
  emailHref: 'mailto:hello@aldermercercpa.com',
  streetAddress: '201 West Main Street, Suite 300',
  cityStateZip: 'Medford, OR 97501',
  fullAddress: '201 West Main Street, Suite 300, Medford, OR 97501',
  hours: 'Monday to Friday, 8:30 am to 5:00 pm',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=201+West+Main+Street+Suite+300+Medford+OR+97501',
  serviceArea:
    'Serving Medford, Ashland, Grants Pass, Jacksonville, Central Point, and clients across Oregon.',
  managingPartner: 'David Mercer, CPA, MST',
  tenureYears: 22,
  copyright: '© 2026 Alder & Mercer CPAs. Licensed in the State of Oregon.',
  disclaimer:
    'Information on this website is general in nature and does not constitute formal tax or legal advice.',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: BasicService[] = [
  {
    id: 'small-business',
    title: 'Small business tax & planning',
    summary:
      'Federal and Oregon returns for S-Corps, LLCs, and partnerships, alongside practical mid-year and year-end planning.',
    startingFee: 'From $2,400 / yr',
    feeNote: 'Fixed annual or monthly engagement',
  },
  {
    id: 'personal-family',
    title: 'Personal & relocating family returns',
    summary:
      'Careful federal 1040 and Oregon OR-40 preparation for households with rental properties, K-1s, retirement income, or California-to-Oregon moves.',
    startingFee: 'From $850 / yr',
    feeNote: 'Confirmed in writing before we begin',
  },
  {
    id: 'notice-support',
    title: 'IRS & Oregon DOR notice support',
    summary:
      'Direct representation under Power of Attorney when an IRS letter, Oregon Department of Revenue inquiry, or unfiled return needs calm resolution.',
    startingFee: 'From $1,500',
    feeNote: 'Flat scope after reviewing your notice',
  },
];

export const CLIENT_FOCUS_AREAS: ClientFocus[] = [
  {
    title: 'Small businesses & local practices',
    description:
      'S-Corp elections, quarterly estimated payments, Oregon PTE-E guidance, and coordinated business and owner returns.',
  },
  {
    title: 'Households & relocating families',
    description:
      'Clean part-year residency transitions from California to Oregon, rental depreciation schedules, and retirement planning.',
  },
  {
    title: 'Tax notices & prior-year catch-up',
    description:
      'Clear review of IRS or Oregon DOR correspondence, transcript checks, and organized responses handled on your behalf.',
  },
];

export const CREDENTIALS = [
  'Oregon Board of Accountancy',
  'AICPA Member Firm',
  'Oregon Society of CPAs',
  'QuickBooks ProAdvisor',
] as const;

export const INQUIRY_TOPICS = [
  'Small business tax & planning',
  'Personal or family tax return',
  'California to Oregon move',
  'IRS or Oregon DOR notice',
  'General question',
] as const;
