import type { Mindmap, Question, Synopsis } from '../../types/database';
import { STARTER_CHAPTER_IDS } from './chapters';
import {
  ZOOLOGY_PART1_MINDMAPS,
  ZOOLOGY_PART1_QUESTIONS,
  ZOOLOGY_PART1_SYNOPSES,
} from './zoologyPart1';
import {
  ZOOLOGY_PART2_MINDMAPS,
  ZOOLOGY_PART2_QUESTIONS,
  ZOOLOGY_PART2_SYNOPSES,
} from './zoologyPart2';
import { NEET_2024_ZOOLOGY_QUESTIONS } from './neet2024Zoology';
import { NEET_2023_ZOOLOGY_QUESTIONS } from './neet2023Zoology';
import { NEET_2022_ZOOLOGY_QUESTIONS } from './neet2022Zoology';
import { NEET_2021_ZOOLOGY_QUESTIONS } from './neet2021Zoology';
import { NEET_2020_ZOOLOGY_QUESTIONS } from './neet2020Zoology';
import { NEET_2019_ZOOLOGY_QUESTIONS } from './neet2019Zoology';
import { NEET_2025_ZOOLOGY_QUESTIONS } from './neet2025Zoology';

const CORE_ZOOLOGY_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220401',
    chapter_id: STARTER_CHAPTER_IDS.zooHumanRepro,
    markdown_content: `# Human Reproduction

## 1. Gametogenesis (Spermatogenesis vs. Oogenesis)
- **Spermatogenesis:** Begins at puberty; $1\\text{ Primary Spermatocyte } (2n) \\xrightarrow{\\text{Meiosis I}} 2\\text{ Secondary Spermatocytes } (n) \\xrightarrow{\\text{Meiosis II}} 4\\text{ Spermatids } (n) \\xrightarrow{\\text{Spermiogenesis}} 4\\text{ Spermatozoa}$.
- **Oogenesis:** Initiated during **embryonic development** (no more oogonia formed after birth). Primary oocytes arrest at **Prophase-I** (diplotene) until puberty.
- **Ovulation (Day 14):** LH surge ruptures the Graafian follicle, releasing a **secondary oocyte** (arrested at **Metaphase-II**) — *NOT* a mature ovum!

---

## 2. Menstrual Cycle Phases & Hormones

| Phase | Days (28-day cycle) | Key Hormonal & Structural Events |
|---|---|---|
| **Menstrual** | Days 1–5 | Breakdown of endometrial lining; sharp drop in **Progesterone** |
| **Follicular / Proliferative** | Days 6–13 | FSH & LH rise; growing follicles secrete **Estrogen** (regenerates endometrium) |
| **Ovulatory** | ~Day 14 | **LH Surge** triggers rupture of Graafian follicle $\\to$ **Secondary oocyte** released |
| **Luteal / Secretory** | Days 15–28 | **Corpus luteum** secretes **Progesterone** (essential for maintenance of endometrium) |

---

## 3. Fertilization, Implantation & Lactation
- **Fertilization Site:** **Ampullary region** (ampulla) of the fallopian tube.
- **Cleavage & Implantation:** Morula (8–16 blastomeres) $\\to$ **Blastocyst** (outer **Trophoblast** attaches to endometrium; **Inner Cell Mass** differentiates into embryo proper).
- **Placental Hormones:** hCG, hPL, Estrogens, Progestogens; **Relaxin** is secreted by the **ovary** in later phase of pregnancy.
- **Lactation (Updated NCERT):** Milk produced in mammary alveoli is stored in lumens, passes through mammary tubules $\\to$ ducts $\\to$ ampulla $\\to$ lactiferous duct through which milk is **expressed** (updated NCERT phrasing replacing "sucked out").
`,
    trap_lines: [
      'At ovulation (Day 14), the Graafian follicle releases a SECONDARY OOCYTE (arrested in Metaphase II), NOT a mature ovum.',
      'Second meiotic division of the secondary oocyte completes ONLY at the entry of sperm into its cytoplasm!',
      'Updated NCERT wording: Through the lactiferous duct, milk is EXPRESSED (not sucked out).',
      'Fertilization occurs specifically in the AMPULLARY region (ampulla) of the fallopian tube (older texts said ampullary-isthmic junction).',
      'Relaxin is secreted by the OVARY (not placenta) during the later phase of pregnancy; hCG, hPL, and relaxin are produced ONLY during pregnancy.',
      'Spermiogenesis = Spermatids -> Spermatozoa; Spermiation = Release of sperms from Sertoli cells into lumen of seminiferous tubules.',
      'Progesterone is essential for MAINTENANCE of the endometrium; Estrogen drives proliferation of the endometrium.',
      'First polar body is formed during Meiosis I before ovulation; second polar body forms AFTER sperm entry.',
      'No new oogonia are formed or added after birth in human females (millions formed in fetal ovary, only 60,000-80,000 primary follicles remain per ovary at puberty).',
      'Cortical granules / Zona pellucida changes induced by sperm contact prevent polyspermy.',
    ],
    revision_capsule: [
      '1 Primary Spermatocyte -> 4 Sperms | 1 Primary Oocyte -> 1 Ovum + Polar bodies.',
      'Day 14 LH Surge -> Ovulation of Secondary Oocyte (Metaphase II).',
      'Corpus luteum -> Progesterone (maintains endometrium).',
      'Blastocyst = Trophoblast (implantation) + Inner Cell Mass (stem cells -> embryo).',
      'Lactation path: Alveoli -> Tubules -> Ducts -> Ampulla -> Lactiferous duct (milk expressed).',
      'First fetal sign: Heart sound after 1 month; limbs/digits by 2nd month; eyelashes/eyelids separate by 24 weeks.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220402',
    chapter_id: STARTER_CHAPTER_IDS.zooExcretory,
    markdown_content: `# Excretory Products and their Elimination

## 1. Nitrogenous Wastes & Excretory Organs
- **Ammonotelism:** $NH_3$ (most toxic, requires maximum water) — Bony fishes, aquatic amphibians, aquatic insects.
- **Ureotelism:** Urea (moderate water) — Mammals, many terrestrial amphibians, marine fishes.
- **Uricotelism:** Uric acid (least toxic, pellet/paste) — Reptiles, birds, land snails, insects.

---

## 2. Urine Formation & Nephron Segments (Updated NCERT)

| Segment | Key Transport & NCERT-Exact Secretion |
|---|---|
| **Glomerulus** | Ultrafiltration ($\\text{GFR} \\approx 125\\text{ mL/min} = 180\\text{ L/day}$); $99\\%$ reabsorbed |
| **PCT (Proximal Convoluted Tubule)** | Reabsorbs $70-80\\%$ electrolytes & water (simple cuboidal brush-border). **Selectively secretes $H^+$ and $NH_3$ ONLY** into filtrate (updated NCERT!) |
| **Descending Limb (Loop of Henle)** | Permeable to **water**, almost impermeable to electrolytes $\\to$ concentrates filtrate |
| **Ascending Limb (Loop of Henle)** | Impermeable to **water**, allows transport of electrolytes ($NaCl$) $\\to$ dilutes filtrate |
| **DCT (Distal Convoluted Tubule)** | Conditional reabsorption of $Na^+$ & water; selectively secretes $H^+, K^+$, and $NH_3$ |
| **Collecting Duct** | Large water reabsorption (under **ADH**); allows small amount of **urea** into medullary interstitium |

---

## 3. Counter-Current Mechanism & Regulation
- **Osmolarity Gradient:** Increases from **$300\\text{ mOsmol L}^{-1}$** in cortex to **$1200\\text{ mOsmol L}^{-1}$** in inner medulla (maintained by **NaCl** and **Urea** between Loop of Henle & Vasa recta).
- **RAAS (JGA):** Low GFR/BP $\\to$ JG cells release **Renin** $\\to$ Angiotensinogen $\\to$ Angiotensin I $\\to$ **Angiotensin II** (vasoconstrictor + stimulates adrenal cortex to release **Aldosterone**).
- **ANF (Atrial Natriuretic Factor):** Released by heart atria on high BP $\\to$ causes **vasodilation** (checks RAAS).
`,
    trap_lines: [
      'UPDATED NCERT: PCT selectively secretes ONLY H+ and NH3 into the filtrate (K+ was removed from PCT secretion in the rationalized NCERT; DCT still secretes H+, K+, and NH3).',
      'Descending limb of Loop of Henle is permeable to WATER and impermeable to electrolytes; Ascending limb is impermeable to WATER.',
      'Normal GFR = 125 mL/min (180 L/day), while normal urine output is 1 to 1.5 L/day (~99% of filtrate is reabsorbed).',
      'Inner medullary osmolarity reaches 1200 mOsmol/L (4x cortical osmolarity of 300 mOsmol/L).',
      'ANF (Atrial Natriuretic Factor) is the ONLY hormone that opposes RAAS by causing vasodilation and lowering blood pressure.',
      'Presence of Glucose (Glycosuria) and Ketone bodies (Ketonuria) in urine are indicative of Diabetes Mellitus.',
      'Diabetes INSIPIDUS is caused by deficiency of ADH (vasopressin), leading to excess dilute urine—NOT insulin deficiency.',
      'Podocytes of Bowman capsule form filtration slits / slit pores; Malpighian body = Glomerulus + Bowman capsule.',
      'Micturition is a neural reflex: stretching of urinary bladder stimulates CNS -> smooth muscle contraction + urethral sphincter RELAXATION.',
      'Human kidney excretes urine nearly FOUR times concentrated compared to initial filtrate.',
    ],
    revision_capsule: [
      'PCT = Brush-border cuboidal epithelium; 70-80% reabsorption; secretes H+ and NH3 only.',
      'Henle Loop: Descending -> Water out | Ascending -> Electrolytes out.',
      'DCT -> Conditional Na+/H2O reabsorption + secretes H+, K+, NH3.',
      'Medullary gradient = 300 -> 1200 mOsmol/L (NaCl + Urea).',
      'RAAS raises BP/GFR (Renin -> Ang II -> Aldosterone); ANF lowers BP.',
      'Flame cells (Platyhelminthes), Nephridia (Annelids), Malpighian tubules (Insects), Antennal glands (Crustaceans).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_ZOOLOGY_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330401',
    chapter_id: STARTER_CHAPTER_IDS.zooHumanRepro,
    title: 'Menstrual Cycle, Ovulation & Pregnancy Flow',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Menstrual Phase (Day 1-5): Progesterone drops"] --> B["Follicular Phase (Day 6-13): FSH + Estrogen"]
  B --> C["Day 14 LH Surge -> Ovulation of Secondary Oocyte (Metaphase II)"]
  C --> D["Luteal Phase (Day 15-28): Corpus Luteum -> Progesterone"]
  C --> E["Fertilization at Ampulla -> Completes Meiosis II -> Zygote"]
  E --> F["Morula -> Blastocyst (Trophoblast + Inner Cell Mass) -> Implantation"]
  F --> G["Parturition (Oxytocin) -> Lactation (Milk expressed via lactiferous duct)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330402',
    chapter_id: STARTER_CHAPTER_IDS.zooExcretory,
    title: 'Nephron Transport & RAAS Regulation',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Glomerulus: Ultrafiltration (GFR 125 mL/min)"] --> B["PCT: 70-80% Reabsorption + Secretes H+ & NH3 ONLY"]
  B --> C["Descending Henle Loop: Permeable to H2O"]
  C --> D["Ascending Henle Loop: Permeable to NaCl (Impermeable to H2O)"]
  D --> E["DCT: Conditional Na+/H2O + Secretes H+, K+, NH3"]
  E --> F["Collecting Duct: ADH Water Reabsorption -> 1200 mOsmol/L"]
  A --> G["Low GFR -> JGA Renin -> Ang II -> Aldosterone (RAAS) | Opposed by ANF"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_ZOOLOGY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444440401',
    chapter_id: STARTER_CHAPTER_IDS.zooHumanRepro,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'During ovulation around Day 14 of a 28-day human menstrual cycle, the Graafian follicle ruptures to release:',
    image_url: null,
    options: [
      'A secondary oocyte arrested at Metaphase-II',
      'A mature ovum that has completed Meiosis-II',
      'A primary oocyte arrested at Prophase-I',
      'A fertilized zygote',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Human Reproduction): The LH surge at mid-cycle (Day 14) ruptures the Graafian follicle and releases the **secondary oocyte** (arrested at Metaphase-II). Meiosis-II finishes only upon sperm entry.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440402',
    chapter_id: STARTER_CHAPTER_IDS.zooHumanRepro,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'According to updated NCERT, trace the exact pathway of milk from mammary gland alveoli until it is **expressed** out:',
    image_url: null,
    options: [
      'Alveoli -> Mammary tubules -> Mammary duct -> Mammary ampulla -> Lactiferous duct (milk expressed)',
      'Alveoli -> Mammary ampulla -> Mammary tubules -> Lactiferous duct -> Mammary duct',
      'Mammary tubules -> Alveoli -> Lactiferous duct -> Mammary ampulla',
      'Alveoli -> Lactiferous duct -> Mammary duct -> Mammary ampulla',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Updated): Milk from alveoli passes into mammary tubules -> mammary duct -> mammary ampulla -> lactiferous duct through which milk is **expressed** (updated NCERT phrasing).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440403',
    chapter_id: STARTER_CHAPTER_IDS.zooHumanRepro,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Which hormone is secreted by the **ovary** in the later phase of pregnancy and is NOT secreted by the placenta?',
    image_url: null,
    options: ['Relaxin', 'hCG', 'hPL', 'Progesterone'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: During the later phase of pregnancy, **relaxin** is secreted by the ovary, whereas hCG and hPL are secreted by the placenta.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440404',
    chapter_id: STARTER_CHAPTER_IDS.zooHumanRepro,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'In humans, fertilization normally takes place in which part of the female reproductive tract?',
    image_url: null,
    options: [
      'Ampullary region of the fallopian tube',
      'Isthmus of the fallopian tube',
      'Infundibulum near fimbriae',
      'Cervical canal',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Fertilization can only occur if the ovum and sperms are transported simultaneously to the **ampullary region** of the fallopian tube.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440405',
    chapter_id: STARTER_CHAPTER_IDS.zooHumanRepro,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which layer of the blastocyst attaches to the endometrium during implantation, and which part contains stem cells giving rise to all tissues/organs?',
    image_url: null,
    options: [
      'Trophoblast attaches to endometrium; Inner Cell Mass contains stem cells',
      'Inner Cell Mass attaches to endometrium; Trophoblast forms embryo',
      'Zona pellucida attaches directly; Trophoblast contains stem cells',
      'Corona radiata attaches; Morula contains stem cells',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: The outer **trophoblast** layer gets attached to the endometrium and the **inner cell mass** differentiates into the embryo (containing stem cells).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440406',
    chapter_id: STARTER_CHAPTER_IDS.zooExcretory,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'According to the latest rationalized NCERT textbook, the **Proximal Convoluted Tubule (PCT)** helps maintain pH and ionic balance of body fluids by selective secretion of which ions/molecules into the filtrate?',
    image_url: null,
    options: [
      '$H^+$ and $NH_3$ only',
      '$H^+$, $K^+$, and $NH_3$',
      '$K^+$ and $HCO_3^-$ only',
      '$Na^+$ and $Cl^-$ only',
    ],
    correct_index: 0,
    explanation:
      'Updated NCERT Class 11 (Excretory Products and their Elimination): PCT helps maintain pH and ionic balance by selective secretion of **$H^+$ and $NH_3$** into the filtrate and by absorption of $HCO_3^-$ from it ($K^+$ was removed from PCT secretion in the updated NCERT).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440407',
    chapter_id: STARTER_CHAPTER_IDS.zooExcretory,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which segment of the nephron is **impermeable to water** but allows transport of electrolytes actively or passively?',
    image_url: null,
    options: [
      'Ascending limb of Loop of Henle',
      'Descending limb of Loop of Henle',
      'Proximal Convoluted Tubule (PCT)',
      'Collecting duct under ADH',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: The ascending limb of Loop of Henle is impermeable to water but allows active or passive transport of electrolytes, diluting the filtrate as it moves upward.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440408',
    chapter_id: STARTER_CHAPTER_IDS.zooExcretory,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Which factor acts as a **check** on the Renin-Angiotensin mechanism by causing vasodilation and decreasing blood pressure?',
    image_url: null,
    options: [
      'Atrial Natriuretic Factor (ANF)',
      'Aldosterone',
      'Angiotensin II',
      'Antidiuretic Hormone (ADH)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: An increase in blood flow to the atria of the heart causes release of **ANF**, which causes vasodilation and decreases blood pressure, acting as a check on RAAS.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440409',
    chapter_id: STARTER_CHAPTER_IDS.zooExcretory,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'The medullary interstitial osmolarity gradient in human kidneys increases from the cortex to the inner medulla between:',
    image_url: null,
    options: [
      '$300\\text{ mOsmol L}^{-1}$ to $1200\\text{ mOsmol L}^{-1}$',
      '$100\\text{ mOsmol L}^{-1}$ to $600\\text{ mOsmol L}^{-1}$',
      '$1200\\text{ mOsmol L}^{-1}$ to $300\\text{ mOsmol L}^{-1}$',
      '$300\\text{ mOsmol L}^{-1}$ to $450\\text{ mOsmol L}^{-1}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: The osmolarity gradient runs from $300\\text{ mOsmol L}^{-1}$ in the cortex to about $1200\\text{ mOsmol L}^{-1}$ in the inner medulla, mainly due to $NaCl$ and urea.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440410',
    chapter_id: STARTER_CHAPTER_IDS.zooExcretory,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Presence of **glucose** (glycosuria) and **ketone bodies** (ketonuria) in urine are clinical indicators of:',
    image_url: null,
    options: [
      'Diabetes mellitus',
      'Diabetes insipidus',
      'Glomerulonephritis',
      'Renal calculi',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Glycosuria and ketonuria in urine are indicative of **Diabetes mellitus** (unlike Diabetes insipidus, which is caused by ADH deficiency).',
    difficulty: 'easy',
  },
];

export const ZOOLOGY_SYNOPSES: Synopsis[] = [
  ...CORE_ZOOLOGY_SYNOPSES,
  ...ZOOLOGY_PART1_SYNOPSES,
  ...ZOOLOGY_PART2_SYNOPSES,
];

export const ZOOLOGY_MINDMAPS: Mindmap[] = [
  ...CORE_ZOOLOGY_MINDMAPS,
  ...ZOOLOGY_PART1_MINDMAPS,
  ...ZOOLOGY_PART2_MINDMAPS,
];

export const ZOOLOGY_QUESTIONS: Question[] = [
  ...CORE_ZOOLOGY_QUESTIONS,
  ...ZOOLOGY_PART1_QUESTIONS,
  ...ZOOLOGY_PART2_QUESTIONS,
  ...NEET_2024_ZOOLOGY_QUESTIONS,
  ...NEET_2023_ZOOLOGY_QUESTIONS,
  ...NEET_2022_ZOOLOGY_QUESTIONS,
  ...NEET_2021_ZOOLOGY_QUESTIONS,
  ...NEET_2020_ZOOLOGY_QUESTIONS,
  ...NEET_2019_ZOOLOGY_QUESTIONS,
  ...NEET_2025_ZOOLOGY_QUESTIONS,
];
