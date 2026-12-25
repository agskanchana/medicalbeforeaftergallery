// /llms.txt — a short plain-text summary of the plugin for AI search tools, with links to the
// docs, the demos and the WordPress.org page. Built from the site data, so versions, prices,
// the rating and the doc list stay current.
import { getDocsFlat } from '../utils/docs';
import { site } from '../data/site';
import { specialties } from '../data/specialties';
import { liveDemos } from '../utils/demos';

export async function GET() {
  const docs = await getDocsFlat();
  const u = (path: string) => new URL(path, site.url).href;
  const p = site.pricing;

  const text = `# ${site.legalName} (${site.name})

> A WordPress plugin for before and after photo galleries in clinics: plastic surgery, dermatology, dental, hair restoration, med spa and weight loss practices. Free on WordPress.org; ${p.proGallery.name} is $${p.proGallery.annual}/year; ${p.proPhotoApp.name} (recommended) is $${p.proPhotoApp.monthly}/month or $${p.proPhotoApp.annual}/year. Every Pro plan has a ${p.guaranteeDays}-day money-back guarantee. People who bought the $${p.legacyLifetimePrice} lifetime licence keep everything, including the Photo app.

Current versions: free ${site.freeVersion}, Pro ${site.proVersion}. Needs WordPress 5.0+ and PHP 7.4+ (HTTPS required for the Photo app). Rated ${site.wpOrg.rating} on WordPress.org (${site.wpOrg.ratingCount} reviews).

The free plugin: a comparison slider with Slider, Before and After views; hover-reveal and refined cards; a blurred photo background in the case window; doctor cards; four category styles (carousel, grid, buttons, drop-down) and a drag-and-drop category manager; image cropping; a brand colour; a block and an Elementor widget "Before & After Gallery", and the [medbeafgallery] shortcode. One gallery. Up to 12 cases and 4 categories.

${p.proGallery.name} ($${p.proGallery.annual}/year): unlimited cases and categories, and as many galleries as you like, each with its own design. A gallery starts from one of thirteen ready-made looks (Large body map, Body map with cases, Someone like you, Flip wall, Open row, Treatment list, Our doctors, Clean grid, Cards, Masonry, Large pairs, Rows by treatment, One per row) and is changed in an editor with a live preview for computer, tablet and phone. Shared settings (main colour, fonts, corners, booking button, "Match my website") hold for all galleries. Visitors can start with the cases, a large body map, a body map beside the cases, Someone like you (the closest results to the visitor's gender, age and concern first), a treatment hub, a treatment list or the doctors. Seven layouts (Clean grid, Cards, Masonry, Rows by treatment, One per row, Flip wall, Open row); six ways to compare photos (after then before, before then after, slider, switch, side by side, stacked); nine category bars and 92 built-in category icons (or your own image); four case windows (Standard, Full screen, Comparison desk, Case story); a progress timeline with dated stage photos; several photo pairs per case; blocks, Elementor widgets and shortcodes for a gallery, a single case [mba_case] and a category carousel [mba_category_carousel]; the body map [mba_body_map]; compare two cases; Find by area and Help me choose; case filters, search, sort and shareable links; watermarks on copies of the photos and "Block original files"; privacy covers for eyes, faces or any area (a bar or a blur on a copy, the original is not changed); a patient consent record per case (a new case is published only with consent for the website gallery on file, with end dates and "Consent withdrawn"); a notice for sensitive photos; export and backup as ZIP files, and import; the list "After photos to take" with every case that has a before photo but no after photo yet; a setup wizard and ready-to-publish checks.

${p.proPhotoApp.name} ($${p.proPhotoApp.monthly}/month or $${p.proPhotoApp.annual}/year): everything in ${p.proGallery.name} plus the guided Photo app (MBA Capture) for clinic phones and tablets (iPhone, iPad, Android). Runs on your own WordPress site over HTTPS as a web app you can add to the home screen — no app store needed. Shows a live guide for before shots and overlays the before photo’s alignment guide so after shots match in angle and distance, auto-aligns and crops to the exact before frame, checks lighting without editing it, uploads directly to your WordPress site as drafts (never to the camera roll), strips EXIF/location metadata, locks automatically when idle or in the background, queues photos offline, and lets administrators connect and remove devices in WordPress.

If a plan ends (while Pro stays installed): cases, categories and settings are never deleted, and visitor-facing photo safety (watermarked copies, privacy covers, the notice for sensitive photos, Block original files) stays active using saved settings. Pro looks, blocks and widgets, admin tools, updates and the Photo app pause and the free 12-case / 4-category limits apply again until renewed. Queued photos on a paired phone remain on the device rather than being erased.

Pro 1.7.0 has fewer styles than 1.6.0. Galleries that used a style that is gone keep working and show the closest one of today: ${u('/docs/styles-that-are-gone/')}

## Main pages

- [Home](${u('/')}): overview, Photo app, feature video, free vs Pro, reviews, pricing
- [Photo app](${u('/photo-app/')}): guided before & after photography app on clinic phones
- [Features](${u('/features/')}): every feature, marked Free or Pro
- [Live demos](${u('/demo/')}): ${liveDemos.length} working demo pages, one per feature
- [Pricing](${u('/pricing/')})
- [FAQ](${u('/faq/')})

## Docs

${docs.map((d) => `- [${d.data.title}](${u(`/docs/${d.id}/`)})${d.data.description ? `: ${d.data.description}` : ''}`).join('\n')}

## For each kind of practice

${specialties.map((s) => `- [${s.title}](${u(`/for/${s.slug}/`)})`).join('\n')}

## Elsewhere

- [WordPress.org plugin page](${site.wpOrgUrl})
- [WordPress.org reviews](${site.wpOrgReviewsUrl})
- [Live demos](${u('/demo/')})
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
