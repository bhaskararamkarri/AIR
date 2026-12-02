import type { Question } from '../../types/database';

export const NEET_2019_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444448033',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      '$4d$, $5p$, $5f$ and $6p$ orbitals are arranged in the order of **decreasing energy**. The correct option is:',
    image_url: null,
    options: [
      '$5f > 6p > 5p > 4d$',
      '$6p > 5f > 5p > 4d$',
      '$6p > 5f > 4d > 5p$',
      '$5f > 6p > 4d > 5p$',
    ],
    correct_index: 0,
    explanation:
      'Using the $(n + l)$ rule: $5f \\ (5+3=8) > 6p \\ (6+1=7) > 5p \\ (5+1=6) > 4d \\ (4+2=6)$. Between $5p$ and $4d$ (both $6$), $5p$ has higher $n$ and thus higher energy.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448034',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'According to Molecular Orbital Theory, which of the following diatomic species contains **only $\\pi$ bonds** between the two atoms in its ground state?',
    image_url: null,
    options: ['$Be_2$', '$O_2$', '$N_2$', '$C_2$'],
    correct_index: 3,
    explanation:
      'In $C_2$ ($12$ electrons): $\\sigma 1s^2 \\sigma^* 1s^2 \\sigma 2s^2 \\sigma^* 2s^2 (\\pi 2p_x^2 = \\pi 2p_y^2)$. Its bond order is $2$, consisting **exclusively of two $\\pi$ bonds** with no $\\sigma$ bond.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448035',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which group consists exclusively of **isoelectronic** diatomic species (each having $14$ electrons and bond order $3$)?',
    image_url: null,
    options: [
      '$O_2,\\ O_2^+,\\ O_2^-$',
      '$CO,\\ CN^-,\\ NO^+$',
      '$N_2,\\ O_2,\\ F_2$',
      '$C_2,\\ B_2,\\ Li_2$',
    ],
    correct_index: 1,
    explanation:
      '$CO \\ (6+8=14)$, $CN^- \\ (6+7+1=14)$, and $NO^+ \\ (7+8-1=14)$ are all isoelectronic with $N_2$, each having bond order $3.0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448036',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Under isothermal conditions, a gas at $300\\text{ K}$ expands from $0.1\\text{ L}$ to $0.25\\text{ L}$ against a constant external pressure of $2\\text{ bar}$. The **work done by the gas** is ($1\\text{ L bar} = 100\\text{ J}$):',
    image_url: null,
    options: ['$-30\\text{ J}$', '$5\\text{ kJ}$', '$25\\text{ J}$', '$30\\text{ J}$'],
    correct_index: 0,
    explanation:
      'Irreversible expansion work $W = -P_{\\text{ext}}\\Delta V = -2 \\times (0.25 - 0.1) = -0.30\\text{ L bar} = -0.30 \\times 100\\text{ J} = -30\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448037',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: '**Conjugate base** for Brønsted acids $H_2O$ and $HF$ are:',
    image_url: null,
    options: [
      '$OH^-$ and $H_2F^+$, respectively',
      '$H_3O^+$ and $F^-$, respectively',
      '$OH^-$ and $F^-$, respectively',
      '$H_3O^+$ and $H_2F^+$, respectively',
    ],
    correct_index: 2,
    explanation:
      'Removing one proton ($H^+$) from a Brønsted acid leaves its conjugate base: $H_2O \\rightarrow H^+ + OH^-$ and $HF \\rightarrow H^+ + F^-$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448038',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      '$\\text{pH}$ of a saturated solution of $Ca(OH)_2$ is $9$. The **solubility product ($K_{sp}$)** of $Ca(OH)_2$ is:',
    image_url: null,
    options: [
      '$0.5 \\times 10^{-15}$',
      '$0.25 \\times 10^{-15}$',
      '$0.125 \\times 10^{-15}$',
      '$0.5 \\times 10^{-10}$',
    ],
    correct_index: 0,
    explanation:
      'Since $\\text{pH} = 9$, $\\text{pOH} = 5 \\implies [OH^-] = 10^{-5}\\text{ M}$. For $Ca(OH)_2 \\rightleftharpoons Ca^{2+} + 2OH^-$, $[Ca^{2+}] = 0.5 \\times 10^{-5}\\text{ M}$, so $K_{sp} = (0.5 \\times 10^{-5})(10^{-5})^2 = 0.5 \\times 10^{-15}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448039',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: 'Which of the following combinations will make a **basic buffer**?',
    image_url: null,
    options: [
      '$50\\text{ mL}$ of $0.1\\text{ M } NaOH + 25\\text{ mL}$ of $0.1\\text{ M } CH_3COOH$',
      '$100\\text{ mL}$ of $0.1\\text{ M } CH_3COOH + 100\\text{ mL}$ of $0.1\\text{ M } NaOH$',
      '$100\\text{ mL}$ of $0.1\\text{ M } HCl + 200\\text{ mL}$ of $0.1\\text{ M } NH_4OH$',
      '$100\\text{ mL}$ of $0.1\\text{ M } HCl + 100\\text{ mL}$ of $0.1\\text{ M } NaOH$',
    ],
    correct_index: 2,
    explanation:
      '$10\\text{ mmol } HCl$ neutralises half of the $20\\text{ mmol } NH_4OH$, leaving a mixture of $10\\text{ mmol}$ weak base ($NH_4OH$) and $10\\text{ mmol}$ its conjugate acid salt ($NH_4Cl$), forming a basic buffer.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448040',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which of the following reactions are **disproportionation reactions**?\n(a) $2Cu^+ \\rightarrow Cu^{2+} + Cu^0$\n(b) $3MnO_4^{2-} + 4H^+ \\rightarrow 2MnO_4^- + MnO_2 + 2H_2O$\n(c) $2KMnO_4 \\xrightarrow{\\Delta} K_2MnO_4 + MnO_2 + O_2$\n(d) $2MnO_4^- + 3Mn^{2+} + 2H_2O \\rightarrow 5MnO_2 + 4H^+$',
    image_url: null,
    options: [
      '(a) and (b) only',
      '(a), (b) and (c)',
      '(a), (c) and (d)',
      '(a) and (d) only',
    ],
    correct_index: 0,
    explanation:
      'In (a), $Cu(+1)$ is both oxidised ($+2$) and reduced ($0$); in (b), $Mn(+6)$ is both oxidised ($+7$) and reduced ($+4$). Reaction (c) is thermal decomposition and (d) is comproportionation.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448041',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: 'The number of **sigma ($\\sigma$) and pi ($\\pi$) bonds** in **pent-2-en-4-yne** is:',
    image_url: null,
    options: [
      '$10\\sigma$ bonds and $3\\pi$ bonds',
      '$8\\sigma$ bonds and $5\\pi$ bonds',
      '$11\\sigma$ bonds and $2\\pi$ bonds',
      '$13\\sigma$ bonds and no $\\pi$ bonds',
    ],
    correct_index: 0,
    explanation:
      'Structure $CH_3\\text{–}CH=CH\\text{–}C\\equiv CH$ ($C_5H_6$) has $6\\text{ C–H }\\sigma$ bonds $+ 4\\text{ C–C }\\sigma$ bonds $= 10\\sigma$, and $1\\text{ (double)} + 2\\text{ (triple)} = 3\\pi$ bonds.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448042',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: 'The liquid mixture that forms a **maximum boiling azeotrope** is:',
    image_url: null,
    options: [
      'Heptane $+$ Octane',
      'Water $+$ Nitric acid',
      'Ethanol $+$ Water',
      'Acetone $+$ Carbon disulphide',
    ],
    correct_index: 1,
    explanation:
      'Solutions showing large **negative deviation** from Raoult\'s law (e.g., $H_2O + HNO_3$ at $68\\%$ $HNO_3$) form **maximum-boiling azeotropes**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448043',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'For a cell involving one electron ($n = 1$), $E^\\circ_{\\text{cell}} = 0.59\\text{ V}$ at $298\\text{ K}$. The **equilibrium constant ($K_c$)** for the cell reaction is ($\\dfrac{2.303RT}{F} = 0.059\\text{ V}$):',
    image_url: null,
    options: [
      '$1.0 \\times 10^2$',
      '$1.0 \\times 10^5$',
      '$1.0 \\times 10^{10}$',
      '$1.0 \\times 10^{30}$',
    ],
    correct_index: 2,
    explanation:
      'At equilibrium, $E^\\circ_{\\text{cell}} = \\dfrac{0.059}{n}\\log_{10} K_c \\implies 0.59 = \\dfrac{0.059}{1}\\log_{10} K_c \\implies \\log_{10} K_c = 10 \\implies K_c = 1.0 \\times 10^{10}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448044',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'If the rate constant for a first-order reaction is $k$, the **time ($t$) required for $99\\%$ completion** of the reaction is given by:',
    image_url: null,
    options: [
      '$t = \\dfrac{0.693}{k}$',
      '$t = \\dfrac{6.909}{k}$',
      '$t = \\dfrac{4.606}{k}$',
      '$t = \\dfrac{2.303}{k}$',
    ],
    correct_index: 2,
    explanation:
      'For $99\\%$ completion, $[A] = 1\\%$ of $[A]_0$: $t_{99\\%} = \\dfrac{2.303}{k}\\log_{10}\\left(\\dfrac{100}{1}\\right) = \\dfrac{2.303 \\times 2}{k} = \\dfrac{4.606}{k}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448045',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: 'The **manganate ($MnO_4^{2-}$)** and **permanganate ($MnO_4^-$)** ions are tetrahedral due to:',
    image_url: null,
    options: [
      'The $\\pi$-bonding involves overlap of $p$-orbitals of oxygen with $d$-orbitals of manganese',
      'There is no $\\pi$-bonding',
      'The $\\pi$-bonding involves overlap of $p$-orbitals of oxygen with $p$-orbitals of manganese',
      'The $\\pi$-bonding involves overlap of $d$-orbitals of oxygen with $d$-orbitals of manganese',
    ],
    correct_index: 0,
    explanation:
      'In $MnO_4^{2-}$ and $MnO_4^-$, $Mn$ ($sp^3$/tetrahedral) forms four $\\sigma$ bonds plus $\\pi$-bonds via overlap of **oxygen $2p$ orbitals with vacant manganese $3d$ orbitals ($p\\pi\\text{–}d\\pi$ bonding)**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448046',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: 'The compound that is **most difficult to protonate** ($+H^+$ on oxygen) is:',
    image_url: null,
    options: ['$CH_3OH$', '$CH_3\\text{–}O\\text{–}CH_3$', '$H_2O$', '$Ph\\text{–}OH$'],
    correct_index: 3,
    explanation:
      'In **phenol ($Ph\\text{–}OH$)**, the lone pair on oxygen is delocalised into the benzene ring by resonance ($+R$), leaving less electron density on oxygen for protonation than in alcohols, ethers, or water.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448047',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'In the industrial preparation of phenol from cumene ($\\text{Cumene} \\xrightarrow{O_2} \\mathbf{A} \\xrightarrow{H^+/H_2O} \\text{Phenol} + \\text{Acetone}$), what is the intermediate **$\\mathbf{A}$**?',
    image_url: null,
    options: [
      'Benzoyl peroxide',
      'Cumene hydroperoxide ($C_6H_5\\text{–}C(CH_3)_2\\text{–}O\\text{–}O\\text{–}H$)',
      'Isopropyl phenyl ether',
      'Acetophenone',
    ],
    correct_index: 1,
    explanation:
      'Aerial oxidation of cumene (isopropylbenzene) yields **cumene hydroperoxide**, which rearranges on dilute acid hydrolysis to give phenol and acetone.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448048',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'The **correct order** of the **basic strength** of methyl-substituted amines in **aqueous solution** is:',
    image_url: null,
    options: [
      '$(CH_3)_2NH > CH_3NH_2 > (CH_3)_3N$',
      '$(CH_3)_3N > CH_3NH_2 > (CH_3)_2NH$',
      '$(CH_3)_3N > (CH_3)_2NH > CH_3NH_2$',
      '$CH_3NH_2 > (CH_3)_2NH > (CH_3)_3N$',
    ],
    correct_index: 0,
    explanation:
      'In aqueous solution, combining $+I$ effect, steric hindrance, and hydration energy of the ammonium cation gives $2^\\circ > 1^\\circ > 3^\\circ$ for methylamines: $(CH_3)_2NH > CH_3NH_2 > (CH_3)_3N$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448049',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Why **cannot aromatic primary amines** (such as aniline) be prepared by **Gabriel phthalimide synthesis**?',
    image_url: null,
    options: [
      'Potassium phthalimide is insoluble in ether',
      'Aryl halides do not undergo nucleophilic substitution with the anion formed by phthalimide',
      'Phthalimide reacts explosively with aryl halides',
      'Aniline decomposes during alkaline hydrolysis of phthalimide',
    ],
    correct_index: 1,
    explanation:
      'Gabriel synthesis is restricted to **aliphatic primary amines** because aryl halides ($C_6H_5X$) do not undergo $S_N2$ nucleophilic substitution with potassium phthalimide.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448050',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: 'The **non-essential amino acid** among the following is:',
    image_url: null,
    options: ['Lysine', 'Valine', 'Leucine', 'Alanine'],
    correct_index: 3,
    explanation:
      '**Alanine** can be synthesised by the human body (non-essential), whereas lysine, valine, and leucine must be supplied through diet (essential amino acids).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448051',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text: 'The disaccharide **maltose** is composed of:',
    image_url: null,
    options: [
      'Two $\\alpha$-D-glucose units joined by a $C_1\\text{–}C_4$ glycosidic linkage',
      '$\\alpha$-D-glucose and $\\beta$-D-fructose joined by $C_1\\text{–}C_2$ linkage',
      '$\\beta$-D-galactose and $\\beta$-D-glucose joined by $C_1\\text{–}C_4$ linkage',
      'Two $\\beta$-D-glucose units joined by a $C_1\\text{–}C_6$ linkage',
    ],
    correct_index: 0,
    explanation:
      '**Maltose** consists of two **$\\alpha$-D-glucose** units linked between $C1$ of one unit and $C4$ of the other ($C_1\\text{–}C_4$ $\\alpha$-glycosidic linkage); it is a reducing sugar.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448052',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'An organic compound contains $C = 40\\%$, $H = 6.67\\%$, and $O = 53.33\\%$ by mass. If its molar mass is $180\\text{ g mol}^{-1}$, what is its **molecular formula**?',
    image_url: null,
    options: ['$C_3H_6O_3$', '$C_6H_{12}O_6$', '$CH_2O$', '$C_4H_8O_4$'],
    correct_index: 1,
    explanation:
      'Mole ratio $C : H : O = \\frac{40}{12} : \\frac{6.67}{1} : \\frac{53.33}{16} = 3.33 : 6.67 : 3.33 = 1 : 2 : 1 \\implies$ empirical formula $CH_2O$ (mass $= 30$). Factor $n = \\frac{180}{30} = 6$, giving **$C_6H_{12}O_6$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448053',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which set of four quantum numbers $(n,\\ l,\\ m_l,\\ m_s)$ is **NOT permissible** for an electron in an atom?',
    image_url: null,
    options: [
      '$n = 3,\\ l = 2,\\ m_l = -2,\\ m_s = +1/2$',
      '$n = 4,\\ l = 0,\\ m_l = 0,\\ m_s = -1/2$',
      '$n = 3,\\ l = 3,\\ m_l = -1,\\ m_s = +1/2$',
      '$n = 2,\\ l = 1,\\ m_l = 0,\\ m_s = -1/2$',
    ],
    correct_index: 2,
    explanation:
      'For principal quantum number $n$, $l$ can only take integer values from $0$ to $n - 1$. Thus for $n = 3$, $l = 3$ is **not permitted**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448054',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Why is the **first ionisation enthalpy ($\\Delta_i H_1$)** of nitrogen ($Z=7$) **greater** than that of oxygen ($Z=8$)?',
    image_url: null,
    options: [
      'Oxygen has smaller nuclear charge than nitrogen',
      'Nitrogen has a stable **half-filled $2p^3$ subshell**, whereas removing an electron from oxygen ($2p^4$) relieves inter-electronic pairing repulsion',
      'Nitrogen has larger atomic radius than oxygen',
      'Oxygen electrons experience zero shielding from $1s^2$',
    ],
    correct_index: 1,
    explanation:
      'In nitrogen ($1s^2 2s^2 2p^3$), all three $2p$ electrons occupy separate orbitals (half-filled exchange stability), whereas oxygen ($2p^4$) has two electrons sharing one $2p$ orbital, creating repulsion.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448055',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'According to VSEPR theory, what are the hybridisation and molecular shape of **$XeF_4$**?',
    image_url: null,
    options: [
      '$sp^3$, tetrahedral',
      '$sp^3d$, see-saw',
      '$sp^3d^2$, **square planar** ($4$ bond pairs $+ 2$ lone pairs)',
      '$sp^3d^2$, octahedral',
    ],
    correct_index: 2,
    explanation:
      '$Xe$ in $XeF_4$ has steric number $\\frac{1}{2}(8 + 4) = 6$ ($sp^3d^2$, octahedral electron geometry) with $4$ bond pairs and $2$ axial lone pairs, giving a **square planar** shape.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448056',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'For a spontaneous reaction to occur at **all temperatures**, what must be the signs of $\\Delta H$ and $\\Delta S$?',
    image_url: null,
    options: [
      '$\\Delta H > 0$ and $\\Delta S < 0$',
      '$\\Delta H < 0$ and $\\Delta S > 0$',
      '$\\Delta H > 0$ and $\\Delta S > 0$',
      '$\\Delta H < 0$ and $\\Delta S < 0$',
    ],
    correct_index: 1,
    explanation:
      'In $\\Delta G = \\Delta H - T\\Delta S$, when **$\\Delta H < 0$ (exothermic)** and **$\\Delta S > 0$ (entropy increases)**, $\\Delta G$ is strictly negative at every positive temperature $T$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448057',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'What are the oxidation states of **chromium** in **$CrO_5$** (chromium pentoxide, butterfly peroxide structure) and **$K_2Cr_2O_7$** respectively?',
    image_url: null,
    options: [
      '$+10$ and $+6$',
      '$+6$ and $+6$',
      '$+5$ and $+6$',
      '$+6$ and $+7$',
    ],
    correct_index: 1,
    explanation:
      'In $CrO_5$, four oxygen atoms form two peroxo ($-O-O-$) linkages ($-1$ each) and one oxo ($=O$, $-2$); hence $x + 4(-1) + 1(-2) = 0 \\implies x = +6$, the same oxidation state ($+6$) as in $K_2Cr_2O_7$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448058',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'In **Lassaigne\'s test** for detection of nitrogen in an organic compound, the **Prussian blue** colour formed on treating sodium fusion extract with $FeSO_4$ and $FeCl_3$/acid is due to:',
    image_url: null,
    options: [
      '$Na_4[Fe(CN)_6]$',
      '$Fe_4[Fe(CN)_6]_3$',
      '$[Fe(SCN)]^{2+}$',
      '$[Fe(CN)_5NOS]^{4-}$',
    ],
    correct_index: 1,
    explanation:
      'Nitrogen converts to $NaCN$, which reacts with $Fe^{2+}$ to give ferrocyanide $[Fe(CN)_6]^{4-}$, and then with $Fe^{3+}$ to precipitate **ferric ferrocyanide $Fe_4[Fe(CN)_6]_3$** (Prussian blue).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448059',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'In **Carius method** for halogen estimation, $0.15\\text{ g}$ of an organic compound gave $0.12\\text{ g}$ of $AgBr$ ($M = 188\\text{ g mol}^{-1}$, $Br = 80$). What is the approximate percentage of **bromine** in the compound?',
    image_url: null,
    options: ['$24.0\\%$', '$34.0\\%$', '$42.6\\%$', '$17.0\\%$'],
    correct_index: 1,
    explanation:
      '$\\%\\,Br = \\dfrac{80}{188} \\times \\dfrac{\\text{mass of }AgBr}{\\text{mass of sample}} \\times 100 = \\dfrac{80}{188} \\times \\dfrac{0.12}{0.15} \\times 100 \\approx 34.04\\%$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448060',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which reagent reduces an **alkyne ($R\\text{–}C\\equiv C\\text{–}R$)** stereoselectively into a **_trans_-alkene**?',
    image_url: null,
    options: [
      '$H_2 / Pd\\text{–}CaCO_3$ (Lindlar\'s catalyst)',
      '$Na$ in liquid $NH_3$ (Birch reduction)',
      'Cold alkaline $KMnO_4$',
      '$Br_2 / CCl_4$',
    ],
    correct_index: 1,
    explanation:
      'Lindlar\'s catalyst yields the *_cis_*-alkene, whereas **$Na$ in liquid $NH_3$** reduces internal alkynes stereoselectively to **_trans_-alkenes** (NCERT Class 11 Hydrocarbons).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448061',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which cyclic conjugated system satisfies **Hückel\'s rule** of $(4n + 2)\\pi$ electrons to exhibit **aromaticity**?',
    image_url: null,
    options: [
      'Cyclobutadiene ($4\\pi\\ e^-$)',
      'Cyclooctatetraene ($8\\pi\\ e^-$)',
      'Cyclopentadienyl anion ($C_5H_5^-$, $6\\pi\\ e^-$)',
      'Cyclopropenyl anion ($4\\pi\\ e^-$)',
    ],
    correct_index: 2,
    explanation:
      'The planar conjugated **cyclopentadienyl anion** ($C_5H_5^-$) has $6\\pi$ electrons ($4n + 2$ for $n = 1$) and is aromatic.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448062',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Why does **Henry\'s law constant ($K_H$)** explain that aquatic species are more comfortable in **cold water** than in warm water?',
    image_url: null,
    options: [
      '$K_H$ decreases with rising temperature, decreasing $O_2$ solubility',
      '$K_H$ increases with rising temperature, so dissolved $O_2$ solubility ($x = p/K_H$) is **higher in cold water**',
      'Water density becomes zero above $4^\\circ\\text{C}$',
      'Atmospheric $O_2$ partial pressure drops at lower temperatures',
    ],
    correct_index: 1,
    explanation:
      'At constant partial pressure, $p = K_H x$. Because $K_H$ increases with temperature, mole fraction solubility $x$ of $O_2$ increases as water cools (NCERT Class 12 Solutions).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448063',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'What happens to **conductivity ($\\kappa$)** and **molar conductivity ($\\Lambda_m$)** of an electrolytic solution upon **dilution** (decreasing concentration)?',
    image_url: null,
    options: [
      'Both $\\kappa$ and $\\Lambda_m$ decrease',
      'Both $\\kappa$ and $\\Lambda_m$ increase',
      '$\\kappa$ decreases while $\\Lambda_m$ increases',
      '$\\kappa$ increases while $\\Lambda_m$ decreases',
    ],
    correct_index: 2,
    explanation:
      'On dilution, the number of ions per unit volume drops so **conductivity ($\\kappa$) decreases**, whereas total volume $V$ containing $1\\text{ mol}$ electrolyte increases faster, making **$\\Lambda_m = \\kappa V$ increase**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448064',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which species is formed at the **anode** during the discharging of a **lead storage battery**?',
    image_url: null,
    options: ['$PbO_2$', '$PbSO_4$', '$H_2SO_4$', '$O_2$'],
    correct_index: 1,
    explanation:
      'During discharge of a lead storage cell, both anode ($Pb + SO_4^{2-} \\rightarrow PbSO_4 + 2e^-$) and cathode form insoluble **$PbSO_4$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448065',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'What are the units of the **rate constant ($k$)** for a **second-order** gaseous or solution reaction?',
    image_url: null,
    options: [
      '$\\text{mol L}^{-1}\\text{ s}^{-1}$',
      '$\\text{s}^{-1}$',
      '$\\text{mol}^{-1}\\text{ L s}^{-1}$',
      '$\\text{mol}^{-2}\\text{ L}^2\\text{ s}^{-1}$',
    ],
    correct_index: 2,
    explanation:
      'Using general unit $(\\text{mol L}^{-1})^{1 - n}\\text{ s}^{-1}$ for order $n = 2$ gives **$\\text{mol}^{-1}\\text{ L s}^{-1}$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448066',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which lanthanoid ion is commonly used as a **strong reducing agent** in aqueous solution because it readily oxidises to the stable $+3$ oxidation state?',
    image_url: null,
    options: ['$Ce^{4+}$', '$Eu^{2+}$', '$Tb^{4+}$', '$Yb^{3+}$'],
    correct_index: 1,
    explanation:
      '$Eu^{2+}$ ($[Xe]4f^7$, $+2$ state) is a strong reducing agent that converts to the common $+3$ lanthanoid state ($Eu^{3+}$), whereas $Ce^{4+}$ is a strong oxidising agent.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448067',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'How many **geometrical isomers** are possible for the octahedral complex **$[Co(NH_3)_3(NO_2)_3]$**?',
    image_url: null,
    options: ['$1$', '$2$ (*fac* and *mer*)', '$3$', '$4$'],
    correct_index: 1,
    explanation:
      'An $MA_3B_3$ octahedral complex exhibits two geometrical isomers: **facial (*fac*)** and **meridional (*mer*)**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448068',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'What type of isomerism is exhibited by the complex pair **$[Co(NH_3)_5SO_4]Br$** and **$[Co(NH_3)_5Br]SO_4$**?',
    image_url: null,
    options: [
      'Linkage isomerism',
      'Ionisation isomerism',
      'Coordination isomerism',
      'Solvate isomerism',
    ],
    correct_index: 1,
    explanation:
      'Exchanging an anionic ligand inside the coordination sphere with a counter-ion outside produces **ionisation isomerism**, yielding different ions ($Br^-$ vs $SO_4^{2-}$) in solution.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448069',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'In the **Swarts reaction** used to prepare alkyl fluorides ($R\\text{–}F$) from alkyl bromides/chlorides, which reagent is heated with the haloalkane?',
    image_url: null,
    options: [
      '$NaI$ in dry acetone',
      '$AgF$, $Hg_2F_2$, $CoF_2$ or $SbF_3$',
      '$HF$ in concentrated $H_2SO_4$',
      '$AlCl_3$ / $HCl$',
    ],
    correct_index: 1,
    explanation:
      'Heating alkyl chlorides/bromides with metallic fluorides such as **$AgF$, $Hg_2F_2$, $CoF_2$, or $SbF_3$** synthesises alkyl fluorides (**Swarts reaction**; Finkelstein uses $NaI$/dry acetone).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448070',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'What stereochemical outcome is observed when an **optically active alkyl halide** undergoes a pure **$S_N2$ substitution reaction**?',
    image_url: null,
    options: [
      'Complete racemisation ($50:50$ $d$ and $l$)',
      'Retention of configuration',
      '**Inversion of configuration** (Walden inversion)',
      'Formation of a planar achiral alkene only',
    ],
    correct_index: 2,
    explanation:
      '$S_N2$ proceeds via a single-step backside nucleophilic attack through a pentacoordinate transition state, causing $100\\%$ **inversion of configuration**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448071',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which reagent is used in the **Lucas test** ($conc.\\,HCl + \\text{anhydrous } ZnCl_2$) to give **immediate turbidity** at room temperature with an unknown alcohol?',
    image_url: null,
    options: [
      'Primary ($1^\\circ$) alcohol ($CH_3CH_2OH$)',
      'Secondary ($2^\\circ$) alcohol ($CH_3CH(OH)CH_3$)',
      'Tertiary ($3^\\circ$) alcohol ($(CH_3)_3COH$)',
      'Methanol ($CH_3OH$)',
    ],
    correct_index: 2,
    explanation:
      'Since Lucas reaction proceeds via carbocation stability ($3^\\circ > 2^\\circ > 1^\\circ$), **tertiary alcohols** react instantaneously at room temperature to produce insoluble alkyl chloride turbidity.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448072',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which aldehyde or ketone gives a positive **Cannizzaro reaction** on heating with concentrated $NaOH$?',
    image_url: null,
    options: [
      'Acetaldehyde ($CH_3CHO$)',
      'Acetone ($CH_3COCH_3$)',
      'Benzaldehyde ($C_6H_5CHO$)',
      'Propanal ($CH_3CH_2CHO$)',
    ],
    correct_index: 2,
    explanation:
      'Only aldehydes **lacking $\\alpha$-hydrogen atoms** (such as $HCHO$ and **$C_6H_5CHO$**) undergo self-oxidation–reduction (Cannizzaro reaction) in concentrated alkali.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448073',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which reagent reduces carbonyl compounds ($>C=O$) directly to **methylene groups ($>CH_2$)** in **acidic medium** ($Zn\\text{–}Hg + conc.\\,HCl$)?',
    image_url: null,
    options: [
      'Wolff–Kishner reduction',
      'Clemmensen reduction',
      'Stephen reduction',
      'Etard oxidation',
    ],
    correct_index: 1,
    explanation:
      '**Clemmensen reduction** uses zinc amalgam and concentrated $HCl$ ($Zn\\text{–}Hg / conc.\\,HCl$) to reduce aldehydes/ketones to hydrocarbons (Wolff–Kishner uses basic hydrazine/KOH).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448074',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which test distinguishes **propanal ($CH_3CH_2CHO$)** from **propanone ($CH_3COCH_3$)** using **ammoniacal silver nitrate solution**?',
    image_url: null,
    options: [
      'Both give a silver mirror',
      '**Propanal** gives a bright silver mirror (positive **Tollens\' test**), whereas propanone does not',
      'Propanone gives a silver mirror while propanal fails',
      'Neither responds to Tollens\' reagent',
    ],
    correct_index: 1,
    explanation:
      'Aldehydes are easily oxidised by mild oxidising agents like **Tollens\' reagent** ($[Ag(NH_3)_2]^+$) to give a metallic silver mirror, whereas ketones do not react.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448075',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which vitamin deficiency causes **scurvy** (bleeding gums), and which vitamin is **fat-soluble** and stored in the liver?',
    image_url: null,
    options: [
      'Vitamin $B_1$ (thiamine) causes scurvy; Vitamin $C$ is fat-soluble',
      '**Vitamin $C$ (ascorbic acid)** deficiency causes scurvy; **Vitamins $A, D, E, K$** are fat-soluble',
      'Vitamin $D$ causes scurvy; Vitamin $B_{12}$ is fat-soluble',
      'Vitamin $K$ causes scurvy; Vitamin $B_6$ is fat-soluble',
    ],
    correct_index: 1,
    explanation:
      'In NCERT Class 12 Biomolecules Table 10.3: **Vitamin $C$** (water-soluble) deficiency causes scurvy, while **Vitamins $A, D, E$ and $K$** are fat-soluble.',
    difficulty: 'easy',
  },
];
