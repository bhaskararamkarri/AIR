import type { Question } from '../../types/database';

export const NEET_2023_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444443020',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'If $20\\text{ g}$ of $\\text{CaCO}_3$ is treated with $100\\text{ mL}$ of $20\\%$ ($\\text{w/v}$) aqueous $\\text{HCl}$ solution according to $\\text{CaCO}_3 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2$, what mass of $\\text{CO}_2$ is produced? (Molar masses: $\\text{CaCO}_3 = 100\\text{ g mol}^{-1}$, $\\text{HCl} = 36.5\\text{ g mol}^{-1}$, $\\text{CO}_2 = 44\\text{ g mol}^{-1}$)',
    image_url: null,
    options: ['$22.4\\text{ g}$', '$8.80\\text{ g}$', '$4.40\\text{ g}$', '$2.20\\text{ g}$'],
    correct_index: 1,
    explanation:
      'Moles of $\\text{CaCO}_3 = \\dfrac{20}{100} = 0.2\\text{ mol}$ (requires $0.4\\text{ mol}$ $\\text{HCl}$). Available $\\text{HCl} = \\dfrac{20}{36.5} \\approx 0.548\\text{ mol}$ (in excess). Hence $\\text{CaCO}_3$ is limiting, yielding $0.2\\text{ mol}$ $\\text{CO}_2 = 0.2 \\times 44 = 8.80\\text{ g}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443021',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'What is the **molarity** ($M$) of an aqueous solution prepared by dissolving $4.0\\text{ g}$ of solid $\\text{NaOH}$ (molar mass $= 40\\text{ g mol}^{-1}$) in sufficient water to make $250\\text{ mL}$ of solution?',
    image_url: null,
    options: ['$0.1\\text{ M}$', '$0.2\\text{ M}$', '$0.4\\text{ M}$', '$0.8\\text{ M}$'],
    correct_index: 2,
    explanation:
      'Moles of $\\text{NaOH} = \\dfrac{4.0}{40} = 0.1\\text{ mol}$ and volume $V = 0.250\\text{ L}$. Molarity $M = \\dfrac{0.1}{0.250} = 0.4\\text{ mol L}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443022',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'How many **radial nodes** and **angular nodes** are present in a **$4d$** atomic orbital, respectively?',
    image_url: null,
    options: ['$1$ and $2$', '$2$ and $1$', '$3$ and $2$', '$2$ and $2$'],
    correct_index: 0,
    explanation:
      'For a $4d$ orbital ($n = 4, l = 2$), radial nodes $= n - l - 1 = 4 - 2 - 1 = 1$, and angular nodes $= l = 2$. Total nodes $= n - 1 = 3$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443023',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Among the isoelectronic ions $\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+$, and $\\text{Mg}^{2+}$, which option represents the correct **decreasing** order of ionic radius?',
    image_url: null,
    options: [
      '$\\text{Mg}^{2+} > \\text{Na}^+ > \\text{F}^- > \\text{O}^{2-} > \\text{N}^{3-}$',
      '$\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+}$',
      '$\\text{O}^{2-} > \\text{N}^{3-} > \\text{F}^- > \\text{Mg}^{2+} > \\text{Na}^+$',
      '$\\text{F}^- > \\text{O}^{2-} > \\text{N}^{3-} > \\text{Na}^+ > \\text{Mg}^{2+}$',
    ],
    correct_index: 1,
    explanation:
      'In an isoelectronic series ($10$ electrons each), ionic radius decreases steadily as nuclear charge ($Z$) increases from $+7$ ($\\text{N}^{3-}$) to $+12$ ($\\text{Mg}^{2+}$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443024',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Among the species $\\text{NH}_3, \\text{AlCl}_3, \\text{BeCl}_2, \\text{CCl}_4,$ and $\\text{PCl}_5$, what is the total number of molecules **NOT** having $8$ electrons around the central atom in its valence shell?',
    image_url: null,
    options: ['$2$', '$4$', '$1$', '$3$'],
    correct_index: 3,
    explanation:
      '$\\text{NH}_3$ ($6 + 2 = 8\\,e^-$) and $\\text{CCl}_4$ ($8\\,e^-$) obey the octet rule, whereas $\\text{AlCl}_3$ ($6\\,e^-$), $\\text{BeCl}_2$ ($4\\,e^-$), and $\\text{PCl}_5$ ($10\\,e^-$) do not—totalling **$3$ species**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443025',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Intermolecular forces (attractive and repulsive forces between interacting particles) include:\nA. Dipole–dipole forces\nB. Dipole–induced dipole forces\nC. Hydrogen bonding\nD. Covalent bonding\nE. Dispersion forces\nChoose the most appropriate answer:',
    image_url: null,
    options: [
      'A, B, C and D are correct',
      'A, B, C and E are correct',
      'A, C, D and E are correct',
      'B, C, D and E are correct',
    ],
    correct_index: 1,
    explanation:
      'Covalent bonding is an **intramolecular** chemical bond holding atoms within a molecule, whereas dipole–dipole, dipole–induced dipole, hydrogen bonding, and dispersion forces are **intermolecular** interactions.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443026',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'In a $\\text{PCl}_5$ molecule (trigonal bipyramidal geometry, $sp^3d$ hybridisation), why are the two **axial $\\text{P–Cl}$ bonds** slightly longer and weaker than the three **equatorial $\\text{P–Cl}$ bonds**?',
    image_url: null,
    options: [
      'Axial chlorine atoms form $\\pi$-bonds with phosphorus $d$-orbitals',
      'Each axial bond pair suffers $90^\\circ$ repulsions from three equatorial bond pairs, whereas equatorial pairs experience only two $90^\\circ$ repulsions',
      'Phosphorus exhibits different oxidation states along axial and equatorial directions',
      'Equatorial bonds are formed by pure unhybridised $s$-orbitals',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Chemical Bonding, axial $\\text{P–Cl}$ bond pairs experience greater repulsion ($3$ right-angle interactions at $90^\\circ$ with equatorial pairs) than equatorial bond pairs ($2$ at $90^\\circ$), making axial bonds slightly longer ($240\\text{ pm}$ vs $202\\text{ pm}$) and more reactive.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443027',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which equation represents the correct thermodynamic relationship between change in enthalpy ($\\Delta H$) and change in internal energy ($\\Delta U$) for a chemical reaction involving ideal gases at constant temperature $T$ and pressure?',
    image_url: null,
    options: [
      '$\\Delta H + \\Delta U = \\Delta n_g R$',
      '$\\Delta H = \\Delta U - \\Delta n_g RT$',
      '$\\Delta H = \\Delta U + \\Delta n_g RT$',
      '$\\Delta H - \\Delta U = -\\Delta n_g RT$',
    ],
    correct_index: 2,
    explanation:
      'From $H = U + PV$, at constant temperature and pressure $\\Delta H = \\Delta U + P\\Delta V = \\Delta U + \\Delta n_g RT$, where $\\Delta n_g$ is moles of gaseous products minus gaseous reactants.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443028',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'What is the **$pH$** at $298\\text{ K}$ of a basic buffer solution containing $0.1\\text{ M } \\text{NH}_4\\text{OH}$ ($pK_b = 4.74$) and $0.1\\text{ M } \\text{NH}_4\\text{Cl}$? ($pK_w = 14$ at $298\\text{ K}$)',
    image_url: null,
    options: ['$4.74$', '$7.00$', '$9.26$', '$11.26$'],
    correct_index: 2,
    explanation:
      'By Henderson–Hasselbalch for a basic buffer, $pOH = pK_b + \\log\\dfrac{[\\text{Salt}]}{[\\text{Base}]} = 4.74 + \\log\\left(\\dfrac{0.1}{0.1}\\right) = 4.74$. Thus $pH = 14 - 4.74 = 9.26$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443029',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'In the balanced ionic equation in acidic medium:\n$\\text{Cr}_2\\text{O}_7^{2-} + a\\text{SO}_3^{2-} + b\\text{H}^+ \\to 2\\text{Cr}^{3+} + a\\text{SO}_4^{2-} + c\\text{H}_2\\text{O}$\nWhat are the stoichiometric coefficients $a$, $b$, and $c$, respectively?',
    image_url: null,
    options: [
      '$a = 3, b = 8, c = 4$',
      '$a = 2, b = 6, c = 3$',
      '$a = 3, b = 6, c = 3$',
      '$a = 1, b = 14, c = 7$',
    ],
    correct_index: 0,
    explanation:
      'One $\\text{Cr}_2\\text{O}_7^{2-}$ accepts $6e^-$ ($2\\text{Cr}^{+6} \\to 2\\text{Cr}^{+3}$), while each $\\text{SO}_3^{2-}$ loses $2e^-$ ($\\text{S}^{+4} \\to \\text{S}^{+6}$), giving $a = 3$. Balancing oxygen ($7 + 9 = 16$ left vs $12 + c$ right) yields $c = 4$ $\\text{H}_2\\text{O}$ and $b = 8$ $\\text{H}^+$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443030',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'The number of $\\sigma$-bonds, $\\pi$-bonds, and lone pairs of electrons present in a **pyridine** ($\\text{C}_5\\text{H}_5\\text{N}$) molecule are, respectively:',
    image_url: null,
    options: ['$12, 2, 1$', '$11, 2, 0$', '$12, 3, 0$', '$11, 3, 1$'],
    correct_index: 3,
    explanation:
      'Pyridine has a $6$-membered aromatic ring ($6$ ring $\\sigma$-bonds + $5$ $\\text{C–H}$ $\\sigma$-bonds $= 11\\,\\sigma$-bonds), $3$ conjugated double bonds ($3\\,\\pi$-bonds), and $1$ unshared $sp^2$ lone pair on the nitrogen atom.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443031',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'In **Lassaigne\'s test**, when both nitrogen and sulphur are present in an organic compound, acidification of sodium fusion extract followed by addition of $\\text{Fe}^{3+}$ ions produces a blood-red colour due to the formation of:',
    image_url: null,
    options: [
      '$\\text{Fe}_4[\\text{Fe(CN)}_6]_3 \\cdot x\\text{H}_2\\text{O}$',
      '$\\text{NaSCN}$',
      '$[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$',
      '$[\\text{Fe(SCN)}]^{2+}$',
    ],
    correct_index: 3,
    explanation:
      'Sodium fusion with both N and S forms sodium thiocyanate ($\\text{NaSCN}$), which reacts with $\\text{Fe}^{3+}$ to yield the blood-red complex cation $[\\text{Fe(SCN)}]^{2+}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443032',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Treating ethyl bromide ($\\text{CH}_3\\text{CH}_2\\text{Br}$) with metallic sodium in dry ether in the **Wurtz reaction** yields which major alkane?',
    image_url: null,
    options: ['Ethane', 'Propane', '$n$-Butane', 'Isobutane'],
    correct_index: 2,
    explanation:
      'In the Wurtz coupling reaction, $2\\text{CH}_3\\text{CH}_2\\text{Br} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3\\text{ (}n\\text{-Butane)} + 2\\text{NaBr}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443033',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Assuming complete dissociation of strong electrolytes, which $0.1\\text{ m}$ aqueous solution will exhibit the **highest freezing point**?',
    image_url: null,
    options: [
      '$0.1\\text{ m}$ $\\text{Al}_2(\\text{SO}_4)_3$',
      '$0.1\\text{ m}$ $\\text{CaCl}_2$',
      '$0.1\\text{ m}$ $\\text{NaCl}$',
      '$0.1\\text{ m}$ Glucose',
    ],
    correct_index: 3,
    explanation:
      'Depression in freezing point $\\Delta T_f = i K_f m$. Glucose is a non-electrolyte ($i = 1$), producing the smallest $\\Delta T_f$ (vs $i = 2, 3, 5$ for the salts) and therefore the highest freezing point ($T_f = 0^\\circ\\text{C} - \\Delta T_f$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443034',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'The conductivity of a centimolar solution of $\\text{KCl}$ at $25^\\circ\\text{C}$ is $0.0210\\text{ }\\Omega^{-1}\\text{cm}^{-1}$ and the resistance of the cell containing the solution at $25^\\circ\\text{C}$ is $60\\text{ }\\Omega$. The value of the **cell constant** is:',
    image_url: null,
    options: ['$3.28\\text{ cm}^{-1}$', '$1.26\\text{ cm}^{-1}$', '$3.34\\text{ cm}^{-1}$', '$1.34\\text{ cm}^{-1}$'],
    correct_index: 1,
    explanation:
      'Cell constant $G^* = \\kappa \\times R = 0.0210\\text{ }\\Omega^{-1}\\text{cm}^{-1} \\times 60\\text{ }\\Omega = 1.26\\text{ cm}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443035',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'For a certain reaction with rate law $\\text{Rate} = k[A]^2[B]$, if the initial concentration of $A$ is **tripled** while keeping the concentration of $B$ constant, the initial rate will:',
    image_url: null,
    options: [
      'Increase by a factor of $6$',
      'Increase by a factor of $9$',
      'Increase by a factor of $27$',
      'Decrease by a factor of $9$',
    ],
    correct_index: 1,
    explanation:
      'Because the reaction is second order in $A$, tripling $[A]$ yields $\\text{Rate}\' = k(3[A])^2[B] = 9\\,k[A]^2[B] = 9 \\times \\text{Rate}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443036',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'The stability of $\\text{Cu}^{2+}$ salts is greater than that of $\\text{Cu}^+$ salts in aqueous solution primarily due to:',
    image_url: null,
    options: [
      'Lower enthalpy of atomization of copper',
      'Much higher negative hydration enthalpy of $\\text{Cu}^{2+}_{(aq)}$',
      'Very low second ionization enthalpy of copper',
      'Relatively low first ionization enthalpy of copper',
    ],
    correct_index: 1,
    explanation:
      'Although the second ionization enthalpy of $\\text{Cu}$ is high, the much more negative **hydration energy** of $\\text{Cu}^{2+}_{(aq)}$ compared to $\\text{Cu}^+_{(aq)}$ more than compensates for $\\Delta_i H_2$, making $\\text{Cu}^{2+}$ more stable in water.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443037',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'What is the approximate **spin-only magnetic moment** (in Bohr Magnetons, BM) of aqueous $\\text{Mn}^{2+}$ ion? (Atomic number of $\\text{Mn} = 25$)',
    image_url: null,
    options: ['$3.87\\text{ BM}$', '$4.90\\text{ BM}$', '$5.92\\text{ BM}$', '$1.73\\text{ BM}$'],
    correct_index: 2,
    explanation:
      '$\\text{Mn}^{2+}$ has electronic configuration $[\\text{Ar}]3d^5$ ($5$ unpaired electrons). Spin-only magnetic moment $\\mu = \\sqrt{n(n+2)} = \\sqrt{5(5+2)} = \\sqrt{35} \\approx 5.92\\text{ BM}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443038',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text: 'Identify the **homoleptic** coordination complex among the following:',
    image_url: null,
    options: [
      'Diamminechloridonitrito-$N$-platinum(II)',
      'Pentaamminecarbonatocobalt(III) chloride',
      'Triamminetriaquachromium(III) chloride',
      'Potassium trioxalatoaluminate(III)',
    ],
    correct_index: 3,
    explanation:
      'Potassium trioxalatoaluminate(III), $\\text{K}_3[\\text{Al}(\\text{C}_2\\text{O}_4)_3]$, contains only one kind of ligand ($\\text{C}_2\\text{O}_4^{2-}$) around $\\text{Al}^{3+}$, making it homoleptic; all other complexes have two or more ligand types.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443039',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'The spin-only magnetic moments of the coordination ions $[\\text{CoF}_6]^{3-}$ and $[\\text{Co(C}_2\\text{O}_4)_3]^{3-}$ ($\\text{Co}, Z = 27$) are, respectively:',
    image_url: null,
    options: [
      '$4.9\\text{ BM}$ and $0\\text{ BM}$',
      '$0\\text{ BM}$ and $4.9\\text{ BM}$',
      '$4.9\\text{ BM}$ and $4.9\\text{ BM}$',
      '$2.8\\text{ BM}$ and $0\\text{ BM}$',
    ],
    correct_index: 0,
    explanation:
      'In both complexes $\\text{Co}^{3+}$ is $3d^6$. Weak-field $\\text{F}^-$ forms high-spin $[\\text{CoF}_6]^{3-}$ with $4$ unpaired electrons ($\\mu = \\sqrt{24} \\approx 4.9\\text{ BM}$), while strong-field $\\text{C}_2\\text{O}_4^{2-}$ pairs all $6$ electrons ($n=0, \\mu = 0\\text{ BM}$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443040',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Identify the major organic product obtained at the end of the following reaction sequence:\n$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{(i) } \\text{Cu}_2\\text{Br}_2 / \\text{HBr}} \\xrightarrow{\\text{(ii) } \\text{Mg / dry ether}} \\xrightarrow{\\text{(iii) } \\text{H}_2\\text{O}} \\text{ Product}$',
    image_url: null,
    options: [
      '$\\text{C}_6\\text{H}_6$ (Benzene)',
      '$\\text{C}_6\\text{H}_5\\text{MgBr}$',
      '$p\\text{-BrC}_6\\text{H}_4\\text{OH}$',
      '$\\text{C}_6\\text{H}_5\\text{OH}$ (Phenol)',
    ],
    correct_index: 0,
    explanation:
      'Step (i) Sandmeyer reaction gives bromobenzene ($\\text{C}_6\\text{H}_5\\text{Br}$); step (ii) yields phenylmagnesium bromide ($\\text{C}_6\\text{H}_5\\text{MgBr}$); step (iii) hydrolysis protonates the Grignard reagent to give **benzene ($\\text{C}_6\\text{H}_6$)**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443041',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'An organic compound $X$ on treatment with pyridinium chlorochromate ($\\text{PCC}$) in dichloromethane gives compound $Y$. Compound $Y$ reacts with $\\text{I}_2$ and alkali ($\\text{NaOH}$) to form yellow triiodomethane ($\\text{CHI}_3$). Compound $X$ is:',
    image_url: null,
    options: [
      '$\\text{CH}_3\\text{OH}$',
      '$\\text{CH}_3\\text{CH}_2\\text{OH}$',
      '$\\text{CH}_3\\text{COCH}_3$',
      '$\\text{CH}_3\\text{COOH}$',
    ],
    correct_index: 1,
    explanation:
      '$\\text{PCC}$ selectively oxidizes ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) to ethanal ($\\text{CH}_3\\text{CHO}$), which possesses the $\\text{CH}_3\\text{CO–}$ unit required to give a positive iodoform test ($\\text{CHI}_3$ precipitate).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443042',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Treating a carbonyl compound ($>\\text{C=O}$) with zinc amalgam and concentrated hydrochloric acid ($\\text{Zn-Hg / conc. HCl}$) reduces the carbonyl group into a methylene group ($-\\text{CH}_2-$). This transformation is called:',
    image_url: null,
    options: [
      'Rosenmund reduction',
      'Stephen reduction',
      'Clemmensen reduction',
      'Aldol condensation',
    ],
    correct_index: 2,
    explanation:
      'Per NCERT Aldehydes, Ketones and Carboxylic Acids, reduction of $>\\text{C=O}$ to $-\\text{CH}_2-$ using $\\text{Zn-Hg / conc. HCl}$ is the **Clemmensen reduction** (Wolff–Kishner uses $\\text{NH}_2\\text{NH}_2$ and $\\text{KOH}$ in ethylene glycol).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443043',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'When concentrated aqueous $\\text{NaOH}$ is heated with two equivalents of formaldehyde ($2\\text{HCHO}$), the **Cannizzaro reaction** yields which pair of products?',
    image_url: null,
    options: [
      'Ethanol and sodium acetate',
      'Methanol and sodium formate',
      'Methanal oxime and sodium carbonate',
      'Aldol ($3$-hydroxybutanal) only',
    ],
    correct_index: 1,
    explanation:
      'Aldehydes lacking an $\\alpha$-hydrogen undergo self oxidation-reduction (Cannizzaro disproportionation) on heating with conc. alkali: $2\\text{HCHO} + \\text{conc. NaOH} \\to \\text{CH}_3\\text{OH} + \\text{HCOONa}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443044',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Given below are two statements regarding **Gabriel phthalimide synthesis**:\n**Statement I:** Gabriel phthalimide synthesis is used for the preparation of primary aliphatic amines.\n**Statement II:** Aromatic primary amines (such as aniline) cannot be prepared by this method because aryl halides do not undergo nucleophilic substitution with the anion formed by phthalimide.\nChoose the correct option:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 0,
    explanation:
      'Gabriel synthesis cleanly yields $1^\\circ$ aliphatic amines from $R\\text{–}X$, whereas aryl halides resist $S_N2$ attack by potassium phthalimide, preventing synthesis of aniline. Both statements are true.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443045',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'An organic compound undergoes acid hydrolysis to yield two products. One product reacts with $\\text{NaNO}_2 / \\text{HCl}$ to give an alcohol that does not give the iodoform test, while the other product reduces both Tollens\' reagent and Fehling\'s solution. Identify the original compound:',
    image_url: null,
    options: [
      '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NC}$',
      '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CN}$',
      '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{ON=O}$',
      '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CON(CH}_3)_2$',
    ],
    correct_index: 0,
    explanation:
      'Hydrolysis of propyl isocyanide ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NC}$) produces propan-1-amine (giving propan-1-ol with $\\text{HNO}_2$, iodoform negative) and formic acid ($\\text{HCOOH}$, which reduces Tollens\' and Fehling\'s reagents due to its aldehydic $-\\text{CHO}$ motif).',
    difficulty: 'hard',
  },
];
