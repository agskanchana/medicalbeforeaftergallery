// The logo: a face with hair, a comparison slider in the middle. Left is before (light), right is after (strong).
// Drawn on 1024 × 1024. Used by gen-logo.mjs and gen-og.mjs; nothing else holds the shapes.
const HAIR =
  'M463.7 176.0C425.6 225.9 377.2 248.6 327.5 285.4C250.0 342.9 196.2 416.6 195.3 515.6C194.2 644.9 281.0 738.0 382.4 803.6C323.7 740.6 278.6 668.3 275.1 579.8C271.2 477.8 350.4 428.0 403.1 359.8C446.8 303.5 463.2 245.8 463.7 176.0ZM508.0 262.0C499.5 346.9 478.9 383.5 423.1 442.7C371.4 497.4 332.3 541.7 332.9 622.9C334.1 776.4 471.5 835.7 508.0 914.0L508.0 830.0L508.0 830.0C477.7 761.9 427.9 710.8 428.9 644.7C429.7 597.3 438.3 597.9 462.0 560.0L508.0 540.0L508.0 262.0Z';
const FACE =
  'M519.0 394.0C556.0 347.4 575.7 319.9 575.4 250.4C575.1 208.9 558.3 154.0 543.7 115.5C572.9 149.1 607.9 175.5 639.2 210.4C681.1 257.3 717.8 320.6 719.1 384.5C720.3 443.1 714.8 453.8 759.1 502.6C767.6 512.0 790.3 530.6 790.1 543.0C789.6 568.2 748.6 569.9 747.8 592.2C747.4 603.1 759.9 613.5 759.8 621.2C759.7 628.1 746.6 639.6 741.8 643.9C743.9 647.3 752.3 651.0 752.4 660.1C752.6 675.9 728.7 675.0 731.5 700.6C732.4 708.5 739.6 722.8 739.2 733.5C738.1 761.2 710.1 773.5 686.2 775.2C661.9 776.9 638.8 771.6 614.3 774.3C535.2 783.1 517.0 904.4 517.0 965.0L512.0 965.0L512.0 394.0L519.0 394.0Z';
// For the browser tab: one wave of hair and the face, no line and no handle.
const SMALL_HAIR =
  'M478 120C424 190 352 226 292 282C210 358 160 440 160 540C160 690 262 812 408 894C344 808 318 700 334 606C356 480 478 400 478 120Z';
const SMALL_FACE =
  'M540 100C610 176 720 260 724 392C725 446 720 458 764 508C778 524 796 536 796 552C796 578 752 584 752 606C752 618 766 626 766 642C766 660 746 668 746 690C746 708 756 722 754 740C750 772 716 786 690 786C660 786 640 782 612 786C560 794 530 860 522 950C470 800 420 760 424 640C428 510 560 440 540 100Z';

const GRADIENT =
  '<linearGradient id="c" gradientUnits="userSpaceOnUse" x1="420" y1="80" x2="800" y2="960"><stop stop-color="#2F8DFD"/><stop offset=".5" stop-color="#1A6CF8"/><stop offset="1" stop-color="#5B6CF6"/></linearGradient>';
// Everything but a round gap for the handle.
const GAP =
  '<clipPath id="g"><path clip-rule="evenodd" d="M0 0H1024V1024H0ZM411.1 512a100.9 100.9 0 1 0 201.8 0a100.9 100.9 0 1 0 -201.8 0Z"/></clipPath>';
const ARROWS = 'M452.5 512L495.5 482.2V541.8ZM571.5 512L528.5 482.2V541.8Z';

const TONES = {
  light: { hair: '#9CC8FF', face: 'url(#c)', arrows: '#FFFFFF' }, // on white
  dark: { hair: '#5E9BFF', face: '#FFFFFF', arrows: '#0F1B33' }, // on the dark blue of the footer
  blue: { hair: '#B4DAFD', face: '#FFFFFF', arrows: '#2670E8' }, // on the blue of the share picture
};

/** The logo without a ground. It fills x 195 to 790 and y 40 to 984. */
export const mark = (tone) => {
  const t = TONES[tone];
  return `<defs>${tone === 'light' ? GRADIENT : ''}${GAP}</defs><g clip-path="url(#g)"><path fill="${t.hair}" d="${HAIR}"/><path fill="${t.face}" d="${FACE}"/><rect x="503.9" y="40" width="16.2" height="944" rx="8.1" fill="${t.face}"/></g><circle cx="512" cy="512" r="82.7" fill="${t.face}"/><path fill="${t.arrows}" stroke="${t.arrows}" stroke-width="7.4" stroke-linejoin="round" d="${ARROWS}"/>`;
};
export const smallMark = `<defs>${GRADIENT}</defs><path fill="${TONES.light.hair}" d="${SMALL_HAIR}"/><path fill="url(#c)" d="${SMALL_FACE}"/>`;

export const MARK_BOX = '186 40 614 944';
export const SMALL_BOX = '18 65 920 920';
export const svg = (inner, box, size = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"${size}>${inner}</svg>`;
