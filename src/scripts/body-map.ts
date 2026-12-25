// The body map on Home: the visitor points at an area, its results appear beside it.
// Figures as in the plugin: Face, Body (front, with a button for the back) and Smile.
import { caseById, figures } from '../data/demo-cases';
import { pairHtml } from '../utils/pair';

const name = (id: string) => (id.startsWith('body') ? 'Body' : figures[id].name);

/** One figure with its names; on wide screens each name has a line to its area. */
export function drawMap(figure: string, area: string): string {
  const f = figures[figure];
  const [W, H] = [1000, 740];
  const k = Math.min(H / f.height, (figure === 'smile' ? 470 : 520) / f.width);
  const [w, h] = [f.width * k, f.height * k];
  const [x0, y0] = [(W - w) / 2, figure === 'smile' ? (H - h) / 2 : H - h];
  const on = (id: string) => (id === area ? ' on' : '');
  let lines = '';
  let names = '';
  for (const side of ['l', 'r'] as const) {
    let y = 30;
    const end = side === 'l' ? 214 : 786;
    f.areas
      .filter((a) => a.side === side)
      .sort((a, b) => a.y - b.y)
      .forEach((a) => {
        const [px, py] = [x0 + a.x * k, y0 + a.y * k];
        y = Math.min(H - 30, Math.max(y, py));
        lines += `<path class="${on(a.id)}" data-p="${a.id}" d="M${px.toFixed(1)} ${py.toFixed(1)}L${side === 'l' ? end + 34 : end - 34} ${y.toFixed(1)}L${end} ${y.toFixed(1)}"/><circle class="${on(a.id)}" data-p="${a.id}" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6"/>`;
        names += `<button type="button" class="nm ${side}${on(a.id)}" data-area="${a.id}" aria-pressed="${a.id === area}" style="--y:${((y / H) * 100).toFixed(2)}%">${a.name}<small>${a.cases.length}</small></button>`;
        y += 62;
      });
  }
  const tabs = ['face', 'body-front', 'smile'].map((id) => `<button type="button" data-figure="${id}" aria-pressed="${name(id) === name(figure)}">${name(id)}</button>`).join('');
  const back = figure.startsWith('body') ? `<button type="button" class="flip" data-figure="${figure === 'body-front' ? 'body-back' : 'body-front'}">${figure === 'body-front' ? 'Show back' : 'Show front'}</button>` : '';
  return `<div class="tabs" role="group" aria-label="Choose a figure">${tabs}</div>
<div class="stage is-${figure}"><div class="fig" style="--l:${((x0 / W) * 100).toFixed(2)}%;--t:${((y0 / H) * 100).toFixed(2)}%;--w:${((w / W) * 100).toFixed(2)}%;aspect-ratio:${f.width}/${f.height}"><img src="${f.image}" alt="" width="${f.width}" height="${f.height}" loading="lazy" draggable="false"><svg viewBox="0 0 ${f.width} ${f.height}" aria-hidden="true">${f.areas.map((a) => `<path class="ar${on(a.id)}" data-area="${a.id}" d="${a.shape}"${a.evenodd ? ' fill-rule="evenodd"' : ''}/>`).join('')}</svg></div><svg class="wires" viewBox="0 0 ${W} ${H}" aria-hidden="true">${lines}</svg><div class="names" role="group" aria-label="Areas">${names}</div>${back}</div>`;
}

export const resultHtml = (figure: string, area: string): string => {
  const a = figures[figure].areas.find((x) => x.id === area)!;
  return `<h3>${a.name}</h3>${pairHtml(caseById(a.cases[0]))}`;
};

export function startBodyMap(map: HTMLElement, result: HTMLElement): void {
  let { figure = 'face', area = 'skin' } = map.dataset;
  const show = (focus: string) => {
    map.innerHTML = drawMap(figure, area);
    result.innerHTML = resultHtml(figure, area);
    map.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true });
  };
  map.addEventListener('click', (e) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-figure], [data-area]');
    if (!t) return;
    if (t.dataset.area) {
      area = t.dataset.area;
      show(`button[data-area="${area}"]`);
    } else {
      figure = t.dataset.figure!;
      area = figures[figure].areas[0].id;
      show(t.classList.contains('flip') ? '.flip' : `.tabs [data-figure="${figure}"]`);
    }
  });
  const light = (e: Event) => {
    const t = e.type === 'pointerleave' ? null : (e.target as Element).closest<HTMLElement>('[data-area]');
    map.querySelectorAll('.lit').forEach((x) => x.classList.remove('lit'));
    if (t) map.querySelectorAll(`[data-area="${t.dataset.area}"], [data-p="${t.dataset.area}"]`).forEach((x) => x.classList.add('lit'));
  };
  map.addEventListener('pointerover', light);
  map.addEventListener('focusin', light);
  map.addEventListener('pointerleave', light);
}
