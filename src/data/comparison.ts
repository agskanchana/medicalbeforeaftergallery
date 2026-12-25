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
  { feature: 'Gallery block and Elementor widget, or a shortcode', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Number of galleries', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Several photo pairs per case', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Refined portrait cards', free: true, proGallery: true, proPhotoApp: true },
  { feature: 'Thirteen ready-made looks, with a live preview of your own cases', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Body map: large above the results, or beside them', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Someone like you: the closest results first', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Masonry, Rows by treatment, One per row, Flip wall and Open row layouts', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Category icons (built-in library or your own image)', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Full screen, Comparison desk and Case story windows; swipe like a story on phones', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Progress timeline with dated stage photos', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Single case, scroll story, category carousel and body map on any page', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Galleries that start with your treatments or your doctors', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Compare two cases', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Find by area and Help me choose', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Case filters (incl. doctor), search, sort and shareable links', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Shared colours, fonts and corners, five styles and dark mode', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Privacy covers for eyes, faces and other areas', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Patient consent recorded for each case', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Watermarks and protection of the original files', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Sensitive-content notice (photo by photo or whole page)', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Image annotations with a “What to notice” tour', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Booking button in the case window', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Setup wizard and ready-to-publish checks', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Export and backup of cases, photos and consent records', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'List of the after photos still to take', free: false, proGallery: true, proPhotoApp: true },
  { feature: 'Guided Photo app for clinic phones (live match guide, offline queue, privacy lock)', free: false, proGallery: false, proPhotoApp: true },
  { feature: 'Gallery photographer role and device pairing in wp-admin', free: false, proGallery: false, proPhotoApp: true },
  { feature: 'Email support and plugin updates while active', free: false, proGallery: true, proPhotoApp: true },
];

// Rows where the value is a number or word rather than a tick.
export const comparisonOverrides: Record<string, { free: string; proGallery: string; proPhotoApp: string }> = {
  'Number of galleries': { free: '1', proGallery: 'Unlimited', proPhotoApp: 'Unlimited' },
  'Number of cases': { free: 'Up to 12', proGallery: 'Unlimited', proPhotoApp: 'Unlimited' },
  'Number of categories': { free: 'Up to 4', proGallery: 'Unlimited', proPhotoApp: 'Unlimited' },
  'Category styles': { free: '4', proGallery: '9', proPhotoApp: '9' },
  'Ways photos compare on a card': { free: '2', proGallery: '6', proPhotoApp: '6' },
};
