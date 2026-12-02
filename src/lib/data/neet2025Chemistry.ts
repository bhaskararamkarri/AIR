import type { Question } from '../../types/database';

export const NEET_2025_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444449046',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which of the following statements are **true**?\nA. Unlike $Ga$ that has a very high melting point, $Cs$ has a very low melting point.\nB. On Pauling scale, the electronegativity values of $N$ and $Cl$ are not the same.\nC. $Ar$, $K^+$, $Cl^-$, $Ca^{2+}$, and $S^{2-}$ are all isoelectronic species.\nD. The correct order of first ionisation enthalpies of $Na$, $Mg$, $Al$, and $Si$ is $Si > Al > Mg > Na$.\nE. The atomic radius of $Cs$ is greater than that of $Li$ and $Rb$.\n\nChoose the correct answer from the options given below:',
    image_url: null,
    options: ['A, B and E only', 'C and E only', 'C and D only', 'A, C and E only'],
    correct_index: 1,
    explanation:
      '$Ga$ has an unusually low melting point ($303\\text{ K}$), both $N$ and $Cl$ have Pauling electronegativity $3.0$, and first ionisation enthalpy follows $Si > Mg > Al > Na$ ($3s^2$ stability in $Mg$). Only **C ($18\\ e^-$ each)** and **E ($Cs > Rb > Li$)** are true.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449047',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Match List-I (Process/Name) with List-II (Catalyst):\n(A) Haber process — (I) $Fe$ catalyst\n(B) Wacker oxidation — (II) $PdCl_2$\n(C) Wilkinson catalyst — (III) $[(PPh_3)_3RhCl]$\n(D) Ziegler–Natta catalyst — (IV) $TiCl_4$ with $Al(CH_3)_3$\n\nChoose the correct answer:',
    image_url: null,
    options: [
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(I), (B)-(IV), (C)-(III), (D)-(II)',
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
    ],
    correct_index: 0,
    explanation:
      'Haber ammonia synthesis uses finely divided **$Fe$**; Wacker oxidation of ethene uses **$PdCl_2$**; **Wilkinson catalyst** is **$[(PPh_3)_3RhCl]$**; **Ziegler–Natta catalyst** is **$TiCl_4 + Al(CH_3)_3$** (NCERT Class 12 Coordination Compounds).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449048',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Given below are two statements:\n**Statement I:** Ferromagnetism is considered as an extreme form of paramagnetism.\n**Statement II:** The number of unpaired electrons in a $Cr^{2+}$ ion ($Z = 24$) is the same as that of a $Nd^{3+}$ ion ($Z = 60$).\n\nChoose the correct answer from the options given below:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
    ],
    correct_index: 1,
    explanation:
      'Statement I is true per NCERT $d$- and $f$-block elements. However, $Cr^{2+}$ ($[Ar]3d^4$) has **$4$ unpaired electrons**, whereas $Nd^{3+}$ ($[Xe]4f^3$) has **$3$ unpaired electrons**, so Statement II is false.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449049',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'If a sugar $\\mathbf{X}$ is found in honey, is a **keto sugar**, exists in $\\alpha$ and $\\beta$-anomeric forms, and is **laevorotatory**, then $\\mathbf{X}$ is:',
    image_url: null,
    options: ['Maltose', 'Sucrose', 'D-Glucose', 'D-Fructose'],
    correct_index: 3,
    explanation:
      '**D-Fructose** is a natural ketohexose present in honey and fruits, adopts cyclic $\\alpha$ and $\\beta$ furanose anomers, and is strongly laevorotatory (also called laevulose).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449050',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text: "**Dalton's Atomic Theory** could **NOT** explain which of the following laws?",
    image_url: null,
    options: [
      'Law of conservation of mass',
      'Law of constant proportion',
      'Law of multiple proportion',
      'Law of gaseous volume',
    ],
    correct_index: 3,
    explanation:
      'According to NCERT Class 11 Some Basic Concepts of Chemistry, Dalton\'s theory explained the laws of conservation of mass, constant composition, and multiple proportion, **but failed to explain Gay-Lussac\'s law of gaseous volumes**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449051',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which among the following electronic configurations belong to **main group elements**?\nA. $[\\text{Ne}]3s^1$\nB. $[\\text{Ar}]3d^3 4s^2$\nC. $[\\text{Kr}]4d^{10} 5s^2 5p^5$\nD. $[\\text{Ar}]3d^{10} 4s^1$\nE. $[\\text{Rn}]5f^0 6d^2 7s^2$\n\nChoose the correct answer:',
    image_url: null,
    options: ['B and E only', 'A and C only', 'D and E only', 'A, C and D only'],
    correct_index: 1,
    explanation:
      'Main group (representative) elements belong to the **$s$-block** ($A = Na$) and **$p$-block** ($C = I$). $B$ ($V$) and $D$ ($Cu$) are $d$-block transition elements, and $E$ ($Th$) is an $f$-block actinoid.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449052',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Match List-I (Cation) with List-II (Group Number in Qualitative Cation Analysis based on $K_{sp}$/selective precipitation):\n(A) $Co^{2+}$ — (I) Group-I\n(B) $Mg^{2+}$ — (II) Group-III\n(C) $Pb^{2+}$ — (III) Group-IV\n(D) $Al^{3+}$ — (IV) Group-VI\n\nChoose the correct option:',
    image_url: null,
    options: [
      '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(IV), (B)-(III), (C)-(I), (D)-(II)',
      '(A)-(II), (B)-(IV), (C)-(I), (D)-(III)',
    ],
    correct_index: 1,
    explanation:
      'In systematic salt analysis: $Pb^{2+}$ precipitates as chloride in **Group-I**; $Al^{3+}$ as hydroxide in **Group-III**; $Co^{2+}$ as sulphide in **Group-IV**; and $Mg^{2+}$ is tested in **Group-VI**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449053',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Match List-I (Mixture) with List-II (Method of Separation):\n(A) $CHCl_3 + C_6H_5NH_2$ — (I) Distillation under reduced pressure\n(B) Crude oil in petroleum industry — (II) Steam distillation\n(C) Glycerol from spent-lye — (III) Fractional distillation\n(D) Aniline–Water — (IV) Simple distillation\n\nChoose the correct option:',
    image_url: null,
    options: [
      '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)',
      '(A)-(IV), (B)-(III), (C)-(I), (D)-(II)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
    ],
    correct_index: 1,
    explanation:
      'From NCERT Class 11 Organic Chemistry purification methods: $CHCl_3$ (b.p. $334\\text{ K}$) $+$ aniline (b.p. $457\\text{ K}$) $\\to$ **Simple distillation** (IV); crude oil $\\to$ **Fractional distillation** (III); glycerol from spent-lye $\\to$ **Reduced pressure distillation** (I); aniline–water $\\to$ **Steam distillation** (II).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449054',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Given below are two statements:\n**Statement I:** A hypothetical diatomic molecule with **bond order zero** is quite stable.\n**Statement II:** As bond order increases, the **bond length increases**.\n\nChoose the correct option:',
    image_url: null,
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
    ],
    correct_index: 2,
    explanation:
      'A bond order of zero implies equal bonding and antibonding electrons (unstable/non-existent species like $He_2$). Moreover, higher bond order corresponds to stronger attraction and **shorter** bond length, making both statements false.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449055',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'What is the **molarity** of an aqueous solution obtained by dissolving $4.9\\text{ g}$ of $H_2SO_4$ ($M = 98\\text{ g mol}^{-1}$) in water to prepare $250\\text{ mL}$ of solution?',
    image_url: null,
    options: ['$0.1\\text{ M}$', '$0.2\\text{ M}$', '$0.4\\text{ M}$', '$0.5\\text{ M}$'],
    correct_index: 1,
    explanation:
      'Moles of $H_2SO_4 = \\dfrac{4.9}{98} = 0.05\\text{ mol}$. Molarity $= \\dfrac{0.05\\text{ mol}}{0.25\\text{ L}} = 0.2\\text{ M}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449056',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'For the $3d$ orbital, how many **radial nodes** and **angular nodes** exist respectively?',
    image_url: null,
    options: ['$2$ and $0$', '$0$ and $2$', '$1$ and $2$', '$2$ and $2$'],
    correct_index: 1,
    explanation:
      'For $3d$, $n = 3$ and $l = 2$. Radial nodes $= n - l - 1 = 3 - 2 - 1 = 0$, and angular nodes $= l = 2$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449057',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which transition in the **hydrogen atom spectrum** gives a line in the **visible region (Balmer series)** with the **shortest wavelength**?',
    image_url: null,
    options: ['$n = 3 \\to n = 2$', '$n = 4 \\to n = 2$', '$n = \\infty \\to n = 2$', '$n = 2 \\to n = 1$'],
    correct_index: 2,
    explanation:
      'Balmer series transitions terminate at $n_1 = 2$. Shortest wavelength corresponds to the largest energy gap (**series limit**): $n_2 = \\infty \\to n_1 = 2$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449058',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which element among $F$, $Cl$, $Br$, and $I$ has the **most negative electron gain enthalpy** ($\\Delta_{eg} H$)?',
    image_url: null,
    options: ['$F$', '$Cl$', '$Br$', '$I$'],
    correct_index: 1,
    explanation:
      '**Chlorine ($Cl$)** has a more negative electron gain enthalpy ($-349\\text{ kJ mol}^{-1}$) than fluorine ($-328\\text{ kJ mol}^{-1}$) because of strong inter-electronic repulsion in the compact $2p$ orbital of fluorine.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449059',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which molecule among $BF_3$, $NH_3$, $NF_3$, and $CH_4$ has a **non-zero dipole moment** with nitrogen lone pair and $N\\text{–}H$ bond moments reinforcing each other?',
    image_url: null,
    options: ['$BF_3$', '$NH_3$', '$NF_3$', '$CH_4$'],
    correct_index: 1,
    explanation:
      'Symmetric $BF_3$ and $CH_4$ have zero dipole moment. In **$NH_3$** ($\\mu = 4.90 \\times 10^{-30}\\text{ C m}$), the orbital dipole of the lone pair reinforces the resultant of three $N\\text{–}H$ bond dipoles (unlike $NF_3$ where $F$ pulls opposite).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449060',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'What are the hybridisation state and geometry of the interhalogen molecule **$BrF_5$** according to VSEPR theory?',
    image_url: null,
    options: [
      '$sp^3d$, trigonal bipyramidal',
      '$sp^3d^2$, **square pyramidal** ($5$ bond pairs $+ 1$ lone pair)',
      '$sp^3d$, T-shaped',
      '$sp^3d^2$, octahedral',
    ],
    correct_index: 1,
    explanation:
      '$Br$ has $7$ valence electrons forming $5$ $Br\\text{–}F$ $\\sigma$ bonds and keeping $1$ lone pair (steric number $6$, $sp^3d^2$), resulting in **square pyramidal** shape.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449061',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'For the combustion reaction $CH_4(g) + 2O_2(g) \\rightarrow CO_2(g) + 2H_2O(l)$ at temperature $T$, what is $\\Delta H - \\Delta U$?',
    image_url: null,
    options: ['$-RT$', '$-2RT$', '$+2RT$', '$-3RT$'],
    correct_index: 1,
    explanation:
      '$\\Delta n_g = n_p - n_r = 1 - (1 + 2) = -2$ (since $H_2O(l)$ is liquid). Thus $\\Delta H - \\Delta U = \\Delta n_g RT = -2RT$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449062',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which of the following is an **intensive thermodynamic property** (independent of the amount or size of matter in the system)?',
    image_url: null,
    options: ['Enthalpy ($H$)', 'Internal energy ($U$)', 'Molar heat capacity ($C_m$)', 'Entropy ($S$)'],
    correct_index: 2,
    explanation:
      '$H$, $U$, and $S$ depend on mass (extensive properties), whereas **molar heat capacity ($C_m$)**, temperature, pressure, and density are **intensive** properties.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449063',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'What is the $\\text{pH}$ of an aqueous solution obtained by mixing equal volumes of two strong acids of $\\text{pH} = 3$ and $\\text{pH} = 5$? ($\\log_{10} 5.05 \\approx 0.70$)',
    image_url: null,
    options: ['$4.0$', '$3.3$', '$3.7$', '$4.5$'],
    correct_index: 1,
    explanation:
      'Total $[H^+] = \\dfrac{10^{-3} + 10^{-5}}{2} = \\dfrac{1.01 \\times 10^{-3}}{2} = 5.05 \\times 10^{-4}\\text{ M}$. Therefore $\\text{pH} = 4 - \\log_{10}(5.05) \\approx 4 - 0.70 = 3.3$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449064',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'In acidic medium, how many moles of **$Fe^{2+}$** are oxidised to $Fe^{3+}$ by **$1\\text{ mol}$ of potassium dichromate ($K_2Cr_2O_7$)**?',
    image_url: null,
    options: ['$2$', '$3$', '$5$', '$6$'],
    correct_index: 3,
    explanation:
      'Half-reaction $Cr_2O_7^{2-} + 14H^+ + 6e^- \\to 2Cr^{3+} + 7H_2O$ accepts $6$ moles of electrons per mole of $K_2Cr_2O_7$, oxidising **$6\\text{ mol}$ of $Fe^{2+}$** ($Fe^{2+} \\to Fe^{3+} + e^-$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449065',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which carbocation among the following is the **most stable** due to resonance and/or hyperconjugation?',
    image_url: null,
    options: [
      '$CH_3\\text{–}CH_2^+$',
      '$CH_2=CH\\text{–}CH_2^+$ (Allyl carbocation)',
      '$CH_2=CH^+$ (Vinyl carbocation)',
      '$CH_3^+$',
    ],
    correct_index: 1,
    explanation:
      'The **allyl carbocation** ($CH_2=CH\\text{–}CH_2^+ \\leftrightarrow ^+CH_2\\text{–}CH=CH_2$) is resonance-stabilised across two equivalent structures, whereas ethyl, vinyl, and methyl lack $\\pi$-resonance stabilisation.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449066',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'On **reductive ozonolysis** ($1.\\ O_3;\\ 2.\\ Zn / H_2O$), which alkene gives **ethanal** ($CH_3CHO$) and **propanone** ($CH_3COCH_3$) as the two carbonyl products?',
    image_url: null,
    options: [
      'Pent-2-ene',
      '$2$-Methylbut-2-ene',
      'But-2-ene',
      '$2$-Methylpropene',
    ],
    correct_index: 1,
    explanation:
      'Cleaving the $C=C$ double bond of **$2$-methylbut-2-ene** ($CH_3\\text{–}C(CH_3)=CH\\text{–}CH_3$) with $O_3 / Zn\\text{–}H_2O$ yields $CH_3COCH_3$ and $CH_3CHO$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449067',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Why does **propene ($CH_3CH=CH_2$)** react with $HBr$ in the presence of **organic peroxide** (Kharasch effect) to yield **$1$-bromopropane** instead of $2$-bromopropane?',
    image_url: null,
    options: [
      'Carbocation rearrangement occurs in peroxide',
      'It proceeds via a **free-radical chain mechanism** through the more stable secondary ($2^\\circ$) carbon free radical',
      '$HCl$ and $HI$ also show the identical peroxide effect',
      '$Br^-$ attacks the terminal carbon by $S_N2$',
    ],
    correct_index: 1,
    explanation:
      'Peroxide initiates homolysis forming $\\dot{B}r$ radical, which adds to the terminal carbon to generate the more stable **$2^\\circ$ free radical** $CH_3\\dot{C}HCH_2Br$, yielding anti-Markovnikov $1$-bromopropane (only $HBr$ shows this).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449068',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'What is the **van\'t Hoff factor ($i$)** for a dilute aqueous solution of **$K_4[Fe(CN)_6]$** assuming $100\\%$ dissociation?',
    image_url: null,
    options: ['$2$', '$4$', '$5$', '$11$'],
    correct_index: 2,
    explanation:
      '$K_4[Fe(CN)_6] \\rightarrow 4K^+ + [Fe(CN)_6]^{4-}$ produces $4 + 1 = 5$ ions per formula unit ($i = 5$ at complete dissociation).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449069',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'What is the **freezing point depression ($\\Delta T_f$)** when $1\\text{ mol}$ of glucose (non-electrolyte) is dissolved in $500\\text{ g}$ of water? ($K_f = 1.86\\text{ K kg mol}^{-1}$)',
    image_url: null,
    options: ['$0.93\\text{ K}$', '$1.86\\text{ K}$', '$3.72\\text{ K}$', '$5.58\\text{ K}$'],
    correct_index: 2,
    explanation:
      'Molality $m = \\dfrac{1\\text{ mol}}{0.5\\text{ kg}} = 2\\text{ m}$. Hence $\\Delta T_f = K_f m = 1.86 \\times 2 = 3.72\\text{ K}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449070',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Using **Kohlrausch\'s law of independent migration of ions**, calculate $\\Lambda_m^\\circ$ for **acetic acid ($CH_3COOH$)** given $\\Lambda_m^\\circ(HCl) = 426$, $\\Lambda_m^\\circ(NaCl) = 126$, and $\\Lambda_m^\\circ(CH_3COONa) = 91\\text{ S cm}^2\\text{ mol}^{-1}$.',
    image_url: null,
    options: [
      '$209\\text{ S cm}^2\\text{ mol}^{-1}$',
      '$391\\text{ S cm}^2\\text{ mol}^{-1}$',
      '$643\\text{ S cm}^2\\text{ mol}^{-1}$',
      '$517\\text{ S cm}^2\\text{ mol}^{-1}$',
    ],
    correct_index: 1,
    explanation:
      '$\\Lambda_m^\\circ(CH_3COOH) = \\Lambda_m^\\circ(CH_3COONa) + \\Lambda_m^\\circ(HCl) - \\Lambda_m^\\circ(NaCl) = 91 + 426 - 126 = 391\\text{ S cm}^2\\text{ mol}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449071',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'How many **Faradays ($F$)** of electric charge are required to reduce **$1\\text{ mol}$ of $MnO_4^-$** ions to **$Mn^{2+}$** in acidic medium?',
    image_url: null,
    options: ['$1\\ F$', '$3\\ F$', '$5\\ F$', '$7\\ F$'],
    correct_index: 2,
    explanation:
      '$MnO_4^- (+7) + 8H^+ + 5e^- \\rightarrow Mn^{2+} (+2) + 4H_2O$. Reducing $1\\text{ mol}$ of $MnO_4^-$ requires **$5\\text{ mol } e^- = 5\\ F$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449072',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'In the **Arrhenius equation** $k = A e^{-E_a / RT}$, what are the **slope** and **$y$-intercept** of a straight-line plot of $\\ln k$ (on $y$-axis) versus $\\dfrac{1}{T}$ (on $x$-axis)?',
    image_url: null,
    options: [
      'Slope $= +\\dfrac{E_a}{R}$, Intercept $= \\ln A$',
      'Slope $= -\\dfrac{E_a}{R}$, Intercept $= \\ln A$',
      'Slope $= -\\dfrac{E_a}{2.303R}$, Intercept $= A$',
      'Slope $= -E_a$, Intercept $= \\ln(RT)$',
    ],
    correct_index: 1,
    explanation:
      'Taking natural logarithm gives $\\ln k = -\\dfrac{E_a}{R}\\left(\\dfrac{1}{T}\\right) + \\ln A$, yielding slope $-\\dfrac{E_a}{R}$ and $y$-intercept $\\ln A$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449073',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'A **first-order reaction** has a half-life $t_{1/2} = 10\\text{ min}$. How much time is required for the reactant concentration to fall to **$12.5\\%$** of its initial value ($87.5\\%$ completion)?',
    image_url: null,
    options: ['$20\\text{ min}$', '$30\\text{ min}$', '$40\\text{ min}$', '$80\\text{ min}$'],
    correct_index: 1,
    explanation:
      'From $100\\% \\to 50\\% \\to 25\\% \\to 12.5\\%$ takes **$3$ half-lives**, so $t = 3 \\times 10 = 30\\text{ min}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449074',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which $3d$ transition metal in its $+2$ oxidation state exhibits the **maximum spin-only magnetic moment ($\\mu = 5.92\\text{ BM}$)** in aqueous solution?',
    image_url: null,
    options: ['$Fe^{2+}$', '$Co^{2+}$', '$Mn^{2+}$', '$Ni^{2+}$'],
    correct_index: 2,
    explanation:
      '$Mn^{2+}$ has configuration $[Ar]3d^5$ with $5$ unpaired electrons ($n = 5$), giving $\\mu = \\sqrt{5(5 + 2)} = \\sqrt{35} \\approx 5.92\\text{ BM}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449075',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Why do $Zr$ ($4d$) and $Hf$ ($5d$) possess nearly **identical atomic radii** ($160\\text{ pm}$ vs $159\\text{ pm}$) and closely similar chemical properties?',
    image_url: null,
    options: [
      'Jahn–Teller distortion',
      'Diagonal relationship',
      '**Lanthanoid contraction** caused by poor shielding of nuclear charge by $4f$ electrons',
      'Inert pair effect',
    ],
    correct_index: 2,
    explanation:
      'Filling of the $14$ $4f$ orbitals prior to $Hf$ produces **lanthanoid contraction**, offsetting the expected shell-size increase between $4d$ ($Zr$) and $5d$ ($Hf$) elements.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449076',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which complex ion exhibits **paramagnetism** alongside **$sp^3$** tetrahedral geometry ($d^8$ nickel ion with weak-field ligands)?',
    image_url: null,
    options: [
      '$[Ni(CN)_4]^{2-}$',
      '$[Ni(CO)_4]$',
      '$[NiCl_4]^{2-}$',
      '$[PtCl_4]^{2-}$',
    ],
    correct_index: 2,
    explanation:
      'In $[NiCl_4]^{2-}$, $Ni^{2+}$ ($3d^8$) paired with weak-field $Cl^-$ remains un-paired ($2$ unpaired $e^-$) with **$sp^3$ tetrahedral geometry** and paramagnetism, whereas $[Ni(CN)_4]^{2-}$ is square planar diamagnetic.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449077',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which coordination compound exhibits **minimum molar conductance** in aqueous solution (virtually non-electrolyte)?',
    image_url: null,
    options: [
      '$[Co(NH_3)_6]Cl_3$',
      '$[Co(NH_3)_5Cl]Cl_2$',
      '$[Co(NH_3)_4Cl_2]Cl$',
      '$[Co(NH_3)_3Cl_3]$',
    ],
    correct_index: 3,
    explanation:
      'All three $Cl^-$ ligands in **$[Co(NH_3)_3Cl_3]$** lie inside the coordination sphere, so it does not ionise to furnish free ions in water and exhibits minimal conductivity.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449078',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Why is **vinyl chloride ($CH_2=CH\\text{–}Cl$)** and **chlorobenzene ($C_6H_5Cl$)** extremely **unreactive toward nucleophilic substitution ($S_N1/S_N2$)** under ordinary conditions?',
    image_url: null,
    options: [
      'Both form stable primary carbocations instantly',
      '**Partial double-bond character** in the $C\\text{–}Cl$ bond by resonance and shorter/stronger $sp^2\\ C\\text{–}Cl$ bond',
      '$Cl$ is a better leaving group than $I$',
      'Presence of $sp^3$ hybridised carbon attached to chlorine',
    ],
    correct_index: 1,
    explanation:
      'Lone-pair delocalisation imparts partial double-bond character to the $C\\text{–}Cl$ bond, and the $sp^2$ carbon holds electrons tighter, making $C\\text{–}Cl$ bond cleavage very difficult (NCERT Class 12).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449079',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'What is the **major organic product** obtained when alkyl bromides react with **$AgCN$** in ethanolic solution (as opposed to ionic $KCN$)?',
    image_url: null,
    options: [
      'Alkyl cyanide ($R\\text{–}CN$) exclusively',
      '**Alkyl isocyanide ($R\\text{–}NC$)** predominantly',
      'Alkyl nitrite ($R\\text{–}O\\text{–}N=O$)',
      'Primary alcohol ($R\\text{–}OH$)',
    ],
    correct_index: 1,
    explanation:
      '$AgCN$ is predominantly covalent, so nitrogen\'s lone pair attacks the alkyl carbon to form **isocyanide ($R\\text{–}NC$)** as the major product (ambident nucleophile rule; $KCN$ gives $R\\text{–}CN$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449080',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'In the **Reimer–Tiemann reaction**, treating phenol with $CHCl_3$ and aqueous $NaOH$ at $340\\text{ K}$ followed by acidification introduces a $-CHO$ group mainly at the *ortho* position to form **salicylaldehyde**. What is the **attacking electrophile**?',
    image_url: null,
    options: [
      'Trichloromethyl carbanion ($:CCl_3^-$)',
      '**Dichlorocarbene ($:CCl_2$)**',
      'Formyl cation ($HCO^+$)',
      'Chloronium ion ($Cl^+$)',
    ],
    correct_index: 1,
    explanation:
      '$CHCl_3 + OH^-$ generates neutral **dichlorocarbene ($:CCl_2$)**, an electron-deficient neutral electrophile that attacks the phenoxide ring.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449081',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'What products are obtained when **tert-butyl methyl ether** [$(CH_3)_3C\\text{–}O\\text{–}CH_3$] reacts with concentrated **$HI$** (anhydrous/limiting)?',
    image_url: null,
    options: [
      '$(CH_3)_3C\\text{–}OH + CH_3I$',
      '**$(CH_3)_3C\\text{–}I + CH_3OH$**',
      'Isobutene $+ CH_4$',
      'Di-tert-butyl ether only',
    ],
    correct_index: 1,
    explanation:
      'Protonation forms an oxonium intermediate that cleaves by **$S_N1$** because the **tert-butyl carbocation $(CH_3)_3C^+$** is unusually stable, giving $(CH_3)_3C\\text{–}I$ and $CH_3OH$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449082',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Passing vapours of a **tertiary alcohol** [$(CH_3)_3C\\text{–}OH$] over heated **copper at $573\\text{ K}$** produces:',
    image_url: null,
    options: [
      'A ketone (acetone)',
      'An aldehyde',
      'An **alkene ($2$-methylpropene)** via dehydration',
      'No reaction at all',
    ],
    correct_index: 2,
    explanation:
      'Over $Cu$ at $573\\text{ K}$, $1^\\circ$ alcohols dehydrogenate to aldehydes and $2^\\circ$ to ketones, whereas **$3^\\circ$ alcohols undergo dehydration** to alkenes ($2$-methylpropene).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449083',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which compound gives a **yellow precipitate of iodoform ($CHI_3$)** on warming with $I_2$ and aqueous $NaOH$?',
    image_url: null,
    options: [
      'Pentan-$3$-one ($CH_3CH_2COCH_2CH_3$)',
      'Propanal ($CH_3CH_2CHO$)',
      '**Pentan-$2$-one ($CH_3COCH_2CH_2CH_3$)**',
      'Benzaldehyde ($C_6H_5CHO$)',
    ],
    correct_index: 2,
    explanation:
      'Iodoform test is positive for methyl ketones ($CH_3\\text{–}C=O\\text{–}$) and $CH_3CH(OH)\\text{–}$ groups; **pentan-$2$-one** contains the $CH_3CO\\text{–}$ moiety while pentan-$3$-one does not.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449084',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'In **Rosenmund reduction**, benzoyl chloride ($C_6H_5COCl$) is hydrogenated over **$Pd\\text{–}BaSO_4$** (partially poisoned with sulphur/quinoline) to give:',
    image_url: null,
    options: [
      'Benzyl alcohol',
      '**Benzaldehyde ($C_6H_5CHO$)**',
      'Benzoic acid',
      'Toluene',
    ],
    correct_index: 1,
    explanation:
      'Rosenmund reduction ($H_2 / Pd\\text{–}BaSO_4$) selectively reduces acyl chlorides to aldehydes without further reduction to alcohols.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449085',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Arrange the following carboxylic acids in **decreasing order of acidic strength** ($pK_a$ lowest first): $CF_3COOH$, $CCl_3COOH$, $CH_2FCOOH$, $CH_3COOH$.',
    image_url: null,
    options: [
      '$CF_3COOH > CCl_3COOH > CH_2FCOOH > CH_3COOH$',
      '$CH_3COOH > CH_2FCOOH > CCl_3COOH > CF_3COOH$',
      '$CCl_3COOH > CF_3COOH > CH_3COOH > CH_2FCOOH$',
      '$CF_3COOH > CH_2FCOOH > CCl_3COOH > CH_3COOH$',
    ],
    correct_index: 0,
    explanation:
      'Stronger $-I$ inductive withdrawal stabilises the carboxylate anion ($RCOO^-$). Three fluorines ($CF_3$) $>$ three chlorines ($CCl_3$) $>$ one fluorine ($CH_2F$) $>$ electron-donating methyl ($CH_3$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449086',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which test using **benzenesulphonyl chloride ($C_6H_5SO_2Cl$, Hinsberg reagent)** distinguishes primary, secondary, and tertiary amines?',
    image_url: null,
    options: [
      '$1^\\circ$ amine gives alkali-insoluble product; $2^\\circ$ gives alkali-soluble product',
      '**$1^\\circ$ amine gives alkali-soluble sulphonamide; $2^\\circ$ gives alkali-insoluble sulphonamide; $3^\\circ$ does not react**',
      '$3^\\circ$ amine forms foul-smelling isocyanide',
      'All three form identical alkali-soluble salts',
    ],
    correct_index: 1,
    explanation:
      'In Hinsberg test: $1^\\circ$ amine forms $C_6H_5SO_2NHR$ (has acidic $N\\text{–}H$, soluble in $KOH$), $2^\\circ$ forms $C_6H_5SO_2NR_2$ (no acidic $H$, insoluble in $KOH$), and $3^\\circ$ does not react.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449087',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Why does **aniline** fail to undergo **Friedel–Crafts alkylation or acylation** using anhydrous $AlCl_3$?',
    image_url: null,
    options: [
      'Aniline has a very high boiling point',
      'Aniline forms a salt with the Lewis acid $AlCl_3$ ($C_6H_5\\stackrel{+}{N}H_2 AlCl_3^-$), making nitrogen strongly **deactivating and *meta*-directing**',
      'The $-NH_2$ group is *meta*-directing in neutral water',
      'Benzene ring breaks down in $AlCl_3$',
    ],
    correct_index: 1,
    explanation:
      'Being a Lewis base, aniline reacts with anhydrous $AlCl_3$ (Lewis acid) to form a positively charged anilinium complex that strongly deactivates the aromatic ring toward electrophilic attack (NCERT Class 12).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449088',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'In the **carbylamine (isocyanide) test**, heating ethylamine ($C_2H_5NH_2$) with chloroform ($CHCl_3$) and ethanolic $KOH$ yields which foul-smelling product?',
    image_url: null,
    options: ['Ethyl cyanide ($C_2H_5CN$)', '**Ethyl isocyanide ($C_2H_5NC$)**', 'Ethanol', 'Diethylamine'],
    correct_index: 1,
    explanation:
      'Aliphatic and aromatic **primary amines** (never $2^\\circ$ or $3^\\circ$ amines) react with $CHCl_3 + 3KOH$ on warming to form foul-smelling isocyanides (carbylamines): $C_2H_5NH_2 + CHCl_3 + 3KOH \\to C_2H_5NC + 3KCl + 3H_2O$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449089',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'When native **egg white proteins** are boiled, they coagulate into an insoluble solid (**denaturation**). Which levels of protein structure are destroyed during denaturation while preserving one level?',
    image_url: null,
    options: [
      'Primary structure is destroyed; tertiary structure remains intact',
      '**Secondary and tertiary structures are destroyed, while the primary structure (peptide bond sequence) remains intact**',
      'All four structural levels are hydrolysed into free amino acids',
      'Peptide bonds break but hydrogen bonds remain',
    ],
    correct_index: 1,
    explanation:
      'During protein denaturation (by heat or pH change), hydrogen bonds and disulphide/non-covalent globule folding unfold (**secondary and tertiary structures are lost**), while the covalent **primary structure remains intact**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449090',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2025,
    question_text:
      'Which nitrogenous base is **present exclusively in DNA** and replaced by **uracil** in RNA?',
    image_url: null,
    options: ['Adenine', 'Guanine', 'Cytosine', '**Thymine**'],
    correct_index: 3,
    explanation:
      'DNA contains $A, G, C,$ and **Thymine ($T$)**, whereas RNA contains $A, G, C,$ and **Uracil ($U$)** ($5$-methyluracil = thymine).',
    difficulty: 'easy',
  },
];
