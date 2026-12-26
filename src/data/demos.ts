// The live demo pages, one entry per page of the demo export
// (demo.medicalbeforeaftergallery.com). Titles use the names on the plugin's screens since
// Pro 1.7.0; the order is the order on the /demo/ landing page. Demo pages of styles that are
// gone are listed in src/data/demo-retired.json and never linked.
//
// When the demo is rebuilt: update this list, then run
//   node scripts/capture-demo-shots.mjs
// It serves the export, checks every page in Chrome (the gallery or embed renders, a case
// window opens and closes or the embed's own control responds, no console errors, no failed
// requests), saves a screenshot per page to public/images/demos/ and writes the result to
// src/data/demo-check.json. The /demo/ landing page lists only pages that passed.
//
// Keep this file free of imports and non-erasable TypeScript: the capture script imports it
// directly with Node's type stripping.

export const demoBase = 'https://demo.medicalbeforeaftergallery.com';

export type DemoGroupId = 'looks' | 'window' | 'layouts' | 'categories' | 'browse' | 'embeds' | 'style' | 'protect' | 'free';

export interface DemoGroup {
  id: DemoGroupId;
  title: string;
  intro: string;
  tier: 'free' | 'pro';
}

export interface Demo {
  /** Path on the demo site, with leading and trailing slash. */
  path: string;
  title: string;
  description: string;
  group: DemoGroupId;
  /** A variant: it is linked from the card of this demo instead of having its own. */
  of?: string;
  /** Title of its card, when that differs (a card that also holds variants). */
  card?: string;
  /** The card's one short line. */
  line?: string;
  /** Its name in the card's row of variants. */
  tab?: string;
  /** What the screenshot shows (used for its alt text). */
  shot: string;
  /** Path of the demo whose screenshot stands in, while its own still shows something that is gone. */
  picture?: string;
}

// The order is the order on the site: Pro first, the free plugin's demos last.
export const demoGroups: DemoGroup[] = [
  { id: 'looks', title: 'Ready-made looks', intro: 'Complete designs to start a gallery from.', tier: 'pro' },
  { id: 'window', title: 'Case windows', intro: 'What opens when a visitor chooses a case.', tier: 'pro' },
  { id: 'layouts', title: 'Cards', intro: 'How photos compare, how many columns, and what a card shows.', tier: 'pro' },
  { id: 'categories', title: 'Category bars & icons', intro: 'Five more ways to show your categories, with 92 built-in icons.', tier: 'pro' },
  { id: 'browse', title: 'Ways to find cases', intro: 'How visitors find the cases they care about.', tier: 'pro' },
  { id: 'embeds', title: 'On other pages', intro: 'Put cases on any page of your website.', tier: 'pro' },
  { id: 'style', title: 'Styles & dark mode', intro: 'Colours for the whole gallery.', tier: 'pro' },
  { id: 'protect', title: 'Protection & sharing', intro: 'Keep photos marked, covered or shared as you choose.', tier: 'pro' },
  { id: 'free', title: 'Free plugin', intro: 'The free plugin on its own: up to 12 cases and 4 categories.', tier: 'free' },
];

/** The "Start here" row of the /demo/ page. */
export const featuredDemos = ['/pro-demos/large-body-map/', '/pro-demos/flip-wall/', '/pro-demos/someone-like-you/', '/pro-demos/scroll-story/'];

export const demos: Demo[] = [
  // ── Pro: ready-made looks ──────────────────────────────────────────────────────
  // The older demo of the same arrangement is a variant of its look.
  { path: '/pro-demos/large-body-map/', title: 'Large body map', description: 'Names around the figure; the chosen area lights up, with its newest results beside it. Good for a home page.', group: 'looks', line: 'Choose an area; its results appear beside it.', shot: 'a large face with the names of the areas on both sides and before and after results beside it' },
  { path: '/pro-demos/look-body-map-with-cases/', title: 'Look: Body map with cases', description: 'The map stays beside the cases, which change with every area.', group: 'looks', card: 'Body map with cases', line: 'Point at an area; the cases beside the map change.', tab: 'Ready-made look', shot: 'a face map beside before and after cases' },
  { path: '/pro-demos/live-map/', title: 'Body map with cases', description: 'The map stays beside the cases, which change with every area.', group: 'looks', of: '/pro-demos/look-body-map-with-cases/', tab: 'Without booking button', shot: 'a face map beside before and after cases' },
  { path: '/pro-demos/dental-map/', title: 'Dental map', description: 'For dental practices: names around a picture of the teeth, roots and jaw; a tap shows the cases.', group: 'looks', line: 'For dentists: tap on a treatment, see its cases.', tab: 'Large map', shot: 'a see-through model of both jaws with the names of dental treatments around it' },
  { path: '/pro-demos/dental-map-with-cases/', title: 'Dental map with cases', description: 'The dental pictures stay beside the cases, which change with every treatment.', group: 'looks', of: '/pro-demos/dental-map/', tab: 'Beside the cases', shot: 'a model of both jaws beside before and after cases of dental treatments' },
  { path: '/pro-demos/look-someone-like-you/', title: 'Look: Someone like you', description: 'Visitors say who they are; people closest to them come first.', group: 'looks', card: 'Someone like you', line: 'People closest to the visitor come first.', tab: 'Ready-made look', shot: 'a short form beside the closest results' },
  { path: '/pro-demos/someone-like-you/', title: 'Someone like you', description: 'Visitors describe themselves and people like them come first.', group: 'looks', of: '/pro-demos/look-someone-like-you/', tab: 'Full screen window', shot: 'a short form beside the closest results' },
  { path: '/pro-demos/look-flip-wall/', title: 'Look: Flip wall', description: 'One switch turns the whole wall from before to after.', group: 'looks', card: 'Flip wall', line: 'One switch turns the whole wall.', tab: 'Ready-made look', shot: 'a wall of photos with a Before and After switch above it' },
  { path: '/pro-demos/flip-wall/', title: 'Flip wall', description: 'One switch turns every photo from before to after.', group: 'looks', of: '/pro-demos/look-flip-wall/', tab: 'Without doctor names', shot: 'a wall of photos with a Before and After switch above it' },
  { path: '/pro-demos/look-open-row/', title: 'Look: Open row', description: 'A dense wall of photos; a case opens in place.', group: 'looks', card: 'Open row', line: 'A case opens in place and the wall parts around it.', tab: 'Ready-made look', shot: 'a row of photos with one case open in place below it' },
  { path: '/pro-demos/open-row/', title: 'Open row', description: 'A case opens in place and the wall parts around it.', group: 'looks', of: '/pro-demos/look-open-row/', tab: 'Full screen window', shot: 'a dense wall of photos with a case open in its row' },
  { path: '/pro-demos/look-treatment-list/', title: 'Look: Treatment list', description: 'Large treatment names; pointing at one shows its result.', group: 'looks', card: 'Treatment list', line: 'Point at a treatment to see its result.', tab: 'Ready-made look', shot: 'a list of treatments in large type with a before and after pair' },
  { path: '/pro-demos/treatment-index/', title: 'Treatment list', description: 'Large treatment names; pointing at one shows its newest result.', group: 'looks', of: '/pro-demos/look-treatment-list/', tab: 'Case story window', shot: 'a list of treatments in large type with a before and after pair' },
  { path: '/pro-demos/look-our-doctors/', title: 'Look: Our doctors', description: 'Each doctor with their own results.', group: 'looks', card: 'Our doctors', line: 'Pick a doctor and see that doctor’s results.', tab: 'Ready-made look', shot: 'a row of doctors and the chosen doctor’s results' },
  { path: '/pro-demos/doctor-portfolios/', title: 'Doctors', description: 'Visitors pick a doctor and see that doctor’s results.', group: 'looks', of: '/pro-demos/look-our-doctors/', tab: 'Full screen window', shot: 'a row of doctors and the chosen doctor’s profile card' },
  { path: '/pro-demos/look-clean-grid/', title: 'Look: Clean grid', description: 'Portrait photos without boxes, one quiet line under each.', group: 'looks', card: 'Clean grid', line: 'Portrait photos without boxes, one quiet line under each.', tab: 'Ready-made look', shot: 'portrait photos without boxes, each with one line under it' },
  { path: '/pro-demos/refined-grid/', title: 'Clean grid', description: 'Portrait photos without boxes, one quiet line under each.', group: 'looks', of: '/pro-demos/look-clean-grid/', tab: 'Four columns', shot: 'portrait photos without boxes, each with one line under it' },
  { path: '/pro-demos/look-cards/', title: 'Look: Cards', description: 'Before and after next to each other on a card, with the title below.', group: 'looks', card: 'Cards', line: 'Before and after side by side, the title below.', tab: 'Ready-made look', shot: 'cards with before and after next to each other and the title below' },
  { path: '/pro-demos/classic-grid/', title: 'Cards', description: 'Even cards with a short text and the facts, filters in a sidebar and a slider in the case window.', group: 'looks', of: '/pro-demos/look-cards/', tab: 'After photo first', shot: 'an even grid of cards with the filters in a sidebar' },
  { path: '/pro-demos/look-masonry/', title: 'Look: Masonry', description: 'Framed cards; every photo keeps its own height.', group: 'looks', card: 'Masonry', line: 'Every photo keeps its own height.', tab: 'Ready-made look', shot: 'framed cards packed into columns at their natural height' },
  { path: '/pro-demos/masonry-layout/', title: 'Masonry', description: 'Every photo keeps its natural shape, with a case window that shows the case story beside the photos.', group: 'looks', of: '/pro-demos/look-masonry/', tab: 'After photo first', shot: 'cards packed into columns at their natural height' },
  { path: '/pro-demos/look-large-pairs/', title: 'Look: Large pairs', description: 'Two wide before and after pairs per row.', group: 'looks', card: 'Large pairs', line: 'Two wide before and after pairs per row.', shot: 'two wide before and after pairs in a row' },
  { path: '/pro-demos/look-rows-by-treatment/', title: 'Look: Rows by treatment', description: 'One row per treatment that scrolls sideways.', group: 'looks', card: 'Rows by treatment', line: 'One row per treatment that scrolls sideways.', tab: 'Ready-made look', shot: 'a search box above one row of cases per treatment' },
  { path: '/pro-demos/procedure-rows/', title: 'Rows by treatment', description: 'One row per treatment that scrolls sideways.', group: 'looks', of: '/pro-demos/look-rows-by-treatment/', tab: 'Without booking button', shot: 'one row of cases per category' },
  { path: '/pro-demos/look-one-per-row/', title: 'Look: One per row', description: 'Large photos with room for the story of each case.', group: 'looks', card: 'One per row', line: 'Large photos with room for the story of each case.', tab: 'Ready-made look', shot: 'one case per row with a large slider beside its details' },
  { path: '/pro-demos/editorial-layout/', title: 'One per row', description: 'One case per row, photos and details alternating sides.', group: 'looks', of: '/pro-demos/look-one-per-row/', tab: 'With photo pills', shot: 'one case per row with its photos on one side and details on the other' },

  // ── Pro: case windows ──────────────────────────────────────────────────────────
  { path: '/pro-demos/window-cinema/', title: 'Full screen', description: 'A dark full-screen stage, a filmstrip and a details sheet.', group: 'window', line: 'Full screen, with the progress timeline under the photo.', shot: 'a hair transplant case open full screen on black, with a timeline of its progress photos' },
  { path: '/pro-demos/progress-stages/', title: 'Standard window with progress stages', description: 'The standard case window; cases photographed over time get a progress timeline.', group: 'window', card: 'Standard window with progress timeline', line: 'The standard window, with a dated photo for every stage.', shot: 'the standard case window with a progress timeline under the photo' },
  { path: '/pro-demos/window-case-story/', title: 'Case story', description: 'A scrolling case study that ends in your booking button.', group: 'window', line: 'A scrolling case study that ends in your booking button.', shot: 'a case open as a scrolling case study' },
  { path: '/pro-demos/window-comparison-desk/', title: 'Comparison desk', description: 'Before and after side by side with a linked magnifier.', group: 'window', line: 'Before and after side by side with a linked magnifier.', shot: 'before and after side by side in the Comparison desk' },
  { path: '/pro-demos/story-mode-on-phones/', title: 'Story mode on phones', description: 'Full-screen on phones: press and hold for the before photo, swipe between cases.', group: 'window', line: 'Hold for the before photo, swipe between cases.', shot: 'a phone showing a case full screen in Story mode' },
  { path: '/pro-demos/image-annotations/', title: 'Image annotations', description: 'Numbered markers on the photos that explain what changed.', group: 'window', line: 'Numbered markers that explain what changed.', shot: 'numbered markers on a case photo' },
  { path: '/pro-demos/case-viewer-zoom/', title: 'Zoom', description: 'Zoom into fine detail, with before and after kept in step.', group: 'window', line: 'Fine detail, with before and after kept in step.', shot: 'a case window zoomed in on a tattoo' },
  { path: '/pro-demos/case-details-and-booking/', title: 'Case details and booking button', description: 'A details panel with the case story, plus a booking button in every case.', group: 'window', card: 'Details, booking button and labels', line: 'The case story, a booking button and your own labels.', tab: 'Details and booking', shot: 'a case window with the details panel and a booking button' },
  { path: '/pro-demos/comparison-labels/', title: 'Labels and starting view', description: 'Rename the Before/After labels and choose what visitors see first.', group: 'window', of: '/pro-demos/case-details-and-booking/', tab: 'Labels and starting view', shot: 'a case window with Pre-op and Post-op labels' },

  // ── Pro: cards ───────────────────────────────────────────────────────
  { path: '/pro-demos/card-slider/', title: 'Slider cards', description: 'Drag the divider on the card itself.', group: 'layouts', card: 'How photos compare', line: 'Six ways to show before and after on the card.', tab: 'Slider', shot: 'cards with a before and after slider on each card' },
  { path: '/pro-demos/card-after-first/', title: 'After, then before', description: 'The result first; point at it to see the before photo.', group: 'layouts', of: '/pro-demos/card-slider/', tab: 'After, then before', shot: 'cards showing the result first' },
  { path: '/pro-demos/card-switch/', title: 'Switch cards', description: 'The after photo, with a switch on the card for the before photo.', group: 'layouts', of: '/pro-demos/card-slider/', tab: 'Switch', shot: 'cards showing the after photo with a Before / After switch' },
  { path: '/pro-demos/card-hover-reveal/', title: 'Before, then after', description: 'The before photo wipes to the after photo.', group: 'layouts', of: '/pro-demos/card-slider/', tab: 'Before, then after', shot: 'cards that wipe from the before photo to the after photo' },
  { path: '/pro-demos/card-stacked/', title: 'Stacked cards', description: 'Before above after, both whole. Good for wide photos such as smiles.', group: 'layouts', of: '/pro-demos/card-slider/', tab: 'Stacked', shot: 'cards with the before photo above the after photo' },
  { path: '/pro-demos/card-side-by-side/', title: 'Side-by-side cards', description: 'The free plugin’s card: before and after halves next to each other.', group: 'layouts', of: '/pro-demos/card-slider/', tab: 'Side by side', shot: 'cards with before and after halves next to each other' },
  { path: '/pro-demos/grid-columns-card-shape/', title: 'Columns and photo shape', description: 'Choose the number of columns and the shape of the photos.', group: 'layouts', line: 'Your number of columns and the shape of the photos.', shot: 'four columns of square cards' },
  { path: '/pro-demos/card-frame-framed/', title: 'Cards with a frame', description: 'The photo sits inside the card with a margin, like a print.', group: 'layouts', card: 'Card frames', line: 'A margin like a print, or no box at all.', tab: 'Frame', shot: 'cards with the photo inset like a print' },
  { path: '/pro-demos/card-frame-open/', title: 'Cards without a box', description: 'Only the photo, with the words under it.', group: 'layouts', of: '/pro-demos/card-frame-framed/', tab: 'No box', shot: 'photos without a card box, the caption underneath' },
  { path: '/pro-demos/card-extras/', title: 'Card extras', description: 'The doctor, and New and Progress badges.', group: 'layouts', line: 'The doctor, and New and Progress badges.', shot: 'slider cards with New and Progress badges' },

  // ── Pro: category bars & icons ─────────────────────────────────────────────────
  { path: '/pro-demos/icon-chips/', title: 'Icon pills', description: 'A line icon, the name and the case count, with 92 built-in icons or your own image.', group: 'categories', line: 'A line icon, the name and the case count.', shot: 'category buttons with a line icon, the name and the case count' },
  { path: '/pro-demos/photo-pills/', title: 'Photo pills', description: 'A small result photo, the name and the case count in each button.', group: 'categories', line: 'A small result photo in each button.', shot: 'category buttons with a small photo, name and case count' },
  { path: '/pro-demos/side-menu/', title: 'Side menu', description: 'A folding list of treatments beside the gallery.', group: 'categories', line: 'A folding list of treatments beside the gallery.', shot: 'a folding list of treatments beside the cards' },
  { path: '/pro-demos/search-first/', title: 'Search box', description: 'A box that suggests treatments as visitors type.', group: 'categories', line: 'A box that suggests treatments as visitors type.', shot: 'a search box that suggests treatments above the cards' },
  { path: '/pro-demos/category-tabs/', title: 'Tabs', description: 'Calm text tabs with case counts; subcategories open as a second row.', group: 'categories', line: 'Calm text tabs with case counts.', shot: 'text tabs with case counts above the cards' },
  { path: '/pro-demos/subcategory-pills/', title: 'Subcategory pills', description: 'Subcategories appear as pills that narrow a category further.', group: 'categories', line: 'Subcategories that narrow a category further.', shot: 'round category pictures with subcategory pills below them' },

  // ── Pro: ways to find cases ────────────────────────────────────────────────────
  { path: '/pro-demos/treatment-hub/', title: 'Treatment hub', description: 'One large picture per treatment, then its cases.', group: 'browse', line: 'One large picture per treatment, then its cases.', shot: 'a card with a before and after pair for each treatment' },
  { path: '/pro-demos/doctors/', title: 'Doctor cards and filter', description: 'Doctor cards in every case window, the doctor on each card and a doctor filter.', group: 'browse', line: 'The doctor in every case window, and a doctor filter.', shot: 'a case open full screen with the doctor’s card in its details' },
  { path: '/pro-demos/find-by-area/', title: 'Find by area', description: 'A face, body and smile map: point at an area to see its treatments and results.', group: 'browse', card: 'Find by area and Help me choose', line: 'Two buttons above any gallery: the body map, or your own questions.', tab: 'Find by area', shot: 'the face and body map open over the gallery' },
  { path: '/pro-demos/help-me-choose/', title: 'Help me choose', description: 'A short guided search with your own questions and answers.', group: 'browse', of: '/pro-demos/find-by-area/', tab: 'Help me choose', shot: 'the guided search open, asking what the visitor would like to improve' },
  { path: '/pro-demos/compare-two-cases/', title: 'Compare two cases', description: 'Tick two cases to see them side by side.', group: 'browse', line: 'Tick two cases to see them side by side.', shot: 'two cases compared side by side in a dialog' },
  { path: '/pro-demos/custom-case-filters/', title: 'Case filters', description: 'Filter by gender, age range, procedure, recovery time or any filter you define.', group: 'browse', line: 'Filter by age, recovery time or your own filters.', tab: 'Case filters', shot: 'gender, age and procedure filters in a sidebar' },
  { path: '/pro-demos/search-and-sort/', title: 'Search and sort', description: 'A search box and a sort menu above the gallery.', group: 'browse', of: '/pro-demos/custom-case-filters/', tab: 'Search and sort', shot: 'a search box and a sort menu above the cards' },

  // ── Pro: embeds ────────────────────────────────────────────────────────────────
  { path: '/pro-demos/scroll-story/', title: 'Scroll story', description: 'One patient’s treatment, told by scrolling.', group: 'embeds', line: 'One patient’s treatment, told by scrolling.', shot: 'a progress photo beside a large month counter' },
  { path: '/pro-demos/single-case-stages/', title: 'Single case with progress stages', description: 'The stages of a case, step by step, inside the page.', group: 'embeds', card: 'Single case on any page', line: 'One case in a page or post, with its stages.', tab: 'Progress timeline', shot: 'an embedded case with its progress timeline under the photo' },
  { path: '/pro-demos/single-case-embed/', title: 'Single case on any page', description: 'Place one case on a treatment page, blog post or landing page.', group: 'embeds', of: '/pro-demos/single-case-stages/', tab: 'Layouts', shot: 'one case embedded in a page with its slider and details' },
  { path: '/pro-demos/photos-only/', title: 'Photos only', description: 'One case as just its before and after photos, without a word around them.', group: 'embeds', of: '/pro-demos/single-case-stages/', tab: 'Photos only', shot: 'only the before and after photos of one case' },
  { path: '/pro-demos/category-carousel/', title: 'Category carousel', description: 'A sliding row of cases from one category, for a treatment page.', group: 'embeds', line: 'A sliding row of cases from one category.', shot: 'a sliding row of cases from one category' },
  { path: '/pro-demos/body-map-embed/', title: 'Large body map on any page', description: 'The wide map with names on both sides; an area’s cases open under it.', group: 'embeds', line: 'The map alone, for a home or treatment page.', shot: 'the face and body map on a page of its own' },

  // ── Pro: styles & dark mode ────────────────────────────────────────────────────
  { path: '/pro-demos/style-spa/', title: 'Spa style', description: 'Sage and cream with soft rounded cards.', group: 'style', card: 'Styles', line: 'Colours for the cards, category bar and window.', tab: 'Spa', shot: 'the gallery in the Spa style' },
  { path: '/pro-demos/style-luxury/', title: 'Luxury style', description: 'Ivory, ink and gold.', group: 'style', of: '/pro-demos/style-spa/', tab: 'Luxury', shot: 'the gallery in the Luxury style' },
  { path: '/pro-demos/style-clinical/', title: 'Clinical style', description: 'White, blue and slate with crisp borders.', group: 'style', of: '/pro-demos/style-spa/', tab: 'Clinical', shot: 'the gallery in the Clinical style' },
  { path: '/pro-demos/style-midnight/', title: 'Midnight style', description: 'Dark navy with clear, light text.', group: 'style', of: '/pro-demos/style-spa/', tab: 'Midnight', shot: 'the gallery in the dark Midnight style' },
  { path: '/pro-demos/dark-mode/', title: 'Dark mode', description: 'A dark gallery for dark websites, always on or following each visitor’s device.', group: 'style', line: 'Always on, or following each visitor’s device.', shot: 'the gallery in dark mode on a dark page' },

  // ── Pro: protection & sharing ──────────────────────────────────────────────────
  { path: '/pro-demos/automatic-watermarks/', title: 'Watermarks', description: 'Your clinic name or logo on every gallery photo; the originals stay untouched.', group: 'protect', line: 'Your name or logo on every gallery photo.', shot: 'a case photo with a watermark in its corner' },
  { path: '/pro-demos/privacy-covers/', title: 'Cover for privacy', description: 'A bar over the eyes, or a blurred area, on the copy visitors see.', group: 'protect', line: 'A bar over the eyes, or a blurred area.', shot: 'a before and after pair with a bar over the eyes' },
  { path: '/pro-demos/sensitive-photos-notice/', title: 'Notice, photo by photo', description: 'Photos stay blurred until the visitor shows one, or all of them.', group: 'protect', card: 'Sensitive-content notice', line: 'Photo by photo, or one notice for the whole page.', tab: 'Photo by photo', shot: 'blurred photos, each with its own Show button' },
  { path: '/pro-demos/sensitive-content-notice/', title: 'Notice, whole page', description: 'A notice that covers the gallery until the visitor agrees.', group: 'protect', of: '/pro-demos/sensitive-photos-notice/', tab: 'Whole page', shot: 'a sensitive-content notice covering the page' },
  { path: '/pro-demos/image-protection/', title: 'Image protection', description: 'No right-click saving and no dragging photos away.', group: 'protect', line: 'No right-click saving, no dragging photos away.', shot: 'a gallery of case cards' },
  { path: '/pro-demos/shareable-case-links/', title: 'Shareable case links', description: 'Every case gets its own link.', group: 'protect', line: 'Every case gets its own link.', shot: 'an open case with its details beside the photo' },

  // ── Free plugin ────────────────────────────────────────────────────────────
  { path: '/free/', title: 'The free plugin', description: 'The gallery as the free plugin shows it: category tiles in a carousel, side-by-side cards and the case window.', group: 'free', line: 'Category tiles, cards and the case window.', shot: 'category tiles in a carousel above side-by-side before and after cards' },
  { path: '/free/category-grid/', title: 'Category grid', description: 'Every category visible at once as an image tile.', group: 'free', line: 'Every category at once as an image tile.', shot: 'every category shown as an image tile above the cards' },
  { path: '/free/category-buttons/', title: 'Category buttons', description: 'Compact text buttons that wrap onto several lines.', group: 'free', line: 'Compact text buttons.', shot: 'categories as a row of compact text buttons' },
  { path: '/free/category-drop-down/', title: 'Category drop-down', description: 'One compact menu, good for many categories.', group: 'free', line: 'One compact menu.', shot: 'a single drop-down menu for the categories' },
  { path: '/free/refined-cards/', title: 'Refined cards', description: 'Portrait photos without boxes that wipe to the result.', group: 'free', line: 'Portrait photos that wipe to the result.', shot: 'portrait photos without boxes' },
  { path: '/free/hover-reveal-cards/', title: 'Hover-reveal cards', description: 'Each card shows the before photo and wipes to the after photo.', group: 'free', line: 'Cards that wipe from before to after.', shot: 'cards showing the whole before photo, ready to wipe to the after photo' },
  { path: '/free/plain-case-window/', title: 'Case window background', description: 'Fill the space around a photo with a blurred copy of it, or keep it plain.', group: 'free', line: 'A blurred or a plain background behind the photo.', shot: 'an open case window with a plain background around the photo' },
  { path: '/free/brand-colour/', title: 'Brand colour', description: 'One colour, or a gradient, for buttons and active states.', group: 'free', line: 'One colour, or a gradient.', shot: 'the gallery with a gradient brand colour on its buttons and active category' },
  { path: '/free/shortcode-options/', title: 'Shortcode options', description: 'Show one category on a treatment page, without the category bar.', group: 'free', line: 'One category on a treatment page.', shot: 'one category of cases with no category bar, as on a treatment page' },
];

/** File name (without extension) of a demo's screenshot in /images/demos/. */
export const demoSlug = (path: string): string =>
  path.replace(/^\/|\/$/g, '').replace(/^pro-demos\//, '').replace(/\//g, '-') || 'home';

export const demoUrl = (path: string): string => demoBase + path;
