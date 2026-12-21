import { site, type FreemiusPlanKey } from './site';

export interface Plan {
  id: 'free' | 'pro-gallery' | 'pro-photo-app';
  name: string;
  price: string;
  period: string;
  altBilling?: {
    price: string;
    period: string;
    planKey: FreemiusPlanKey;
    label: string;
    savingsNote: string;
  };
  blurb: string;
  features: string[];
  cta: { label: string; type: 'free' | 'pro'; planKey?: FreemiusPlanKey };
  featured?: boolean;
  badge?: string;
}

const p = site.pricing;
const annualSavings = p.proPhotoApp.monthly * 12 - p.proPhotoApp.annual;

export const plans: Plan[] = [
  {
    id: 'free',
    name: p.free.name,
    price: `$${p.free.price}`,
    period: `free on WordPress.org · version ${site.freeVersion}`,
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
    cta: { label: 'Download free', type: 'free' },
  },
  {
    id: 'pro-gallery',
    name: p.proGallery.name,
    price: `$${p.proGallery.annual}`,
    period: `per year · billed annually`,
    blurb: 'Unlimited cases, every gallery layout and photo protection — with free setup included.',
    features: [
      'Everything in Free, plus:',
      'Free setup included (design match, categories, up to 10 cases)',
      'Unlimited cases, categories and photo pairs',
      'Live map, Someone like you and Scroll story',
      'Eleven more layouts, six ways to compare photos and six design templates',
      'Eight more category styles, with category icons',
      'Cinema, Drawer, Comparison desk and Case story windows',
      'Progress timeline with dated stage photos',
      'Single-case embed, category carousel and body map',
      'Treatment hub, concerns, doctor portfolios, collections, compare two cases',
      'Watermarks, photo-by-photo sensitive notice and original-file protection',
      'Updates and email support while active',
    ],
    cta: {
      label: `Get ${p.proGallery.name}`,
      type: 'pro',
      planKey: 'proGalleryAnnual',
    },
  },
  {
    id: 'pro-photo-app',
    name: p.proPhotoApp.name,
    price: `$${p.proPhotoApp.annual}`,
    period: `per year · or $${p.proPhotoApp.monthly}/month`,
    altBilling: {
      price: `$${p.proPhotoApp.monthly}`,
      period: `per month · or $${p.proPhotoApp.annual}/year`,
      planKey: 'proPhotoAppMonthly',
      label: `Get ${p.proPhotoApp.name}`,
      savingsNote: `Save $${annualSavings}/year with annual billing`,
    },
    blurb: 'Everything in Pro gallery plus the guided Photo app for matching before & after shots on clinic phones.',
    featured: p.proPhotoApp.recommended,
    badge: 'Recommended',
    features: [
      `Everything in ${p.proGallery.name}, plus:`,
      'Free setup with the yearly plan (design match, categories, up to 10 cases)',
      'Guided Photo app on iPhone, iPad and Android phones',
      'Live before-photo overlay and alignment score so after shots match',
      'Six built-in photo sets: Face, Smile, Nose, Body, Hair and Skin',
      'Uploads straight to your WordPress site as drafts — never to the camera roll',
      'Offline upload queue, EXIF stripping and automatic privacy lock',
      'Dedicated Gallery photographer role and device management in wp-admin',
      'Updates and email support while active',
    ],
    cta: {
      label: `Get ${p.proPhotoApp.name}`,
      type: 'pro',
      planKey: 'proPhotoAppAnnual',
    },
  },
];
