// The two plans, as the cards on Home and Pricing show them. The full list is in comparison.ts.
import { site, type FreemiusPlanKey } from './site';

export interface PlanPrice {
  cycle: 'monthly' | 'annual';
  amount: string;
  period: string;
  /** The line under the price. */
  note: string;
  planKey: FreemiusPlanKey;
}

const p = site.pricing;

export const freePlan = {
  name: p.free.name,
  amount: `$${p.free.price}`,
  note: 'on WordPress.org',
  cta: 'Get the free plugin',
  features: ['Up to 12 cases and 4 categories', 'The comparison line', 'Doctor cards', 'Photo cropping'],
};

export const proPlan = {
  name: p.pro.name,
  cta: `Get ${p.pro.name}`,
  /** The first one is shown first. */
  prices: [
    {
      cycle: 'monthly',
      amount: `$${p.pro.monthly}`,
      period: 'a month',
      note: `or $${p.pro.annual} a year: ${p.pro.annualNote}`,
      planKey: 'proMonthly',
    },
    {
      cycle: 'annual',
      amount: `$${p.pro.annual}`,
      period: 'a year',
      note: `${p.pro.annualNote}, compared with paying $${p.pro.monthly} a month`,
      planKey: 'proAnnual',
    },
  ] satisfies PlanPrice[] as PlanPrice[],
  features: [
    'As many cases and categories as you need',
    'Fourteen looks, with a body map and a map for dentists',
    'Consent, privacy covers and watermarks',
    'Progress photos with dates',
    'MBA Capture for the phones and tablets of your clinic',
    'After photos that fit the before photos',
    'Photos go straight to your website as drafts',
    'Updates and email support',
  ],
};
