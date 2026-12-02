import type { Question } from '../../types/database';

export const NEET_2021_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444446026',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Match List I with List II:\n(a) $PCl_5$ — (i) Square pyramidal\n(b) $SF_6$ — (ii) Trigonal planar\n(c) $BrF_5$ — (iii) Octahedral\n(d) $BF_3$ — (iv) Trigonal bipyramidal',
    image_url: null,
    options: [
      '(a)-(iv), (b)-(iii), (c)-(i), (d)-(ii)',
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(iii), (b)-(i), (c)-(iv), (d)-(ii)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
    ],
    correct_index: 0,
    explanation:
      'According to VSEPR theory: $PCl_5$ ($5$ bp, $0$ lp) = trigonal bipyramidal (iv); $SF_6$ ($6$ bp, $0$ lp) = octahedral (iii); $BrF_5$ ($5$ bp, $1$ lp) = square pyramidal (i); $BF_3$ ($3$ bp, $0$ lp) = trigonal planar (ii).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446027',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      '$BF_3$ is a planar and electron-deficient compound. Hybridization and number of electrons around the central atom ($B$), respectively, are:',
    image_url: null,
    options: [
      '$sp^3$ and $4$',
      '$sp^3$ and $6$',
      '$sp^2$ and $6$',
      '$sp^2$ and $8$',
    ],
    correct_index: 2,
    explanation:
      'Boron in $BF_3$ has $3$ sigma bond pairs and $0$ lone pairs, giving **$sp^2$ hybridization** (trigonal planar) and $3 \\times 2 = 6$ valence electrons around boron (incomplete octet).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446028',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'The **dihedral angle** of the least stable conformer of ethane is:',
    image_url: null,
    options: [
      '$120^\\circ$',
      '$180^\\circ$',
      '$60^\\circ$',
      '$0^\\circ$',
    ],
    correct_index: 3,
    explanation:
      'In ethane, the **eclipsed conformation** has a dihedral angle of **$0^\\circ$** between C–H bonds on adjacent carbons, resulting in maximum torsional strain and lowest stability.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446029',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which of the following alkanes **cannot** be made in good yield by the **Wurtz reaction**?',
    image_url: null,
    options: [
      '$n$-Hexane',
      '$2,3$-Dimethylbutane',
      '$n$-Heptane',
      '$n$-Butane',
    ],
    correct_index: 2,
    explanation:
      'Wurtz synthesis gives symmetrical even-carbon alkanes ($R\\text{–}R$) in good yield from a single alkyl halide. **$n$-Heptane** has an odd number of carbons ($7$), requiring two different alkyl halides that produce a mixture of three alkanes in poor yield.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446030',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'The molar conductivities at infinite dilution ($\\Lambda^\\circ_m$) for $NaCl$, $HCl$ and $CH_3COONa$ are $126.45$, $426.16$ and $91.0\\text{ S cm}^2\\text{ mol}^{-1}$ respectively. The molar conductance of $CH_3COOH$ at infinite dilution is:',
    image_url: null,
    options: [
      '$201.28\\text{ S cm}^2\\text{ mol}^{-1}$',
      '$390.71\\text{ S cm}^2\\text{ mol}^{-1}$',
      '$698.28\\text{ S cm}^2\\text{ mol}^{-1}$',
      '$540.48\\text{ S cm}^2\\text{ mol}^{-1}$',
    ],
    correct_index: 1,
    explanation:
      'By Kohlrausch\'s law, $\\Lambda^\\circ_m(CH_3COOH) = \\Lambda^\\circ_m(HCl) + \\Lambda^\\circ_m(CH_3COONa) - \\Lambda^\\circ_m(NaCl) = 426.16 + 91.0 - 126.45 = 390.71\\text{ S cm}^2\\text{ mol}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446031',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'The correct sequence of **bond enthalpy** of $C\\text{–}X$ bond in halomethanes is:',
    image_url: null,
    options: [
      '$CH_3\\text{–F} < CH_3\\text{–Cl} < CH_3\\text{–Br} < CH_3\\text{–I}$',
      '$CH_3\\text{–F} > CH_3\\text{–Cl} > CH_3\\text{–Br} > CH_3\\text{–I}$',
      '$CH_3\\text{–F} < CH_3\\text{–Cl} > CH_3\\text{–Br} > CH_3\\text{–I}$',
      '$CH_3\\text{–Cl} > CH_3\\text{–F} > CH_3\\text{–Br} > CH_3\\text{–I}$',
    ],
    correct_index: 1,
    explanation:
      'As halogen atomic size increases from $F$ to $I$, the $C\\text{–}X$ bond length increases and bond enthalpy decreases monotonically: $CH_3\\text{–F} > CH_3\\text{–Cl} > CH_3\\text{–Br} > CH_3\\text{–I}$ (NCERT Class 12 Table 6.2).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446032',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'The major product formed when $2$-bromopentane is heated with sodium ethoxide in ethanol is:',
    image_url: null,
    options: [
      '$\\text{Pent-1-ene}$',
      '$\\text{cis-Pent-2-ene}$',
      '$\\text{trans-Pent-2-ene}$',
      '$\\text{2-Ethoxypentane}$',
    ],
    correct_index: 2,
    explanation:
      'Dehydrohalogenation ($E2$) with ethoxide follows **Saytzeff\'s rule**, forming the more substituted and sterically less hindered **_trans_-pent-2-ene** as the major product.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444446033',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'What is the IUPAC name of the organic compound formed when acetone ($CH_3COCH_3$) reacts with $C_2H_5MgBr$ in dry ether, followed by acid hydrolysis ($H_3O^+$)?',
    image_url: null,
    options: [
      '$2$-Methylbutan-$1$-ol',
      'Pentan-$2$-ol',
      'Pentan-$3$-ol',
      '$2$-Methylbutan-$2$-ol',
    ],
    correct_index: 3,
    explanation:
      'Nucleophilic addition of ethylmagnesium bromide to propanone followed by hydrolysis yields tertiary alcohol $(CH_3)_2C(OH)CH_2CH_3$, whose IUPAC name is **$2$-methylbutan-$2$-ol**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446034',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which of the following $3d$-metal ions exhibits the **maximum spin-only magnetic moment** ($5.92\\text{ BM}$) in its aqueous solution?',
    image_url: null,
    options: [
      '$Cr^{2+}$ ($Z=24$)',
      '$Mn^{2+}$ ($Z=25$)',
      '$Co^{2+}$ ($Z=27$)',
      '$Ni^{2+}$ ($Z=28$)',
    ],
    correct_index: 1,
    explanation:
      '$Mn^{2+}$ has configuration $3d^5$ with $n = 5$ unpaired electrons, giving $\\mu = \\sqrt{5(5+2)} = \\sqrt{35} \\approx 5.92\\text{ BM}$ (highest among the choices).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446035',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'During the estimation of nitrogen present in an organic compound by **Kjeldahl\'s method**, the ammonia evolved from $0.5\\text{ g}$ of the compound neutralised $10\\text{ mL}$ of $1\\text{ M}$ $H_2SO_4$. What is the percentage of nitrogen in the compound?',
    image_url: null,
    options: [
      '$28\\%$',
      '$56\\%$',
      '$42\\%$',
      '$14\\%$',
    ],
    correct_index: 1,
    explanation:
      'Using NCERT Class 11 GOC formula: $\\%N = \\dfrac{1.4 \\times \\text{Molarity} \\times 2 \\times V(\\text{mL})}{m(\\text{g})} = \\dfrac{1.4 \\times 1 \\times 2 \\times 10}{0.5} = 56\\%$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444446036',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which concentration unit is **independent of temperature** because it depends only on masses of solute and solvent?',
    image_url: null,
    options: [
      'Molarity ($M$)',
      'Normality ($N$)',
      'Molality ($m$)',
      'Volume percentage ($v/V$)',
    ],
    correct_index: 2,
    explanation:
      '**Molality** ($\\text{mol kg}^{-1}$) and **mole fraction** involve only mass ratios and do not change with thermal expansion of solution volume.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446037',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'According to **Heisenberg\'s uncertainty principle**, if uncertainty in position ($\\Delta x$) and uncertainty in velocity ($\\Delta v$) of a particle of mass $m$ are equal ($\\Delta x = \\Delta v$), then $\\Delta v$ equals:',
    image_url: null,
    options: [
      '$\\sqrt{\\dfrac{h}{\\pi}}$',
      '$\\dfrac{1}{2}\\sqrt{\\dfrac{h}{\\pi m}}$',
      '$\\dfrac{1}{2m}\\sqrt{\\dfrac{h}{\\pi}}$',
      '$\\sqrt{\\dfrac{h}{2\\pi m}}$',
    ],
    correct_index: 1,
    explanation:
      '$\\Delta x \\cdot m\\Delta v = \\dfrac{h}{4\\pi}$. Putting $\\Delta x = \\Delta v$ gives $(\\Delta v)^2 = \\dfrac{h}{4\\pi m} \\implies \\Delta v = \\dfrac{1}{2}\\sqrt{\\dfrac{h}{\\pi m}}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444446038',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which set consists exclusively of **neutral oxides** according to NCERT Class 11 Classification of Elements?',
    image_url: null,
    options: [
      '$CO,\\ NO,\\ N_2O$',
      '$Al_2O_3,\\ ZnO,\\ As_2O_3$',
      '$Cl_2O_7,\\ SO_2,\\ N_2O_5$',
      '$Na_2O,\\ BaO,\\ CaO$',
    ],
    correct_index: 0,
    explanation:
      'In NCERT Class 11 Ch. 3, **$CO, NO, N_2O$** are neutral oxides, **$Al_2O_3, ZnO, As_2O_3$** are amphoteric, $Cl_2O_7/SO_2/N_2O_5$ are acidic, and $Na_2O/BaO/CaO$ are basic.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446039',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'For the complete combustion of $1\\text{ mole}$ of solid naphthalene ($C_{10}H_8$) at $298\\text{ K}$: $C_{10}H_{8(s)} + 12O_{2(g)} \\rightarrow 10CO_{2(g)} + 4H_2O_{(l)}$, what is $\\Delta H - \\Delta U$?',
    image_url: null,
    options: [
      '$+2RT$',
      '$-2RT$',
      '$-4RT$',
      '$+6RT$',
    ],
    correct_index: 1,
    explanation:
      '$\\Delta n_g = n_{\\text{gaseous products}} - n_{\\text{gaseous reactants}} = 10 - 12 = -2$. Therefore $\\Delta H - \\Delta U = \\Delta n_g RT = -2RT$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446040',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'If the molar solubility of sparingly soluble salt $Ag_2CrO_4$ in pure water is $s\\text{ mol L}^{-1}$, what is the relation between its solubility product $K_{sp}$ and $s$?',
    image_url: null,
    options: [
      '$K_{sp} = s^2$',
      '$K_{sp} = 4s^3$',
      '$K_{sp} = 27s^4$',
      '$K_{sp} = 108s^5$',
    ],
    correct_index: 1,
    explanation:
      '$Ag_2CrO_{4(s)} \\rightleftharpoons 2Ag^+ + CrO_4^{2-}$. With $[Ag^+] = 2s$ and $[CrO_4^{2-}] = s$, $K_{sp} = (2s)^2(s) = 4s^3$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446041',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which of the following represents a **disproportionation reaction**?',
    image_url: null,
    options: [
      '$2H_2O_{2(aq)} \\rightarrow 2H_2O_{(l)} + O_{2(g)}$',
      '$CaCO_{3(s)} \\rightarrow CaO_{(s)} + CO_{2(g)}$',
      '$Zn_{(s)} + CuSO_{4(aq)} \\rightarrow ZnSO_{4(aq)} + Cu_{(s)}$',
      '$2KClO_{3(s)} \\rightarrow 2KCl_{(s)} + 3O_{2(g)}$',
    ],
    correct_index: 0,
    explanation:
      'In $2H_2O_2 \\rightarrow 2H_2O + O_2$, oxygen in the $-1$ oxidation state is simultaneously reduced to $-2$ (in $H_2O$) and oxidised to $0$ (in $O_2$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446042',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Among the following alkyl carbocations, which one is the **most stable** due to maximum hyperconjugation ($\\alpha\\text{–H}$ count)?',
    image_url: null,
    options: [
      '$CH_3^+$',
      '$CH_3\\text{–}CH_2^+$',
      '$(CH_3)_2CH^+$',
      '$(CH_3)_3C^+$',
    ],
    correct_index: 3,
    explanation:
      'Stability increases with the number of $\\alpha$-hydrogens available for hyperconjugation: $(CH_3)_3C^+$ ($9\\ \\alpha$-H) $> (CH_3)_2CH^+$ ($6\\ \\alpha$-H) $> CH_3CH_2^+$ ($3\\ \\alpha$-H) $> CH_3^+$ ($0\\ \\alpha$-H).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446043',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which binary liquid mixture exhibits a **negative deviation** from Raoult\'s law and forms a **maximum-boiling azeotrope**?',
    image_url: null,
    options: [
      'Ethanol and Acetone',
      'Carbon disulphide and Acetone',
      'Chloroform and Acetone',
      '$n$-Hexane and $n$-Heptane',
    ],
    correct_index: 2,
    explanation:
      'Chloroform and acetone form strong intermolecular hydrogen bonds ($Cl_3C\\text{–H}\\cdots O=C(CH_3)_2$), weakening escaping tendency (negative deviation from Raoult\'s law; $\\Delta H_{\\text{mix}} < 0, \\Delta V_{\\text{mix}} < 0$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446044',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'How much charge (in Faradays) is required for the reduction of $1\\text{ mole}$ of $MnO_4^-$ ions to $Mn^{2+}$ in acidic medium?',
    image_url: null,
    options: [
      '$1\\text{ F}$',
      '$3\\text{ F}$',
      '$5\\text{ F}$',
      '$7\\text{ F}$',
    ],
    correct_index: 2,
    explanation:
      '$MnO_4^- + 8H^+ + 5e^- \\rightarrow Mn^{2+} + 4H_2O$. Reduction of $1\\text{ mole}$ of $MnO_4^-$ requires $5\\text{ moles}$ of electrons $= 5\\text{ F}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446045',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'In the Arrhenius equation $k = A e^{-E_a/RT}$, a plot of $\\ln k$ versus $\\dfrac{1}{T}$ gives a straight line with slope equal to:',
    image_url: null,
    options: [
      '$-\\dfrac{E_a}{R}$',
      '$-\\dfrac{E_a}{2.303 R}$',
      '$+\\dfrac{E_a}{R}$',
      '$\\ln A$',
    ],
    correct_index: 0,
    explanation:
      'Taking natural log: $\\ln k = \\ln A - \\dfrac{E_a}{R}\\left(\\dfrac{1}{T}\\right)$. Hence slope of $\\ln k$ vs $1/T$ is $-\\dfrac{E_a}{R}$ (whereas $\\log_{10} k$ vs $1/T$ has slope $-\\dfrac{E_a}{2.303R}$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446046',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'When orange potassium dichromate ($K_2Cr_2O_7$) solution is made alkaline by adding $OH^-$, its colour changes to yellow due to formation of:',
    image_url: null,
    options: [
      '$Cr^{3+}$ ions',
      'Chromate ions ($CrO_4^{2-}$)',
      'Chromium(VI) peroxide ($CrO_5$)',
      'Dichromate precipitate',
    ],
    correct_index: 1,
    explanation:
      'Chromate and dichromate are interconvertible in aqueous solution depending on pH: $Cr_2O_7^{2-}\\text{ (orange)} + 2OH^- \\rightleftharpoons 2CrO_4^{2-}\\text{ (yellow)} + H_2O$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446047',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'According to the **spectrochemical series** in NCERT, which of the following orders of increasing crystal field splitting energy ($\\Delta_o$) is **correct**?',
    image_url: null,
    options: [
      '$CO < CN^- < NH_3 < H_2O < F^-$',
      '$F^- < H_2O < NH_3 < CN^- < CO$',
      '$H_2O < F^- < NH_3 < CO < CN^-$',
      '$NH_3 < H_2O < F^- < CN^- < CO$',
    ],
    correct_index: 1,
    explanation:
      'In the NCERT spectrochemical series, weak-field halide ligands lie at the lower end and strong $\\pi$-acceptor ligands at the upper end: $I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < OH^- < C_2O_4^{2-} < H_2O < NCS^- < EDTA^{4-} < NH_3 < en < CN^- < CO$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446048',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'To prepare **_tert_-butyl methyl ether** in high yield via Williamson synthesis, which pair of reactants must be used?',
    image_url: null,
    options: [
      'Sodium methoxide ($CH_3ONa$) and *tert*-butyl bromide ($(CH_3)_3CBr$)',
      'Sodium *tert*-butoxide ($(CH_3)_3CONa$) and bromomethane ($CH_3Br$)',
      '*tert*-Butyl alcohol and methanol in cold dil. $HCl$',
      'Sodium *tert*-butoxide and bromoethane',
    ],
    correct_index: 1,
    explanation:
      'Williamson synthesis proceeds via $S_N2$ and requires a **primary alkyl halide** ($CH_3Br$) with sodium *tert*-butoxide. Using *tert*-butyl bromide with $CH_3ONa$ undergoes elimination ($E2$) to give $2$-methylpropene instead.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444446049',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Catalytic hydrogenation of acyl chlorides ($RCOCl$) with $H_2$ over **palladium on barium sulphate ($Pd\\text{–}BaSO_4$)** to yield aldehydes ($RCHO$) is known as:',
    image_url: null,
    options: [
      'Stephen reaction',
      'Etard reaction',
      'Rosenmund reduction',
      'Gatterman–Koch reaction',
    ],
    correct_index: 2,
    explanation:
      '**Rosenmund reduction** selectively reduces acyl chlorides to aldehydes using $H_2$ over $Pd/BaSO_4$ (partially poisoned to prevent further reduction to alcohols).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446050',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Propanamide ($CH_3CH_2CONH_2$) on heating with $Br_2$ and aqueous $NaOH$ (**Hoffmann bromamide degradation**) yields which major organic product?',
    image_url: null,
    options: [
      'Propan-$1$-amine',
      'Ethanamine ($CH_3CH_2NH_2$)',
      'Methanamine ($CH_3NH_2$)',
      'Propanoic acid',
    ],
    correct_index: 1,
    explanation:
      'Hoffmann bromamide degradation removes the carbonyl carbon as carbonate, yielding a primary amine with **one carbon atom less** than the starting amide: $CH_3CH_2CONH_2 \\to CH_3CH_2NH_2$ (ethanamine).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444446051',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which statement accurately distinguishes **DNA** from **RNA** in terms of nitrogenous bases and pentose sugar?',
    image_url: null,
    options: [
      'DNA contains ribose and uracil; RNA contains $2$-deoxyribose and thymine',
      'DNA contains $\\beta$-D-$2$-deoxyribose and thymine; RNA contains $\\beta$-D-ribose and uracil',
      'Both contain thymine, differing only in the $3\'$-OH group',
      'RNA contains adenine and thymine; DNA contains guanine and uracil',
    ],
    correct_index: 1,
    explanation:
      'In NCERT Class 12 Biomolecules, DNA has $\\beta$-D-$2$-deoxyribose sugar and pyrimidines **C and T**, whereas RNA has $\\beta$-D-ribose sugar and pyrimidines **C and U**.',
    difficulty: 'easy',
  },
];
