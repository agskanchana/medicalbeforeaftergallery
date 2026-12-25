// Free vs Pro (the one paid plan, the Photo app included).
// Rows in comparisonOverrides show words instead of a tick.

export interface ComparisonRow {
  feature: string;
  free: boolean;
  pro: boolean;
}

export const comparisonRows: ComparisonRow[] = [
  { feature: 'Number of cases', free: true, pro: true },
  { feature: 'Number of categories', free: true, pro: true },
  { feature: 'Comparison slider with Slider, Before and After views', free: true, pro: true },
  { feature: 'Hover-reveal cards', free: true, pro: true },
  { feature: 'Blurred photo background in the case window', free: true, pro: true },
  { feature: 'Doctors and doctor cards', free: true, pro: true },
  { feature: 'Category styles', free: true, pro: true },
  { feature: 'Ways photos compare on a card', free: true, pro: true },
  { feature: 'Category manager, image cropping and brand colour', free: true, pro: true },
  { feature: 'Guided case editor and Cases screen', free: true, pro: true },
  { feature: 'Gallery block and Elementor widget, or a shortcode', free: true, pro: true },
  { feature: 'Number of galleries', free: true, pro: true },
  { feature: 'Several photo pairs per case', free: false, pro: true },
  { feature: 'Refined portrait cards', free: true, pro: true },
  { feature: 'Thirteen ready-made looks, with a live preview of your own cases', free: false, pro: true },
  { feature: 'Body map: large above the results, or beside them', free: false, pro: true },
  { feature: 'Someone like you: the closest results first', free: false, pro: true },
  { feature: 'Masonry, Rows by treatment, One per row, Flip wall and Open row layouts', free: false, pro: true },
  { feature: 'Category icons (built-in library or your own image)', free: false, pro: true },
  { feature: 'Full screen, Comparison desk and Case story windows; swipe like a story on phones', free: false, pro: true },
  { feature: 'Progress timeline with dated stage photos', free: false, pro: true },
  { feature: 'Single case, scroll story, category carousel and body map on any page', free: false, pro: true },
  { feature: 'Galleries that start with your treatments or your doctors', free: false, pro: true },
  { feature: 'Compare two cases', free: false, pro: true },
  { feature: 'Find by area and Help me choose', free: false, pro: true },
  { feature: 'Case filters (incl. doctor), search, sort and shareable links', free: false, pro: true },
  { feature: 'Shared colours, fonts and corners, five styles and dark mode', free: false, pro: true },
  { feature: 'Privacy covers for eyes, faces and other areas', free: false, pro: true },
  { feature: 'Patient consent recorded for each case', free: false, pro: true },
  { feature: 'Watermarks and protection of the original files', free: false, pro: true },
  { feature: 'Sensitive-content notice (photo by photo or whole page)', free: false, pro: true },
  { feature: 'Image annotations with a “What to notice” tour', free: false, pro: true },
  { feature: 'Booking button in the case window', free: false, pro: true },
  { feature: 'Setup wizard and ready-to-publish checks', free: false, pro: true },
  { feature: 'Export and backup of cases, photos and consent records', free: false, pro: true },
  { feature: 'List of the after photos still to take', free: false, pro: true },
  { feature: 'Guided Photo app for clinic phones (live match guide, offline queue, privacy lock)', free: false, pro: true },
  { feature: 'Gallery photographer role and device pairing in wp-admin', free: false, pro: true },
  { feature: 'Email support and plugin updates while active', free: false, pro: true },
];

// Rows where the value is a number or word rather than a tick.
export const comparisonOverrides: Record<string, { free: string; pro: string }> = {
  'Number of galleries': { free: '1', pro: 'Unlimited' },
  'Number of cases': { free: 'Up to 12', pro: 'Unlimited' },
  'Number of categories': { free: 'Up to 4', pro: 'Unlimited' },
  'Category styles': { free: '4', pro: '9' },
  'Ways photos compare on a card': { free: '2', pro: '6' },
};
