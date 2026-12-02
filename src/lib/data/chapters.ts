import type { Chapter, ClassLevel, Subject } from '../../types/database';

export const STARTER_CHAPTER_IDS = {
  phyUnits: '11111111-1111-4111-8111-111111110101',
  phyElectrostatics: '11111111-1111-4111-8111-111111110102',
  chemBonding: '11111111-1111-4111-8111-111111110201',
  chemElectro: '11111111-1111-4111-8111-111111110202',
  botMolecular: '11111111-1111-4111-8111-111111110301',
  botBiotech: '11111111-1111-4111-8111-111111111101',
  zooExcretory: '11111111-1111-4111-8111-111111110401',
  zooHumanRepro: '11111111-1111-4111-8111-111111110402',
} as const;

type ChapterSeedSpec = {
  id?: string;
  subject: Subject;
  class_level: ClassLevel;
  chapter_number: number;
  title: string;
  slug: string;
};

function makeDeterministicUuid(subjectIndex: number, classLevel: ClassLevel, num: number): string {
  const s = String(subjectIndex).padStart(2, '0');
  const c = String(classLevel).padStart(2, '0');
  const n = String(num).padStart(4, '0');
  return `00000000-0000-4000-80${s}-000000${c}${n}`;
}

const RAW_CHAPTERS: ChapterSeedSpec[] = [
  // PHYSICS — CLASS 11 (14 chapters)
  { id: STARTER_CHAPTER_IDS.phyUnits, subject: 'physics', class_level: 11, chapter_number: 1, title: 'Units and Measurements', slug: 'units-and-measurements' },
  { subject: 'physics', class_level: 11, chapter_number: 2, title: 'Motion in a Straight Line', slug: 'motion-in-a-straight-line' },
  { subject: 'physics', class_level: 11, chapter_number: 3, title: 'Motion in a Plane', slug: 'motion-in-a-plane' },
  { subject: 'physics', class_level: 11, chapter_number: 4, title: 'Laws of Motion', slug: 'laws-of-motion' },
  { subject: 'physics', class_level: 11, chapter_number: 5, title: 'Work, Energy and Power', slug: 'work-energy-and-power' },
  { subject: 'physics', class_level: 11, chapter_number: 6, title: 'System of Particles and Rotational Motion', slug: 'system-of-particles-and-rotational-motion' },
  { subject: 'physics', class_level: 11, chapter_number: 7, title: 'Gravitation', slug: 'gravitation' },
  { subject: 'physics', class_level: 11, chapter_number: 8, title: 'Mechanical Properties of Solids', slug: 'mechanical-properties-of-solids' },
  { subject: 'physics', class_level: 11, chapter_number: 9, title: 'Mechanical Properties of Fluids', slug: 'mechanical-properties-of-fluids' },
  { subject: 'physics', class_level: 11, chapter_number: 10, title: 'Thermal Properties of Matter', slug: 'thermal-properties-of-matter' },
  { subject: 'physics', class_level: 11, chapter_number: 11, title: 'Thermodynamics', slug: 'physics-thermodynamics' },
  { subject: 'physics', class_level: 11, chapter_number: 12, title: 'Kinetic Theory', slug: 'kinetic-theory' },
  { subject: 'physics', class_level: 11, chapter_number: 13, title: 'Oscillations', slug: 'oscillations' },
  { subject: 'physics', class_level: 11, chapter_number: 14, title: 'Waves', slug: 'waves' },

  // PHYSICS — CLASS 12 (14 chapters)
  { subject: 'physics', class_level: 12, chapter_number: 1, title: 'Electric Charges and Fields', slug: 'electric-charges-and-fields' },
  { id: STARTER_CHAPTER_IDS.phyElectrostatics, subject: 'physics', class_level: 12, chapter_number: 2, title: 'Electrostatic Potential and Capacitance', slug: 'electrostatic-potential-and-capacitance' },
  { subject: 'physics', class_level: 12, chapter_number: 3, title: 'Current Electricity', slug: 'current-electricity' },
  { subject: 'physics', class_level: 12, chapter_number: 4, title: 'Moving Charges and Magnetism', slug: 'moving-charges-and-magnetism' },
  { subject: 'physics', class_level: 12, chapter_number: 5, title: 'Magnetism and Matter', slug: 'magnetism-and-matter' },
  { subject: 'physics', class_level: 12, chapter_number: 6, title: 'Electromagnetic Induction', slug: 'electromagnetic-induction' },
  { subject: 'physics', class_level: 12, chapter_number: 7, title: 'Alternating Current', slug: 'alternating-current' },
  { subject: 'physics', class_level: 12, chapter_number: 8, title: 'Electromagnetic Waves', slug: 'electromagnetic-waves' },
  { subject: 'physics', class_level: 12, chapter_number: 9, title: 'Ray Optics and Optical Instruments', slug: 'ray-optics-and-optical-instruments' },
  { subject: 'physics', class_level: 12, chapter_number: 10, title: 'Wave Optics', slug: 'wave-optics' },
  { subject: 'physics', class_level: 12, chapter_number: 11, title: 'Dual Nature of Radiation and Matter', slug: 'dual-nature-of-radiation-and-matter' },
  { subject: 'physics', class_level: 12, chapter_number: 12, title: 'Atoms', slug: 'atoms' },
  { subject: 'physics', class_level: 12, chapter_number: 13, title: 'Nuclei', slug: 'nuclei' },
  { subject: 'physics', class_level: 12, chapter_number: 14, title: 'Semiconductor Electronics: Materials, Devices and Simple Circuits', slug: 'semiconductor-electronics' },

  // CHEMISTRY — CLASS 11 (9 chapters)
  { subject: 'chemistry', class_level: 11, chapter_number: 1, title: 'Some Basic Concepts of Chemistry', slug: 'some-basic-concepts-of-chemistry' },
  { subject: 'chemistry', class_level: 11, chapter_number: 2, title: 'Structure of Atom', slug: 'structure-of-atom' },
  { subject: 'chemistry', class_level: 11, chapter_number: 3, title: 'Classification of Elements and Periodicity in Properties', slug: 'classification-of-elements-and-periodicity' },
  { id: STARTER_CHAPTER_IDS.chemBonding, subject: 'chemistry', class_level: 11, chapter_number: 4, title: 'Chemical Bonding and Molecular Structure', slug: 'chemical-bonding-and-molecular-structure' },
  { subject: 'chemistry', class_level: 11, chapter_number: 5, title: 'Thermodynamics', slug: 'chemistry-thermodynamics' },
  { subject: 'chemistry', class_level: 11, chapter_number: 6, title: 'Equilibrium', slug: 'equilibrium' },
  { subject: 'chemistry', class_level: 11, chapter_number: 7, title: 'Redox Reactions', slug: 'redox-reactions' },
  { subject: 'chemistry', class_level: 11, chapter_number: 8, title: 'Organic Chemistry – Some Basic Principles and Techniques', slug: 'organic-chemistry-basic-principles' },
  { subject: 'chemistry', class_level: 11, chapter_number: 9, title: 'Hydrocarbons', slug: 'hydrocarbons' },

  // CHEMISTRY — CLASS 12 (10 chapters)
  { subject: 'chemistry', class_level: 12, chapter_number: 1, title: 'Solutions', slug: 'solutions' },
  { id: STARTER_CHAPTER_IDS.chemElectro, subject: 'chemistry', class_level: 12, chapter_number: 2, title: 'Electrochemistry', slug: 'electrochemistry' },
  { subject: 'chemistry', class_level: 12, chapter_number: 3, title: 'Chemical Kinetics', slug: 'chemical-kinetics' },
  { subject: 'chemistry', class_level: 12, chapter_number: 4, title: 'The d- and f-Block Elements', slug: 'd-and-f-block-elements' },
  { subject: 'chemistry', class_level: 12, chapter_number: 5, title: 'Coordination Compounds', slug: 'coordination-compounds' },
  { subject: 'chemistry', class_level: 12, chapter_number: 6, title: 'Haloalkanes and Haloarenes', slug: 'haloalkanes-and-haloarenes' },
  { subject: 'chemistry', class_level: 12, chapter_number: 7, title: 'Alcohols, Phenols and Ethers', slug: 'alcohols-phenols-and-ethers' },
  { subject: 'chemistry', class_level: 12, chapter_number: 8, title: 'Aldehydes, Ketones and Carboxylic Acids', slug: 'aldehydes-ketones-and-carboxylic-acids' },
  { subject: 'chemistry', class_level: 12, chapter_number: 9, title: 'Amines', slug: 'amines' },
  { subject: 'chemistry', class_level: 12, chapter_number: 10, title: 'Biomolecules', slug: 'chemistry-biomolecules' },

  // BOTANY — CLASS 11 (11 chapters)
  { subject: 'botany', class_level: 11, chapter_number: 1, title: 'The Living World', slug: 'the-living-world' },
  { subject: 'botany', class_level: 11, chapter_number: 2, title: 'Biological Classification', slug: 'biological-classification' },
  { subject: 'botany', class_level: 11, chapter_number: 3, title: 'Plant Kingdom', slug: 'plant-kingdom' },
  { subject: 'botany', class_level: 11, chapter_number: 4, title: 'Morphology of Flowering Plants', slug: 'morphology-of-flowering-plants' },
  { subject: 'botany', class_level: 11, chapter_number: 5, title: 'Anatomy of Flowering Plants', slug: 'anatomy-of-flowering-plants' },
  { subject: 'botany', class_level: 11, chapter_number: 6, title: 'Cell: The Unit of Life', slug: 'cell-the-unit-of-life' },
  { subject: 'botany', class_level: 11, chapter_number: 7, title: 'Biomolecules', slug: 'biology-biomolecules' },
  { subject: 'botany', class_level: 11, chapter_number: 8, title: 'Cell Cycle and Cell Division', slug: 'cell-cycle-and-cell-division' },
  { subject: 'botany', class_level: 11, chapter_number: 9, title: 'Photosynthesis in Higher Plants', slug: 'photosynthesis-in-higher-plants' },
  { subject: 'botany', class_level: 11, chapter_number: 10, title: 'Respiration in Plants', slug: 'respiration-in-plants' },
  { subject: 'botany', class_level: 11, chapter_number: 11, title: 'Plant Growth and Development', slug: 'plant-growth-and-development' },

  // BOTANY — CLASS 12 (9 chapters)
  { subject: 'botany', class_level: 12, chapter_number: 1, title: 'Sexual Reproduction in Flowering Plants', slug: 'sexual-reproduction-in-flowering-plants' },
  { subject: 'botany', class_level: 12, chapter_number: 2, title: 'Principles of Inheritance and Variation', slug: 'principles-of-inheritance-and-variation' },
  { id: STARTER_CHAPTER_IDS.botMolecular, subject: 'botany', class_level: 12, chapter_number: 3, title: 'Molecular Basis of Inheritance', slug: 'molecular-basis-of-inheritance' },
  { subject: 'botany', class_level: 12, chapter_number: 4, title: 'Microbes in Human Welfare', slug: 'microbes-in-human-welfare' },
  { id: STARTER_CHAPTER_IDS.botBiotech, subject: 'botany', class_level: 12, chapter_number: 5, title: 'Biotechnology: Principles and Processes', slug: 'biotechnology-principles-and-processes' },
  { subject: 'botany', class_level: 12, chapter_number: 6, title: 'Biotechnology and its Applications', slug: 'biotechnology-and-its-applications' },
  { subject: 'botany', class_level: 12, chapter_number: 7, title: 'Organisms and Populations', slug: 'organisms-and-populations' },
  { subject: 'botany', class_level: 12, chapter_number: 8, title: 'Ecosystem', slug: 'ecosystem' },
  { subject: 'botany', class_level: 12, chapter_number: 9, title: 'Biodiversity and Conservation', slug: 'biodiversity-and-conservation' },

  // ZOOLOGY — CLASS 11 (8 chapters)
  { subject: 'zoology', class_level: 11, chapter_number: 1, title: 'Animal Kingdom', slug: 'animal-kingdom' },
  { subject: 'zoology', class_level: 11, chapter_number: 2, title: 'Structural Organisation in Animals', slug: 'structural-organisation-in-animals' },
  { subject: 'zoology', class_level: 11, chapter_number: 3, title: 'Breathing and Exchange of Gases', slug: 'breathing-and-exchange-of-gases' },
  { subject: 'zoology', class_level: 11, chapter_number: 4, title: 'Body Fluids and Circulation', slug: 'body-fluids-and-circulation' },
  { id: STARTER_CHAPTER_IDS.zooExcretory, subject: 'zoology', class_level: 11, chapter_number: 5, title: 'Excretory Products and their Elimination', slug: 'excretory-products-and-their-elimination' },
  { subject: 'zoology', class_level: 11, chapter_number: 6, title: 'Locomotion and Movement', slug: 'locomotion-and-movement' },
  { subject: 'zoology', class_level: 11, chapter_number: 7, title: 'Neural Control and Coordination', slug: 'neural-control-and-coordination' },
  { subject: 'zoology', class_level: 11, chapter_number: 8, title: 'Chemical Coordination and Integration', slug: 'chemical-coordination-and-integration' },

  // ZOOLOGY — CLASS 12 (4 chapters)
  { id: STARTER_CHAPTER_IDS.zooHumanRepro, subject: 'zoology', class_level: 12, chapter_number: 1, title: 'Human Reproduction', slug: 'human-reproduction' },
  { subject: 'zoology', class_level: 12, chapter_number: 2, title: 'Reproductive Health', slug: 'reproductive-health' },
  { subject: 'zoology', class_level: 12, chapter_number: 3, title: 'Human Health and Disease', slug: 'human-health-and-disease' },
  { subject: 'zoology', class_level: 12, chapter_number: 4, title: 'Evolution', slug: 'evolution' },
];

const SUBJECT_INDEX: Record<Subject, number> = {
  physics: 1,
  chemistry: 2,
  botany: 3,
  zoology: 4,
};

export const NCERT_CHAPTERS: Chapter[] = RAW_CHAPTERS.map((ch) => ({
  id: ch.id ?? makeDeterministicUuid(SUBJECT_INDEX[ch.subject], ch.class_level, ch.chapter_number),
  subject: ch.subject,
  class_level: ch.class_level,
  chapter_number: ch.chapter_number,
  title: ch.title,
  slug: ch.slug,
  is_published: true,
}));
