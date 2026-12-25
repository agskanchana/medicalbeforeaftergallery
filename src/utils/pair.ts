// Before and after of a sample case as two pictures, with the words under them. Used by the server and by the body map.
import { photo, type DemoCase } from '../data/demo-cases';

export const pairHtml = (c: DemoCase, note = `After ${c.after}`, eager = false): string => {
  const img = (which: 'before' | 'after', word: string) =>
    `<img src="${photo(c.id, which)}" alt="${word}: ${c.title}" width="${c.wide ? 720 : 576}" height="${c.wide ? 540 : 720}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  return `<figure class="pair"><div>${img('before', 'Before')}${img('after', 'After')}</div><figcaption><span>Before</span><span>${note}</span></figcaption></figure>`;
};
