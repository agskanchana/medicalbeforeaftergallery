// Specialty pages (/for/<slug>/): what the plugin does for each kind of practice.
// Facts only, taken from the plugins: the setup wizard's practice types and their starter
// categories (Pro includes/pro-setup-wizard.php), the built-in category icons
// (includes/pro-category-icons.php), the Find by area figures (includes/pro-discovery.php)
// and the readmes. Demo links are paths from src/data/demos.ts; a link is only shown while
// that demo page passes its check (src/utils/demos.ts).

import type { FaqItem } from './faq';

export interface SpecialtyPoint {
  title: string;
  text: string;
  tier: 'free' | 'pro';
  docs?: string;
}

export interface Specialty {
  slug: string;
  /** Short name, as in "for {name}". */
  name: string;
  /** The sample case at the top of the page (src/data/demo-cases.ts). */
  example: string;
  title: string;
  description: string;
  lead: string;
  /** The setup wizard's practice type and its suggested starter categories. */
  wizard: { practice: string; categories: string[] };
  /** Built-in category icons that fit this practice (names as the icon picker shows them). */
  icons: string[];
  /** Find by area: the figures and areas that fit. */
  areas: string;
  /** This practice has a map of its own (Pro's Dental map): its part stands first on the page, src/components/DentalMap.astro. */
  dental?: true;
  points: SpecialtyPoint[];
  /** Names of categories to copy, in groups. */
  categories?: { intro: string; groups: { name: string; list: string[] }[] };
  /** Real questions of this kind of practice. The answers may hold inline HTML. */
  questions?: FaqItem[];
  /** A second pair of a sample case, beside the categories: its file names in public/images/cases/. */
  picture?: { before: string; after: string; width: number; height: number; alt: string; caption: string };
  /** Demo paths, in order of relevance. */
  demos: string[];
}

export const specialties: Specialty[] = [
  {
    slug: 'dental',
    name: 'dental practices',
    example: 'aligners',
    dental: true,
    title: 'Before and after gallery for dental practices',
    description:
      'A before and after gallery for dental practices on WordPress. On the Dental map patients tap on implants, root canals, crowns, veneers or aligners and see your cases. Free plugin with a Pro add-on.',
    lead: 'Show your results on your own WordPress website. On the Dental map patients tap on a tooth, a root or the jaw and see your cases for it.',
    wizard: {
      practice: 'Dental',
      categories: ['Smile makeovers', 'Dental implants', 'Veneers', 'Teeth whitening', 'Orthodontics', 'Crowns & bridges', 'Root canals', 'Gum treatments'],
    },
    icons: [
      'Teeth', 'Smile', 'Smile makeover', 'Teeth whitening', 'Dental implants', 'Crowns', 'Veneers', 'Bonding', 'Bridges',
      'Dentures', 'Braces', 'Clear aligners', 'Retainers', 'Root canal', 'Fillings', 'Extractions', 'Gums',
      'Cleaning and hygiene', 'Check-up', 'X-ray', 'Children’s dentistry', 'Jaw and TMJ',
    ],
    areas: 'the areas find your categories by their names. “Root canals” goes to the root canal, “Crowns & bridges” to the crowns and the bridges. Or you link them yourself.',
    points: [
      { title: 'Comparison slider', text: 'Visitors drag between the before and after smile, or switch to Before or After.', tier: 'free', docs: '/docs/comparison-and-labels/' },
      { title: 'Doctor cards', text: 'Name the dentist who treated each case, with photo, credentials and location.', tier: 'free', docs: '/docs/doctors/' },
      { title: 'Stacked cards', text: 'Before above after, both whole: made for wide photos such as smiles.', tier: 'pro', docs: '/docs/layouts/' },
      { title: 'A Dental icon set', text: '22 dental icons for the Icon pills category bar, chosen for you by category name.', tier: 'pro', docs: '/docs/category-styles-and-icons/' },
      { title: 'Progress timeline', text: 'Dated photos for each stage of a longer treatment, such as aligners or braces.', tier: 'pro', docs: '/docs/case-windows/#progress-timeline' },
      { title: 'Cases on treatment pages', text: 'Put one case on your veneers page, or a row of implant cases, with a block, an Elementor widget or a shortcode.', tier: 'pro', docs: '/docs/single-case-embed/' },
    ],
    demos: ['/pro-demos/dental-map/', '/pro-demos/card-stacked/', '/pro-demos/icon-chips/', '/pro-demos/category-carousel/', '/pro-demos/single-case-embed/', '/free/'],
  },
  {
    slug: 'orthodontics',
    name: 'orthodontic practices',
    example: 'aligners',
    title: 'Before and after gallery for orthodontists',
    description:
      'A before and after gallery for orthodontists on WordPress: braces and aligner cases sorted by crowding, gaps, overbite and underbite, with dated progress photos. Free plugin with a Pro add-on.',
    lead: 'Orthodontists can show braces and aligner cases as before and after photos on a WordPress website, sorted by problem: crowding, gaps, overbite, underbite.',
    // The wizard has no type of its own for orthodontists: they choose Dental.
    wizard: {
      practice: 'Dental',
      categories: ['Smile makeovers', 'Dental implants', 'Veneers', 'Teeth whitening', 'Orthodontics', 'Crowns & bridges', 'Root canals', 'Gum treatments'],
    },
    icons: ['Braces', 'Clear aligners', 'Retainers', 'Teeth', 'Smile', 'Children’s dentistry', 'Jaw and TMJ', 'X-ray', 'Check-up'],
    areas: '“Crowding”, “Gaps”, “Overbite”, “Underbite” and “Crossbite” go to “Braces & aligners” by their names. Or you link them yourself.',
    points: [
      { title: 'Comparison slider', text: 'Visitors drag the line between the first and the last photo, or switch to Before or After.', tier: 'free', docs: '/docs/comparison-and-labels/' },
      { title: 'Doctor cards', text: 'Name the orthodontist who treated each case, with photo, credentials and location.', tier: 'free', docs: '/docs/doctors/' },
      { title: 'Progress timeline', text: 'Dated photos from the check-ups, up to 12 between before and after.', tier: 'pro', docs: '/docs/case-windows/#progress-timeline' },
      { title: 'Several views per case', text: 'Front, left, right, upper and lower teeth: each a before/after pair with its own label.', tier: 'pro', docs: '/docs/creating-a-case/' },
      { title: 'Filters of your own', text: 'For example “Treated with”: metal braces, ceramic braces, clear aligners.', tier: 'pro', docs: '/docs/case-filters/' },
      { title: 'Dental map', text: 'Visitors tap “Braces & aligners” on a picture of the teeth and see your cases.', tier: 'pro', docs: '/docs/set-up-the-dental-map/' },
    ],
    categories: {
      intro: 'Sort by problem, so that visitors find teeth like their own. Braces or aligners can be a filter (Pro). Copy the names you need.',
      groups: [
        { name: 'Four to start with, also in the free plugin', list: ['Crowding', 'Gaps', 'Overbite', 'Underbite'] },
        { name: 'More, with Pro', list: ['Crossbite', 'Open bite', 'Protruding teeth', 'Impacted teeth', 'Braces with jaw surgery'] },
      ],
    },
    questions: [
      {
        question: 'Which photos belong to a braces or aligner case?',
        answer:
          'Five views of the teeth: the front with the teeth together, the left side, the right side, and the upper and the lower teeth from the biting side. The <a href="https://americanboardortho.com/orthodontists/become-certified/clinical-exam/mail-in-cre-submission-procedure/case-record-preparation/photograph-requirements/">American Board of Orthodontics</a> asks for the same five in its case records. For your website, one pair is enough to start: the front view with the lips held back. With Pro, one case can hold all five.',
      },
      {
        question: 'How do I show a treatment that takes two years?',
        answer:
          'Show the way, not only the first and the last photo. Take a photo at the check-ups, always from the same place, and note the date. With Pro, these photos stand on a <a href="/docs/case-windows/#progress-timeline">progress timeline</a>, and visitors step from before to after. In the free plugin a case has one before and one after photo. Then put the time into the title, for example “Crowding, 14 months with aligners”.',
      },
      {
        question: 'May I show photos of children and teenagers?',
        answer:
          'Only with a signed consent for your website. For a patient under age this is usually signed by a parent or guardian. Ask your adviser which rules apply where you work, and ask the young patient too. Often a photo of the teeth is enough, without the face. With Pro, you note the <a href="/docs/patient-consent/">consent</a> with each case and can give it an end date, for example the 18th birthday. After this day the case comes off the website by itself.',
      },
    ],
    demos: ['/pro-demos/progress-stages/', '/pro-demos/custom-case-filters/', '/pro-demos/dental-map-with-cases/', '/pro-demos/category-carousel/', '/pro-demos/single-case-embed/', '/free/'],
  },
  {
    slug: 'plastic-surgery',
    name: 'plastic surgery practices',
    example: 'body-contouring',
    title: 'Before and after gallery for plastic surgery practices',
    description:
      'Face, nose, breast and body contouring results in a before and after gallery for plastic surgeons on WordPress: several angles per case, a body map, a gallery that starts with your surgeons and a notice for sensitive photos.',
    lead: 'Present face, nose, breast and body results case by case: several angles per case, a face and body map for visitors who don’t know procedure names, a doctor for every case, and photos that stay blurred until a visitor chooses to see them.',
    wizard: { practice: 'Plastic surgery', categories: ['Face', 'Nose', 'Breast', 'Body contouring'] },
    icons: ['Face', 'Face profile', 'Nose', 'Eyelids and lashes', 'Brows', 'Chin and jaw', 'Neck', 'Ears', 'Breast', 'Tummy', 'Buttocks', 'Arms', 'Legs and thighs', 'Body contouring', 'Surgery'],
    areas: 'Face: nose, eyes & brows, cheeks, chin & jaw, ears, neck. Body front and back: chest / breast, abdomen, waist / flanks, arms, hips, thighs, back, buttocks.',
    points: [
      { title: 'Several angles per case', text: 'For example front and side views of one case, each a before/after pair.', tier: 'pro', docs: '/docs/creating-a-case/' },
      { title: 'Large body map', text: 'Visitors point at the nose, chest or abdomen and see those cases.', tier: 'pro', docs: '/docs/ways-to-find-cases/#large-body-map' },
      { title: 'Photo-by-photo notice', text: 'For graphic results: each photo blurred with its own Show button, the page still readable.', tier: 'pro', docs: '/docs/photo-protection/' },
      { title: 'Start with a doctor', text: 'Visitors pick a surgeon and see that surgeon’s treatments and results.', tier: 'pro', docs: '/docs/ways-to-find-cases/' },
      { title: 'Comparison desk', text: 'Before and after side by side with a linked magnifier for fine detail.', tier: 'pro', docs: '/docs/case-windows/' },
      { title: 'Privacy covers and watermarks', text: 'Cover eyes, faces or tattoos, and put your practice’s name or logo on every gallery photo. The originals stay untouched.', tier: 'pro', docs: '/docs/privacy-covers/' },
    ],
    categories: {
      intro: 'Use the words your patients use. Copy the names you need.',
      groups: [
        { name: 'Four to start with, also in the free plugin', list: ['Face', 'Nose', 'Breast', 'Body contouring'] },
        {
          name: 'By procedure, with Pro',
          list: ['Facelift', 'Neck lift', 'Eyelid surgery', 'Nose surgery', 'Ear surgery', 'Chin surgery', 'Breast augmentation', 'Breast lift', 'Breast reduction', 'Breast reconstruction', 'Tummy tuck', 'Liposuction', 'Arm lift', 'Thigh lift'],
        },
      ],
    },
    picture: {
      before: 'body-contouring-angle-before',
      after: 'body-contouring-angle-after',
      width: 448,
      height: 560,
      alt: 'body contouring from the front',
      caption: 'The case from the top of this page, now from the front. With Pro, one case can hold both views. Sample photos, made with AI.',
    },
    questions: [
      {
        question: 'Which angles belong to a nose case?',
        answer:
          'At least four: the front, both profiles, and the view from below. Take the after photos from the same places and from the same distance. A phone held too close makes the nose look larger, so stand about 1.5 metres (5 feet) away. Our <a href="/blog/perfect-before-and-after-photos/">photo guide</a> shows how. With Pro, one case holds all these pairs, each with a label such as “Side view”.',
      },
      {
        question: 'How do I cover a face?',
        answer:
          'With Pro, open the case and choose <strong>Cover for privacy</strong> under the photo. Take the suggested cover for the eyes or the face, or draw an area yourself: a bar or a blur. Visitors see a copy with the cover, and your original photo is not changed. Look at each photo before you publish it. A cover over the eyes alone may not be enough to make a person unrecognisable. <a href="/docs/privacy-covers/">How privacy covers work</a>.',
      },
      {
        question: 'How do visitors see a warning before sensitive photos?',
        answer:
          'With Pro, turn on <strong>Cover sensitive photos</strong> under <strong>MBA Gallery → Patient privacy</strong>. Each photo is then blurred and has its own Show button. Or you choose a notice that covers the whole page until the visitor agrees. You can write the heading and the message yourself. <a href="/docs/consent-and-protection/">All settings of the notice</a>.',
      },
    ],
    demos: ['/pro-demos/body-map-embed/', '/pro-demos/card-extras/', '/pro-demos/sensitive-photos-notice/', '/pro-demos/doctor-portfolios/', '/pro-demos/window-comparison-desk/', '/pro-demos/automatic-watermarks/'],
  },
  {
    slug: 'dermatology',
    name: 'dermatology practices',
    example: 'melasma',
    title: 'Before and after gallery for dermatology practices',
    description:
      'Acne, scars, pigmentation and skin rejuvenation results in a before and after gallery for dermatology practices on WordPress, with zoom, a magnifier, case filters and a guided search.',
    lead: 'Skin results are about detail and time. Let visitors zoom into the skin, compare before and after with a linked magnifier, follow a treatment course stage by stage, and filter by recovery time.',
    wizard: { practice: 'Dermatology & skin', categories: ['Acne', 'Scars', 'Skin rejuvenation', 'Pigmentation'] },
    icons: ['Skin', 'Rejuvenation', 'Skin layers', 'Acne', 'Pigmentation', 'Scars', 'Lines and wrinkles', 'Mole and skin check', 'Veins', 'Excessive sweating', 'Laser', 'Microneedling', 'Serum', 'Skincare products'],
    areas: 'Face: whole face / skin, forehead, cheeks; body areas for treatments elsewhere, such as veins on the lower legs.',
    points: [
      { title: 'Zoom and a linked magnifier', text: 'Zoom into fine detail; the Comparison desk shows the same spot before and after.', tier: 'pro', docs: '/docs/comparison-and-labels/' },
      { title: 'Progress timeline', text: 'A dated photo after each session or stage, shown on a timeline under the photo.', tier: 'pro', docs: '/docs/case-windows/#progress-timeline' },
      { title: 'Case filters', text: 'Filter by gender, age range, recovery time, single or multiple sessions, or your own filters.', tier: 'pro', docs: '/docs/case-filters/' },
      { title: 'Help me choose', text: 'A short guided search with your own questions, for visitors who don’t know treatment names.', tier: 'pro', docs: '/docs/find-by-area-and-help-me-choose/' },
      { title: 'Skin icons', text: 'Acne, pigmentation, scars, lines and wrinkles, veins and more for your category buttons.', tier: 'pro', docs: '/docs/category-styles-and-icons/' },
      { title: 'Blurred photo background', text: 'Close-ups keep their shape: a soft, blurred copy fills the space instead of black bars.', tier: 'free', docs: '/docs/case-windows/' },
    ],
    demos: ['/pro-demos/case-viewer-zoom/', '/pro-demos/window-comparison-desk/', '/pro-demos/custom-case-filters/', '/pro-demos/someone-like-you/', '/pro-demos/search-and-sort/', '/free/plain-case-window/'],
  },
  {
    slug: 'hair-restoration',
    name: 'hair restoration clinics',
    example: 'crown-fue',
    title: 'Before and after gallery for hair restoration clinics',
    description:
      'Hair transplant and hairline results with dated progress photos: a before and after gallery for hair restoration clinics on WordPress, with a progress timeline in every case window and on any page.',
    lead: 'Hair restoration results grow over months. Add a dated photo for each stage — for example 6 weeks, 3 months and 1 year — and visitors step through them on a timeline, in the gallery and on your treatment pages.',
    wizard: { practice: 'Hair restoration', categories: ['Hair transplant', 'Hairline restoration', 'Non-surgical hair treatment'] },
    icons: ['Hair', 'Hair transplant', 'Beard', 'Comb', 'Scissors', 'PRP', 'Injection', 'Medication'],
    areas: 'Face: the scalp / hair area.',
    points: [
      { title: 'Progress timeline', text: 'Real, dated stage photos, never blended or invented — in every case window.', tier: 'pro', docs: '/docs/case-windows/#progress-timeline' },
      { title: 'Stages on treatment pages', text: 'Show one case with its stages under the photo on any page, with a block, an Elementor widget or a shortcode.', tier: 'pro', docs: '/docs/single-case-embed/' },
      { title: 'Progress badge', text: 'Cards of cases with recorded stages can show a Progress badge.', tier: 'pro', docs: '/docs/layouts/' },
      { title: 'Several angles per case', text: 'For example the hairline and the crown of one case, each a before/after pair.', tier: 'pro', docs: '/docs/creating-a-case/' },
      { title: 'Comparison slider and doctor cards', text: 'The free plugin’s case window, with the surgeon who treated the case.', tier: 'free', docs: '/docs/doctors/' },
      { title: 'Hair icons', text: 'Hair, hair transplant, beard and PRP icons for your category buttons.', tier: 'pro', docs: '/docs/category-styles-and-icons/' },
    ],
    demos: ['/pro-demos/progress-stages/', '/pro-demos/single-case-stages/', '/pro-demos/card-extras/', '/pro-demos/window-cinema/', '/pro-demos/doctors/', '/free/'],
  },
  {
    slug: 'med-spa',
    name: 'med spas',
    example: 'lip-filler',
    title: 'Before and after gallery for med spas and aesthetic clinics',
    description:
      'Injectables, laser, skin and body treatments in a before and after gallery for med spas on WordPress: treatment icons, a Spa style, a treatment hub and a guided search.',
    lead: 'A med spa offers many treatments. Let visitors start from a treatment, an area of the face or body, or a few questions — and give the gallery a calm look that fits your brand.',
    wizard: { practice: 'Med spa & aesthetics', categories: ['Injectables', 'Laser treatments', 'Skin treatments', 'Body treatments'] },
    icons: ['Injection', 'Microneedling', 'Laser', 'Energy device', 'Radiofrequency and ultrasound', 'Cooling and fat freezing', 'Serum', 'PRP', 'IV therapy', 'Weight-loss injections', 'Hormone therapy', 'Spa and massage', 'Lips', 'Lines and wrinkles'],
    areas: 'Face: forehead, eyes & brows, cheeks, lips, chin & jaw, neck, whole face / skin; body areas for body treatments.',
    points: [
      { title: 'Treatment hub', text: 'A large before/after picture for each treatment, then its cases.', tier: 'pro', docs: '/docs/ways-to-find-cases/' },
      { title: 'Icon pills', text: 'Each treatment as a button with its own icon and the number of cases.', tier: 'pro', docs: '/docs/category-styles-and-icons/' },
      { title: 'Treatment and wellness icons', text: 'Injection, laser, microneedling, IV therapy, hormone therapy, spa and more.', tier: 'pro', docs: '/docs/category-styles-and-icons/' },
      { title: 'Spa style', text: 'Sage and cream with soft, rounded cards. Or start from any ready-made look and take the colours from your website.', tier: 'pro', docs: '/docs/your-galleries/' },
      { title: 'Help me choose', text: 'A short guided search with your own questions and answers.', tier: 'pro', docs: '/docs/find-by-area-and-help-me-choose/' },
      { title: 'Hover-reveal cards', text: 'Each card wipes from the before photo to the after photo.', tier: 'free', docs: '/docs/layouts/' },
    ],
    demos: ['/pro-demos/treatment-hub/', '/pro-demos/icon-chips/', '/pro-demos/style-spa/', '/pro-demos/photo-pills/', '/pro-demos/treatment-index/', '/free/hover-reveal-cards/'],
  },
  {
    slug: 'weight-loss',
    name: 'weight loss clinics',
    example: 'medical-weight-loss',
    title: 'Before and after gallery for weight loss clinics',
    description:
      'Medical weight loss, bariatric surgery and body contouring results with dated progress photos: a before and after gallery for weight loss clinics on WordPress.',
    lead: 'Weight loss happens over months. Show each stage with a dated photo, let visitors find results by body area, compare two cases side by side, and keep body photos blurred until a visitor chooses to see them.',
    wizard: { practice: 'Weight loss', categories: ['Medical weight loss', 'Bariatric surgery', 'Body contouring'] },
    icons: ['Weight', 'Measuring tape', 'Body contouring', 'Tummy', 'Weight-loss injections', 'Medication', 'Cooling and fat freezing', 'Surgery'],
    areas: 'Body front and back: abdomen, waist / flanks, arms, hips, thighs, back, buttocks.',
    points: [
      { title: 'Progress timeline', text: 'A dated photo for each stage — month by month — on a timeline under the photo.', tier: 'pro', docs: '/docs/case-windows/#progress-timeline' },
      { title: 'Find by area', text: 'Visitors tap the abdomen, waist or thighs on the body map.', tier: 'pro', docs: '/docs/find-by-area-and-help-me-choose/' },
      { title: 'Compare two cases', text: 'Visitors tick two cases and see their photos and recorded details side by side.', tier: 'pro', docs: '/docs/compare-two-cases/' },
      { title: 'Photo-by-photo notice', text: 'Body photos stay blurred with their own Show button until the visitor chooses.', tier: 'pro', docs: '/docs/photo-protection/' },
      { title: 'Someone like you', text: 'Visitors choose their gender, age and concern, and the closest results come first.', tier: 'pro', docs: '/docs/ways-to-find-cases/#someone-like-you' },
      { title: 'Doctor cards', text: 'Name the doctor who treated each case.', tier: 'free', docs: '/docs/doctors/' },
    ],
    demos: ['/pro-demos/progress-stages/', '/pro-demos/find-by-area/', '/pro-demos/compare-two-cases/', '/pro-demos/sensitive-photos-notice/', '/pro-demos/someone-like-you/', '/pro-demos/body-map-embed/'],
  },
];
