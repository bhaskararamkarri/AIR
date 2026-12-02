import type { Question } from '../../types/database';

export const NEET_2022_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444445021',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'What mass of $95\\%$ pure $CaCO_3$ will be required to neutralise $50\\text{ mL}$ of $0.5\\text{ M}$ $HCl$ solution according to the reaction:\n$$CaCO_{3(s)} + 2HCl_{(aq)} \\rightarrow CaCl_{2(aq)} + CO_{2(g)} + 2H_2O_{(l)}$$',
    image_url: null,
    options: [
      '$1.25\\text{ g}$',
      '$1.32\\text{ g}$',
      '$3.65\\text{ g}$',
      '$9.50\\text{ g}$',
    ],
    correct_index: 1,
    explanation:
      'Moles of $HCl = 0.5 \\times 0.050 = 0.025\\text{ mol}$. Moles of pure $CaCO_3$ needed $= 0.025/2 = 0.0125\\text{ mol} = 1.25\\text{ g}$. For $95\\%$ purity, sample mass $= \\dfrac{1.25}{0.95} \\approx 1.32\\text{ g}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445022',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'In one molal solution that contains $0.5\\text{ mole}$ of a solute, there is:',
    image_url: null,
    options: [
      '$500\\text{ mL}$ of solvent',
      '$500\\text{ g}$ of solvent',
      '$100\\text{ mL}$ of solvent',
      '$1000\\text{ g}$ of solvent',
    ],
    correct_index: 1,
    explanation:
      'Molality $m = \\dfrac{\\text{Moles of solute}}{\\text{Mass of solvent (in kg)}} \\implies 1 = \\dfrac{0.5}{w_{\\text{solvent}}} \\implies w_{\\text{solvent}} = 0.5\\text{ kg} = 500\\text{ g}$ of solvent.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445023',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which amongst the following is an **incorrect** statement according to Molecular Orbital Theory (MOT)?',
    image_url: null,
    options: [
      'The bond orders of $O_2^+$, $O_2$, $O_2^-$ and $O_2^{2-}$ are $2.5, 2, 1.5$ and $1$, respectively',
      '$C_2$ molecule has four electrons in its two degenerate $\\pi$ molecular orbitals',
      '$H_2^+$ ion has one electron',
      '$O_2^+$ ion is diamagnetic',
    ],
    correct_index: 3,
    explanation:
      '$O_2^+$ has $15$ electrons, leaving $1$ unpaired electron in a $\\pi^*2p$ antibonding orbital, so it is **paramagnetic** (not diamagnetic). All other statements are NCERT-correct.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445024',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Given below are two statements regarding hydrogen bonding and boiling points:\n**Statement I:** The boiling points of the following hydrides of group $16$ elements increases in the order: $H_2O < H_2S < H_2Se < H_2Te$.\n**Statement II:** The boiling points of these hydrides increase with increase in molar mass.',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correct_index: 1,
    explanation:
      'Statement I is incorrect because extensive intermolecular hydrogen bonding gives $H_2O$ the highest boiling point ($H_2S < H_2Se < H_2Te < H_2O$). Statement II is also incorrect for these hydrides because $H_2O$ (lowest molar mass) deviates sharply from the molar-mass order due to hydrogen bonding.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445025',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'The $\\text{pH}$ of the solution containing $50\\text{ mL}$ each of $0.10\\text{ M}$ sodium acetate and $0.01\\text{ M}$ acetic acid is (Given $\\text{p}K_a$ of $CH_3COOH = 4.57$):',
    image_url: null,
    options: [
      '$5.57$',
      '$3.57$',
      '$4.57$',
      '$2.57$',
    ],
    correct_index: 0,
    explanation:
      'Using Henderson–Hasselbalch equation for an acidic buffer with equal volumes mixed: $\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\text{Salt}]}{[\\text{Acid}]} = 4.57 + \\log\\left(\\dfrac{0.10}{0.01}\\right) = 4.57 + 1 = 5.57$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445026',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'In the neutral or faintly alkaline medium, $KMnO_4$ oxidises iodide into iodate. The change in oxidation state of manganese in this reaction is from:',
    image_url: null,
    options: [
      '$+7$ to $+4$',
      '$+6$ to $+4$',
      '$+7$ to $+3$',
      '$+6$ to $+5$',
    ],
    correct_index: 0,
    explanation:
      'In neutral or faintly alkaline solution, $2MnO_4^- + H_2O + I^- \\rightarrow 2MnO_2 + 2OH^- + IO_3^-$. Manganese changes from $+7$ (in $MnO_4^-$) to $+4$ (in $MnO_2$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445027',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'The graph showing a horizontal straight line parallel to the $x$-axis is a representation of kinetics of a reaction. The $y$ and $x$ axes for **zero** and **first-order** reactions, respectively, are:',
    image_url: null,
    options: [
      'Zero order ($y =$ concentration, $x =$ time); First order ($y = t_{1/2}$, $x =$ concentration)',
      'Zero order ($y =$ concentration, $x =$ time); First order ($y =$ rate constant, $x =$ concentration)',
      'Zero order ($y =$ rate, $x =$ concentration); First order ($y =$ rate, $x = t_{1/2}$)',
      'Zero order ($y =$ rate, $x =$ concentration); First order ($y = t_{1/2}$, $x =$ concentration)',
    ],
    correct_index: 3,
    explanation:
      'For a zero-order reaction, $\\text{Rate} = k[A]^0 = k$ is independent of concentration (horizontal line for $\\text{Rate}$ vs concentration). For a first-order reaction, $t_{1/2} = \\dfrac{0.693}{k}$ is independent of initial concentration (horizontal line for $t_{1/2}$ vs concentration).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445028',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'For a first order reaction $A \\rightarrow \\text{Products}$, initial concentration of $A$ is $0.1\\text{ M}$, which becomes $0.001\\text{ M}$ after $5\\text{ minutes}$. Rate constant for the reaction in $\\text{min}^{-1}$ is:',
    image_url: null,
    options: [
      '$1.3818$',
      '$0.9212$',
      '$0.4606$',
      '$0.2303$',
    ],
    correct_index: 1,
    explanation:
      '$k = \\dfrac{2.303}{t}\\log\\dfrac{[A]_0}{[A]_t} = \\dfrac{2.303}{5}\\log\\left(\\dfrac{0.1}{0.001}\\right) = \\dfrac{2.303}{5} \\times 2 = 0.9212\\text{ min}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445029',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Gadolinium ($Gd$, $Z = 64$) has a low value of **third ionisation enthalpy** because of:',
    image_url: null,
    options: [
      'Small size',
      'High exchange enthalpy',
      'High electronegativity',
      'High basic character',
    ],
    correct_index: 1,
    explanation:
      'Gadolinium has configuration $[\\text{Xe}]4f^7 5d^1 6s^2$. Losing the third electron ($5d^1$) leaves an extra-stable half-filled $4f^7$ subshell with very high exchange enthalpy.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445030',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'The IUPAC name of the complex $[Ag(H_2O)_2][Ag(CN)_2]$ is:',
    image_url: null,
    options: [
      'dicyanidosilver(II) diaquaargentate(II)',
      'diaquasilver(II) dicyanidoargentate(II)',
      'dicyanidosilver(I) diaquaargentate(I)',
      'diaquasilver(I) dicyanidoargentate(I)',
    ],
    correct_index: 3,
    explanation:
      'Each $Ag$ centre has $+1$ oxidation state ($2x + 0 - 2 = 0 \\implies x = +1$). The cationic entity $[Ag(H_2O)_2]^+$ is named diaquasilver(I) and the anionic entity $[Ag(CN)_2]^-$ is named dicyanidoargentate(I).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445031',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'The IUPAC name of the compound $\\text{BrCH}_2\\text{–CH}_2\\text{–CH(OH)–CH(CH}_3\\text{)–CH(Cl)–CH}_3$ is:',
    image_url: null,
    options: [
      '1-bromo-5-chloro-4-methylhexan-3-ol',
      '6-bromo-2-chloro-4-methylhexan-4-ol',
      '1-bromo-4-methyl-5-chlorohexan-3-ol',
      '6-bromo-4-methyl-2-chlorohexan-4-ol',
    ],
    correct_index: 0,
    explanation:
      'Principal functional group $-OH$ gets the lowest locant ($3$ rather than $4$, numbering from right to left). Substituents at C-1 (bromo), C-4 (methyl), C-5 (chloro) are listed alphabetically: 1-bromo-5-chloro-4-methylhexan-3-ol.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445032',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Kjeldahl\'s method for the estimation of nitrogen can be used to estimate the amount of nitrogen in which one of the following compounds?',
    image_url: null,
    options: [
      'Nitrobenzene',
      'Azobenzene',
      'Aniline',
      'Pyridine',
    ],
    correct_index: 2,
    explanation:
      'Kjeldahl\'s method is NOT applicable to compounds containing nitrogen in nitro groups ($-NO_2$), azo groups ($-N=N-$), or inside aromatic rings (pyridine). It works for **aniline** ($C_6H_5NH_2$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445033',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Given below are two statements:\n**Statement I:** $HCl + ZnCl_2$ is known as Lucas Reagent.\n**Statement II:** Primary alcohols are most reactive and immediately produce turbidity at room temperature on reaction with Lucas Reagent.',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correct_index: 2,
    explanation:
      'Conc. $HCl + \\text{anhydrous } ZnCl_2$ is Lucas reagent (Statement I is correct). **Tertiary** alcohols react immediately to produce turbidity at room temperature, while primary alcohols do not produce turbidity at room temperature (Statement II is incorrect).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445034',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Match List I (Products formed) with List II (Reaction of carbonyl compound with):\n(a) Cyanohydrin — (i) $NH_2OH$\n(b) Acetal — (ii) $RNH_2$\n(c) Schiff\'s base — (iii) Alcohol ($R\'OH$)\n(d) Oxime — (iv) $HCN$',
    image_url: null,
    options: [
      '(a)-(iii), (b)-(iv), (c)-(ii), (d)-(i)',
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(i), (b)-(iii), (c)-(ii), (d)-(iv)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
    ],
    correct_index: 3,
    explanation:
      'Carbonyl + $HCN \\to$ Cyanohydrin (iv); Aldehyde + $2\\,R\'OH \\to$ Acetal (iii); Carbonyl + $RNH_2 \\to$ Schiff\'s base/imine (ii); Carbonyl + $NH_2OH \\to$ Oxime (i).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445035',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which one of the following is **not** formed when acetone reacts with $2$-pentanone in the presence of dilute $NaOH$ followed by heating?',
    image_url: null,
    options: [
      '$4$-Methylpent-$3$-en-$2$-one',
      '$2$-Methylhept-$2$-en-$4$-one',
      '$4$-Methylhept-$3$-en-$2$-one',
      '$3$-Methylhept-$3$-en-$5$-one',
    ],
    correct_index: 1,
    explanation:
      'Self-aldol of acetone yields $4$-methylpent-$3$-en-$2$-one; cross-aldol pathways yield $4$-methylhept-$3$-en-$2$-one$ and $3$-methylhept-$3$-en-$5$-one$ (or related $\\alpha,\\beta$-unsaturated ketones). $2$-Methylhept-$2$-en-$4$-one cannot form from these carbonyl/enolate partners.',
    difficulty: 'hard',
  },
  {
    id: '44444444-4444-4444-8444-444444445036',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'In the reaction sequence $RMgX + CO_2 \\xrightarrow{\\text{dry ether}} Y \\xrightarrow{H_3O^+} RCOOH$, the intermediate $Y$ is:',
    image_url: null,
    options: [
      '$RCOO^-\\,Mg^+X$',
      '$(RCOO)_2Mg$',
      '$RCOOMg_2X$',
      '$R_2C=O$',
    ],
    correct_index: 0,
    explanation:
      'Grignard reagent $RMgX$ adds nucleophilically to dry ice ($CO_2$) in dry ether to give the magnesium carboxylate salt $RCOO^-\\,Mg^+X$ ($Y$), which on acidification ($H_3O^+$) gives carboxylic acid $RCOOH$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445037',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Given below are two statements:\n**Statement I:** Primary aliphatic amines react with $HNO_2$ to give unstable diazonium salts.\n**Statement II:** Primary aromatic amines react with $HNO_2$ to form diazonium salts which are stable even above $300\\text{ K}$.',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correct_index: 2,
    explanation:
      'Aliphatic diazonium salts are unstable and liberate $N_2$ rapidly even at low temperature (Statement I correct). Aromatic diazonium salts are stable only for a short time at $273\\text{–}278\\text{ K}$ ($0\\text{–}5^\\circ\\text{C}$) and decompose above $300\\text{ K}$ (Statement II incorrect).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445038',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Given below are two statements regarding atomic orbitals:\n**Statement I:** The number of radial nodes in a $3p$ orbital is $1$ and the number of angular nodes is $1$.\n**Statement II:** The total number of nodes in any orbital with principal quantum number $n$ is $(n - 1)$.',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correct_index: 0,
    explanation:
      'For $3p$ ($n=3, l=1$): radial nodes $= n - l - 1 = 1$, angular nodes $= l = 1$, total nodes $= n - 1 = 2$. Both statements match NCERT Class 11 Structure of Atom.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445039',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'The correct order of **first ionisation enthalpy** ($\\Delta_i H_1$) among the second-period elements $Be, B, C, N, O$ is:',
    image_url: null,
    options: [
      '$B < Be < C < O < N$',
      '$Be < B < C < N < O$',
      '$B < Be < C < N < O$',
      '$Be < B < C < O < N$',
    ],
    correct_index: 0,
    explanation:
      '$Be$ ($1s^2 2s^2$) has higher $\\Delta_i H_1$ than $B$ ($1s^2 2s^2 2p^1$) due to greater penetration of $2s$ electrons; $N$ ($2p^3$) has higher $\\Delta_i H_1$ than $O$ ($2p^4$) due to half-filled stability. Hence $B < Be < C < O < N$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445040',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'For a reaction at $298\\text{ K}$, $\\Delta H^\\circ = -40\\text{ kJ mol}^{-1}$ and $\\Delta S^\\circ = -100\\text{ J K}^{-1}\\text{ mol}^{-1}$. At what temperature condition will the reaction be **spontaneous**?',
    image_url: null,
    options: [
      'At all temperatures',
      'Below $400\\text{ K}$',
      'Above $400\\text{ K}$',
      'Never spontaneous',
    ],
    correct_index: 1,
    explanation:
      'Equilibrium temperature $T_{\\text{eq}} = \\dfrac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\dfrac{-40000}{-100} = 400\\text{ K}$. Since both $\\Delta H < 0$ and $\\Delta S < 0$, $\\Delta G = \\Delta H - T\\Delta S < 0$ when $T < 400\\text{ K}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445041',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which alkene on **reductive ozonolysis** ($O_3$, followed by $Zn/H_2O$) gives exclusively **propanone (acetone)** as the only organic product?',
    image_url: null,
    options: [
      '2-Methylbut-2-ene',
      '2,3-Dimethylbut-2-ene',
      '2-Methylpropene',
      'But-2-ene',
    ],
    correct_index: 1,
    explanation:
      'Cleavage of the double bond in $2,3$-dimethylbut-$2$-ene, $(CH_3)_2C=C(CH_3)_2$, gives two molecules of propanone ($(CH_3)_2C=O$) only.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445042',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'The standard electrode potential $E^\\circ_{\\text{cell}}$ for the Daniell cell $Zn_{(s)} | Zn^{2+}_{(1\\text{ M})} || Cu^{2+}_{(1\\text{ M})} | Cu_{(s)}$ (given $E^\\circ_{Zn^{2+}/Zn} = -0.76\\text{ V}$, $E^\\circ_{Cu^{2+}/Cu} = +0.34\\text{ V}$) is:',
    image_url: null,
    options: [
      '$+0.42\\text{ V}$',
      '$-1.10\\text{ V}$',
      '$+1.10\\text{ V}$',
      '$-0.42\\text{ V}$',
    ],
    correct_index: 2,
    explanation:
      '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = +0.34 - (-0.76) = +1.10\\text{ V}$ (NCERT Class 12 Electrochemistry).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445043',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Reaction of bromoethane ($C_2H_5Br$) with alcoholic **silver cyanide ($AgCN$)** yields predominantly:',
    image_url: null,
    options: [
      'Propanenitrile ($C_2H_5CN$)',
      'Ethyl isocyanide ($C_2H_5NC$)',
      'Ethylamine',
      'Diethyl ether',
    ],
    correct_index: 1,
    explanation:
      '$AgCN$ is predominantly covalent, so nitrogen is the attacking nucleophilic site of the ambident cyanide group, yielding **isocyanide** ($C_2H_5NC$) as the major product (whereas ionic $KCN$ yields nitrile $C_2H_5CN$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445044',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Heating **phenol** with chloroform ($CHCl_3$) in aqueous $NaOH$ followed by acidification introduces a $-CHO$ group at the *ortho* position. This named reaction is:',
    image_url: null,
    options: [
      'Kolbe\'s reaction',
      'Reimer–Tiemann reaction',
      'Williamson synthesis',
      'Friedel–Crafts acylation',
    ],
    correct_index: 1,
    explanation:
      'In the **Reimer–Tiemann reaction**, phenol reacts with $CHCl_3$ and aq. $NaOH$ (via dichlorocarbene intermediate) followed by acidification to yield **salicylaldehyde** ($2$-hydroxybenzaldehyde).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445045',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'According to NCERT, the correct decreasing order of **basic strength** of ethyl-substituted amines in **aqueous solution** is:',
    image_url: null,
    options: [
      '$(C_2H_5)_3N > (C_2H_5)_2NH > C_2H_5NH_2 > NH_3$',
      '$(C_2H_5)_2NH > (C_2H_5)_3N > C_2H_5NH_2 > NH_3$',
      '$(C_2H_5)_2NH > C_2H_5NH_2 > (C_2H_5)_3N > NH_3$',
      '$C_2H_5NH_2 > (C_2H_5)_2NH > (C_2H_5)_3N > NH_3$',
    ],
    correct_index: 1,
    explanation:
      'Due to the interplay of $+I$ effect, steric hindrance, and solvation of substituted ammonium cations in water, the aqueous basicity order for ethylamines is $(C_2H_5)_2NH > (C_2H_5)_3N > C_2H_5NH_2 > NH_3$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445046',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which of the following disaccharides is a **non-reducing sugar**?',
    image_url: null,
    options: [
      'Maltose',
      'Lactose',
      'Sucrose',
      'Cellobiose',
    ],
    correct_index: 2,
    explanation:
      'In **sucrose**, the glycosidic linkage ($\\alpha$-D-glucose C1 and $\\beta$-D-fructose C2) involves both reducing hemiacetal/hemiketal carbons, so neither unit can open to an aldehyde/ketone; hence it is a non-reducing sugar.',
    difficulty: 'easy',
  },
];
