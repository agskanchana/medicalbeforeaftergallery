// The working gallery on Home and Features: a light copy of the plugin's gallery with sixteen sample cases.
// draw() gives the HTML of a look. The server uses it for the first look, so the page is complete without JavaScript;
// startGallery() then makes it work. Compared with Pro 1.7.0 on the demo site on 25 December 2026.
import {
  ageRange,
  ageRanges,
  caseById,
  cases,
  categories,
  closest,
  doctors,
  figures,
  photo,
  recoveryTimes,
  wishes,
  type DemoCase,
} from '../data/demo-cases';
import { lookById, type Look } from '../data/looks';

const esc = (s: string) => s.replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]!);
const svg = (d: string) =>
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const sign = {
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
  find: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  filter: '<path d="M4 5.5h16l-6.2 7.3v5.7l-3.6-2v-3.7z"/>',
  left: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  right: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  back: '<path d="M20 12H4.5M11 5.5L4.5 12l6.5 6.5"/>',
  go: '<path d="M4 12h15.5M13 5.5l6.5 6.5-6.5 6.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  grip: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
  pulse: '<path d="M3 12h4l2.5-6 4.5 12 2.5-6H21"/>',
};

/** Everything a visitor can change. */
interface State {
  category: string;
  query: string;
  filters: Record<string, string[]>;
  panel: boolean;
  shown: number;
  wall: 'before' | 'after';
  open: string;
  figure: string;
  area: string;
  gender: string;
  age: string;
  wish: string;
  doctor: number;
  /** The case window. */
  view: 'slider' | 'before' | 'after' | 'side';
  stage: number;
  side: boolean;
  details: boolean;
}
const start = (): State => ({
  category: '',
  query: '',
  filters: {},
  panel: false,
  shown: 6,
  wall: 'before',
  open: '',
  figure: 'face',
  area: '',
  gender: '',
  age: '',
  wish: '',
  doctor: 0,
  view: 'slider',
  stage: -1,
  side: false,
  details: false,
});

const groups: { id: string; name: string; values: string[]; of: (c: DemoCase) => string }[] = [
  { id: 'gender', name: 'Gender', values: ['Female', 'Male'], of: (c) => c.gender },
  { id: 'age', name: 'Age range', values: ageRanges.map((r) => r[0]), of: (c) => ageRange(c.age) },
  { id: 'recovery', name: 'Recovery time', values: recoveryTimes, of: (c) => c.recovery },
  { id: 'duration', name: 'Treatment duration', values: ['Single Session', 'Multiple Sessions'], of: (c) => c.duration },
  { id: 'results', name: 'Results visibility', values: ['Immediate', 'Gradual'], of: (c) => c.results },
  { id: 'procedure', name: 'Procedure type', values: ['Surgical', 'Non-Surgical'], of: (c) => c.procedure },
  { id: 'doctor', name: 'Doctor', values: doctors.map((d) => d.name), of: (c) => c.doctor },
];

const many = (n: number) => `${n} ${n === 1 ? 'case' : 'cases'}`;
const inCategory = (name: string) => cases.filter((c) => !name || c.category === name).length;
const doctorOf = (c: DemoCase) => doctors.find((d) => d.name === c.doctor)!;
const areaOf = (s: State) => figures[s.figure].areas.find((a) => a.id === s.area);

/** A button with an action; `on` makes it a switch that is on or off. */
const button = (act: string, value: string | number, body: string, cls = '', on?: boolean, label = '') =>
  `<button type="button" class="${cls}${on ? ' on' : ''}" data-act="${act}" data-v="${esc(String(value))}"${on === undefined ? '' : ` aria-pressed="${on}"`}${label ? ` aria-label="${esc(label)}"` : ''}>${body}</button>`;

const words: Record<string, string> = { before: 'Before', after: 'After', 'angle-before': 'Before', 'angle-after': 'After' };
const picture = (c: DemoCase, which: string, label = words[which]) =>
  `<img src="${photo(c.id, which)}" alt="${esc(`${label}: ${c.title}`)}" loading="lazy" decoding="async" draggable="false">`;

/** Which cases stand in the gallery now. */
function found(look: Look, s: State): DemoCase[] {
  const area = look.structure.startsWith('map') ? areaOf(s) : undefined;
  const list = cases.filter(
    (c) =>
      (!s.category || c.category === s.category) &&
      (!s.query || `${c.title} ${c.category} ${c.text}`.toLowerCase().includes(s.query.toLowerCase())) &&
      groups.every((g) => !s.filters[g.id]?.length || s.filters[g.id].includes(g.of(c))) &&
      (!area || area.cases.includes(c.id)) &&
      (look.structure !== 'doctors' || c.doctor === doctors[s.doctor].name) &&
      (look.structure !== 'match' || !s.wish || wishes.find((w) => w[0] === s.wish)![1].includes(c.id)),
  );
  if (look.structure !== 'match') return list;
  const range = ageRanges.find((r) => r[0] === s.age);
  return closest(list, { gender: s.gender, age: range && (range[1] + range[2]) / 2 });
}

/* ---------- One case ---------- */

function media(c: DemoCase, look: Look): string {
  const tag = (t: string, cls = '') => `<span class="tag-on ${cls}">${t}</span>`;
  const badge = c.stages && look.layout !== 'openrow' ? '<span class="badge">Progress</span>' : '';
  if (look.compare === 'split') return `<div class="m split">${picture(c, 'before')}${picture(c, 'after')}${badge}</div>`;
  if (look.compare === 'slider') return slider(c, 'after');
  if (look.compare === 'toggle')
    return `<div class="m two" data-side="after">${picture(c, 'before')}${picture(c, 'after')}${badge}<span class="turn">${button('side', 'before', 'Before', '', false)}${button('side', 'after', 'After', '', true)}</span></div>`;
  const [first, second] = look.compare === 'reveal' ? ['before', 'after'] : ['after', 'before'];
  const label =
    look.compare === 'reveal'
      ? '<span class="turn now" aria-hidden="true"><i class="one">Before</i><i class="other">After</i></span>'
      : tag(words[first], 'one') + tag(words[second], 'other');
  return `<div class="m wipe">${picture(c, first)}<div class="top">${picture(c, second)}</div>${label}${badge}</div>`;
}

function slider(c: DemoCase, after: string, label = 'After', angle = false): string {
  return `<div class="m slider">${picture(c, after, label)}<div class="top">${picture(c, angle ? 'angle-before' : 'before')}</div><span class="tag-on">Before</span><span class="tag-on right">${label}</span><b class="grip" aria-hidden="true">${svg(sign.grip)}</b><input type="range" min="0" max="100" value="50" aria-label="${esc(`Compare before and after: ${c.title}`)}"></div>`;
}

const who = (c: DemoCase) => `<p class="dr"><i class="round" aria-hidden="true">${doctorOf(c).letters}</i>${c.doctor}</p>`;
const facts = (c: DemoCase) =>
  `<ul class="facts"><li>${svg(sign.clock)}${c.duration}</li><li>${svg(sign.pulse)}${c.recovery}</li></ul>`;

function card(c: DemoCase, look: Look, s: State, best = false): string {
  const title = `<h3>${button('open', c.id, c.title)}</h3>`;
  const wrap = (cls: string, body: string) => `<article class="card ${cls}" data-act="open" data-v="${c.id}">${body}</article>`;
  if (look.layout === 'wall')
    return wrap('', `<div class="m two" data-side="${s.wall}">${picture(c, 'before')}${picture(c, 'after')}${c.stages ? '<span class="badge">Progress</span>' : ''}</div><div class="over">${title}</div>`);
  if (look.layout === 'openrow')
    return wrap(s.open === c.id ? 'sel' : '', `<div class="m">${picture(c, 'after')}</div><div class="over">${title}</div>`);
  if (look.layout === 'editorial')
    return wrap('', `${media(c, look)}<div class="cap"><p class="cat">${c.category}</p>${title}<p class="tx">${c.text}</p><dl><div><dt>Procedure type</dt><dd>${c.procedure}</dd></div><div><dt>Treatment duration</dt><dd>${c.duration}</dd></div><div><dt>Recovery time</dt><dd>${c.recovery}</dd></div><div><dt>Patient</dt><dd>${c.gender}, ${ageRange(c.age)}</dd></div></dl><div class="act">${button('open', c.id, 'View case', 'main', undefined, `View case: ${c.title}`)}${who(c)}</div></div>`);
  if (look.layout === 'refined')
    return wrap(best ? 'best' : '', `${media(c, look)}${best ? '<span class="near">Closest to you</span>' : ''}<div class="cap"><div class="line">${title}<span>${c.duration}</span></div><p>${c.category}</p>${look.structure === 'doctors' ? '' : who(c)}</div>`);
  const inside = look.layout === 'classic';
  return wrap('box', `${media(c, look)}${inside ? `<p class="dr on">${doctorOf(c).name}</p>` : ''}<div class="cap"><p class="cat">${c.category}</p>${title}<p class="tx">${c.text}</p>${facts(c)}${inside ? '' : `<div class="act">${who(c)}<span class="view" aria-hidden="true">View case</span></div>`}</div>`);
}

/* ---------- Above and beside the cases ---------- */

function categoryBar(look: Look, s: State): string {
  if (look.structure !== 'gallery') return '';
  const all = [{ name: '', icon: sign.star, cover: '' }, ...categories];
  const on = (name: string) => s.category === name;
  if (look.bar === 'dropdown')
    return `<div class="bar drop"><label>Browse by category <select data-act="category">${all.map((c) => `<option value="${esc(c.name)}"${on(c.name) ? ' selected' : ''}>${esc(c.name || 'All categories')}</option>`).join('')}</select></label></div>`;
  if (look.bar === 'search')
    return `<div class="bar seek"><label>Find a treatment<span>${svg(sign.find)}<input type="search" data-act="query" value="${esc(s.query)}" placeholder="Type a treatment, for example skin care"></span></label><p>Popular: ${categories.slice(0, 4).map((c) => button('category', on(c.name) ? '' : c.name, `${esc(c.name)} <small>${inCategory(c.name)}</small>`, 'chip', on(c.name))).join('')}</p></div>`;
  const inner = (c: (typeof all)[number]) => {
    const name = esc(c.name || 'All');
    const round = c.cover && look.bar !== 'icons' ? `<i class="round"><img src="${photo(c.cover, 'after')}" alt="" loading="lazy" draggable="false"></i>` : `<i class="round">${svg(c.icon)}</i>`;
    if (look.bar === 'tabs') return `${name} <small>${inCategory(c.name)}</small>`;
    if (look.bar === 'buttons') return name;
    if (look.bar === 'carousel') return `${round}<span>${name}</span>`;
    return `${round}<span>${name}<small>${many(inCategory(c.name))}</small></span>`;
  };
  return `<div class="bar ${look.bar}" role="group" aria-label="Categories">${all.map((c) => button('category', c.name, inner(c), '', on(c.name))).join('')}</div>`;
}

function filterFields(look: Look, s: State): string {
  const search = look.bar === 'search' && look.structure === 'gallery' ? '' : `<label class="search">${svg(sign.find)}<input type="search" data-act="query" value="${esc(s.query)}" placeholder="Search cases" aria-label="Search cases"></label>`;
  return (
    search +
    groups
      .filter((g) => !(look.structure === 'doctors' && g.id === 'doctor') && !(look.structure === 'match' && ['gender', 'age'].includes(g.id)))
      .map((g) => `<fieldset><legend>${g.name}</legend>${g.values.map((v) => `<label><input type="checkbox" data-act="filter" data-g="${g.id}" data-v="${esc(v)}"${s.filters[g.id]?.includes(v) ? ' checked' : ''}> ${v}</label>`).join('')}</fieldset>`)
      .join('')
  );
}

function tools(look: Look, s: State): string {
  const used = Object.entries(s.filters).flatMap(([g, list]) => list.map((v) => [g, v]));
  const area = look.structure.startsWith('map') ? areaOf(s) : undefined;
  const chips = [
    ...(area ? [button('area', s.area, `Area: ${area.name} ×`, 'chip', undefined, `Remove: ${area.name}`)] : []),
    ...used.map(([g, v]) => button('unfilter', `${g}|${v}`, `${v} ×`, 'chip', undefined, `Remove: ${v}`)),
  ];
  return `<div class="tools${look.filters === 'side' ? ' narrow' : ''}"><div class="pop">${`<button type="button" class="fbtn" data-act="panel" data-v="" aria-expanded="${s.panel}">${svg(sign.filter)} Filters</button>`}${s.panel ? `<div class="panel-f" role="group" aria-label="Filters">${filterFields(look, s)}</div>` : ''}</div></div>${chips.length ? `<p class="active">${chips.join('')}${button('clear', '', 'Clear All', 'chip clear')}</p>` : ''}`;
}

/* ---------- The cases ---------- */

function grid(look: Look, s: State, list: DemoCase[]): string {
  if (!list.length) return `<p class="none">No cases match. ${button('clear', '', 'Clear the filters', 'link')}</p>`;
  if (look.layout === 'rows' && !s.category && look.structure === 'gallery')
    return categories
      .map((k) => {
        const row = list.filter((c) => c.category === k.name);
        return row.length
          ? `<section class="row" aria-label="${esc(k.name)}"><header><h3>${esc(k.name)} <small>${many(row.length)}</small></h3><div>${button('category', k.name, 'See all', 'pill', undefined, `See all: ${k.name}`)}${button('slide', -1, svg(sign.left), 'pill arrow', undefined, 'Back')}${button('slide', 1, svg(sign.right), 'pill arrow', undefined, 'Further')}</div></header><div class="track">${row.map((c) => card(c, look, s)).join('')}</div></section>`
          : '';
      })
      .join('');

  const dense = look.layout === 'wall' || look.layout === 'openrow';
  const some = dense ? list : list.slice(0, s.shown);
  const best = look.structure === 'match' && Boolean(s.gender || s.age);
  const cards = some.map((c, i) => card(c, look, s, best && i === 0));
  const at = look.layout === 'openrow' ? some.findIndex((c) => c.id === s.open) : -1;
  if (at >= 0) {
    const c = some[at];
    cards.splice(at + 1, 0, `<div class="opened" tabindex="-1" role="group" aria-label="${esc(c.title)}"><div class="m">${picture(c, 'after')}<span class="tag-on">After</span></div><div class="in"><h3>${c.title}</h3><p>${esc(c.category)} · ${c.doctor}</p><dl><div><dt>Treatment duration</dt><dd>${c.duration}</dd></div><div><dt>Recovery time</dt><dd>${c.recovery}</dd></div><div><dt>Results visibility</dt><dd>${c.results}</dd></div></dl>${button('window', c.id, 'View case', 'main white')}</div>${button('open', c.id, svg(sign.close), 'x', undefined, 'Close')}</div>`);
  }
  const turn = look.layout === 'wall' ? `<div class="turn-all" role="group" aria-label="Show every photo">${button('wall', 'before', 'Before', '', s.wall === 'before')}${button('wall', 'after', 'After', '', s.wall === 'after')}</div>` : '';
  const more = list.length > some.length ? `<p class="more">${button('more', '', 'Load More', 'pill')}</p>` : '';
  return `${turn}<div class="grid n${look.columns}">${cards.join('')}</div>${more}`;
}

/* ---------- The body map ---------- */

const figureName = (id: string) => ({ face: 'Face', 'body-front': 'Body', 'body-back': 'Body', smile: 'Smile' })[id]!;
const figureTabs = (s: State) =>
  `<div class="figs" role="group" aria-label="Choose a figure">${['face', 'body-front', 'smile'].map((id) => button('figure', id, figureName(id), '', figureName(s.figure) === figureName(id))).join('')}</div>`;
const flip = (s: State) =>
  s.figure.startsWith('body') ? button('figure', s.figure === 'body-front' ? 'body-back' : 'body-front', s.figure === 'body-front' ? 'Show back' : 'Show front', 'pill flip') : '';

function shapes(s: State, r: number): string {
  const { areas } = figures[s.figure];
  const on = (id: string) => (s.area === id ? ' on' : '');
  return (
    areas.map((a) => `<g class="ar${on(a.id)}" data-act="area" data-v="${a.id}"><path d="${a.shape}"${a.evenodd ? ' fill-rule="evenodd"' : ''}/></g>`).join('') +
    areas.map((a) => `<circle class="pt${on(a.id)}" data-p="${a.id}" cx="${a.x}" cy="${a.y}" r="${r.toFixed(1)}"/>`).join('')
  );
}

const smallFigure = (s: State) => {
  const f = figures[s.figure];
  return `<svg viewBox="0 0 ${f.width} ${f.height}" aria-hidden="true"><image href="${f.image}" width="${f.width}" height="${f.height}"/>${shapes(s, f.width / 88)}</svg>`;
};

/** The large figure: the names on both sides, each with a line to its area. */
function largeFigure(s: State): string {
  const f = figures[s.figure];
  const [W, H] = [972, 640];
  const k = Math.min((H * 0.985) / f.height, 470 / f.width);
  const [w, h] = [f.width * k, f.height * k];
  const [x0, y0] = [(W - w) / 2, s.figure === 'smile' ? (H - h) / 2 : H - h];
  let lines = '';
  let names = '';
  for (const side of ['l', 'r'] as const) {
    let y = 26;
    const end = side === 'l' ? 206 : 748;
    f.areas
      .filter((a) => a.side === side)
      .sort((a, b) => a.y - b.y)
      .forEach((a) => {
        const [px, py] = [x0 + a.x * k, y0 + a.y * k];
        const on = s.area === a.id;
        y = Math.max(y, py);
        lines += `<path class="ln${on ? ' on' : ''}" data-p="${a.id}" d="M${px.toFixed(1)} ${py.toFixed(1)}L${side === 'l' ? end + 26 : end - 26} ${y.toFixed(1)}L${end} ${y.toFixed(1)}"/>`;
        names += `<div class="nm ${side}" style="top:${((y / W) * 100).toFixed(2)}cqw">${button('area', a.id, `${a.name} <small>${a.cases.length}</small>`, 'name', on)}</div>`;
        y += 54;
      });
  }
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g transform="translate(${x0.toFixed(1)} ${y0.toFixed(1)}) scale(${k.toFixed(4)})"><image href="${f.image}" width="${f.width}" height="${f.height}"/>${shapes(s, 5.5 / k)}</g>${lines}</svg>${names}`;
}

function mapPanel(s: State, list: DemoCase[]): string {
  const f = figures[s.figure];
  const area = areaOf(s);
  const treatments = (ids: string[]) => [...new Set(ids.map((id) => caseById(id).category))];
  if (!area)
    return `<h3>Choose an area</h3><p>See real results and treatments for it.</p><ul>${f.areas.map((a) => `<li>${button('area', a.id, `<span>${a.name}<em>${esc(treatments(a.cases).join(', '))}</em></span><small>${a.cases.length}</small>`)}</li>`).join('')}</ul>`;
  const small = (c: DemoCase) => `<button type="button" class="pair2" data-act="window" data-v="${c.id}" aria-label="${esc(c.title)}"><span class="m split">${picture(c, 'before')}${picture(c, 'after')}</span></button>`;
  return `${button('area', s.area, `${svg(sign.back)} All areas`, 'link')}<h3>${area.name}</h3><p>${many(area.cases.length)}</p><p class="chips">${treatments(area.cases).map((t) => `<span class="chip still">${esc(t)}</span>`).join('')}</p>${list.slice(0, 2).map(small).join('')}${button('jump', '', `See ${many(list.length)} ${svg(sign.go)}`, 'main')}`;
}

/* ---------- A whole look ---------- */

export function draw(look: Look, s: State = start()): { className: string; html: string; found: number } {
  const list = found(look, s);
  const cases_ = `${tools(look, s)}<div class="body${look.filters === 'side' ? ' has-side' : ''}">${look.filters === 'side' ? `<div class="side">${filterFields(look, s)}</div>` : ''}<div class="cs">${grid(look, s, list)}</div></div>`;
  let html = categoryBar(look, s) + cases_;

  if (look.structure === 'map-large')
    html = `<div class="big"><header><div><h2>Find results by area</h2><p>Choose the area you would like to improve.</p></div>${figureTabs(s)}</header><div class="figure wide">${largeFigure(s)}${flip(s)}</div><div class="figure small">${smallFigure(s)}${flip(s)}</div><div class="panel">${mapPanel(s, list)}</div></div><div class="below">${cases_}</div>`;

  if (look.structure === 'map') {
    const area = areaOf(s);
    html = `<div class="beside map"><div class="map-box">${figureTabs(s)}<div class="figure">${smallFigure(s)}${flip(s)}<p class="hint${area ? ' on' : ''}">${area ? `${area.name}: ${many(list.length)}` : 'Choose an area'}</p></div><div class="chips">${button('area', '', `All areas <small>${cases.length}</small>`, 'chip', !s.area)}${figures[s.figure].areas.map((a) => button('area', a.id, `${a.name} <small>${a.cases.length}</small>`, 'chip', s.area === a.id)).join('')}</div></div><div>${cases_}</div></div>`;
  }

  if (look.structure === 'match') {
    const ask = (id: string, name: string, values: [string, string][], now: string, cls: string) =>
      `<fieldset class="${cls}"><legend>${name}</legend><div>${values.map(([v, t]) => button(id, v, t, '', now === v)).join('')}</div></fieldset>`;
    const asked = s.gender || s.age || s.wish;
    html = `<div class="beside"><div class="me"><h2>See results of people like you</h2>${ask('gender', 'I am a', [['Female', 'Woman'], ['Male', 'Man']], s.gender, 'seg')}${ask('age', 'My age', ageRanges.map((r) => [r[0], r[0].replace('-', '–')] as [string, string]), s.age, 'seg')}${ask('wish', 'I would like to improve', wishes.map((w) => [w[0], w[0]] as [string, string]), s.wish, 'opts')}${asked ? `<p>${many(list.length)}, the people closest to you first.</p>${button('again', '', 'Start again', 'link')}` : ''}</div><div>${cases_}</div></div>`;
  }

  if (look.structure === 'doctors') {
    const d = doctors[s.doctor];
    const own = cases.filter((c) => c.doctor === d.name);
    const kinds = [...new Set(own.map((c) => c.category))];
    html = `<h2>Our doctors</h2><div class="docs" role="group" aria-label="Choose a doctor">${doctors.map((x, i) => button('doctor', i, `<i class="round">${x.letters}</i><span>${x.name}<small>${x.role}</small></span>`, '', s.doctor === i)).join('')}</div><div class="profile"><i class="round" aria-hidden="true">${d.letters}</i><div><h3>${d.name}</h3><p>${d.role} · ${d.place} · ${many(own.length)}</p></div><p class="chips">${button('category', '', `All · ${own.length}`, 'chip', !s.category)}${kinds.map((k) => button('category', k, `${esc(k)} · ${own.filter((c) => c.category === k).length}`, 'chip', s.category === k)).join('')}</p></div>${cases_}`;
  }

  if (look.structure === 'index')
    html = s.category || s.shown > 6
      ? `<p class="crumb">${button('treatments', '', `${svg(sign.back)} All treatments`, 'link')}<b>${esc(s.category || 'All cases')}</b></p>${cases_}`
      : `<h2>Results by treatment</h2><p class="under">Choose a treatment to explore its before and after photos.</p><ul class="names">${categories.map((k) => `<li>${button('category', k.name, esc(k.name))}<small>${many(inCategory(k.name))}</small><span class="peek m split" aria-hidden="true"><img src="${photo(k.cover, 'before')}" alt="" loading="lazy"><img src="${photo(k.cover, 'after')}" alt="" loading="lazy"></span></li>`).join('')}</ul><p class="more">${button('browse', '', `Browse all ${cases.length} cases ${svg(sign.go)}`, 'pill')}</p>`;

  return { className: `gal l-${look.layout} s-${look.structure} c-${look.compare}`, html, found: list.length };
}

/* ---------- The case window ---------- */

function caseWindow(look: Look, s: State, id: string): string {
  const list = found(look, s);
  const c = caseById(id);
  const n = Math.max(0, list.findIndex((x) => x.id === id));
  const next = (step: number) => list[(n + step + list.length) % list.length]?.id ?? id;
  const doctor = doctorOf(c);
  const steps = c.stages ? ['Before', ...c.stages, c.after] : [];
  const at = s.stage < 0 ? steps.length - 1 : s.stage;
  const after = s.side ? 'angle-after' : steps.length && at < steps.length - 1 ? (at === 0 ? 'before' : `stage-${at}`) : 'after';
  const label = steps.length && at < steps.length - 1 ? steps[at] : 'After';
  const before = s.side ? 'angle-before' : 'before';

  const wide = look.window === 'cinema' || look.window === 'story';
  const views: [State['view'], string][] = [['slider', 'Slider'], ['before', 'Before'], ['after', 'After'], ...(wide ? ([['side', 'Side by side']] as [State['view'], string][]) : [])];
  const turn = `<div class="views" role="group" aria-label="View">${views.map(([v, t]) => button('view', v, t, '', s.view === v)).join('')}</div>`;
  const one = (which: string, t: string) => `<div class="m">${picture(c, which, t)}<span class="tag-on">${t}</span></div>`;
  const both = `<div class="m split">${picture(c, before)}${picture(c, after, label)}<span class="tag-on">Before</span><span class="tag-on right">${label}</span></div>`;
  const shot = { slider: slider(c, after, label, s.side), before: one(before, 'Before'), after: one(after, label), side: both }[s.view];
  const line = steps.length ? `<ol class="line" aria-label="Progress timeline">${steps.map((t, i) => `<li>${button('stage', i, `<i></i>${t}`, '', i === at)}</li>`).join('')}</ol>` : '';
  const sides = c.angle ? `<div class="sides" role="group" aria-label="Photo pairs">${button('pair', '', `<img src="${photo(c.id, 'after')}" alt="Main view">`, '', !s.side)}${button('pair', 1, `<img src="${photo(c.id, 'angle-after')}" alt="${c.angle}">`, '', s.side)}</div>` : '';

  const overview = `<h3 class="sub">Treatment overview</h3><dl class="tiles3"><div><dt>Duration</dt><dd>${c.duration}</dd></div><div><dt>Recovery</dt><dd>${c.recovery}</dd></div><div><dt>Results</dt><dd>${c.results}</dd></div><div><dt>Procedure</dt><dd>${c.procedure}</dd></div><div><dt>Age</dt><dd>${ageRange(c.age)}</dd></div><div><dt>Gender</dt><dd>${c.gender}</dd></div></dl>`;
  const about = `<h3 class="sub">About this case</h3><p>${c.text}</p>`;
  const by = `<div class="by"><i class="round" aria-hidden="true">${doctor.letters}</i><p><small>Treated by</small><b>${doctor.name}</b><small>${doctor.role}</small></p></div>`;
  const category = `<p class="cat">${esc(c.category)}</p>`;
  const nav = `<div class="nav">${button('go', next(-1), svg(sign.left), 'x', undefined, 'Previous case')}<span>${n + 1} / ${list.length || 1}</span>${button('go', next(1), svg(sign.right), 'x', undefined, 'Next case')}</div>`;
  const book = `<div class="book">${button('book', '', 'Book a consultation', 'main')}<p role="status"></p></div>`;
  const shut = button('shut', '', svg(sign.close), 'x', undefined, 'Close case window');
  const open = (cls: string, body: string) => `<div class="dlg ${cls}" role="dialog" aria-modal="true" aria-label="${esc(c.title)}" tabindex="-1">${body}</div>`;

  if (look.window === 'cinema')
    return open('cinema', `<header>${category}<h2>${c.title}</h2>${nav}${shut}</header><div class="shot">${shot}${sides}</div>${line}${s.details ? `<div class="col">${by}${overview}${about}</div>` : ''}<footer>${turn}${button('details', '', 'Details', 'pill', s.details)}${book}</footer>`);
  if (look.window === 'story')
    return open('story', `<header>${category}<h2>${c.title}</h2>${shut}</header><div class="shot">${shot}${sides}</div>${line}<div class="mid">${turn}</div><div class="col">${overview}${by}${about}</div><footer>${nav}${book}</footer>`);
  if (look.window === 'desk')
    return open('desk', `<header><h2>${c.title}</h2>${shut}</header><div class="pairs"><figure>${one(before, 'Before')}</figure><figure>${one(after, label)}</figure></div>${line}<div class="col"><div>${category}${by}${about}</div><div>${overview}</div></div><footer>${nav}${book}</footer>`);
  return open('', `<header>${turn}<h2>${c.title}</h2>${shut}</header><div class="ws"><div class="shot">${shot}${sides}${line}</div><div class="col">${category}${by}${overview}${about}</div></div><footer>${nav}${book}</footer>`);
}

/* ---------- At work in the browser ---------- */

export function startGallery(box: HTMLElement): void {
  const stage = box.querySelector<HTMLElement>('[data-stage]')!;
  const root = stage.firstElementChild as HTMLElement;
  const win = box.querySelector<HTMLElement>('[data-window]')!;
  const say = box.querySelector<HTMLElement>('[data-say]')!;
  const looks = [...box.querySelectorAll<HTMLButtonElement>('[data-look]')];
  const text = box.querySelector<HTMLElement>('[data-look-text]');
  let look = lookById(looks.find((b) => b.getAttribute('aria-pressed') === 'true')!.dataset.look!);
  let s = start();
  let openId = '';
  let opener = '';

  const selectorOf = (el: Element | null) => {
    const t = el?.closest<HTMLElement>('[data-act]');
    if (!t) return '';
    const g = t.dataset.g ? `[data-g="${CSS.escape(t.dataset.g)}"]` : '';
    return `${t.tagName.toLowerCase()}[data-act="${t.dataset.act}"]${t.dataset.v === undefined ? '' : `[data-v="${CSS.escape(t.dataset.v)}"]`}${g}`;
  };
  /** Gives the keyboard to the first visible element of this kind. */
  const focusOn = (selector: string) =>
    [...root.querySelectorAll<HTMLElement>(selector)].find((el) => el.getClientRects().length)?.focus({ preventScroll: true });
  // The second photo of a card is clipped away until the pointer is there, and a browser loads such a photo only then.
  // So it is asked for as soon as the gallery is near.
  let near = false;
  const readyPhotos = () => {
    if (near) root.querySelectorAll<HTMLImageElement>('.wipe .top img').forEach((i) => (i.loading = 'eager'));
  };
  new IntersectionObserver(
    ([e], me) => {
      if (!e.isIntersecting) return;
      near = true;
      readyPhotos();
      me.disconnect();
    },
    { rootMargin: '300px' },
  ).observe(box);
  /** Draws again and leaves the keyboard where it was. */
  const show = (tell = true) => {
    const had = root.contains(document.activeElement) ? selectorOf(document.activeElement) : '';
    const { className, html, found: n } = draw(look, s);
    root.className = className;
    root.innerHTML = html;
    readyPhotos();
    if (had) focusOn(had);
    if (tell) say.textContent = `${n} matching ${n === 1 ? 'case' : 'cases'}`;
  };
  const showWindow = (id: string, focus = '') => {
    openId = id;
    win.hidden = !id;
    stage.inert = Boolean(id);
    if (!id) {
      win.innerHTML = '';
      if (opener) focusOn(opener);
      return;
    }
    win.innerHTML = caseWindow(look, s, id);
    const target = focus && win.querySelector<HTMLElement>(focus);
    (target || win.querySelector<HTMLElement>('.dlg')!).focus({ preventScroll: true });
  };
  const openCase = (id: string, from: string) => {
    opener = from;
    Object.assign(s, { view: 'slider', stage: -1, side: false, details: false });
    showWindow(id);
  };

  const act = (e: Event) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-act]');
    if (!t || (e.target as Element).closest('input, select, label')) return;
    const { act: a, v = '' } = t.dataset;
    const inPlace = win.contains(t) ? selectorOf(t) : '';
    switch (a) {
      case 'open':
        if (look.layout !== 'openrow') return openCase(v, `button[data-act="open"][data-v="${v}"]`);
        s.open = s.open === v ? '' : v;
        show(false);
        focusOn(s.open ? '.opened' : `button[data-act="open"][data-v="${v}"]`);
        root.querySelector('.opened')?.scrollIntoView({ block: 'nearest' });
        return;
      case 'window': return openCase(v, selectorOf(t));
      case 'category':
        s.category = v;
        s.shown = 6;
        s.query = '';
        show();
        return look.structure === 'index' ? focusOn('.crumb button') : undefined;
      case 'treatments': s = start(); show(); return focusOn('.names button');
      case 'browse': s.shown = 12; show(); return focusOn('.crumb button');
      case 'more': {
        const first = found(look, s)[s.shown];
        s.shown += 6;
        show();
        return focusOn(`button[data-act="open"][data-v="${first.id}"]`);
      }
      case 'panel': s.panel = !s.panel; return show(false);
      case 'unfilter': {
        const [g, x] = v.split('|');
        s.filters[g] = s.filters[g].filter((y) => y !== x);
        return show();
      }
      case 'clear': s.filters = {}; s.query = ''; s.area = ''; s.category = ''; s.wish = ''; return show();
      case 'side': {
        const m = t.closest<HTMLElement>('.m')!;
        m.dataset.side = v;
        m.querySelectorAll<HTMLElement>('.turn button').forEach((b) => press(b, b === t));
        return;
      }
      case 'wall':
        s.wall = v as State['wall'];
        root.querySelectorAll<HTMLElement>('.turn-all button').forEach((b) => press(b, b === t));
        return root.querySelectorAll<HTMLElement>('.m.two').forEach((m, i) => {
          m.style.setProperty('--i', String(i));
          m.dataset.side = v;
        });
      case 'slide': {
        const track = t.closest('.row')!.querySelector('.track')!;
        return track.scrollBy({ left: Number(v) * track.clientWidth * 0.8, behavior: 'smooth' });
      }
      case 'figure': s.figure = v; s.area = ''; return show();
      case 'area': s.area = s.area === v ? '' : v; s.shown = 6; return show();
      case 'jump': return root.querySelector('.below')?.scrollIntoView({ block: 'start' });
      case 'gender': s.gender = s.gender === v ? '' : v; return show();
      case 'age': s.age = s.age === v ? '' : v; return show();
      case 'wish': s.wish = s.wish === v ? '' : v; return show();
      case 'again': s.gender = s.age = s.wish = ''; show(); return focusOn('.me button');
      case 'doctor': s.doctor = Number(v); s.category = ''; return show();
      // In the case window
      case 'view': s.view = v as State['view']; return showWindow(openId, inPlace);
      case 'stage': s.stage = Number(v); s.side = false; if (s.view === 'before') s.view = 'slider'; return showWindow(openId, inPlace);
      case 'pair': s.side = Boolean(v); s.stage = -1; return showWindow(openId, inPlace);
      case 'details': s.details = !s.details; return showWindow(openId, inPlace);
      case 'go': Object.assign(s, { stage: -1, side: false }); return showWindow(v, `[aria-label="${t.getAttribute('aria-label')}"]`);
      case 'book': win.querySelector('.book p')!.textContent = 'On your website this opens your booking page.'; return;
      case 'shut': return showWindow('');
    }
  };
  const press = (b: HTMLElement, on: boolean) => {
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  };

  const input = (e: Event) => {
    const t = e.target as HTMLInputElement;
    if (t.type === 'range') t.closest<HTMLElement>('.m')!.style.setProperty('--x', `${t.value}%`);
    if (t.dataset.act === 'category') { s.category = t.value; s.open = ''; show(); }
    if (t.dataset.act === 'filter') {
      const list = (s.filters[t.dataset.g!] ??= []);
      s.filters[t.dataset.g!] = t.checked ? [...list, t.dataset.v!] : list.filter((x) => x !== t.dataset.v);
      show();
    }
    if (t.dataset.act === 'query') {
      const [from, side] = [t.selectionStart, t.closest('.side')];
      s.query = t.value;
      s.category = '';
      show();
      const again = root.querySelector<HTMLInputElement>(`${side ? '.side ' : ':is(.seek, .panel-f) '}input[type=search]`);
      again?.focus({ preventScroll: true });
      again?.setSelectionRange(from, from);
    }
  };

  // Pointing at an area lights it up with its name and its line, and the other way round.
  const light = (e: Event) => {
    const a = e.type === 'pointerleave' ? null : (e.target as Element).closest<HTMLElement>('[data-act="area"]');
    root.querySelectorAll('.lit').forEach((x) => x.classList.remove('lit'));
    if (a?.dataset.v) root.querySelectorAll(`[data-act="area"][data-v="${a.dataset.v}"], [data-p="${a.dataset.v}"]`).forEach((x) => x.classList.add('lit'));
  };

  root.addEventListener('click', act);
  root.addEventListener('input', input);
  root.addEventListener('pointerover', light);
  root.addEventListener('pointerleave', light);
  root.addEventListener('focusin', light);
  win.addEventListener('click', act);
  win.addEventListener('input', input);
  // The case opens on a click beside its name too; dragging the line of a slider is no such click.
  win.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); return showWindow(''); }
    if (e.key !== 'Tab') return;
    const all = [...win.querySelectorAll<HTMLElement>('button, input')];
    const last = e.shiftKey ? all[0] : all[all.length - 1];
    if (document.activeElement === last || document.activeElement === win.firstElementChild && e.shiftKey) {
      e.preventDefault();
      (e.shiftKey ? all[all.length - 1] : all[0]).focus();
    }
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && s.panel) { s.panel = false; show(false); focusOn('.fbtn'); }
  });
  document.addEventListener('click', (e) => {
    if (s.panel && !e.composedPath().some((n) => n instanceof Element && n.matches('.pop'))) { s.panel = false; show(false); }
  });

  looks.forEach((b) =>
    b.addEventListener('click', () => {
      look = lookById(b.dataset.look!);
      s = start();
      if (openId) { opener = ''; showWindow(''); }
      looks.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (text) text.innerHTML = `<b>${look.name}.</b> ${look.text}`;
      show(!text);
      stage.scrollTop = 0;
    }),
  );

  const paint = (name: string, value: string) => box.style.setProperty(name, value);
  box.querySelectorAll<HTMLInputElement>('[data-colour]').forEach((i) => i.addEventListener('change', () => paint('--ac', i.value)));
  box.querySelector<HTMLInputElement>('[data-corners]')?.addEventListener('input', (e) => paint('--rad', `${(e.target as HTMLInputElement).value}px`));
}
