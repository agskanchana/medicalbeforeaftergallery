// FAQ written from the readmes and the plugin code.
// Answers are plain text or inline HTML; rendered into an accordion and FAQPage JSON-LD.
import { site, proPriceText, severalPriceText } from './site';

export interface FaqItem {
  question: string;
  answer: string;
}

const p = site.pricing;

export const faqGroups: { heading: string; items: FaqItem[] }[] = [
  {
    heading: 'Free, Pro and price',
    items: [
      {
        question: 'What’s the difference between the free plugin and Pro?',
        answer:
          `The free plugin gives you a working gallery: the comparison slider with Slider, Before and After views, side-by-side, hover-reveal or refined cards, doctor cards, four category styles, a category manager, image cropping and a brand colour, for up to 12 cases and 4 categories. ${p.pro.product} removes those limits. You can make <a href="/docs/your-galleries/">several galleries</a>, each with its own design from fourteen ready-made looks, and see your own cases change while you edit. It also adds the large body map, a map for dentists, Someone like you, seven layouts, five more category styles with icons, three more case windows, progress timelines, single cases and carousels on other pages, filters and search, watermarks, privacy covers, consent records, and export and backup. The guided <a href="/photo-app/">Photo app</a> for clinic phones is part of Pro. The <a href="/pricing/#compare">comparison table</a> lists everything.`,
      },
      {
        question: 'Do I need the free plugin to use Pro?',
        answer:
          'Yes. Pro is an add-on to the free “Medical Before After Gallery” plugin, which must be installed and active. When you update, update both.',
      },
      {
        question: 'How much does Pro cost?',
        answer:
          `The free plugin is $0 on WordPress.org. ${p.pro.product} has one plan, <strong>${p.pro.name}</strong>: ${proPriceText}. Every feature and the Photo app are included, with a ${p.guaranteeDays}-day money-back guarantee. People who bought the $${p.legacyLifetimePrice} lifetime licence keep everything, including the Photo app and updates.`,
      },
      {
        question: 'Monthly or yearly: which should I take?',
        answer:
          `Both have exactly the same features, and both include the Photo app. Monthly is $${p.pro.monthly} a month. Yearly is $${p.pro.annual} a year, the price of ten months, so two are free. Take monthly if you want to try Pro for a while, yearly if you know that you will keep it. You can cancel either at any time, and the ${p.guaranteeDays}-day money-back guarantee holds for both.`,
      },
      {
        question: 'Is the price for one website or for several?',
        answer:
          `${proPriceText} is for one website. On that website you can have as many galleries, cases, staff accounts and phones as you like. For agencies, and for practices with several websites, one licence covers more: ${severalPriceText}. All of them have the same features. See <a href="/pricing/#several-websites">prices for several websites</a>.`,
      },
      {
        question: 'How do I cancel, and what happens when my plan ends?',
        answer:
          'You can cancel auto-renewal at any time from your Freemius customer portal (linked in your purchase email) or from <strong>MBA Gallery → Help &amp; account</strong> inside WordPress, and your plan stays active until the end of the paid period. If a plan ends and Pro stays installed, <strong>nothing is deleted and patient photo protection stays on</strong>: visitors keep seeing the watermarked copies, privacy covers and the notice for sensitive photos stay on, “Block original files” stays on, and a case whose consent has ended or was withdrawn stays off the website. Pro looks, blocks and widgets, admin tools, updates and the Photo app stop, and the free plugin’s 12-case / 4-category limits apply again until you renew (your extra cases stay saved in WordPress). Photos waiting to upload on a paired phone stay on the phone and are not erased.',
      },
      {
        question: 'Can I see it working before I install anything?',
        answer:
          'Yes. The <a href="/demo/">live demos</a> show the main Pro and free features on their own pages with the same sample cases: you can filter, open cases, drag the slider and step through progress stages.',
      },
    ],
  },
  {
    heading: 'Photo app',
    items: [
      {
        question: 'Which phones does the Photo app run on?',
        answer:
          'iPhone, iPad, Android phones and Android tablets. It runs in the browser of the phone: Safari on Apple devices, Chrome on Android. Keep the phone up to date. A phone with a second lens (2x) helps, because you can stand further away, but it is not needed. Your website must have an address that starts with https://.',
      },
      {
        question: 'Do I have to download the app from an app store?',
        answer:
          'No. The app comes from your own website. You scan a code in WordPress with the phone and add the app to the Home Screen; the app shows you how. After that it opens like any other app. <a href="/docs/photo-app/">How to connect a phone</a>.',
      },
      {
        question: 'Does the Photo app work without internet?',
        answer:
          'In part. Photos you have taken wait in the app and are sent when the connection is back. You need a connection to make a new case, to start an after photo for a before photo that is on your website, and to publish. <a href="/docs/photo-app-offline/">What works without internet</a>.',
      },
      {
        question: 'Can I use before photos I already have?',
        answer:
          'Yes. In the app, choose “Use an existing photo” and pick a photo from the phone, or open a case that is already on your website. The app then lines up the new after photo with the old before photo. It works best when the old photo is sharp and was not taken from very close. <a href="/docs/photo-app-existing-photo/">How it works</a>.',
      },
    ],
  },
  {
    heading: 'Photos and privacy',
    items: [
      {
        question: 'Where are the photos stored?',
        answer:
          'On your own website, in the Media Library of WordPress. We do not get them, and the plugin sends them to no other company. The Photo app sends its photos straight to your website. It never saves them in the phone’s photo gallery, and it deletes them from the app when your website has confirmed that they arrived.',
      },
      {
        question: 'Who can see the photos?',
        answer:
          'Visitors see the photos of published cases, and nothing of a draft in the gallery. Your staff see photos according to their role in WordPress. A person with the role “Gallery photographer” sees only their own cases and the cases you give them. Like every file on a website, a photo can be opened by somebody who knows its exact address. With Pro, “Block original files” closes the original photos to visitors, and they get only the copies with your watermark. <a href="/blog/who-can-see-patient-photos/">More about who sees what</a>.',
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
        question: 'Will watermarks change my original photos?',
        answer:
          'No. Pro saves watermarked copies (also at thumbnail and card sizes) and shows only those; your originals stay as they are. When you change the watermark settings, the copies are brought up to date in the background, and each photo keeps its current watermark until the new one is ready. With the optional “Block original files” setting, visitors can only open the watermarked copies.',
      },
      {
        question: 'How does the sensitive-content notice work?',
        answer:
          'Pro offers two styles. Photo by photo blurs each case photo with its own Show button and adds one “Show all photos” line above the gallery, so the rest of the page stays readable. Whole page covers the gallery with a notice until the visitor agrees. You write the wording and choose for how many days the answer is remembered; changing the wording asks every visitor again. The photos still download in the background (blurred), so this is a courtesy to visitors, not access control.',
      },
      {
        question: 'Does it make my site HIPAA compliant?',
        answer:
          'No plugin can do that on its own. The plugin keeps patient photos on your own server (it sends no photos to other companies) and gives you tools such as watermarks, privacy covers, consent records and the notice for sensitive photos. You remain responsible for patient consent and for following the privacy rules that apply to your practice. <a href="/blog/dental-hipaa-compliance/">What the HIPAA rules say about photos</a>.',
      },
    ],
  },
  {
    heading: 'Your gallery',
    items: [
      {
        question: 'Can I have more than one gallery?',
        answer:
          'Yes, with Pro. Under <strong>MBA Gallery → Galleries</strong> you add as many as you like, each with its own name, look, filters and case window. All of them show the same cases and categories, so you enter a case only once. Put each one on its own page. The free plugin has one gallery. <a href="/docs/your-galleries/">How galleries work</a>.',
      },
      {
        question: 'Can I show more than one gallery on a page?',
        answer:
          'Use one gallery per page. If a page has two, the second shows a note that only your editors see. Next to the gallery you can add single cases, category carousels and the body map; each works on its own.',
      },
      {
        question: 'Can I put a single case on a treatment page?',
        answer:
          'Yes, with Pro. In the block editor add the block “Before &amp; After Case”, in Elementor the widget with the same name, and choose the case. Everywhere else use the shortcode: <strong>Cases</strong> has a “Copy shortcode” link under each published case. The case fits the column it sits in, or you choose side by side, stacked, compact, or only the photos.',
      },
      {
        question: 'Can visitors see results over time, not only before and after?',
        answer:
          'With Pro, add a photo and a date for each stage of a case (for example 6 weeks, 3 months, 1 year). Visitors step through the stages on a timeline in the case window and in a single case on any page. The photos are the ones you took: nothing is blended or invented.',
      },
      {
        question: 'Does it work with Elementor, Divi and WPBakery?',
        answer:
          'Yes, in two ways. Elementor (3.5 or newer) has its own widgets, and you see the gallery while you edit. The WordPress block editor (WordPress 6.3 or newer) has blocks that do the same. In Divi, WPBakery, the classic editor and other builders you paste a shortcode into a text or shortcode module; there you see the gallery on the page itself, not in the builder. <a href="/docs/embedding-the-gallery/">Put the gallery on a page</a>.',
      },
      {
        question: 'Will it fit the look of my website?',
        answer:
          'The free plugin has one main colour that you choose. With Pro, “Match my website” takes the colours, fonts and corners from one of your pages, and you can change them for all galleries or for one. Pro’s cards do not follow your theme’s button rules, so they look the same in every theme.',
      },
      {
        question: 'Does it slow down my website?',
        answer:
          'Its scripts and styles load only on pages that show a gallery, a case or a body map. The cards show a small version of each photo, and the large one loads when it is needed.',
      },
      {
        question: 'I updated Pro and a style I used is gone. What happened?',
        answer:
          'Pro 1.7.0 has fewer styles, and each of them can be changed further. Your gallery keeps working: a style that is gone shows as the closest one of today, and your cases, categories and shortcodes stay as they are. The <a href="/docs/styles-that-are-gone/">table of old and new styles</a> shows what took the place of each.',
      },
    ],
  },
  {
    heading: 'Technical and everything else',
    items: [
      {
        question: 'Are there server requirements?',
        answer:
          'WordPress 5.0 or newer and PHP 7.4 or newer. Cropping and watermarks need the GD or Imagick image library, which most hosts include; the plugin tells you which one it found. “Block original files” blocks the original files on Apache and LiteSpeed; on nginx or IIS the media API, attachment pages and image tags are still covered, but the files stay reachable by their exact address. The Photo app requires HTTPS on your WordPress site.',
      },
      {
        question: 'Can I take my cases with me, or make a backup?',
        answer:
          'With Pro, yes. Export &amp; backup puts your cases, photos, consent records and galleries into ZIP files, and you can import them on this or another website. Keep these files as safely as patient files. <a href="/docs/export-and-backup/">Export and backup</a>.',
      },
      {
        question: 'What happens to my cases if I deactivate Pro or delete the plugin?',
        answer:
          'Your cases, categories and settings stay. If you deactivate Pro, the gallery goes back to the free plugin’s features and limits (12 cases and 4 categories) — note that deactivating Pro also turns off its watermarks and its notice for sensitive photos, while leaving Pro active after your plan ends keeps them on. Deleting the free plugin keeps your cases too, unless you first tick “Also delete all cases, categories and doctors when this plugin is deleted”. With Pro you can also download everything first: <a href="/docs/export-and-backup/">export and backup</a>.',
      },
      {
        question: 'Which practices is it for?',
        answer:
          'Any practice that shows before and after results: plastic surgery, dermatology, dentistry, medical spas, weight loss, hair restoration and other aesthetic or medical clinics.',
      },
      {
        question: 'Is it good for dentists?',
        answer:
          'Yes. The free plugin shows your before and after photos with the comparison slider. Pro has a look made for dental practices, the Dental map: patients tap on implants, root canals, crowns, fillings, gums or aligners and see your cases for them. X-rays can be the before and after pictures of a case, and the Photo app has a photo set for smiles. <a href="/for/dental/">For dental practices</a>.',
      },
      {
        question: 'Something is missing. How do I ask for a feature?',
        answer:
          'Use the short form <a href="/request-a-feature/">Request a feature</a>. We read every wish, but we do not promise to build it.',
      },
      {
        question: 'Where do I get help?',
        answer:
          'For the free plugin, in the <a href="https://wordpress.org/support/plugin/medical-before-after-gallery/">support forum on WordPress.org</a>. For Pro, a payment or a question before you buy, write to us through the <a href="/contact/">contact page</a>. Please never send patient photos.',
      },
    ],
  },
];

export const faqItems: FaqItem[] = faqGroups.flatMap((g) => g.items);

/** The short answers on the home page. */
export const homeFaqItems: FaqItem[] = [
  {
    question: 'Does it work with my website?',
    answer: 'Yes, if it runs on WordPress: with the WordPress editor, with Elementor, and with a shortcode in every other builder.',
  },
  {
    question: 'Can I have more than one gallery?',
    answer: 'Yes, with Pro. For example one for the home page and one for your smile page, each with its own look.',
  },
  {
    question: 'Can I use photos I already have?',
    answer: 'Yes. If the two photos do not match, the line-up tool in Pro helps.',
  },
  {
    question: 'Where are the photos stored?',
    answer: 'On your own website, in the Media Library of WordPress. We do not get them, and the plugin sends them to no other company.',
  },
  {
    question: 'What if I stop paying?',
    answer: 'Nothing is deleted. While Pro stays installed, watermarks and privacy covers stay on. The limits of the free plugin apply again.',
  },
];

/** The questions on the Pricing page. */
export const pricingFaqItems: FaqItem[] = [
  {
    question: 'Do I need the free plugin for Pro?',
    answer: 'Yes. Pro is an add-on to the free plugin, and both must be installed. Your cases stay where they are when you add Pro.',
  },
  {
    question: 'Is the price for one website?',
    answer: `${proPriceText} is for one website, with as many galleries, cases, staff accounts and phones as you like. For agencies and practices with several websites there are <a href="#several-websites">prices for ${p.several.map((s) => s.sites).join(' and ')} websites</a>.`,
  },
  {
    question: 'Monthly or yearly: which should I take?',
    answer: `Both have the same features, and both include the Photo app. A year costs as much as ten months, so ${p.pro.annualNote.replace('months free', 'months are free')}. You can cancel either at any time.`,
  },
  {
    question: 'Does the Photo app cost extra?',
    answer: 'No. <a href="/photo-app/">MBA Capture</a> is part of Pro, for the phones and tablets of your clinic.',
  },
  {
    question: `I bought Pro for $${p.legacyLifetimePrice}. What changes for me?`,
    answer: 'Nothing. You keep everything, including the Photo app and updates.',
  },
  {
    question: 'What if it is not right for us?',
    answer: `<a href="/contact/">Contact us</a> within ${p.guaranteeDays} days of the purchase for a full refund.`,
  },
];

/** An answer without HTML, for structured data. */
export const plainAnswer = (html: string): string =>
  html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
