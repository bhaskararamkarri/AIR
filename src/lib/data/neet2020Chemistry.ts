import type { Question } from '../../types/database';

export const NEET_2020_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444447020',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'The freezing point depression constant ($K_f$) of benzene is $5.12\\text{ K kg mol}^{-1}$. The **freezing point depression** for the solution of molality $0.078\\text{ m}$ containing a non-electrolyte solute in benzene is (rounded off up to two decimal places):',
    image_url: null,
    options: ['$0.40\\text{ K}$', '$0.60\\text{ K}$', '$0.80\\text{ K}$', '$0.20\\text{ K}$'],
    correct_index: 0,
    explanation:
      'For a non-electrolyte, van\'t Hoff factor $i = 1$. Hence $\\Delta T_f = i K_f m = 1 \\times 5.12 \\times 0.078 = 0.39936\\text{ K} \\approx 0.40\\text{ K}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447021',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text: "The mixture which shows **positive deviation** from Raoult's law is:",
    image_url: null,
    options: [
      'Acetone $+$ Chloroform',
      'Chloroethane $+$ Bromoethane',
      'Ethanol $+$ Acetone',
      'Benzene $+$ Toluene',
    ],
    correct_index: 2,
    explanation:
      'Adding acetone breaks some intermolecular hydrogen bonds in ethanol, weakening $A\\text{–}B$ interactions relative to pure $A\\text{–}A$ and $B\\text{–}B$ attractions and increasing vapour pressure (positive deviation).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447022',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'The number of **Faradays ($\\text{F}$)** required to produce $20\\text{ g}$ of calcium from molten $CaCl_2$ (Atomic mass of $Ca = 40\\text{ g mol}^{-1}$) is:',
    image_url: null,
    options: ['$4$', '$1$', '$2$', '$3$'],
    correct_index: 1,
    explanation:
      'Moles of $Ca = \\dfrac{20}{40} = 0.5\\text{ mol}$. Since $Ca^{2+} + 2e^- \\rightarrow Ca$, charge required $= 0.5 \\times 2 = 1\\text{ F}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447023',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'The rate constant for a **first-order reaction** is $4.606 \\times 10^{-3}\\text{ s}^{-1}$. The time required to reduce $2.0\\text{ g}$ of the reactant to $0.2\\text{ g}$ is:',
    image_url: null,
    options: ['$500\\text{ s}$', '$1000\\text{ s}$', '$100\\text{ s}$', '$200\\text{ s}$'],
    correct_index: 0,
    explanation:
      '$t = \\dfrac{2.303}{k}\\log_{10}\\left(\\dfrac{a}{a - x}\\right) = \\dfrac{2.303}{4.606 \\times 10^{-3}}\\log_{10}\\left(\\dfrac{2.0}{0.2}\\right) = \\dfrac{10^3}{2} \\times 1 = 500\\text{ s}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447024',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'The number of **protons, neutrons and electrons** in $^{175}_{71}\\text{Lu}$, respectively, are:',
    image_url: null,
    options: [
      '$175, 104$ and $71$',
      '$71, 104$ and $71$',
      '$104, 71$ and $71$',
      '$71, 71$ and $104$',
    ],
    correct_index: 1,
    explanation:
      'Atomic number $Z = 71$ gives $71$ protons and $71$ electrons in the neutral atom; neutrons $N = A - Z = 175 - 71 = 104$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447025',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Match the following **oxides** with their nature:\n(a) $CO$ — (i) Basic\n(b) $BaO$ — (ii) Neutral\n(c) $Al_2O_3$ — (iii) Acidic\n(d) $Cl_2O_7$ — (iv) Amphoteric',
    image_url: null,
    options: [
      '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)',
      '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)',
      '(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
    ],
    correct_index: 1,
    explanation:
      '$CO$ is a neutral oxide (ii), $BaO$ is basic (i), $Al_2O_3$ is amphoteric (iv), and $Cl_2O_7$ is strongly acidic (iii) (NCERT Class 11 Classification of Elements).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447026',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text: 'The calculated **spin-only magnetic moment** of $Cr^{2+}$ ion ($Z = 24$) is:',
    image_url: null,
    options: ['$5.92\\text{ BM}$', '$2.84\\text{ BM}$', '$3.87\\text{ BM}$', '$4.90\\text{ BM}$'],
    correct_index: 3,
    explanation:
      '$Cr^{2+}$ has configuration $[Ar]3d^4$ with $n = 4$ unpaired electrons. $\\mu = \\sqrt{n(n+2)} = \\sqrt{4(4+2)} = \\sqrt{24} \\approx 4.90\\text{ BM}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447027',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Urea reacts with water to form **A**, which decomposes to form **B**. When **B** is passed through $Cu^{2+}_{(aq)}$, a deep blue coloured solution **C** is formed. What is the formula of **C**?',
    image_url: null,
    options: [
      '$Cu(OH)_2$',
      '$CuCO_3 \\cdot Cu(OH)_2$',
      '$[Cu(NH_3)_4]^{2+}$',
      '$CuSO_4$',
    ],
    correct_index: 2,
    explanation:
      'Urea hydrolyses to ammonium carbonate (A), which decomposes to $NH_3$ gas (B). $NH_3$ coordinates with aqueous $Cu^{2+}$ to form the deep blue complex ion **$[Cu(NH_3)_4]^{2+}$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447028',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'According to **Molecular Orbital Theory (MOT)**, identify the molecule which **does not exist** (bond order $= 0$):',
    image_url: null,
    options: ['$Li_2$', '$C_2$', '$O_2$', '$He_2$'],
    correct_index: 3,
    explanation:
      '$He_2$ has $4$ electrons in configuration $(\\sigma_{1s})^2(\\sigma^*_{1s})^2$, giving bond order $= \\dfrac{2 - 2}{2} = 0$, so $He_2$ is unstable and does not exist.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447029',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Hydrolysis of sucrose is given by the reaction: $\\text{Sucrose} + H_2O \\rightleftharpoons \\text{Glucose} + \\text{Fructose}$. If the equilibrium constant ($K_c$) is $2 \\times 10^{13}$ at $300\\text{ K}$, the value of $\\Delta_r G^\\ominus$ at the same temperature will be:',
    image_url: null,
    options: [
      '$-8.314\\text{ J mol}^{-1}\\text{K}^{-1} \\times 300\\text{ K} \\times \\ln(2 \\times 10^{13})$',
      '$+8.314\\text{ J mol}^{-1}\\text{K}^{-1} \\times 300\\text{ K} \\times \\ln(2 \\times 10^{13})$',
      '$-8.314\\text{ J mol}^{-1}\\text{K}^{-1} \\times 300\\text{ K} \\times \\ln(3 \\times 10^{13})$',
      '$+8.314\\text{ J mol}^{-1}\\text{K}^{-1} \\times 300\\text{ K} \\times \\ln(4 \\times 10^{13})$',
    ],
    correct_index: 0,
    explanation:
      'Standard Gibbs free energy change relates to equilibrium constant by $\\Delta_r G^\\ominus = -RT \\ln K_c = -8.314 \\times 300 \\times \\ln(2 \\times 10^{13})\\text{ J mol}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447030',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'A **tertiary butyl carbocation** is more stable than a secondary butyl carbocation because of which of the following?',
    image_url: null,
    options: [
      '$-R$ effect of $-CH_3$ groups',
      'Hyperconjugation',
      '$-I$ effect of $-CH_3$ groups',
      '$+R$ effect of $-CH_3$ groups',
    ],
    correct_index: 1,
    explanation:
      '*tert*-Butyl carbocation $(CH_3)_3C^+$ has **$9$ $\\alpha$-hydrogens** participating in hyperconjugation (plus stronger $+I$ donation), compared to only $5$ $\\alpha$-hydrogens in *sec*-butyl carbocation.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447031',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Reaction between **acetone** and **methylmagnesium chloride** followed by hydrolysis will give:',
    image_url: null,
    options: [
      '*tert*-Butyl alcohol',
      'Isobutyl alcohol',
      'Isopropyl alcohol',
      '*sec*-Butyl alcohol',
    ],
    correct_index: 0,
    explanation:
      'Ketones react with Grignard reagents ($CH_3MgCl$) via nucleophilic addition followed by acidic hydrolysis to yield tertiary alcohols: $CH_3COCH_3 \\xrightarrow{CH_3MgCl,\\,H_3O^+} (CH_3)_3COH$ (*tert*-butyl alcohol).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447032',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Reaction between **benzaldehyde** and **acetophenone** in presence of dilute $NaOH$ is known as:',
    image_url: null,
    options: [
      "Cannizzaro's reaction",
      "Cross Cannizzaro's reaction",
      'Cross aldol condensation',
      'Aldol condensation',
    ],
    correct_index: 2,
    explanation:
      'Since acetophenone possesses $\\alpha$-hydrogens while benzaldehyde lacks $\\alpha$-hydrogens, base-catalysed condensation between two different carbonyl compounds gives a **cross aldol condensation** product (chalcone).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447033',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Nitration of aniline in strong acidic medium also gives $m$-nitroaniline along with $o$-nitroaniline and $p$-nitroaniline because:',
    image_url: null,
    options: [
      'In electrophilic substitution reactions, the amino group is *meta*-directive',
      'In strong acidic medium, the nitrate anion attacks at the *meta* position',
      'In strong acidic medium, aniline is protonated to form the *meta*-directing **anilinium ion**',
      'In the absence of substituents, the nitro group always enters the *meta* position',
    ],
    correct_index: 2,
    explanation:
      'In strongly acidic nitrating mixture, $-NH_2$ gets protonated to $-NH_3^+$ (**anilinium ion**), which is strongly deactivating and *meta*-directing, giving $\\sim 47\\%$ $m$-nitroaniline.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447034',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Which of the following amines will give a positive **carbylamine test** (foul-smelling isocyanide) on heating with chloroform and ethanolic $KOH$?',
    image_url: null,
    options: [
      'Dimethylamine ($(CH_3)_2NH$)',
      '$N$-Methylaniline ($C_6H_5NHCH_3$)',
      'Triethylamine ($(C_2H_5)_3N$)',
      'Aniline ($C_6H_5NH_2$)',
    ],
    correct_index: 3,
    explanation:
      'Only **primary amines** (both aliphatic and aromatic, such as **aniline**) respond to the carbylamine reaction to produce isocyanides; $2^\\circ$ and $3^\\circ$ amines do not.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447035',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text: 'Which of the following is a **basic amino acid**?',
    image_url: null,
    options: ['Serine', 'Alanine', 'Tyrosine', 'Lysine'],
    correct_index: 3,
    explanation:
      '**Lysine** (and arginine/histidine) contains an extra amino group in its side chain relative to carboxyl groups, making it a basic amino acid; alanine is neutral, while serine and tyrosine carry hydroxyl/phenolic groups.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447036',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text: '**Sucrose** on hydrolysis gives:',
    image_url: null,
    options: [
      '$\\alpha$-D-Glucose $+$ $\\beta$-D-Glucose',
      '$\\alpha$-D-Glucose $+$ $\\beta$-D-Fructose',
      '$\\alpha$-D-Fructose $+$ $\\beta$-D-Fructose',
      '$\\beta$-D-Glucose $+$ $\\alpha$-D-Fructose',
    ],
    correct_index: 1,
    explanation:
      'Sucrose is a non-reducing disaccharide held by a glycosidic linkage between $C1$ of **$\\alpha$-D-glucose** and $C2$ of **$\\beta$-D-fructose**, yielding equimolar amounts of both upon hydrolysis.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447037',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'What is the **limiting reagent** and mass of water formed when $10\\text{ g}$ of $H_2$ reacts completely with $64\\text{ g}$ of $O_2$ according to $2H_{2(g)} + O_{2(g)} \\rightarrow 2H_2O_{(l)}$?',
    image_url: null,
    options: [
      '$H_2$ is limiting; $90\\text{ g}$ of $H_2O$ is formed',
      '$O_2$ is limiting; $72\\text{ g}$ of $H_2O$ is formed',
      '$O_2$ is limiting; $36\\text{ g}$ of $H_2O$ is formed',
      '$H_2$ is limiting; $72\\text{ g}$ of $H_2O$ is formed',
    ],
    correct_index: 1,
    explanation:
      'Moles of $H_2 = 10/2 = 5\\text{ mol}$; moles of $O_2 = 64/32 = 2\\text{ mol}$. Since $2\\text{ mol}$ $O_2$ needs $4\\text{ mol}$ $H_2$, **$O_2$ is completely consumed first (limiting reagent)** and produces $2 \\times 2 = 4\\text{ mol}$ of $H_2O = 4 \\times 18 = 72\\text{ g}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447038',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'How many **radial nodes** and **angular nodes**, respectively, are present in a **$4p$ orbital**?',
    image_url: null,
    options: ['$2$ and $1$', '$1$ and $2$', '$3$ and $1$', '$2$ and $2$'],
    correct_index: 0,
    explanation:
      'For $4p$: principal quantum number $n = 4$, azimuthal quantum number $l = 1$. Radial nodes $= n - l - 1 = 4 - 1 - 1 = 2$; angular nodes $= l = 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447039',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Why does **fluorine** have a less negative **electron gain enthalpy** ($-328\\text{ kJ mol}^{-1}$) than **chlorine** ($-349\\text{ kJ mol}^{-1}$)?',
    image_url: null,
    options: [
      'Chlorine has higher electronegativity than fluorine',
      'The incoming electron enters the relatively compact $2p$ subshell of fluorine and experiences strong inter-electronic repulsion',
      'Fluorine lacks $d$-orbitals in its valence shell to expand its octet',
      'Fluorine has a lower ionisation enthalpy than chlorine',
    ],
    correct_index: 1,
    explanation:
      'Due to the small atomic size of fluorine, adding an electron to the compact $2p$ orbital causes significant electron–electron repulsion compared to the larger $3p$ orbital of chlorine (NCERT Class 11 Ch. 3).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447040',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Which pair of molecules possesses **zero net dipole moment** ($\\mu = 0$) due to symmetrical cancellation of bond dipoles?',
    image_url: null,
    options: [
      '$NH_3$ and $NF_3$',
      '$BF_3$ and $CO_2$',
      '$H_2O$ and $SO_2$',
      '$CHCl_3$ and $BeF_2$',
    ],
    correct_index: 1,
    explanation:
      '$BF_3$ (trigonal planar, symmetrical) and $CO_2$ (linear, symmetrical) have equal bond dipoles oriented symmetrically so the resultant dipole moment is zero.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447041',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'In the contact process equilibrium $2SO_{2(g)} + O_{2(g)} \\rightleftharpoons 2SO_{3(g)}$ ($\\Delta H = -196.6\\text{ kJ mol}^{-1}$), which change shifts the equilibrium to produce **more $SO_3$**?',
    image_url: null,
    options: [
      'Increasing temperature and decreasing pressure',
      'Decreasing temperature and increasing pressure',
      'Adding an inert gas at constant volume',
      'Increasing the volume of the reaction vessel',
    ],
    correct_index: 1,
    explanation:
      'Since $\\Delta H < 0$ (exothermic) and $\\Delta n_g = 2 - 3 = -1 < 0$ (fewer gaseous moles on product side), Le Chatelier\'s principle favours forward $SO_3$ formation at **low temperature and high pressure**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447042',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'In the balanced acidic permanganate–oxalate redox reaction $2MnO_4^- + 5C_2O_4^{2-} + 16H^+ \\rightarrow 2Mn^{2+} + 10CO_2 + 8H_2O$, how many moles of electrons are transferred per mole of $C_2O_4^{2-}$ oxidised?',
    image_url: null,
    options: ['$1\\text{ mol}$', '$2\\text{ mol}$', '$5\\text{ mol}$', '$10\\text{ mol}$'],
    correct_index: 1,
    explanation:
      'Carbon changes from $+3$ in $C_2O_4^{2-}$ to $+4$ in $2CO_2$. Because there are two carbon atoms per oxalate ion, oxidation of $1\\text{ mol}$ of $C_2O_4^{2-}$ releases **$2\\text{ mol}$ of electrons**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444447043',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Addition of $HBr$ to **propene** ($CH_3CH=CH_2$) in the **presence of benzoyl peroxide** yields which major product?',
    image_url: null,
    options: [
      '$2$-Bromopropane',
      '$1$-Bromopropane',
      '$1,2$-Dibromopropane',
      'Propan-$1$-ol',
    ],
    correct_index: 1,
    explanation:
      'Only $HBr$ (not $HCl$ or $HI$) shows the **peroxide effect (Kharasch / anti-Markovnikov free-radical addition)**, yielding **$1$-bromopropane** via the more stable secondary radical intermediate.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447044',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'For a **zero-order reaction** $A \\rightarrow \\text{Products}$ with initial concentration $[A]_0$ and rate constant $k$, what is the expression for its **half-life period ($t_{1/2}$)**?',
    image_url: null,
    options: [
      '$\\dfrac{0.693}{k}$',
      '$\\dfrac{[A]_0}{2k}$',
      '$\\dfrac{1}{k[A]_0}$',
      '$\\dfrac{2k}{[A]_0}$',
    ],
    correct_index: 1,
    explanation:
      'From the zero-order integrated rate law $k = \\dfrac{[A]_0 - [A]}{t}$, substituting $[A] = \\dfrac{[A]_0}{2}$ gives $t_{1/2} = \\dfrac{[A]_0}{2k}$ (directly proportional to $[A]_0$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447045',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'What is the IUPAC name of the linkage isomer pair $[Co(NH_3)_5(NO_2)]Cl_2$ (yellow–brown isomer, $N$-bonded)?',
    image_url: null,
    options: [
      'Pentaamminenitrocobalt(III) chloride',
      'Pentaamminenitrito-N-cobalt(III) chloride',
      'Pentaamminenitrito-O-cobalt(III) chloride',
      'Pentaamminecobalt(II) nitrite chloride',
    ],
    correct_index: 1,
    explanation:
      'According to IUPAC nomenclature in NCERT Class 12 Coordination Compounds, the ambidentate $NO_2^-$ ligand bonded through nitrogen is named **nitrito-N**, giving **pentaamminenitrito-N-cobalt(III) chloride**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444447046',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Why are **haloarenes** (such as chlorobenzene) much less reactive towards nucleophilic substitution ($S_N$) than haloalkanes under ordinary conditions?',
    image_url: null,
    options: [
      'Because the $C\\text{–}X$ bond in haloarenes has partial double-bond character due to resonance and $sp^2$ carbon hybridisation',
      'Because phenyl carbocation formed in $S_N1$ is exceptionally stable',
      'Because electron-rich aromatic rings attract incoming nucleophiles strongly',
      'Because $C\\text{–}Cl$ bond in chlorobenzene is longer and weaker than in chloroethane',
    ],
    correct_index: 0,
    explanation:
      'In haloarenes, lone pairs on halogen conjugate with the $\\pi$-ring (partial double-bond character), the $C(sp^2)\\text{–}X$ bond is shorter and stronger, phenyl cation is unstable, and $\\pi$-electron repulsion hinders nucleophilic attack.',
    difficulty: 'easy',
  },
];
