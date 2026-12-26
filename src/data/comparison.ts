// Free or Pro (the one paid plan, the Photo app included): the whole list for /pricing/, a short one for /features/.
// true and false read "Yes" and "No"; words and numbers stand as they are.

export type Value = boolean | string;
/** What it is, in the free plugin, in Pro. */
export type ComparisonRow = [name: string, free: Value, pro: Value];

export const comparisonGroups: { name: string; rows: ComparisonRow[] }[] = [
  {
    name: 'Your cases',
    rows: [
      ['Cases', 'Up to 12', 'Unlimited'],
      ['Categories', 'Up to 4', 'Unlimited'],
      ['Photo pairs in one case', 'One', 'Several'],
      ['Doctors and doctor cards', true, true],
      ['Guided case editor and Cases screen', true, true],
      ['Photo cropping', true, true],
      ['Category manager: drag categories into order', true, true],
      ['Progress photos with dates', false, true],
      ['Notes on the photo: what to notice', false, true],
    ],
  },
  {
    name: 'How it looks',
    rows: [
      ['Galleries, each with its own design', '1', 'Unlimited'],
      ['Ready-made looks, with a live preview of your own cases', false, '14'],
      ['Comparison line, with Slider, Before and After views', true, true],
      ['Cards that show the other photo under the pointer', true, true],
      ['Portrait cards without boxes', true, true],
      ['Masonry, Rows by treatment, One per row, Flip wall and Open row', false, true],
      ['Ways to compare on a card', '2', '6'],
      ['Category styles', '4', '9'],
      ['Category icons from the library, or your own image', false, true],
      ['Blurred photo background in the case window', true, true],
      ['Full screen, Comparison desk and Case story windows', false, true],
      ['Your colour', true, true],
      ['Shared colours, fonts and corners, five styles, dark mode', false, true],
      ['Block, Elementor widget or shortcode', true, true],
      ['Single cases, scroll stories and carousels on other pages', false, true],
    ],
  },
  {
    name: 'How patients find their result',
    rows: [
      ['Body map: large, beside the cases, or on any page', false, true],
      ['Dental map for dentists: teeth, roots, gums and jaw', false, true],
      ['Someone like you: the closest results first', false, true],
      ['Start with your treatments or your doctors', false, true],
      ['Find by area and Help me choose', false, true],
      ['Filters, search, sort and links to share', false, true],
      ['Compare two cases', false, true],
      ['Booking button in the case window', false, true],
    ],
  },
  {
    name: 'Protection and order',
    rows: [
      ['Patient consent recorded for each case', false, true],
      ['Privacy covers for eyes, faces and other areas', false, true],
      ['Watermarks on copies, originals protected', false, true],
      ['Notice for sensitive photos, one by one or for the page', false, true],
      ['Setup wizard and checks before you publish', false, true],
      ['List of after photos to take', false, true],
      ['Export and backup of cases, photos and consent records', false, true],
    ],
  },
  {
    name: 'Photo app and help',
    rows: [
      ['MBA Capture for clinic phones and tablets', false, true],
      ['Guide that matches the after photo to the before photo', false, true],
      ['Photos wait in the app when there is no connection', false, true],
      ['Own role for photographers, phones managed in WordPress', false, true],
      ['Plugin updates', true, 'Yes, while active'],
      ['Email support', false, 'Yes, while active'],
    ],
  },
];

export const comparisonShort: ComparisonRow[] = [
  ['Cases', 'Up to 12', 'Unlimited'],
  ['Categories', 'Up to 4', 'Unlimited'],
  ['Comparison line', true, true],
  ['Doctor cards', true, true],
  ['Photo cropping', true, true],
  ['Ready-made looks', false, '14'],
  ['Body map, Dental map and Someone like you', false, true],
  ['Filters and search', false, true],
  ['Progress photos with dates', false, true],
  ['Consent, privacy covers, watermarks', false, true],
  ['Booking button', false, true],
  ['Export and backup', false, true],
  ['MBA Capture for clinic phones', false, true],
  ['Email support', false, true],
];
