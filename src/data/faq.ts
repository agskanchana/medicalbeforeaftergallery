// FAQ written from the readmes and the plugin code.
// Answers are plain text or inline HTML; rendered into an accordion and FAQPage JSON-LD.
import { site } from './site';

export interface FaqItem {
  question: string;
  answer: string;
}

const p = site.pricing;

export const faqItems: FaqItem[] = [
  {
    question: 'What’s the difference between the free plugin and Pro?',
    answer:
      `The free plugin gives you a working gallery: the comparison slider with Slider, Before and After views, side-by-side, hover-reveal or refined cards, doctor cards, four category styles, a category manager, image cropping and a brand colour, for up to 12 cases and 4 categories. ${p.proGallery.name} removes those limits. You can make <a href="/docs/your-galleries/">several galleries</a>, each with its own design from thirteen ready-made looks, and see your own cases change while you edit. It also adds the large body map, Someone like you, seven layouts, five more category styles with icons, three more case windows, progress timelines, single cases and carousels on other pages, filters and search, watermarks, privacy covers, consent records, and export and backup. ${p.proPhotoApp.name} adds the guided <a href="/photo-app/">Photo app</a> for clinic phones. The <a href="/features/#comparison">comparison table</a> lists everything.`,
  },
  {
    question: 'Do I need the free plugin to use Pro?',
    answer:
      'Yes. Pro is an add-on to the free “Medical Before After Gallery” plugin, which must be installed and active. Update both plugins together so all features stay in sync.',
  },
  {
    question: 'How much does Pro cost?',
    answer:
      `The free plugin is $0 on WordPress.org. <strong>${p.proGallery.name}</strong> is $${p.proGallery.annual}/year. <strong>${p.proPhotoApp.name}</strong> (recommended) is $${p.proPhotoApp.monthly}/month or $${p.proPhotoApp.annual}/year. Every Pro plan has a ${p.guaranteeDays}-day money-back guarantee. People who bought the $${p.legacyLifetimePrice} lifetime licence keep everything, including the Photo app and updates.`,
  },
  {
    question: 'How do I cancel, and what happens when a plan ends?',
    answer:
      'You can cancel auto-renewal at any time from your Freemius customer portal (linked in your purchase email) or from <strong>MBA Gallery → Help &amp; account</strong> inside WordPress, and your plan stays active until the end of the paid period. If a plan ends and Pro stays installed, <strong>nothing is deleted and patient photo protection stays on</strong>: visitors keep seeing the watermarked copies, privacy covers and the notice for sensitive photos stay on, “Block original files” stays on, and a case whose consent has ended or was withdrawn stays off the website. Pro looks, blocks and widgets, admin tools, updates and the Photo app stop, and the free plugin’s 12-case / 4-category limits apply again until you renew (your extra cases stay saved in WordPress). Photos waiting to upload on a paired phone stay on the phone and are not erased.',
  },
  {
    question: 'Can I see it working before I install anything?',
    answer:
      'Yes. The <a href="/demo/">live demos</a> show the main Pro and free features on their own pages with the same sample cases: you can filter, open cases, drag the slider and step through progress stages.',
  },
  {
    question: 'Can I have more than one gallery?',
    answer:
      'Yes, with Pro. Under <strong>MBA Gallery → Galleries</strong> you add as many as you like, each with its own name, look, filters and case window. All of them show the same cases and categories, so you enter a case only once. Put each one on its own page. The free plugin has one gallery. <a href="/docs/your-galleries/">How galleries work</a>.',
  },
  {
    question: 'I updated Pro and a style I used is gone. What happened?',
    answer:
      'Pro 1.7.0 has fewer styles, and each of them can be changed further. Your gallery keeps working: a style that is gone shows as the closest one of today, and your cases, categories and shortcodes stay as they are. The <a href="/docs/styles-that-are-gone/">table of old and new styles</a> shows what took the place of each.',
  },
  {
    question: 'Will watermarks change my original photos?',
    answer:
      'No. Pro saves watermarked copies (also at thumbnail and card sizes) and shows only those; your originals stay as they are. When you change the watermark settings, the copies are brought up to date in the background, and each photo keeps its current watermark until the new one is ready. With the optional “Block original files” setting, visitors can only open the watermarked copies.',
  },
  {
    question: 'Can I hide a patient’s eyes or face?',
    answer:
      'Yes, with Pro. Under each photo of a case, choose “Cover for privacy”. Pro can suggest a cover for the eyes or for the whole face, or you draw an area yourself, for example over a tattoo or a name badge. The face is found in your own browser and nothing is uploaded for it. Visitors see a copy with the cover; the original photo is not changed. Always look at the result yourself before you publish. <a href="/docs/privacy-covers/">More about privacy covers</a>.',
  },
  {
    question: 'Can I record what the patient agreed to?',
    answer:
      'Yes, with Pro. Each case has a “Patient consent” box: signed consent on file, the date, what it covers (website gallery, social media, advertising, teaching), an optional end date and the signed form. A new case can be published only with consent for the website gallery on file. With “Consent withdrawn” the case leaves the website at once. It is a record for your team; it does not replace your own consent form or legal advice. <a href="/docs/patient-consent/">More about patient consent</a>.',
  },
  {
    question: 'How does the sensitive-content notice work?',
    answer:
      'Pro offers two styles. Photo by photo blurs each case photo with its own Show button and adds one “Show all photos” line above the gallery, so the rest of the page stays readable. Whole page covers the gallery with a notice until the visitor agrees. You write the wording and choose for how many days the answer is remembered; changing the wording asks every visitor again. The photos still download in the background (blurred), so this is a courtesy to visitors, not access control.',
  },
  {
    question: 'Does it make my site HIPAA compliant?',
    answer:
      'No plugin can do that on its own. The plugin keeps patient photos on your own server (no photos or visitor data are sent to third parties) and gives you tools such as watermarks, privacy covers, consent records and the notice for sensitive photos. You remain responsible for patient consent and for following the privacy rules that apply to your practice.',
  },
  {
    question: 'Can visitors see results over time, not only before and after?',
    answer:
      'With Pro, add a photo and a date for each stage of a case (for example 6 weeks, 3 months, 1 year). Visitors step through the stages on a timeline in the case window and in a single case on any page. The photos are the ones you took: nothing is blended or invented.',
  },
  {
    question: 'Can I put a single case on a treatment page?',
    answer:
      'Yes, with Pro. In the block editor add the block “Before &amp; After Case”, in Elementor the widget with the same name, and choose the case. Everywhere else use the shortcode: <strong>Cases</strong> has a “Copy shortcode” link under each published case. The case fits the column it sits in, or you choose side by side, stacked, compact, or only the photos.',
  },
  {
    question: 'Can I show more than one gallery on a page?',
    answer:
      'Use one gallery per page. If a page has two, the second shows a note that only your editors see. Next to the gallery you can add single cases, category carousels and the body map; each works on its own.',
  },
  {
    question: 'Does it work with my theme and page builder?',
    answer:
      'Yes. The block editor (WordPress 6.3 or newer) has blocks and Elementor (3.5 or newer) has widgets, and both show the gallery while you edit. In the classic editor, Divi, WPBakery and other builders you use the shortcode. Pro’s cards ignore your theme’s button rules so they look the same everywhere. To make them fit your website, use “Match my website” under Shared settings: it takes the colours, fonts and corners from one of your pages.',
  },
  {
    question: 'Are there server requirements?',
    answer:
      'WordPress 5.0 or newer and PHP 7.4 or newer. Cropping and watermarks need the GD or Imagick image library, which most hosts include; the plugin tells you which one it found. “Block original files” blocks the original files on Apache and LiteSpeed; on nginx or IIS the media API, attachment pages and image tags are still covered, but the files stay reachable by their exact address. The Photo app requires HTTPS on your WordPress site.',
  },
  {
    question: 'Which practices is it for?',
    answer:
      'Any practice that shows before and after results: plastic surgery, dermatology, cosmetic dentistry, medical spas, weight loss, hair restoration and other aesthetic or medical clinics.',
  },
  {
    question: 'What happens to my cases if I deactivate Pro or delete the plugin?',
    answer:
      'Your cases, categories and settings stay. If you deactivate Pro, the gallery goes back to the free plugin’s features and limits (12 cases and 4 categories) — note that deactivating Pro also turns off its watermarks and its notice for sensitive photos, while leaving Pro active after a plan ends keeps them on. Deleting the free plugin keeps your cases too, unless you first tick “Also delete all cases, categories and doctors when this plugin is deleted”. With Pro you can also download everything first: <a href="/docs/export-and-backup/">export and backup</a>.',
  },
];
