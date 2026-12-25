// The sample cases of the working gallery on Home and Features, and the shapes of the body map.
// The photos (public/images/cases/) were made with an image model; no real patient is shown.
// Field names and their values are the plugin's own ("Recovery time: Minimal (1-3 days)").

export interface DemoCase {
  id: string;
  title: string;
  category: string;
  doctor: string;
  gender: 'Female' | 'Male';
  age: number;
  /** When the last photo was taken. */
  after: string;
  duration: 'Single Session' | 'Multiple Sessions';
  recovery: string;
  results: 'Immediate' | 'Gradual';
  procedure: 'Surgical' | 'Non-Surgical';
  text: string;
  /** Wider than high. */
  wide?: boolean;
  /** Dated photos between before and after. */
  stages?: [string, string];
  /** A second pair from this side. */
  angle?: string;
}

export interface Category {
  name: string;
  icon: string;
  /** Its picture in the category bar: the after photo of this case. */
  cover: string;
}

export const categories: Category[] = [
  { name: 'Teeth', cover: 'aligners', icon: '<path d="M7.5 3.5c-2.3 0-3.7 1.8-3.7 4.3 0 2.2.8 3.6 1.3 5.3.6 2.2.8 5.2 2.1 7.2.6.9 1.7.8 2-.3l.9-3.4c.3-1.1 1.5-1.1 1.8 0l.9 3.4c.3 1.1 1.4 1.2 2 .3 1.3-2 1.5-5 2.1-7.2.5-1.7 1.3-3.1 1.3-5.3 0-2.5-1.4-4.3-3.7-4.3-1.7 0-2.7.9-4.5.9s-2.8-.9-4.5-.9z"/>' },
  { name: 'Skin care', cover: 'melasma', icon: '<path d="M12 3.5s5.5 6 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 9.5 12 3.5 12 3.5z"/><path d="M10 14.5a2.2 2.2 0 0 0 2 2"/>' },
  { name: 'Hair loss', cover: 'crown-fue', icon: '<path d="M5 20.5c0-8.5 3-15 7-15s7 6.5 7 15"/><path d="M9 20.5c0-5.5 1.2-9.5 3-9.5s3 4 3 9.5"/>' },
  { name: 'Laser tattoo removal', cover: 'shoulder-tribal', icon: '<path d="M3 3l8.2 8.2"/><circle cx="14" cy="14" r="2.6"/><path d="M14 7.5v1.6M20.5 14h-1.6M18.6 9.4l-1.1 1.1M18.6 18.6l-1.1-1.1M9.4 18.6l1.1-1.1M14 20.5v-1.6"/>' },
  { name: 'Botox & fillers', cover: 'lip-filler', icon: '<path d="M17.5 2.5l4 4"/><path d="M19.5 4.5l-3 3"/><path d="M15 6l3 3-8.5 8.5H6.5v-3z"/><path d="M6.5 17.5l-3 3"/><path d="M11.5 9.5l1.5 1.5M9 12l1.5 1.5"/>' },
  { name: 'Body', cover: 'body-contouring', icon: '<circle cx="12" cy="4.8" r="2.2"/><path d="M6 9.5c2 .9 4 1.3 6 1.3s4-.4 6-1.3"/><path d="M12 10.8v4.4"/><path d="M9.5 21l2.5-5.8 2.5 5.8"/>' },
];

export const doctors = [
  { name: 'Dr. Amelia Hart', role: 'MD, FAAD · Dermatologist', place: 'Harbour Street Clinic', letters: 'AH' },
  { name: 'Dr. Rafael Ortiz', role: 'DDS · Cosmetic dentist', place: 'Smile Studio, 2nd floor', letters: 'RO' },
  { name: 'Dr. Daniel Okafor', role: 'MD · Hair restoration and weight management', place: 'Westside Clinic', letters: 'DO' },
  { name: 'Dr. Priya Nair', role: 'MBBS, FRCS (Plast) · Plastic surgeon', place: 'Harbour Street Clinic', letters: 'PN' },
];

const minimal = 'Minimal (1-3 days)';
const short = 'Short (4-7 days)';
const moderate = 'Moderate (1-2 weeks)';
export const recoveryTimes = [minimal, short, moderate];
const [hart, ortiz, okafor, nair] = doctors.map((d) => d.name);

export const cases: DemoCase[] = [
  { id: 'aligners', title: 'Straighter lower teeth', category: 'Teeth', doctor: ortiz, gender: 'Female', age: 26, after: '14 months', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', wide: true, text: 'Crowded, overlapping lower front teeth straightened with 14 months of clear aligners, worn 22 hours a day.' },
  { id: 'melasma', title: 'More even skin tone', category: 'Skin care', doctor: hart, gender: 'Female', age: 38, after: '12 weeks', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', text: 'Brown patches on both cheeks and the upper lip, treated over 12 weeks with a prescription cream, gentle peels and daily sun protection.' },
  { id: 'crown-fue', title: 'Crown restoration', category: 'Hair loss', doctor: okafor, gender: 'Male', age: 36, after: '12 months', duration: 'Single Session', recovery: short, results: 'Gradual', procedure: 'Surgical', stages: ['3 months', '6 months'], text: 'About 2,400 grafts placed in the thinning crown. Transplanted hair sheds in the first weeks and regrows from month three.' },
  { id: 'shoulder-tribal', title: 'Shoulder tattoo removal', category: 'Laser tattoo removal', doctor: hart, gender: 'Male', age: 35, after: '8 sessions', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', stages: ['2 sessions', '5 sessions'], text: 'Dense black ink takes several sessions to break down. The photos follow the tattoo from the first session to the eighth.' },
  { id: 'implant', title: 'A missing front tooth', category: 'Teeth', doctor: ortiz, gender: 'Male', age: 44, after: '6 months', duration: 'Multiple Sessions', recovery: short, results: 'Immediate', procedure: 'Surgical', wide: true, text: 'A missing upper tooth replaced with an implant and a porcelain crown matched to his own teeth.' },
  { id: 'rosacea', title: 'Calmer cheeks and nose', category: 'Skin care', doctor: hart, gender: 'Male', age: 52, after: '4 months', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', text: 'Persistent redness and small visible blood vessels, treated with a course of vascular laser. The skin is much calmer.' },
  { id: 'body-contouring', title: 'Flatter lower abdomen', category: 'Body', doctor: okafor, gender: 'Female', age: 38, after: '5 months', duration: 'Multiple Sessions', recovery: moderate, results: 'Gradual', procedure: 'Non-Surgical', angle: 'Front view', text: 'After two pregnancies, a course of body contouring and a training plan firmed her lower abdomen.' },
  { id: 'lip-filler', title: 'Subtle lip definition', category: 'Botox & fillers', doctor: nair, gender: 'Female', age: 34, after: 'same day', duration: 'Single Session', recovery: minimal, results: 'Immediate', procedure: 'Non-Surgical', angle: 'Side view', text: 'One syringe of filler gave her thin upper lip a little more volume and a crisper border, keeping natural proportions.' },
  { id: 'prp-parting', title: 'Fuller parting', category: 'Hair loss', doctor: okafor, gender: 'Female', age: 50, after: '6 months', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', text: 'A widening centre parting treated with six sessions of platelet-rich plasma, a month apart. The hair along it is visibly denser.' },
  { id: 'medical-weight-loss', title: 'Six-month weight loss', category: 'Body', doctor: okafor, gender: 'Male', age: 42, after: '6 months', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', stages: ['2 months', '4 months'], text: 'A supervised programme: monthly reviews, a nutrition plan and medication. He lost about 18 kg in six months.' },
  { id: 'forehead-lines', title: 'Softer forehead lines', category: 'Botox & fillers', doctor: nair, gender: 'Female', age: 49, after: '2 weeks', duration: 'Single Session', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', text: 'Horizontal forehead lines and frown lines treated in a single session. The lines are much softer while her brows still move naturally.' },
  { id: 'hairline', title: 'Rebuilt hairline', category: 'Hair loss', doctor: okafor, gender: 'Male', age: 33, after: '12 months', duration: 'Single Session', recovery: short, results: 'Gradual', procedure: 'Surgical', angle: 'Side view', text: 'Deep recession at both temples rebuilt with a natural, slightly irregular hairline.' },
  { id: 'chemical-peel', title: 'Smoother skin texture', category: 'Skin care', doctor: hart, gender: 'Female', age: 37, after: '3 months', duration: 'Multiple Sessions', recovery: short, results: 'Gradual', procedure: 'Non-Surgical', text: 'Three medium-depth peels a month apart refined rough texture and enlarged pores and faded a few dark spots.' },
  { id: 'forearm-rose', title: 'Colour tattoo removal', category: 'Laser tattoo removal', doctor: hart, gender: 'Female', age: 28, after: '7 sessions', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', wide: true, text: 'Red and green ink fade more slowly than black. After seven laser sessions the rose is greatly faded.' },
  { id: 'tear-trough', title: 'Brighter under-eyes', category: 'Botox & fillers', doctor: nair, gender: 'Male', age: 40, after: 'same day', duration: 'Single Session', recovery: minimal, results: 'Immediate', procedure: 'Non-Surgical', wide: true, text: 'Hollow tear troughs made him look tired. A small amount of filler under each eye smoothed the hollows.' },
  { id: 'wrist-script', title: 'Wrist tattoo removal', category: 'Laser tattoo removal', doctor: hart, gender: 'Female', age: 25, after: '6 sessions', duration: 'Multiple Sessions', recovery: minimal, results: 'Gradual', procedure: 'Non-Surgical', wide: true, text: 'A small black tattoo on the inner wrist, removed over six laser sessions eight weeks apart.' },
];

export const caseById = (id: string): DemoCase => {
  const found = cases.find((c) => c.id === id);
  if (!found) throw new Error(`No sample case "${id}" in src/data/demo-cases.ts`);
  return found;
};

/** The address of a photo: before, after, stage-1, stage-2, angle-before, angle-after. */
export const photo = (id: string, which: string) => `/images/cases/${id}-${which}.webp`;

export const ageRanges: [string, number, number][] = [
  ['18-30', 18, 30],
  ['31-45', 31, 45],
  ['46-60', 46, 60],
];
export const ageRange = (age: number) => ageRanges.find((r) => age >= r[1] && age <= r[2])![0];

/** "Someone like you": what a visitor would like to improve, and the cases that belong to it. */
export const wishes: [string, string[]][] = [
  ['Wrinkles and lines', ['forehead-lines', 'tear-trough', 'chemical-peel']],
  ['Volume and shape', ['lip-filler', 'tear-trough']],
  ['Skin tone and redness', ['melasma', 'rosacea', 'chemical-peel']],
  ['Thinning hair', ['crown-fue', 'prp-parting', 'hairline']],
  ['An unwanted tattoo', ['shoulder-tribal', 'forearm-rose', 'wrist-script']],
  ['My smile', ['aligners', 'implant']],
  ['Body shape', ['body-contouring', 'medical-weight-loss']],
];

/** Same order as the plugin: another gender counts 60, every year of difference 1. */
export function closest(list: DemoCase[], me: { gender?: string; age?: number }): DemoCase[] {
  const far = (c: DemoCase) => (me.gender && c.gender !== me.gender ? 60 : 0) + (me.age ? Math.abs(c.age - me.age) : 0);
  return [...list].sort((a, b) => far(a) - far(b));
}

export interface Area {
  id: string;
  name: string;
  /** The shape on the figure. */
  shape: string;
  /** Where its dot sits. */
  x: number;
  y: number;
  /** The side its name stands on. */
  side: 'l' | 'r';
  evenodd?: boolean;
  cases: string[];
}
export interface Figure {
  name: string;
  image: string;
  width: number;
  height: number;
  areas: Area[];
}

/** The figures of the plugin's body map, with the areas that have sample cases. */
export const figures: Record<string, Figure> = {
  'face': {
    name: 'Face',
    image: '/images/map/fig-face.webp',
    width: 1122,
    height: 1402,
    areas: [
      { id: 'skin', name: 'Whole face & skin', x: 806, y: 640, side: 'r', cases: ['melasma', 'rosacea', 'chemical-peel'], shape: 'M214 430C220 250 380 196 562 196C744 196 904 250 910 430C912 620 900 820 826 950C762 1052 652 1110 562 1110C472 1110 362 1052 298 950C224 820 210 620 214 430Z' },
      { id: 'hair', name: 'Scalp & hair', x: 430, y: 70, side: 'l', cases: ['crown-fue', 'prp-parting', 'hairline'], shape: 'M196 330C212 130 380 8 560 8C740 8 908 130 926 330C860 236 720 196 560 196C400 196 262 236 196 330Z' },
      { id: 'forehead', name: 'Forehead', x: 700, y: 300, side: 'r', cases: ['forehead-lines'], shape: 'M236 352C300 262 430 222 560 222C690 222 822 262 886 352C892 404 860 424 800 402C740 388 662 398 606 436L516 436C460 398 382 388 322 402C262 424 230 404 236 352Z' },
      { id: 'eyes', name: 'Eyes & brows', x: 396, y: 528, side: 'l', cases: ['tear-trough'], shape: 'M248 470C290 410 400 400 490 452C505 490 500 560 474 590C420 612 340 612 300 590C262 560 240 510 248 470Z M876 470C834 410 724 400 634 452C619 490 624 560 650 590C704 612 784 612 824 590C862 560 884 510 876 470Z' },
      { id: 'lips', name: 'Lips', x: 640, y: 886, side: 'r', cases: ['lip-filler'], shape: 'M430 880C480 850 530 830 565 844C600 830 650 850 694 880C650 926 602 942 565 942C526 942 476 926 430 880Z' },
    ],
  },
  'body-front': {
    name: 'Body front',
    image: '/images/map/fig-body-front.webp',
    width: 1024,
    height: 1536,
    areas: [
      { id: 'abdomen', name: 'Abdomen', x: 511, y: 600, side: 'r', cases: ['body-contouring', 'medical-weight-loss'], shape: 'M421 490C452 482 572 482 602 490C598 540 600 580 612 640C590 700 545 735 511 745C478 735 434 700 411 640C424 580 425 540 421 490Z' },
      { id: 'arms', name: 'Arms', x: 330, y: 470, side: 'l', cases: ['forearm-rose'], shape: 'M358 290C326 304 318 350 317 392C312 460 309 500 306 540C285 580 276 640 268 690C262 720 255 738 246 752L297 750C301 720 322 676 341 640C366 592 366 560 367 540C376 500 385 470 384 440C380 400 376 340 374 318Z M664 290C696 304 704 350 705 392C710 460 713 500 716 540C737 580 746 640 754 690C760 720 767 738 776 752L725 750C721 720 700 676 681 640C656 592 656 560 655 540C646 500 637 470 638 440C642 400 646 340 648 318Z' },
      { id: 'hands', name: 'Hands', x: 762, y: 800, side: 'r', cases: ['wrist-script'], shape: 'M246 754L298 752C303 800 293 876 272 896C246 908 220 892 214 862C214 826 190 832 200 814C214 780 226 764 246 754Z M776 754L724 752C719 800 729 876 750 896C776 908 802 892 808 862C808 826 832 832 822 814C808 780 796 764 776 754Z' },
    ],
  },
  'body-back': {
    name: 'Body back',
    image: '/images/map/fig-body-back.webp',
    width: 1024,
    height: 1536,
    areas: [
      { id: 'upper-back', name: 'Upper back', x: 440, y: 380, side: 'l', cases: ['shoulder-tribal'], shape: 'M384 322C430 292 600 292 638 322C646 400 640 440 630 466C560 482 470 482 392 466C380 430 376 370 384 322Z' },
    ],
  },
  'smile': {
    name: 'Smile',
    image: '/images/map/fig-smile.webp',
    width: 720,
    height: 480,
    areas: [
      { id: 'teeth', name: 'Teeth & smile', x: 300, y: 252, side: 'l', cases: ['aligners', 'implant'], shape: 'M112 154C182 182 268 192 360 192C452 192 538 182 608 154C580 248 482 320 360 320C238 320 140 248 112 154Z' },
      { id: 'lips', name: 'Lips', x: 360, y: 356, side: 'r', evenodd: true, cases: ['lip-filler'], shape: 'M84 142C150 142 240 126 304 116C330 112 344 125 360 125C376 125 390 112 416 116C480 126 570 142 636 142C622 262 506 384 360 384C214 384 98 262 84 142ZM112 154C140 248 238 320 360 320C482 320 580 248 608 154C538 182 452 192 360 192C268 192 182 182 112 154Z' },
    ],
  },
};
