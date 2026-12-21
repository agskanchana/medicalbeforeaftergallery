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

> A WordPress plugin for before and after photo galleries in clinics: plastic surgery, dermatology, dental, hair restoration, med spa and weight loss practices. Free on WordPress.org; ${p.proGallery.name} is $${p.proGallery.annual}/year; ${p.proPhotoApp.name} (recommended) is $${p.proPhotoApp.monthly}/month or $${p.proPhotoApp.annual}/year. Free setup is included with the yearly plans, not the monthly one. Every Pro plan has a ${p.guaranteeDays}-day money-back guarantee. People who bought the $${p.legacyLifetimePrice} lifetime licence keep everything, including the Photo app.

Current versions: free ${site.freeVersion}, Pro ${site.proVersion}. Needs WordPress 5.0+ and PHP 7.4+ (HTTPS required for the Photo app). Rated ${site.wpOrg.rating} on WordPress.org (${site.wpOrg.ratingCount} reviews).

The free plugin: a comparison slider with Slider, Before and After views; hover-reveal and refined cards; a blurred photo background in the case window; doctor cards; four category styles (carousel, grid, buttons, drop-down) and a drag-and-drop category manager; image cropping; a brand colour; the [medbeafgallery] shortcode with per-gallery options. Up to 12 cases and 4 categories.

${p.proGallery.name} ($${p.proGallery.annual}/year): unlimited cases and categories; several photo pairs (angles) per case; a live map (face, body and smile beside the results, which change as visitors point); Someone like you (the closest results to the visitor’s gender, age and concern first); Flip wall, Expanding strips, Open row, Refined grid, Masonry, Spotlight, Procedure rows, Editorial, Angles, Uncropped and Collections layouts; six ways to compare photos (slider, after first, before first, click to switch, side by side, stacked); eight more category styles and 92 built-in category icons (or your own image); Cinema, Drawer, Comparison desk and Case story case windows, and Story mode on phones; a progress timeline with dated stage photos; the single-case embed [mba_case] with a scroll story, the category carousel [mba_category_carousel] and the body map [mba_body_map]; treatment hub, treatment index, concern first and doctor portfolios; compare two cases; Find by area and Help me choose; case filters, search, sort and shareable links; six design templates with a live preview; watermarks on copies of the photos and "Protect the originals"; a photo-by-photo sensitive-content notice; a setup wizard, ready-to-publish checks, and free setup with yearly plans.

${p.proPhotoApp.name} ($${p.proPhotoApp.monthly}/month or $${p.proPhotoApp.annual}/year): everything in ${p.proGallery.name} plus the guided Photo app (MBA Capture) for clinic phones and tablets (iPhone, iPad, Android). Runs on your own WordPress site over HTTPS as a web app you can add to the home screen — no app store needed. Shows a live guide for before shots and overlays the before photo’s alignment guide so after shots match in angle and distance, auto-aligns and crops to the exact before frame, checks lighting without editing it, uploads directly to your WordPress site as drafts (never to the camera roll), strips EXIF/location metadata, locks automatically when idle or backgrounded, queues photos offline, and lets admins pair or revoke devices in wp-admin.

Free setup with Pro (/setup/): included with the yearly Pro plans. Covers checking the plugin on the site (the clinic installs Pro itself), matching the gallery design to your website, setting up categories, adding up to 10 draft cases and one 30-minute call. Clinics never send passwords, licence keys or patient photos — temporary narrow access is granted inside the plugin via "Allow setup help" and expires automatically, while photos stay on the clinic’s own WordPress site.

If a plan ends (while Pro stays installed): cases, categories and settings are never deleted, and visitor-facing photo safety (watermarked copies, sensitive-content notice/cover, Protect the originals) stays active using saved settings. Pro layouts, embeds, admin tools, updates and the Photo app pause and the free 12-case / 4-category limits apply again until renewed. Queued photos on a paired phone remain on the device rather than being erased.

## Main pages

- [Home](${u('/')}): overview, Photo app, feature video, free vs Pro, reviews, pricing
- [Photo app](${u('/photo-app/')}): guided before & after photography app on clinic phones
- [Free setup](${u('/setup/')}): free setup included with yearly Pro plans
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
