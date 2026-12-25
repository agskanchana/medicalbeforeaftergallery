// Feature sections for the home and features pages. Screenshots come from the demo export
// (scripts/capture-demo-shots.mjs): /images/features/<slug>.webp is 1600×900 and
// /images/demos/<slug>.webp is 800×450. `demo` is a path on the demo site; the link is only
// shown while that demo page passes its check (see src/utils/demos.ts).

export interface ShowcaseThumb {
  label: string;
  demo: string;
  image: string;
  imageAlt: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  points: string[];
  image?: string;
  imageAlt?: string;
  demo?: string;
  demoLabel?: string;
  docs?: string;
  tier: 'both' | 'pro';
  thumbs?: ShowcaseThumb[];
}

const card = (slug: string) => `/images/demos/${slug}.webp`;
const big = (slug: string) => `/images/features/${slug}.webp`;

/** Large alternating rows. */
export const showcase: ShowcaseItem[] = [
  {
    id: 'galleries',
    title: 'Several galleries, each with its own design',
    description:
      'Your smile page and your home page do not have to look the same. With Pro you add as many galleries as you like. Start each one from a ready-made look, change what you want while you see your own cases, and put it on a page.',
    points: [
      'Thirteen ready-made looks, all editable afterwards',
      'A live preview as on a computer, a tablet and a phone, with Undo',
      'Colours, fonts, corners and your booking link are shared by all galleries',
    ],
    image: big('refined-grid'),
    imageAlt: 'Screenshot of a gallery with round category pictures and the Clean grid layout: portrait photos without boxes',
    demo: '/pro-demos/refined-grid/',
    demoLabel: 'Try the Clean grid demo',
    docs: '/docs/your-galleries/',
    tier: 'pro',
    thumbs: [
      { label: 'Flip wall', demo: '/pro-demos/flip-wall/', image: card('flip-wall'), imageAlt: 'A wall of photos with one Before and After switch' },
      { label: 'Someone like you', demo: '/pro-demos/someone-like-you/', image: card('someone-like-you'), imageAlt: 'A short form beside the closest results' },
      { label: 'Treatment list', demo: '/pro-demos/treatment-index/', image: card('treatment-index'), imageAlt: 'A list of treatments in large type with a before and after pair' },
      { label: 'One per row', demo: '/pro-demos/editorial-layout/', image: card('editorial-layout'), imageAlt: 'One case per row with its details beside the photo' },
    ],
  },
  {
    id: 'body-map',
    title: 'Start with a body map',
    description:
      'Many visitors do not know the name of a treatment, but they do know what they would like to change. On the large body map they point at the nose, the lips or the abdomen: the area lights up, its newest results appear beside it, and its cases open right under the map.',
    points: [
      'Face, body and smile, with the names of the areas around the figure',
      'Large above the cases, beside them, or behind a “Find by area” button',
      'Each area is linked to your own categories',
    ],
    image: big('body-map-embed'),
    imageAlt: 'Screenshot of the large body map: a face with the names of its areas on both sides and the newest results of the chosen area',
    demo: '/pro-demos/body-map-embed/',
    demoLabel: 'Try the large body map',
    docs: '/docs/ways-to-find-cases/',
    tier: 'pro',
    thumbs: [
      { label: 'Body map with cases', demo: '/pro-demos/live-map/', image: card('live-map'), imageAlt: 'A face map beside before and after cases' },
      { label: 'Find by area', demo: '/pro-demos/find-by-area/', image: card('find-by-area'), imageAlt: 'The body map open over the gallery' },
    ],
  },
  {
    id: 'layouts',
    title: 'Layouts, and how photos compare',
    description:
      'Start with the free grid: side by side, hover reveal, or portrait photos without boxes. Pro has seven layouts and lets you choose how photos compare, because not every pair suits a slider.',
    points: [
      'Clean grid, Cards, Masonry, Rows by treatment, One per row, Flip wall, Open row',
      'Slider, after then before, before then after, switch, side by side or stacked',
      'With a box, a frame or no box, and with the doctor and small photos of the other views',
    ],
    image: big('flip-wall'),
    imageAlt: 'Screenshot of the Flip wall layout: a dense wall of case photos with one Before and After switch above it',
    demo: '/pro-demos/flip-wall/',
    demoLabel: 'Try the Flip wall demo',
    docs: '/docs/layouts/',
    tier: 'pro',
    thumbs: [
      { label: 'Slider cards', demo: '/pro-demos/card-slider/', image: card('card-slider'), imageAlt: 'Slider cards: a before and after slider on each card' },
      { label: 'Masonry', demo: '/pro-demos/masonry-layout/', image: card('masonry-layout'), imageAlt: 'Cards packed into columns at their natural height' },
      { label: 'Rows by treatment', demo: '/pro-demos/procedure-rows/', image: card('procedure-rows'), imageAlt: 'One row of cases per treatment' },
      { label: 'Stacked photos', demo: '/pro-demos/card-stacked/', image: card('card-stacked'), imageAlt: 'Cards with the before photo above the after photo' },
    ],
  },
  {
    id: 'categories',
    title: 'Category bars, with icons',
    description:
      'The free plugin shows categories as an image carousel, an image grid, buttons or a drop-down. Pro adds five more. Icon pills use a line icon for each category: Pro suggests one from the category’s name, you can pick another from a searchable library of 92, or upload your own image.',
    points: [
      'Photo pills, icon pills and tabs',
      'A side menu, or a search box that suggests treatments',
      'Your own image as an icon, tinted to match or in its own colours',
    ],
    image: big('icon-chips'),
    imageAlt: 'Screenshot of the Icon pills category bar: buttons with a line icon, the category name and the number of cases',
    demo: '/pro-demos/icon-chips/',
    demoLabel: 'Try the icon pills demo',
    docs: '/docs/category-styles-and-icons/',
    tier: 'pro',
    thumbs: [
      { label: 'Photo pills', demo: '/pro-demos/photo-pills/', image: card('photo-pills'), imageAlt: 'Category buttons with a small photo and case count' },
      { label: 'Side menu', demo: '/pro-demos/side-menu/', image: card('side-menu'), imageAlt: 'A folding list of treatments beside the cards' },
      { label: 'Search box', demo: '/pro-demos/search-first/', image: card('search-first'), imageAlt: 'A search box that suggests treatments' },
    ],
  },
  {
    id: 'windows',
    title: 'Case windows',
    description:
      'Choose what opens when a visitor picks a case. The Standard window shows the slider and the doctor; with Pro it also shows the case details and a progress timeline for cases photographed over time. Pro adds three more windows, and on phones visitors can swipe through cases like a story.',
    points: [
      'Full screen: the photo large on black, with a filmstrip and a details sheet',
      'Comparison desk: both photos at once, with a linked magnifier',
      'Case story: a page to read, with photos, timeline and text',
    ],
    image: big('window-cinema'),
    imageAlt: 'Screenshot of the Full screen case window: a hair transplant case on black with a timeline of its progress photos',
    demo: '/pro-demos/window-cinema/',
    demoLabel: 'Open the Full screen demo',
    docs: '/docs/case-windows/',
    tier: 'pro',
    thumbs: [
      { label: 'Standard, with progress timeline', demo: '/pro-demos/progress-stages/', image: card('progress-stages'), imageAlt: 'The standard case window with a progress timeline under the photo' },
      { label: 'Comparison desk', demo: '/pro-demos/window-comparison-desk/', image: card('window-comparison-desk'), imageAlt: 'Before and after side by side with a magnifier' },
      { label: 'Case story', demo: '/pro-demos/window-case-story/', image: card('window-case-story'), imageAlt: 'A case open as a scrolling case study' },
      { label: 'Like a story on phones', demo: '/pro-demos/story-mode-on-phones/', image: card('story-mode-on-phones'), imageAlt: 'A phone showing a case full screen' },
    ],
  },
  {
    id: 'timeline',
    title: 'Progress timeline',
    description:
      'Some results take months. Add a photo and a date for each stage of a case — 6 weeks, 3 months, 1 year — and visitors step from Before through every dated stage to After. The timeline appears in every case window and with a single case on a page, and cards get a Progress badge.',
    points: ['Real, dated photos: never blended or invented', 'Watermarked like every other case photo', 'Keyboard and touch friendly'],
    image: big('progress-stages'),
    imageAlt: 'Screenshot of a hair transplant case in the standard window, with its dated stages under the photo',
    demo: '/pro-demos/progress-stages/',
    demoLabel: 'Step through the stages',
    docs: '/docs/case-windows/#progress-timeline',
    tier: 'pro',
  },
  {
    id: 'protection',
    title: 'Watermarks, privacy covers and consent',
    description:
      'Put your clinic’s name or logo on every gallery photo. Cover eyes, faces, tattoos or name badges with a bar or a blur. Record what each patient agreed to: a new case goes on the website only with consent for the website gallery on file. Your original photos are never changed.',
    points: [
      'Watermarks and covers are made on copies; visitors can be kept away from the original files (Apache and LiteSpeed servers)',
      'Consent with an end date; “Consent withdrawn” takes the case off the website',
      'A notice for sensitive photos, photo by photo or for the whole page',
    ],
    image: big('sensitive-photos-notice'),
    imageAlt: 'Screenshot of the photo-by-photo notice: blurred case photos, each with a Show button, and a Show all photos bar',
    demo: '/pro-demos/sensitive-photos-notice/',
    demoLabel: 'See the photo-by-photo notice',
    docs: '/docs/photo-protection/',
    tier: 'pro',
    thumbs: [
      { label: 'Watermarks', demo: '/pro-demos/automatic-watermarks/', image: card('automatic-watermarks'), imageAlt: 'A case photo with a watermark in its corner' },
      { label: 'Whole-page notice', demo: '/pro-demos/sensitive-content-notice/', image: card('sensitive-content-notice'), imageAlt: 'A notice covering the gallery' },
    ],
  },
];

/** Smaller cards, two or three per row. */
export const featureCards: ShowcaseItem[] = [
  {
    id: 'single-case',
    title: 'Single case on any page',
    description:
      'Put one case on a treatment page or blog post with a block, an Elementor widget or the shortcode [mba_case]. It fits its column, shows the case’s progress stages, and can show just the photos.',
    points: [],
    image: card('single-case-stages'),
    imageAlt: 'An embedded hair transplant case with its stages under the photo',
    demo: '/pro-demos/single-case-embed/',
    demoLabel: 'Single-case demo',
    docs: '/docs/single-case-embed/',
    tier: 'pro',
  },
  {
    id: 'carousel',
    title: 'Category carousel',
    description:
      'A sliding row of one category’s cases, with the doctor in each caption: a block, an Elementor widget or a shortcode. A slide opens the full case window.',
    points: [],
    image: card('category-carousel'),
    imageAlt: 'A sliding row of smile cases',
    demo: '/pro-demos/category-carousel/',
    demoLabel: 'Carousel demo',
    docs: '/docs/category-carousel/',
    tier: 'pro',
  },
  {
    id: 'doctors',
    title: 'Doctors',
    description:
      'Say who treated each case: photo, credentials and location on a doctor card in the case window (free). Pro adds the doctor on cards, a doctor filter and galleries that start with your doctors.',
    points: [],
    image: card('doctors'),
    imageAlt: 'An open case with the treating doctor’s card',
    demo: '/pro-demos/doctors/',
    demoLabel: 'Doctors demo',
    docs: '/docs/doctors/',
    tier: 'both',
  },
  {
    id: 'structures',
    title: 'Start with a treatment',
    description:
      'Treatment hub shows one large picture per treatment, then its cases. Treatment list shows the names in large type, with the newest result of the one pointed at.',
    points: [],
    image: card('treatment-hub'),
    imageAlt: 'A before and after pair for each treatment',
    demo: '/pro-demos/treatment-hub/',
    demoLabel: 'Treatment hub demo',
    docs: '/docs/ways-to-find-cases/',
    tier: 'pro',
  },
  {
    id: 'compare',
    title: 'Compare two cases',
    description: 'Visitors tick two cases and see their photos and recorded details side by side — on phones too.',
    points: [],
    image: card('compare-two-cases'),
    imageAlt: 'Two cases compared side by side',
    demo: '/pro-demos/compare-two-cases/',
    demoLabel: 'Compare demo',
    docs: '/docs/compare-two-cases/',
    tier: 'pro',
  },
  {
    id: 'discovery',
    title: 'Find by area and Help me choose',
    description:
      'Two buttons above any gallery. One opens the body map; the other asks up to three short questions of your own and leads to the right cases.',
    points: [],
    image: card('find-by-area'),
    imageAlt: 'The body map open over the gallery, with the newest results of the chosen area',
    demo: '/pro-demos/find-by-area/',
    demoLabel: 'Find by area demo',
    docs: '/docs/find-by-area-and-help-me-choose/',
    tier: 'pro',
  },
];

/** The setup wizard and ready-to-publish checks are admin screens: shown as a list, not a screenshot. */
export const setupSteps = {
  wizard: ['Practice type', 'Starter categories', 'Look (one of thirteen)', 'Gallery page'],
  checks: [
    'Main before or after photo missing',
    'Alt text missing',
    'Photo under 600 px on its shorter side',
    'Before and after shapes differ by more than 10%',
    'Watermarked copy still to make',
  ],
};
