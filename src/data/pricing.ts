import { site, type FreemiusPlanKey } from './site';

export interface PlanPrice {
  cycle?: 'monthly' | 'annual';
  switchLabel?: string;
  amount: string;
  period: string;
  /** The other billing cycle, in small print. */
  other?: string;
  cta: string;
  planKey?: FreemiusPlanKey;
}

export interface Plan {
  id: 'free' | 'pro';
  name: string;
  /** Free: one price. Pro: one entry per billing cycle, the first one is shown first. */
  prices: PlanPrice[];
  blurb: string;
  features: string[];
  featured?: boolean;
}

const p = site.pricing;

export const plans: Plan[] = [
  {
    id: 'free',
    name: p.free.name,
    prices: [
      {
        amount: `$${p.free.price}`,
        period: `free on WordPress.org · version ${site.freeVersion}`,
        cta: 'Download free',
      },
    ],
    blurb: 'A working before & after gallery for a small set of cases.',
    features: [
      'Up to 12 cases and 4 categories',
      'Comparison slider with Slider, Before and After views',
      'Side-by-side, hover-reveal or refined cards',
      'Doctors, with a doctor card in each case',
      'Four category styles and a drag-and-drop category manager',
      'Image cropping, brand colour, blurred photo background',
      'Hosted free on WordPress.org',
    ],
  },
  {
    id: 'pro',
    name: p.pro.name,
    prices: [
      {
        cycle: 'annual',
        switchLabel: 'Yearly',
        amount: `$${p.pro.annual}`,
        period: `a year, ${p.pro.annualNote}`,
        other: `or $${p.pro.monthly} a month`,
        cta: 'Get Pro yearly',
        planKey: 'proAnnual',
      },
      {
        cycle: 'monthly',
        switchLabel: 'Monthly',
        amount: `$${p.pro.monthly}`,
        period: 'a month',
        other: `or $${p.pro.annual} a year, ${p.pro.annualNote}`,
        cta: 'Get Pro monthly',
        planKey: 'proMonthly',
      },
    ],
    blurb: 'Unlimited cases, as many galleries as you like, photo protection and the guided Photo app.',
    featured: true,
    features: [
      'Everything in Free, plus:',
      'Unlimited cases, categories and photo pairs',
      'Guided Photo app for iPhone, iPad and Android: after photos that match the before photos',
      'Photos go straight to your website as drafts, never to the camera roll',
      'Several galleries, each with its own design, from thirteen ready-made looks',
      'Body map, Someone like you, Treatment list and doctor pages',
      'Seven layouts and six ways to compare photos',
      'Five more category styles, with category icons',
      'Full screen, Comparison desk and Case story windows',
      'Progress timeline with dated stage photos',
      'Blocks and Elementor widgets for one case and for a carousel',
      'Patient consent records and privacy covers for eyes and faces',
      'Watermarks, photo-by-photo sensitive notice and original-file protection',
      'Export and backup, and a list of the after photos still to take',
      'Updates and email support while active',
    ],
  },
];
