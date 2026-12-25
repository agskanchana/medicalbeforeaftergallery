// The trial on the Photo app page: move the after photo until its dots sit in the rings, as MBA Capture asks for.
// With the mouse, a finger, the arrow keys and + and -, or "Show me".

const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

export function startLineUp(box: HTMLElement): void {
  const part = <T extends Element>(name: string) => box.querySelector<T>(`[data-${name}]`)!;
  const view = part<HTMLElement>('view');
  const photo = part<HTMLElement>('photo');
  const ask = part<HTMLElement>('ask');
  const cue = part<HTMLElement>('cue');
  const score = part<HTMLElement>('score');
  const zoom = part<HTMLInputElement>('zoom');
  const show = part<HTMLButtonElement>('show');
  const shoot = part<HTMLButtonElement>('shoot');
  const result = part<HTMLElement>('result');
  const line = part<HTMLInputElement>('line');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const question = ask.textContent!;
  const start = { x: 15, y: 9, zoom: 0.74 };
  let at = { ...start };
  let moving = 0;

  const put = () => {
    at = { x: clamp(at.x, -26, 26), y: clamp(at.y, 0, 24), zoom: clamp(at.zoom, 0.66, 1.24) };
    photo.style.transform = `translate(${at.x}%, ${at.y}%) scale(${at.zoom})`;
    zoom.value = String(Math.round(at.zoom * 100));
    const away = { x: Math.abs(at.x) * 1.5, y: Math.abs(at.y) * 1.5, zoom: Math.abs(at.zoom - 1) * 125 };
    const match = Math.round(clamp(100 - Math.hypot(away.x, away.y, away.zoom) * 1.35, 12, 99));
    const good = match >= 95;
    // The largest difference is the one to correct next.
    const next: [number, string][] = [
      [away.zoom, at.zoom < 1 ? 'Step closer' : 'Step back'],
      [away.x, at.x > 0 ? 'Move right' : 'Move left'],
      [away.y, at.y > 0 ? 'Aim lower' : 'Aim higher'],
    ];
    const text = good ? 'Good, hold steady' : next.sort((a, b) => b[0] - a[0])[0][1];
    if (cue.textContent !== text) cue.textContent = text;
    score.textContent = String(match);
    box.classList.toggle('good', good);
    shoot.disabled = !good;
    view.setAttribute('aria-valuenow', String(match));
    view.setAttribute('aria-valuetext', `Match ${match}. ${text}`);
  };
  const stop = () => cancelAnimationFrame(moving);

  let held: number | null = null;
  let last = { x: 0, y: 0 };
  view.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    stop();
    held = e.pointerId;
    last = { x: e.clientX, y: e.clientY };
    view.setPointerCapture(held);
    e.preventDefault();
    view.focus({ preventScroll: true });
  });
  view.addEventListener('pointermove', (e) => {
    if (e.pointerId !== held) return;
    const size = view.getBoundingClientRect();
    at.x += ((e.clientX - last.x) / size.width) * 100;
    at.y += ((e.clientY - last.y) / size.height) * 100;
    last = { x: e.clientX, y: e.clientY };
    put();
  });
  for (const name of ['pointerup', 'pointercancel'] as const) view.addEventListener(name, () => (held = null));

  const keys: Record<string, [number, number, number]> = {
    ArrowLeft: [-1, 0, 0],
    ArrowRight: [1, 0, 0],
    ArrowUp: [0, -1, 0],
    ArrowDown: [0, 1, 0],
    '+': [0, 0, 0.02],
    '=': [0, 0, 0.02],
    '-': [0, 0, -0.02],
  };
  view.addEventListener('keydown', (e) => {
    const move = keys[e.key];
    if (!move) return;
    stop();
    e.preventDefault();
    at = { x: at.x + move[0], y: at.y + move[1], zoom: at.zoom + move[2] };
    put();
  });
  zoom.addEventListener('input', () => {
    stop();
    at.zoom = Number(zoom.value) / 100;
    put();
  });

  const setLine = () => {
    result.style.setProperty('--x', `${line.value}%`);
    line.setAttribute('aria-valuetext', `${line.value}% before, ${100 - Number(line.value)}% after`);
  };
  line.addEventListener('input', setLine);
  setLine();

  // Both photos of the result are fetched once the page stands, so the result does not open empty.
  const fetchResult = () => result.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
  if (document.readyState === 'complete') fetchResult();
  else addEventListener('load', fetchResult, { once: true });

  const taken = (yes: boolean) => {
    box.classList.toggle('taken', yes);
    view.hidden = yes;
    result.hidden = !yes;
    show.textContent = yes ? 'Start again' : 'Show me';
    ask.textContent = yes ? 'Done. Move the line: both photos fit.' : question;
  };
  show.addEventListener('click', () => {
    if (box.classList.contains('taken')) {
      at = { ...start };
      taken(false);
      put();
      return;
    }
    stop();
    const from = { ...at };
    const began = performance.now();
    const time = calm.matches ? 0 : 2200;
    const step = (now: number) => {
      const k = time ? clamp((now - began) / time, 0, 1) : 1;
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      at = { x: from.x * (1 - e), y: from.y * (1 - e), zoom: from.zoom + (1 - from.zoom) * e };
      put();
      if (k < 1) moving = requestAnimationFrame(step);
    };
    step(began);
  });
  shoot.addEventListener('click', () => {
    taken(true);
    line.focus({ preventScroll: true });
  });
  put();
}
