// Free vs Pro gallery vs Pro + Photo app.
// Rows in comparisonOverrides show words instead of a tick.

export interface ComparisonRow {
  feature: string;
  free: boolean;
  proGallery: boolean;
  proPhotoApp: boolean;
}

export const comparisonRows: ComparisonRow[] = [
  { feature: 'Number of cases', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Number of categories', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Comparison slider with Slider, Before and After views', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Hover-reveal cards', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Blurred photo background in the case window', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Doctors and doctor cards', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Category styles', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Ways photos compare on a card', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Category manager, image cropping and brand colour', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Guided case editor and Cases screen', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Shortcode options per gallery', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Multiple photo pairs (angles) per case', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Refined portrait cards', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Live map: face, body and smile beside the results', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Someone like you: the closest results first', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Flip wall, Expanding strips and Open row', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Masonry, Spotlight, Procedure rows, Editorial, Angles, Uncropped and Collections layouts', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Category icons (built-in library or your own image)', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Cinema, Drawer, Comparison desk and Case story windows; Story mode on phones', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Progress timeline with dated stage photos', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Single-case embed, scroll story, category carousel and body map', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Treatment hub, Treatment index, Concern first, Doctor portfolios', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Compare two cases', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Find by area and Help me choose', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Case filters (incl. doctor), search, sort and shareable links', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Design templates, style presets, dark mode and live preview', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Watermarks and Protect the originals', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Sensitive-content notice (photo by photo or whole page)', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Image annotations with a “What to notice” tour', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Booking button in the case window', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Setup wizard and ready-to-publish checks', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Free setup (design match, categories, up to 10 cases)', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Guided Photo app for clinic phones (live match guide, offline queue, privacy lock)', free: false, proGallery: false, proPhotoApp: true },
  { feature: 'Gallery photographer role and device pairing in wp-admin', free: false, proGallery: false, proPhotoApp: true },
  { feature: 'Email support and plugin updates while active', free: false, proGallery: true, proPhotoApp: true },
];

// Rows where the value is a number or word rather than a tick.
export const comparisonOverrides: Record<string, { free: string; proGallery: string; proPhotoApp: string }> = {
  'Free setup (design match, categories, up to 10 cases)': { free: '—', proGallery: 'Included', proPhotoApp: 'Yearly plan' },
  'Number of cases': { free: 'Up to 12', proGallery: 'Unlimited', proPhotoApp: 'Unlimited' },
  'Number of categories': { free: 'Up to 4', proGallery: 'Unlimited', proPhotoApp: 'Unlimited' },
  'Category styles': { free: '4', proGallery: '12', proPhotoApp: '12' },
  'Ways photos compare on a card': { free: '2', proGallery: '6', proPhotoApp: '6' },
};
