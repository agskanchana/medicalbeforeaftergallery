// The film: a silent loop at the top of the home page, and the whole film with sound in a window.
// These files and the lines below are the only place that knows them. The film of 26 December 2026 is in place
// (next/film21/out). For another film:
//   1. Replace hero-loop.mp4, film.mp4, film.vtt and poster.webp (1600 x 900), and poster-800.webp (800 x 450, the same picture).
//   2. Set uploadDate, duration, title and description, and the start of each scene of the loop.
// The production build refuses the older stand-in files and missing ones (assertRealFilm).
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const film = {
  loop: '/video/film/hero-loop.mp4',
  full: '/video/film/film.mp4',
  captions: '/video/film/film.vtt',
  poster: '/video/film/poster.webp',
  posterSmall: '/video/film/poster-800.webp',

  title: 'Medical Before After Gallery: before and after photos on your clinic website',
  description:
    'How a clinic shows its results with Medical Before After Gallery for WordPress: the comparison slider, the body map, the dental map, fourteen looks, the photo app MBA Capture that lines up the after photo, eye covers, watermark and patient consent.',
  uploadDate: '2026-12-26',
  duration: 'PT1M33S',

  /** What the loop shows, and the second each scene starts at. */
  scenes: [
    { at: 0, label: 'Before and after' },
    { at: 4.2, label: 'The body map' },
    { at: 8.8, label: 'A new look' },
    { at: 13.8, label: 'The photo app' },
  ],
};

/** SHA-256 of the stand-in files. */
const standIn: Record<string, string> = {
  [film.loop]: 'c736178a3b9e97ddeda6cfde46fa7bc6ca9c59701828e221f60907d18db3699c',
  [film.full]: 'e124dda581d229471eaa320d6b7cfe751046fccbbe030fe7f16b5b5bd17a8e4e',
  [film.captions]: 'b4331def9ab3ae2ecb3d542e68b17e5d720b32c35aac09896948f9725d4e984d',
  [film.poster]: 'f5c1e8a6e10601c9345c77554f4abfb6ba3eda482f690fcc12f4a4bedc535120',
};

const onDisk = (file: string) => join(process.cwd(), 'public', file);

/** The film files that are missing or still the stand-in. */
export function standInFiles(): string[] {
  return [film.loop, film.full, film.captions, film.poster, film.posterSmall].flatMap((file) => {
    if (!existsSync(onDisk(file))) return [`${file} (missing)`];
    const hash = createHash('sha256').update(readFileSync(onDisk(file))).digest('hex');
    return standIn[file] === hash ? [`${file} (stand-in)`] : [];
  });
}

/**
 * Guard for production builds, like the one for the checkout in site.ts: the stand-in film cannot go live.
 * Local test builds may opt in with ALLOW_STANDIN_FILM=1.
 */
export function assertRealFilm(): void {
  if (!import.meta.env.PROD || process.env.ALLOW_STANDIN_FILM === '1') return;
  const files = standInFiles();
  if (files.length)
    throw new Error(
      `Production build failed: the new film is not in place yet (src/data/film.ts):\n${files.map((f) => `  - ${f}`).join('\n')}\n` +
        `Put the new files in public/video/film/. For a local test build set ALLOW_STANDIN_FILM=1.`,
    );
}
