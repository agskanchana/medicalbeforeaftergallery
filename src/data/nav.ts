// Single source for primary navigation. Used by Header and Footer.

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const mainNav: NavLink[] = [
  { label: 'Photo app', href: '/photo-app/' },
  { label: 'Features', href: '/features/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Demo', href: '/demo/' },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Photo app', href: '/photo-app/' },
      { label: 'Features', href: '/features/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'Live demo', href: '/demo/' },
      { label: 'Download free', href: 'https://wordpress.org/plugins/medical-before-after-gallery/', external: true },
    ],
  },
  {
    heading: 'For your practice',
    links: [
      { label: 'Dental', href: '/for/dental/' },
      { label: 'Plastic surgery', href: '/for/plastic-surgery/' },
      { label: 'Dermatology', href: '/for/dermatology/' },
      { label: 'Hair restoration', href: '/for/hair-restoration/' },
      { label: 'Med spas', href: '/for/med-spa/' },
      { label: 'Weight loss', href: '/for/weight-loss/' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'Contact', href: '/contact/' },
      { label: 'Request a feature', href: '/request-a-feature/' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy/' },
      { label: 'Terms of Service', href: '/terms/' },
    ],
  },
];
