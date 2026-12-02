import type { Mindmap, Question, Synopsis } from '../../types/database';
import { STARTER_CHAPTER_IDS } from './chapters';
import {
  CHEMISTRY_11_PART1_MINDMAPS,
  CHEMISTRY_11_PART1_QUESTIONS,
  CHEMISTRY_11_PART1_SYNOPSES,
} from './chemistryClass11Part1';
import {
  CHEMISTRY_11_PART2_MINDMAPS,
  CHEMISTRY_11_PART2_QUESTIONS,
  CHEMISTRY_11_PART2_SYNOPSES,
} from './chemistryClass11Part2';
import {
  CHEMISTRY_12_PART1_MINDMAPS,
  CHEMISTRY_12_PART1_QUESTIONS,
  CHEMISTRY_12_PART1_SYNOPSES,
} from './chemistryClass12Part1';
import {
  CHEMISTRY_12_PART2_MINDMAPS,
  CHEMISTRY_12_PART2_QUESTIONS,
  CHEMISTRY_12_PART2_SYNOPSES,
} from './chemistryClass12Part2';
import { NEET_2024_CHEMISTRY_QUESTIONS } from './neet2024Chemistry';
import { NEET_2023_CHEMISTRY_QUESTIONS } from './neet2023Chemistry';
import { NEET_2022_CHEMISTRY_QUESTIONS } from './neet2022Chemistry';
import { NEET_2021_CHEMISTRY_QUESTIONS } from './neet2021Chemistry';
import { NEET_2020_CHEMISTRY_QUESTIONS } from './neet2020Chemistry';
import { NEET_2019_CHEMISTRY_QUESTIONS } from './neet2019Chemistry';
import { NEET_2025_CHEMISTRY_QUESTIONS } from './neet2025Chemistry';

const CORE_CHEMISTRY_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220201',
    chapter_id: STARTER_CHAPTER_IDS.chemBonding,
    markdown_content: `# Chemical Bonding and Molecular Structure

## 1. VSEPR Theory & Hybridization
Steric Number ($SN$) = $\\dfrac{1}{2}(V + M - C + A)$, where $V$ = valence $e^-$ on central atom, $M$ = monovalent atoms, $C$ = cationic charge, $A$ = anionic charge.

| Steric No. & Lone Pairs | Hybridization | Shape (Geometry) | Examples |
|---|---|---|---|
| $SN = 4, LP = 0$ | $sp^3$ | Tetrahedral ($109.5^\\circ$) | $CH_4, NH_4^+$ |
| $SN = 4, LP = 1$ | $sp^3$ | Trigonal Pyramidal | $NH_3$ ($107^\\circ$) |
| $SN = 4, LP = 2$ | $sp^3$ | Bent / V-shape | $H_2O$ ($104.5^\\circ$) |
| $SN = 5, LP = 2$ | $sp^3d$ | T-shaped | $ClF_3, BrF_3$ |
| $SN = 5, LP = 3$ | $sp^3d$ | Linear | $XeF_2, I_3^-$ |
| $SN = 6, LP = 2$ | $sp^3d^2$ | Square Planar | $XeF_4$ |

---

## 2. Molecular Orbital Theory (MOT)
- **Up to 14 $e^-$ ($B_2, C_2, N_2$):** $\\sigma 1s < \\sigma^* 1s < \\sigma 2s < \\sigma^* 2s < (\\pi 2p_x = \\pi 2p_y) < \\sigma 2p_z < (\\pi^* 2p_x = \\pi^* 2p_y) < \\sigma^* 2p_z$.
- **Above 14 $e^-$ ($O_2, F_2, Ne_2$):** $\\sigma 2p_z$ lies **below** $\\pi 2p_x = \\pi 2p_y$.
- **Bond Order:** $\\text{BO} = \\dfrac{N_b - N_a}{2}$.
- **Magnetic Behavior:** Unpaired $e^-$ $\\rightarrow$ **Paramagnetic** ($O_2, B_2, NO$); All paired $\\rightarrow$ **Diamagnetic** ($N_2, C_2, F_2, O_2^{2-}$).

---

## 3. Dipole Moment & Hydrogen Bonding
- $\\mu = q \\times d$ (Debye, $1\\text{ D} = 3.3356 \\times 10^{-30}\\text{ C}\\cdot\\text{m}$).
- **$NH_3$ vs $NF_3$:** $\\mu(NH_3) = 1.47\\text{ D} > \\mu(NF_3) = 0.23\\text{ D}$ because in $NH_3$ orbital dipole reinforces bond dipoles, while in $NF_3$ they oppose.
- **Intramolecular H-bond:** *o*-Nitrophenol (steam volatile); **Intermolecular H-bond:** *p*-Nitrophenol (higher boiling point).
`,
    trap_lines: [
      'C2 molecule has BOTH bonds as pi bonds (4 electrons in π2px and π2py)—zero sigma bond in valence shell!',
      'B2 is paramagnetic (two unpaired electrons in degenerate π2px and π2py), while C2 is diamagnetic.',
      'In PCl5 (sp3d), axial bonds are LONGER and weaker than equatorial bonds due to greater repulsion.',
      'Lone pairs in trigonal bipyramidal (sp3d) geometry ALWAYS occupy equatorial positions first (e.g., SF4 see-saw, ClF3 T-shaped, XeF2 linear).',
      'o-Nitrophenol is steam volatile due to INTRAMOLECULAR H-bonding; p-nitrophenol has higher BP due to INTERMOLECULAR H-bonding.',
      'O2+ has bond order 2.5 (stronger, shorter bond than O2), whereas O2- has 1.5 and O2(2-) has 1.0 (diamagnetic).',
      'NH3 has a much higher dipole moment than NF3 even though F is more electronegative than H.',
      'CO is isoelectronic with N2 (14 e-, bond order 3.0) and NO+ (14 e-, bond order 3.0).',
      'He2 does not exist because its bond order is 0 (Nb = Na = 2), whereas H2+ and He2+ exist with BO = 0.5.',
      'Boiling point order of Group 16 hydrides: H2O >> H2Te > H2Se > H2S (H2O highest due to H-bonding).',
    ],
    revision_capsule: [
      'Bond Order ∝ Bond Enthalpy ∝ 1 / Bond Length.',
      '14 e- species (N2, CO, NO+, CN-) all have Bond Order = 3.',
      'Isoelectronic species with same geometry: CO2 & N3- (linear, sp).',
      'sp3d lone pairs -> always equatorial.',
      'Order of repulsion: LP-LP > LP-BP > BP-BP.',
      'Fajan Rule: Small cation + large anion + high charge -> high covalent character.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220202',
    chapter_id: STARTER_CHAPTER_IDS.chemElectro,
    markdown_content: `# Electrochemistry

## 1. Galvanic Cell & Nernst Equation
- **Anode** = Oxidation (negative in Galvanic cell); **Cathode** = Reduction (positive).
- **Standard Cell Potential:** $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ (both in reduction potentials).
- **Nernst Equation at $298\\text{ K}$:**
$$
E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.0591}{n}\\log_{10} Q
$$
- **Gibbs Energy & Equilibrium:** $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303\\,RT\\log_{10} K_c$.

---

## 2. Conductance & Kohlrausch's Law
- **Conductivity ($\\kappa$):** $\\kappa = G \\times G^*$ where $G^* = l/A$ (cell constant).
- **Molar Conductivity ($\\Lambda_m$):** $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{M}\\;(\\text{S cm}^2\\text{ mol}^{-1})$.
- **Effect of Dilution:** $\\kappa$ **decreases** on dilution (fewer ions/unit volume), while $\\Lambda_m$ **increases** on dilution (for weak electrolytes sharply via $\\alpha$ increase).
- **Kohlrausch Law:** $\\Lambda_m^\\circ = \\nu_+ \\lambda_+^\\circ + \\nu_- \\lambda_-^\\circ$; degree of dissociation $\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}$.

---

## 3. Electrolysis & Faraday's Laws

| Law / Battery | Key Equation / Products |
|---|---|
| **Faraday's 1st Law** | $w = Z Q = \\dfrac{E_{\\text{eq}}}{96500} I t$ ($1\\text{ F} \\approx 96500\\text{ C mol}^{-1}$) |
| **Faraday's 2nd Law** | $\\dfrac{w_1}{w_2} = \\dfrac{E_1}{E_2}$ |
| **Aqueous $NaCl$ Electrolysis** | Cathode: $H_2(g)$ (not $Na$); Anode: $Cl_2(g)$ (overpotential suppresses $O_2$) |
| **Lead Storage Battery** | Discharging: $Pb + PbO_2 + 2H_2SO_4 \\to 2PbSO_4 + 2H_2O$ |
`,
    trap_lines: [
      'On dilution, conductivity (κ) ALWAYS DECREASES, whereas molar conductivity (Λm) ALWAYS INCREASES.',
      'E°cell is an INTENSIVE property—never multiply E° by stoichiometric coefficients when balancing electrons, whereas ΔG° IS extensive.',
      'During electrolysis of aqueous NaCl, H2 is liberated at cathode (NOT Na) and Cl2 at anode due to overpotential of O2.',
      '1 Faraday = charge of 1 mole of electrons = 96487 C/mol (≈ 96500 C/mol).',
      'For strong electrolytes, Λm = Λ°m - A√c (Debye-Huckel-Onsager); for weak electrolytes, Λ°m is obtained ONLY via Kohlrausch Law, not extrapolation.',
      'In a Galvanic cell, anode is NEGATIVE and cathode is POSITIVE; in an Electrolytic cell, anode is POSITIVE and cathode is NEGATIVE.',
      'Standard Hydrogen Electrode (SHE) is assigned E° = 0.00 V at all temperatures.',
      'In H2-O2 fuel cell, efficiency (~70%) is much higher than thermal plants (~40%) and ΔG = -nFE.',
      'During recharging of Lead Storage Battery, the cell acts as an electrolytic cell and H2SO4 concentration INCREASES.',
      'Higher the standard reduction potential (E°red), stronger the OXIDISING agent (F2 has highest E° = +2.87 V).',
    ],
    revision_capsule: [
      'Nernst at 298 K: E = E° - (0.0591/n) log Q.',
      'ΔG° = -nFE°cell (spontaneous when E°cell > 0 and ΔG° < 0).',
      'Dilution: κ ↓, Λm ↑.',
      'Kohlrausch: Λ°m(CH3COOH) = Λ°m(CH3COONa) + Λ°m(HCl) - Λ°m(NaCl).',
      '1 mol Al3+ -> Al requires 3 F; 1 mol MnO4- -> Mn2+ requires 5 F.',
      'Anode ALWAYS = Oxidation (LOAN: Left Oxidation Anode Negative in Galvanic).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_CHEMISTRY_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330201',
    chapter_id: STARTER_CHAPTER_IDS.chemBonding,
    title: 'VSEPR, Hybridization & MOT Map',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Chemical Bonding"] --> B["VSEPR & Hybridization"]
  B --> B1["SN = 1/2 (V + M - C + A)"]
  B1 --> B2["sp3 (4): CH4, NH3, H2O"]
  B1 --> B3["sp3d (5): PCl5, SF4, ClF3, XeF2"]
  B1 --> B4["sp3d2 (6): SF6, BrF5, XeF4"]
  A --> C["Molecular Orbital Theory"]
  C --> C1["<=14 e-: π2p below σ2pz (B2, C2, N2)"]
  C --> C2[">14 e-: σ2pz below π2p (O2, F2)"]
  C --> C3["BO = (Nb - Na)/2 | Unpaired e- = Paramagnetic"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330202',
    chapter_id: STARTER_CHAPTER_IDS.chemElectro,
    title: 'Electrochemistry Formulas & Laws',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Electrochemistry"] --> B["Galvanic Cell"]
  B --> B1["Nernst: E = E° - (0.0591/n) log Q"]
  B --> B2["ΔG° = -nFE° = -2.303 RT log Kc"]
  A --> C["Conductance"]
  C --> C1["Λm = (κ × 1000)/M"]
  C --> C2["Dilution: κ ↓ | Λm ↑"]
  C --> C3["Kohlrausch: α = Λm / Λ°m"]
  A --> D["Electrolytic & Faraday"]
  D --> D1["w = (Eeq × I × t) / 96500"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444440201',
    chapter_id: STARTER_CHAPTER_IDS.chemBonding,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which of the following molecules has a **T-shaped** geometry with two lone pairs on the central atom?',
    image_url: null,
    options: ['$ClF_3$', '$NH_3$', '$SF_4$', '$XeF_4$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 4: $ClF_3$ has $sp^3d$ hybridization (3 bond pairs + 2 equatorial lone pairs), giving a bent T-shaped geometry.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440202',
    chapter_id: STARTER_CHAPTER_IDS.chemBonding,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Amongst the following, which species is **diamagnetic** and has a bond order of $1.0$?',
    image_url: null,
    options: ['$O_2^{2-}$', '$O_2^-$', '$O_2$', '$B_2$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 4: $O_2^{2-}$ has 18 electrons; both $\\pi^*2p_x$ and $\\pi^*2p_y$ orbitals are completely paired (diamagnetic) with $\\text{BO} = (10 - 8)/2 = 1.0$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440203',
    chapter_id: STARTER_CHAPTER_IDS.chemBonding,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Why does $NH_3$ have a much higher dipole moment ($1.47\\text{ D}$) than $NF_3$ ($0.23\\text{ D}$)?',
    image_url: null,
    options: [
      'In $NH_3$ the orbital dipole due to lone pair is in the same direction as resultant $N-H$ bond dipoles, whereas in $NF_3$ it opposes the $N-F$ bond dipoles',
      '$NH_3$ is planar while $NF_3$ is pyramidal',
      'Hydrogen is more electronegative than fluorine',
      '$NF_3$ has zero lone pairs on nitrogen',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 4: In $NH_3$, the orbital dipole of the lone pair adds to the resultant of the three $N-H$ dipoles; in $NF_3$, the lone pair orbital dipole opposes the three $N-F$ dipoles.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440204',
    chapter_id: STARTER_CHAPTER_IDS.chemBonding,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which of the following molecules contains **only $\\pi$ bonds** (no $\\sigma$ bond) in its valence molecular orbitals?',
    image_url: null,
    options: ['$C_2$', '$N_2$', '$O_2$', '$F_2$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 4: In $C_2$ (12 $e^-$), the 4 bonding electrons fill $(\\pi 2p_x)^2(\\pi 2p_y)^2$, so the double bond in $C_2$ consists of two $\\pi$ bonds.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440205',
    chapter_id: STARTER_CHAPTER_IDS.chemBonding,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Identify the molecule exhibiting **intramolecular** hydrogen bonding (making it steam volatile):',
    image_url: null,
    options: ['*o*-Nitrophenol', '*p*-Nitrophenol', '*m*-Nitrophenol', 'Water'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 4: *o*-Nitrophenol forms an intramolecular H-bond between $-OH$ and $-NO_2$, reducing intermolecular association and making it steam volatile.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440206',
    chapter_id: STARTER_CHAPTER_IDS.chemElectro,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Given $E^\\circ_{\\text{cell}} = 1.05\\text{ V}$ for the reaction $Ni_{(s)} + 2Ag^+_{(aq)} \\to Ni^{2+}_{(aq)} + 2Ag_{(s)}$, what is $\\Delta G^\\circ$? ($1\\text{ F} = 96500\\text{ C mol}^{-1}$)',
    image_url: null,
    options: [
      '$-202.65\\text{ kJ mol}^{-1}$',
      '$-101.32\\text{ kJ mol}^{-1}$',
      '$+202.65\\text{ kJ mol}^{-1}$',
      '$-405.30\\text{ kJ mol}^{-1}$',
    ],
    correct_index: 0,
    explanation:
      'Here $n = 2$. $\\Delta G^\\circ = -nFE^\\circ = -2 \\times 96500 \\times 1.05 = -202650\\text{ J mol}^{-1} = -202.65\\text{ kJ mol}^{-1}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440207',
    chapter_id: STARTER_CHAPTER_IDS.chemElectro,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'What happens to **conductivity ($\\kappa$)** and **molar conductivity ($\\Lambda_m$)** of an electrolytic solution on dilution?',
    image_url: null,
    options: [
      '$\\kappa$ decreases while $\\Lambda_m$ increases',
      'Both $\\kappa$ and $\\Lambda_m$ increase',
      '$\\kappa$ increases while $\\Lambda_m$ decreases',
      'Both $\\kappa$ and $\\Lambda_m$ decrease',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 2: Conductivity ($\\kappa$) decreases with dilution because the number of ions per unit volume decreases, whereas $\\Lambda_m = \\kappa V$ increases because total volume $V$ containing 1 mol increases more than $\\kappa$ decreases.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440208',
    chapter_id: STARTER_CHAPTER_IDS.chemElectro,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'How many Faradays of electricity are required to produce $20\\text{ g}$ of Calcium from molten $CaCl_2$? (Atomic mass of $Ca = 40\\text{ g mol}^{-1}$)',
    image_url: null,
    options: ['$1\\text{ F}$', '$2\\text{ F}$', '$0.5\\text{ F}$', '$4\\text{ F}$'],
    correct_index: 0,
    explanation:
      '$Ca^{2+} + 2e^- \\to Ca$. $1\\text{ mol } (40\\text{ g})$ Ca requires $2\\text{ F}$. Thus $20\\text{ g } (0.5\\text{ mol})$ requires $1\\text{ F}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440209',
    chapter_id: STARTER_CHAPTER_IDS.chemElectro,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'The molar conductivity of $0.025\\text{ mol L}^{-1}$ methanoic acid is $46.1\\text{ S cm}^2\\text{ mol}^{-1}$. If $\\Lambda^\\circ_m(H^+) = 349.6$ and $\\Lambda^\\circ_m(HCOO^-) = 54.6\\text{ S cm}^2\\text{ mol}^{-1}$, what is its degree of dissociation ($\\alpha$)?',
    image_url: null,
    options: ['$0.114$', '$0.228$', '$0.500$', '$0.057$'],
    correct_index: 0,
    explanation:
      'By Kohlrausch Law, $\\Lambda^\\circ_m(HCOOH) = 349.6 + 54.6 = 404.2\\text{ S cm}^2\\text{ mol}^{-1}$. Then $\\alpha = \\Lambda_m / \\Lambda^\\circ_m = 46.1 / 404.2 \\approx 0.114$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440210',
    chapter_id: STARTER_CHAPTER_IDS.chemElectro,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'On electrolysis of dilute aqueous $NaCl$ using platinum electrodes, the gas liberated at the **anode** is primarily:',
    image_url: null,
    options: ['$Cl_2$ (concentrated) / $O_2$ (very dilute)', '$Na$ metal', '$H_2$ gas', '$N_2$ gas'],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 2: At the anode, $Cl^-$ is oxidized to $Cl_2$ in aqueous $NaCl$ due to the overpotential of oxygen (though at extreme dilution $O_2$ is favored); $H_2$ is liberated at the cathode.',
    difficulty: 'medium',
  },
];

export const CHEMISTRY_SYNOPSES: Synopsis[] = [
  ...CORE_CHEMISTRY_SYNOPSES,
  ...CHEMISTRY_11_PART1_SYNOPSES,
  ...CHEMISTRY_11_PART2_SYNOPSES,
  ...CHEMISTRY_12_PART1_SYNOPSES,
  ...CHEMISTRY_12_PART2_SYNOPSES,
];

export const CHEMISTRY_MINDMAPS: Mindmap[] = [
  ...CORE_CHEMISTRY_MINDMAPS,
  ...CHEMISTRY_11_PART1_MINDMAPS,
  ...CHEMISTRY_11_PART2_MINDMAPS,
  ...CHEMISTRY_12_PART1_MINDMAPS,
  ...CHEMISTRY_12_PART2_MINDMAPS,
];

export const CHEMISTRY_QUESTIONS: Question[] = [
  ...CORE_CHEMISTRY_QUESTIONS,
  ...CHEMISTRY_11_PART1_QUESTIONS,
  ...CHEMISTRY_11_PART2_QUESTIONS,
  ...CHEMISTRY_12_PART1_QUESTIONS,
  ...CHEMISTRY_12_PART2_QUESTIONS,
  ...NEET_2024_CHEMISTRY_QUESTIONS,
  ...NEET_2023_CHEMISTRY_QUESTIONS,
  ...NEET_2022_CHEMISTRY_QUESTIONS,
  ...NEET_2021_CHEMISTRY_QUESTIONS,
  ...NEET_2020_CHEMISTRY_QUESTIONS,
  ...NEET_2019_CHEMISTRY_QUESTIONS,
  ...NEET_2025_CHEMISTRY_QUESTIONS,
];
