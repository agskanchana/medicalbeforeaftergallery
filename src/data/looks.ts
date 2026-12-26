// The ready-made looks of Pro 1.7.0 that the working gallery can draw: names, sentences and settings as in the plugin.
// Thirteen of the fourteen: the Dental map needs dental sample cases and stands on the page for dentists (/for/dental/).
// (includes/pro-gallery-looks.php). The working gallery on Home and Features draws them (src/scripts/gallery.ts).

export interface Look {
  id: string;
  name: string;
  kind: 'Special' | 'Simple';
  text: string;
  /** What the gallery starts with. */
  structure: 'gallery' | 'map-large' | 'map' | 'match' | 'index' | 'doctors';
  layout: 'refined' | 'classic' | 'masonry' | 'rows' | 'editorial' | 'wall' | 'openrow';
  compare: 'after' | 'reveal' | 'split' | 'toggle' | 'slider';
  bar: 'photos' | 'icons' | 'dropdown' | 'carousel' | 'buttons' | 'tabs' | 'search';
  /** Automatic in the plugin: beside the cases where there is room, otherwise a button. */
  filters: 'side' | 'button';
  window: 'default' | 'cinema' | 'desk' | 'story';
  columns: 2 | 3 | 4;
}

const base = {
  structure: 'gallery',
  layout: 'refined',
  compare: 'after',
  bar: 'photos',
  filters: 'button',
  window: 'default',
  columns: 3,
} satisfies Partial<Look>;

const look = (id: string, name: string, kind: Look['kind'], text: string, settings: Partial<Look> = {}): Look => ({
  ...base,
  id,
  name,
  kind,
  text,
  ...settings,
});

export const looks: Look[] = [
  look('map-large', 'Large body map', 'Special', 'Names around the figure, the chosen area lights up, results beside it.', { structure: 'map-large' }),
  look('map', 'Body map with cases', 'Special', 'The map stays beside the cases, which change with every area.', { structure: 'map' }),
  look('match', 'Someone like you', 'Special', 'Visitors say who they are; people closest to them come first.', { structure: 'match', compare: 'toggle' }),
  look('wall', 'Flip wall', 'Special', 'One switch turns the whole wall from before to after.', { layout: 'wall', bar: 'icons', window: 'cinema' }),
  look('open', 'Open row', 'Special', 'A dense wall of photos; a case opens in place.', { layout: 'openrow', bar: 'dropdown', window: 'desk' }),
  look('index', 'Treatment list', 'Special', 'Large treatment names; pointing at one shows its result.', { structure: 'index' }),
  look('doctors', 'Our doctors', 'Special', 'Each doctor with their own results.', { structure: 'doctors', columns: 4 }),
  look('clean', 'Clean grid', 'Simple', 'Portrait photos without boxes, one quiet line under each.', { filters: 'side' }),
  look('cards', 'Cards', 'Simple', 'Before and after next to each other on a card, with the title below.', { layout: 'classic', compare: 'split', bar: 'carousel', filters: 'side' }),
  look('masonry', 'Masonry', 'Simple', 'Framed cards; every photo keeps its own height.', { layout: 'masonry', compare: 'reveal', bar: 'buttons' }),
  look('pairs', 'Large pairs', 'Simple', 'Two wide before and after pairs per row.', { layout: 'classic', compare: 'split', bar: 'tabs', columns: 2 }),
  look('rows', 'Rows by treatment', 'Simple', 'One row per treatment that scrolls sideways.', { layout: 'rows', bar: 'search' }),
  look('story', 'One per row', 'Simple', 'Large photos with room for the story of each case.', { layout: 'editorial', compare: 'slider', bar: 'tabs', window: 'story' }),
];

export const lookById = (id: string): Look => {
  const found = looks.find((l) => l.id === id);
  if (!found) throw new Error(`No look "${id}" in src/data/looks.ts`);
  return found;
};
