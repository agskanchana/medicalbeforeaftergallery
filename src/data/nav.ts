// Single source for the navigation. Used by Header and Footer.

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  /** Stands in the bar only where there is room for it, and always in the menu on a phone. */
  extra?: boolean;
}

export const mainNav: NavLink[] = [
  { label: 'Features', href: '/features/' },
  { label: 'Photo app', href: '/photo-app/' },
  { label: 'Demo', href: '/demo/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Contact', href: '/contact/', extra: true },
];

export const footerNav: { heading: string; id?: string; links: NavLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '/features/' },
      { label: 'Photo app', href: '/photo-app/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'Live demo', href: '/demo/' },
      { label: 'Free plugin', href: 'https://wordpress.org/plugins/medical-before-after-gallery/', external: true },
    ],
  },
  {
    heading: 'For your practice',
    links: [
      { label: 'Dental', href: '/for/dental/' },
      { label: 'Orthodontics', href: '/for/orthodontics/' },
      { label: 'Plastic surgery', href: '/for/plastic-surgery/' },
      { label: 'Dermatology', href: '/for/dermatology/' },
      { label: 'Hair restoration', href: '/for/hair-restoration/' },
      { label: 'Med spas', href: '/for/med-spa/' },
      { label: 'Weight loss', href: '/for/weight-loss/' },
    ],
  },
  {
    heading: 'Help',
    id: 'support', // the readme of the free plugin links to medicalbeforeaftergallery.com#support
    links: [
      { label: 'Docs', href: '/docs/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'Contact', href: '/contact/' },
      { label: 'Request a feature', href: '/request-a-feature/' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Terms', href: '/terms/' },
    ],
  },
];
