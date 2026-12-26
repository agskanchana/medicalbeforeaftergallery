// Feature inventory for free 1.6.0 and Pro 1.7.0, written from the two readme.txt files and
// the plugin code (option and attribute names are the real ones).
// tier: 'both' = in the free plugin (and so in Pro too), 'pro' = Pro add-on only.

export type Tier = 'both' | 'pro';

export interface Feature {
  title: string;
  description: string;
  tier: Tier;
  /** Optional link: a docs page or a live demo path. */
  href?: string;
}

export interface FeatureGroup {
  id: string;
  title: string;
  description: string;
  features: Feature[];
}

export const featureGroups: FeatureGroup[] = [
  {
    id: 'galleries',
    title: 'Your galleries',
    description: 'One gallery for free; with Pro as many as you like, each with its own design.',
    features: [
      {
        title: 'Several galleries',
        description: 'Give each gallery a name and its own design, for example one for your smile page and one for the home page. The cases, categories and doctors are the same for all.',
        tier: 'pro',
        href: '/docs/your-galleries/',
      },
      {
        title: 'Fourteen ready-made looks',
        description: 'Start from a look, such as the large body map, the flip wall or a clean grid, and change anything afterwards.',
        tier: 'pro',
        href: '/docs/your-galleries/#the-ready-made-looks',
      },
      {
        title: 'Live preview',
        description: 'Every setting is in view, and you see your own cases change with it, as on a computer, a tablet and a phone. Nothing changes on your website until you save, and Undo takes a step back.',
        tier: 'pro',
        href: '/docs/your-galleries/#change-a-gallery',
      },
      {
        title: 'A block and an Elementor widget',
        description: 'Add “Before & After Gallery” in the block editor or in Elementor and see the gallery while you edit the page. Everywhere else, use the shortcode.',
        tier: 'both',
        href: '/docs/embedding-the-gallery/',
      },
      {
        title: 'Shared settings',
        description: 'Main colour, fonts, corners, the words Before and After and your booking link are set once for every gallery. “Match my website” takes the colours, fonts and corners from one of your pages.',
        tier: 'pro',
        href: '/docs/your-galleries/#shared-settings',
      },
    ],
  },
  {
    id: 'comparison',
    title: 'Before & after comparison',
    description: 'Let visitors compare the photos the way that suits them.',
    features: [
      {
        title: 'Comparison slider',
        description: 'Drag the divider to compare, or switch to the before or after photo with the labelled Slider, Before and After buttons.',
        tier: 'both',
        href: '/docs/comparison-and-labels/',
      },
      {
        title: 'Hover-reveal cards',
        description: 'A card shows the whole before photo and wipes to the after photo on hover, keyboard focus or a press-and-hold on phones.',
        tier: 'both',
        href: '/docs/layouts/',
      },
      {
        title: 'Blurred photo background',
        description: 'The case window fills the space around a photo with a soft, blurred copy of it instead of black bars.',
        tier: 'both',
        href: '/docs/case-windows/',
      },
      {
        title: 'Your own labels and starting view',
        description: 'Rename the Before / After labels (for example Pre-op / Post-op) or hide them, and choose whether a case opens on the slider, either photo or both side by side.',
        tier: 'pro',
        href: '/docs/comparison-and-labels/',
      },
      {
        title: 'Image annotations',
        description: 'Numbered markers on the photos with a short note each, and a “What to notice” tour that walks visitors through them.',
        tier: 'pro',
        href: '/docs/image-annotations/',
      },
    ],
  },
  {
    id: 'layout',
    title: 'Layouts, cards & style',
    description: 'How your cases look on the page.',
    features: [
      {
        title: 'An even grid',
        description: 'Even, responsive cards: side by side, with a hover reveal, or as portrait photos without boxes.',
        tier: 'both',
        href: '/docs/layouts/',
      },
      {
        title: 'Seven layouts',
        description: 'Clean grid, Cards, Masonry, Rows by treatment, One per row, Flip wall and Open row.',
        tier: 'pro',
        href: '/docs/layouts/',
      },
      {
        title: 'How photos compare',
        description: 'Side by side and hover reveal in the free plugin. Pro adds a slider, the after photo first, a Before / After switch and stacked photos, with a box, a frame or no box.',
        tier: 'pro',
        href: '/docs/layouts/',
      },
      {
        title: 'Card extras',
        description: 'The doctor, small photos of the other views, a New badge, a Progress badge for cases with stages, and duration, recovery and results.',
        tier: 'pro',
        href: '/docs/layouts/',
      },
      {
        title: 'Styles and dark mode',
        description: 'Clear, Clinical, Luxury, Spa and Midnight, dark mode (always on, or like the visitor’s device) and three levels of movement.',
        tier: 'pro',
        href: '/docs/appearance/',
      },
      {
        title: 'Brand colour',
        description: 'A solid colour or a gradient for buttons and active states.',
        tier: 'both',
        href: '/docs/appearance/',
      },
      {
        title: 'Theme-proof, and restylable',
        description: 'Your theme’s fonts and button rules don’t change the cards, while CSS custom properties (--mbg-font, --mbg-accent, --mbg-card-radius…) let you restyle them.',
        tier: 'pro',
        href: '/docs/appearance/',
      },
    ],
  },
  {
    id: 'browse',
    title: 'Categories & finding cases',
    description: 'Help visitors find results like the ones they want.',
    features: [
      {
        title: 'Four category styles',
        description: 'Image carousel, image grid, compact buttons or a drop-down menu, with parent and subcategories.',
        tier: 'both',
        href: '/docs/category-styles-and-icons/',
      },
      {
        title: 'Five more category styles',
        description: 'Tabs with counts, photo pills, icon pills, a side menu and a search box that suggests treatments.',
        tier: 'pro',
        href: '/docs/category-styles-and-icons/',
      },
      {
        title: 'Category icons',
        description: 'Pick a line icon for each category from a grouped, searchable library, or use your own image — the “All cases” tile included.',
        tier: 'pro',
        href: '/docs/category-styles-and-icons/',
      },
      {
        title: 'Simple category manager',
        description: 'Add, rename, nest and drag categories into order, with a tile image for each.',
        tier: 'both',
        href: '/docs/category-styles-and-icons/',
      },
      {
        title: 'Case filters, search and sort',
        description: 'Gender, age, procedure, recovery, doctor and your own filters; a search box; newest, oldest or title order.',
        tier: 'pro',
        href: '/docs/case-filters/',
      },
      {
        title: 'Large body map',
        description: 'A gallery can start with a wide map of the face, body and smile. The names stand around the figure, the area lights up, and its cases open right under the map.',
        tier: 'pro',
        href: '/docs/ways-to-find-cases/#large-body-map',
      },
      {
        title: 'Body map with cases',
        description: 'The map stays beside the cases, which change with every area. On phones a tap goes to them.',
        tier: 'pro',
        href: '/docs/ways-to-find-cases/#body-map-with-cases',
      },
      {
        title: 'Dental map',
        description: 'For dental practices: four pictures of teeth, roots, gums and jaw with the names of treatments around them. A tap on implants, root canals or crowns shows your cases. X-rays can be the before and the after.',
        tier: 'pro',
        href: '/docs/set-up-the-dental-map/',
      },
      {
        title: 'Someone like you',
        description: 'Visitors give their gender and age and what they would like to improve; people closest to them come first. Nothing they choose is stored or sent.',
        tier: 'pro',
        href: '/docs/ways-to-find-cases/#someone-like-you',
      },
      {
        title: 'Find by area and Help me choose',
        description: 'Two buttons above any gallery: one opens the body map, the other asks up to three short questions of your own.',
        tier: 'pro',
        href: '/docs/find-by-area-and-help-me-choose/',
      },
      {
        title: 'Start with a treatment or a doctor',
        description: 'A large picture per treatment, a list of treatment names that show their newest result, or your doctors with their own cases.',
        tier: 'pro',
        href: '/docs/ways-to-find-cases/',
      },
      {
        title: 'Compare two cases',
        description: 'Tick two cases to see their photos and recorded details side by side.',
        tier: 'pro',
        href: '/docs/compare-two-cases/',
      },
    ],
  },
  {
    id: 'window',
    title: 'Case windows & progress',
    description: 'What a visitor sees when they open a case.',
    features: [
      {
        title: 'Case window',
        description: 'The slider, labelled views, the doctor card and moving between cases without closing the window.',
        tier: 'both',
        href: '/docs/case-windows/',
      },
      {
        title: 'Three more case windows',
        description: 'Full screen, Comparison desk with a linked magnifier, and Case story. On phones, visitors can swipe through cases like a story.',
        tier: 'pro',
        href: '/docs/case-windows/',
      },
      {
        title: 'Progress timeline',
        description: 'Real, dated photos for each stage (6 weeks, 3 months, 1 year…), shown as a timeline in every case window and in the single-case embed. Photos are never blended or invented.',
        tier: 'pro',
        href: '/docs/case-windows/',
      },
      {
        title: 'Zoom',
        description: 'Zoom into fine detail in the masonry window, with before and after kept on the same spot.',
        tier: 'pro',
        href: '/docs/case-windows/',
      },
      {
        title: 'Case details and booking button',
        description: 'A Treatment Overview, the case write-up and a booking button that leads to your contact or booking page.',
        tier: 'pro',
        href: '/docs/case-windows/',
      },
      {
        title: 'Multiple photo pairs per case',
        description: 'Add more angles or sessions to a case, each with its own label.',
        tier: 'pro',
        href: '/docs/creating-a-case/',
      },
    ],
  },
  {
    id: 'embed',
    title: 'Other pages & doctors',
    description: 'Put cases where patients read about a treatment.',
    features: [
      {
        title: 'Gallery shortcode',
        description: '[medbeafgallery] works on any page and in any page builder, with options for the category to start with and the number of cases.',
        tier: 'both',
        href: '/docs/embedding-the-gallery/',
      },
      {
        title: 'Single-case embed',
        description: 'One case on a treatment page or blog post: with a block, an Elementor widget or [mba_case]. Side by side, stacked, compact, photos only, or as a scroll story that counts the months.',
        tier: 'pro',
        href: '/docs/single-case-embed/',
      },
      {
        title: 'Category carousel',
        description: 'A sliding row of one category’s cases, with a block, an Elementor widget or [mba_category_carousel]. A slide opens the full case window.',
        tier: 'pro',
        href: '/docs/category-carousel/',
      },
      {
        title: 'Body map on any page',
        description: '[mba_body_map] puts the face and body map on any page; an area’s cases open under it.',
        tier: 'pro',
        href: '/docs/find-by-area-and-help-me-choose/',
      },
      {
        title: 'Doctors',
        description: 'A Doctors screen with photo, credentials, location and profile link; a doctor card in the case window.',
        tier: 'both',
        href: '/docs/doctors/',
      },
      {
        title: 'Doctor filter and doctor pages',
        description: 'Visitors filter by doctor, or start from a doctor and see that doctor’s results.',
        tier: 'pro',
        href: '/docs/doctors/',
      },
    ],
  },
  {
    id: 'protection',
    title: 'Protection & privacy',
    description: 'For sensitive medical photos.',
    features: [
      {
        title: 'Privacy covers',
        description: 'Cover the eyes, the whole face, a tattoo or a name badge with a bar or a blur. Your browser finds the face and suggests the cover; no photo is uploaded for it. Visitors see a copy, and the original photo stays as it is.',
        tier: 'pro',
        href: '/docs/privacy-covers/',
      },
      {
        title: 'Patient consent',
        description: 'Record for each case what the patient agreed to, and until when. A new case can go on the website only with consent for the website gallery on file. “Consent withdrawn” takes it off at once.',
        tier: 'pro',
        href: '/docs/patient-consent/',
      },
      {
        title: 'Watermarks',
        description: 'Your text or logo on every gallery photo, sized as a share of the photo’s width, with a live preview. Originals are never changed — the plugin saves watermarked copies.',
        tier: 'pro',
        href: '/docs/watermarking/',
      },
      {
        title: 'Block original files',
        description: 'Optional: visitors can only open the watermarked copies; the original files are refused on Apache and LiteSpeed servers.',
        tier: 'pro',
        href: '/docs/photo-protection/',
      },
      {
        title: 'Sensitive-content notice',
        description: 'Photo by photo (each photo blurred with its own Show button) or a whole-page notice, remembered for the number of days you choose.',
        tier: 'pro',
        href: '/docs/consent-and-protection/',
      },
      {
        title: 'Right-click saving off',
        description: 'Discourages right-click saving and dragging on gallery photos. A deterrent; watermarks are the real protection.',
        tier: 'pro',
        href: '/docs/consent-and-protection/',
      },
      {
        title: 'Your cases stay yours',
        description: 'Deleting the plugin keeps your cases and categories unless you tick the option to delete them.',
        tier: 'both',
        href: '/docs/installation/',
      },
    ],
  },
  {
    id: 'workspace',
    title: 'Setup & everyday work',
    description: 'Less time in the dashboard.',
    features: [
      {
        title: 'Guided case editor',
        description: 'A Title · Photos · Category · Details · Publish checklist that ticks itself, with the photos first.',
        tier: 'both',
        href: '/docs/creating-a-case/',
      },
      {
        title: 'Cases screen',
        description: 'Photo cards or a compact list with status, categories and doctor; search, filter, and publish or trash several cases at once.',
        tier: 'both',
        href: '/docs/creating-a-case/',
      },
      {
        title: 'Image cropping',
        description: 'Crop before and after photos to the same size on upload so they line up. The original upload is kept.',
        tier: 'both',
        href: '/docs/image-cropping/',
      },
      {
        title: 'Setup wizard',
        description: 'Practice type, starter categories, a ready-made look and a gallery page, in a few steps.',
        tier: 'pro',
        href: '/docs/setup-wizard-and-ready-to-publish/',
      },
      {
        title: 'Ready-to-publish checks and Gallery health',
        description: 'Missing photos or alt text, small, blurry or mismatched photos, missing watermarks and consents that end soon, listed case by case.',
        tier: 'pro',
        href: '/docs/setup-wizard-and-ready-to-publish/',
      },
      {
        title: 'Photo tools',
        description: 'Drop both photos at once, a line-up tool for the after photo, a ghost camera on phones and short transformation reels for social media.',
        tier: 'pro',
        href: '/docs/creating-a-case/',
      },
      {
        title: 'Export & backup',
        description: 'Download your cases with their photos, consent records and saved galleries as ZIP files, and import them here or on another website. Nothing you have is overwritten.',
        tier: 'pro',
        href: '/docs/export-and-backup/',
      },
    ],
  },
  {
    id: 'photo-app',
    title: 'Photo app',
    description: 'Part of Pro: matching photos from a clinic phone.',
    features: [
      {
        title: 'Guided after photos',
        description: 'The app overlays the before photo’s guide and says “Step closer” or “Move left” until both photos line up.',
        tier: 'pro',
        href: '/photo-app/',
      },
      {
        title: 'After photos to take',
        description: 'A list of every case that has a before photo but no after photo yet, the longest wait first. The app shows the same cases.',
        tier: 'pro',
        href: '/docs/photo-app-after-photo/#after-photos-to-take',
      },
      {
        title: 'Straight to your own website',
        description: 'Photos arrive as drafts, never go to the phone’s photo gallery and wait in the app while there is no connection.',
        tier: 'pro',
        href: '/photo-app/#privacy',
      },
    ],
  },
];
