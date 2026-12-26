// The Dental map of Pro 1.7.0: its four pictures and the treatments that have a place on them.
// Used by the page for dentists (/for/dental/), the tile on Home and Features, and /llms.txt.
// The names are those on the plugin's screens (includes/pro-discovery-dental.php). When areas move to another picture there,
// change `on` here. The pictures are fixed names in public/images/dental/; all four are 960 x 600, map.webp is 1440 x 960.

export const dentalDemo = '/pro-demos/dental-map/';
export const dentalDocs = '/docs/set-up-the-dental-map/';

/** The whole map, at the top of the page for dentists and on the tiles. */
export const dentalPicture = {
  src: '/images/dental/map.webp',
  width: 1440,
  height: 960,
  alt: 'The Dental map: a see-through model of both jaws with the names of the areas around it. Dental implants is chosen, and a before and after photo stands beside it',
};

export const dentalFigures = [
  {
    name: 'Teeth & roots',
    image: '/images/dental/jaw.webp',
    alt: 'A see-through model of both jaws with the roots of the teeth and an implant',
    text: 'The model from your desk, but see-through. Patients see the teeth, the roots and an implant.',
  },
  {
    name: 'Inside a tooth',
    image: '/images/dental/tooth.webp',
    alt: 'A tooth cut open, with a whole tooth on one side and an implant on the other',
    text: 'One tooth cut open next to an implant. Here a patient understands what a root canal is.',
  },
  {
    name: 'All teeth',
    image: '/images/dental/arches.webp',
    alt: 'Both rows of teeth seen from above',
    text: 'Both rows from above: for fillings, bridges and dentures.',
  },
  {
    name: 'Face & jaw',
    image: '/images/dental/face.webp',
    alt: 'A drawn head with the teeth, the jaw and the jaw joint showing through',
    text: 'The teeth in the face, with the jaw and its joint: for wisdom teeth, the bite and the smile as a whole.',
  },
];

export interface DentalTreatment {
  name: string;
  /** What a clinic can show of it. */
  show: 'Photo' | 'X-ray' | 'Photo or X-ray' | 'Photo and X-ray' | 'Seldom';
  text: string;
  /** The pictures it is on. */
  on: string[];
}

const [jaw, tooth, arches, face] = dentalFigures.map((f) => f.name);

export const dentalTreatments: DentalTreatment[] = [
  { name: 'Teeth whitening', show: 'Photo', text: 'Same lamps for both photos, or the colour says nothing.', on: [jaw] },
  { name: 'Veneers & bonding', show: 'Photo', text: 'Front view with the lips held back, and one of the smile.', on: [jaw, arches] },
  { name: 'Crowns', show: 'Photo', text: 'The tooth before the treatment and with the finished crown.', on: [jaw, tooth, arches] },
  { name: 'Bridges', show: 'Photo', text: 'The gap, and the same view with the bridge in place.', on: [jaw, arches] },
  { name: 'Fillings', show: 'Photo', text: 'From above, for example a silver filling and the tooth-coloured one.', on: [jaw, tooth, arches] },
  { name: 'Braces & aligners', show: 'Photo', text: 'Front view, and the photos on the way as a progress timeline.', on: [jaw, arches, face] },
  { name: 'Gums', show: 'Photo or X-ray', text: 'A gummy smile shows in a photo. Bone around a tooth shows on an X-ray.', on: [jaw, tooth, arches, face] },
  { name: 'Dental implants', show: 'Photo and X-ray', text: 'The photo shows the new tooth, the X-ray shows the implant under it.', on: [jaw, tooth, arches, face] },
  { name: 'Dentures', show: 'Photo', text: 'The smile without and with the denture, if the patient agrees to both.', on: [arches] },
  { name: 'Root canal', show: 'X-ray', text: 'From outside nothing changes. The X-ray shows the filled roots.', on: [jaw, tooth] },
  { name: 'Wisdom teeth', show: 'X-ray', text: 'They lie at the very back, often under the gum.', on: [jaw, face] },
  { name: 'Jaw joint', show: 'Seldom', text: 'A treatment changes how the jaw feels, seldom how it looks. Without a case the name is not on your map.', on: [face] },
];

/** Areas the page names in one sentence only. */
export const dentalAlso = ['bone graft', 'jaw surgery', 'lips', 'snoring'];
