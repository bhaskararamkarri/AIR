import type { Question } from '../../types/database';

export const NEET_2024_CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444442421',
    chapter_id: '00000000-0000-4000-8002-000000110001',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which one of the following samples contains the **maximum** number of atoms? (Atomic masses: $\\text{Li} = 7\\text{ u}$, $\\text{Mg} = 24\\text{ u}$, $\\text{O} = 16\\text{ u}$, $\\text{Ag} = 108\\text{ u}$)',
    image_url: null,
    options: [
      '$1\\text{ g}$ of $\\text{Li}_{(s)}$',
      '$1\\text{ g}$ of $\\text{O}_{2(g)}$',
      '$1\\text{ g}$ of $\\text{Mg}_{(s)}$',
      '$1\\text{ g}$ of $\\text{Ag}_{(s)}$',
    ],
    correct_index: 0,
    explanation:
      'Number of atoms: $1\\text{ g}$ Li $= \\dfrac{1}{7}N_A \\approx 0.143 N_A$; $1\\text{ g}$ $\\text{O}_2$ $= \\dfrac{1}{32} \\times 2 N_A = \\dfrac{1}{16}N_A \\approx 0.0625 N_A$; $1\\text{ g}$ Mg $= \\dfrac{1}{24}N_A$; $1\\text{ g}$ Ag $= \\dfrac{1}{108}N_A$. Hence $1\\text{ g}$ of Li has the most atoms.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442422',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Quantum number) with **List II** (Information provided):\nA. $m_l$ — I. Shape of orbital\nB. $m_s$ — II. Size of orbital\nC. $l$ — III. Orientation of orbital\nD. $n$ — IV. Orientation of spin of electron\nChoose the correct option:',
    image_url: null,
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-IV, C-II, D-I',
      'A-II, B-I, C-IV, D-III',
    ],
    correct_index: 1,
    explanation:
      'Magnetic quantum number $m_l$ gives orbital orientation (III), spin quantum number $m_s$ gives electron spin orientation (IV), azimuthal quantum number $l$ defines orbital shape (I), and principal quantum number $n$ gives orbital size/energy shell (II).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442423',
    chapter_id: '00000000-0000-4000-8002-000000110002',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'If the energy of an electron in the ground state ($n = 1$) of $\\text{He}^+$ ion is $-x\\text{ J}$, then the energy of the electron in the $n = 2$ state of $\\text{Be}^{3+}$ ion will be:',
    image_url: null,
    options: ['$-x\\text{ J}$', '$-\\dfrac{x}{2}\\text{ J}$', '$-2x\\text{ J}$', '$-4x\\text{ J}$'],
    correct_index: 0,
    explanation:
      'For hydrogen-like species, $E_n \\propto -\\dfrac{Z^2}{n^2}$. For $\\text{He}^+$ ($Z=2, n=1$), $\\dfrac{Z^2}{n^2} = \\dfrac{4}{1} = 4$. For $\\text{Be}^{3+}$ ($Z=4, n=2$), $\\dfrac{Z^2}{n^2} = \\dfrac{16}{4} = 4$. Therefore the energy is identical: $-x\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442424',
    chapter_id: '00000000-0000-4000-8002-000000110003',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which of the following represents the correct decreasing order of magnitude of **negative electron gain enthalpy** ($|\\Delta_{eg}H|$) among the halogens?',
    image_url: null,
    options: [
      '$\\text{F} > \\text{Cl} > \\text{Br} > \\text{I}$',
      '$\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$',
      '$\\text{Br} > \\text{Cl} > \\text{F} > \\text{I}$',
      '$\\text{Cl} > \\text{Br} > \\text{F} > \\text{I}$',
    ],
    correct_index: 1,
    explanation:
      'Chlorine has the highest negative electron gain enthalpy among halogens because adding an electron to compact $2p$ orbitals of fluorine suffers significant interelectronic repulsion compared to $3p$ orbitals of chlorine: $\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442425',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Molecule) with **List II** (Number and types of bonds between two carbon atoms):\nA. Ethane ($\\text{C}_2\\text{H}_6$) — I. One $\\sigma$-bond and two $\\pi$-bonds\nB. Ethene ($\\text{C}_2\\text{H}_4$) — II. Two $\\pi$-bonds\nC. Carbon molecule ($\\text{C}_2$) — III. One $\\sigma$-bond\nD. Ethyne ($\\text{C}_2\\text{H}_2$) — IV. One $\\sigma$-bond and one $\\pi$-bond\nChoose the correct option:',
    image_url: null,
    options: [
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-IV, C-II, D-III',
    ],
    correct_index: 1,
    explanation:
      'Ethane has a single $\\sigma$ $\\text{C–C}$ bond (III); ethene has $1\\sigma + 1\\pi$ (IV); per MOT, $\\text{C}_2$ ($KK\\,\\sigma_{2s}^2\\sigma_{2s}^{*2}\\pi_{2p_x}^2\\pi_{2p_y}^2$) has bond order $2$ consisting purely of two $\\pi$-bonds (II); ethyne has $1\\sigma + 2\\pi$ (I).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442426',
    chapter_id: '11111111-1111-4111-8111-111111110201',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Given below are two statements:\n**Statement I:** The boiling points of Group 16 hydrides follow the order $\\text{H}_2\\text{O} > \\text{H}_2\\text{Te} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{S}$.\n**Statement II:** On the basis of molecular mass alone, $\\text{H}_2\\text{O}$ would have the lowest boiling point, but extensive intermolecular hydrogen bonding raises its boiling point above the other hydrides.\nChoose the most appropriate answer:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 0,
    explanation:
      'Down Group 16, van der Waals forces increase from $\\text{H}_2\\text{S}$ to $\\text{H}_2\\text{Te}$, while $\\text{H}_2\\text{O}$ exhibits unusually high boiling point due to extensive intermolecular $\\text{H}$-bonding. Both statements are true.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442427',
    chapter_id: '00000000-0000-4000-8002-000000110005',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'What is the work done during reversible isothermal expansion of $1\\text{ mol}$ of hydrogen gas at $25^\\circ\\text{C}$ from a pressure of $20\\text{ atm}$ to $10\\text{ atm}$? (Given: $R = 2.0\\text{ cal K}^{-1}\\text{mol}^{-1}$, $\\log_{10} 2 = 0.3010$)',
    image_url: null,
    options: [
      '$-413.14\\text{ cal}$',
      '$+413.14\\text{ cal}$',
      '$-100.0\\text{ cal}$',
      '$0\\text{ cal}$',
    ],
    correct_index: 0,
    explanation:
      'For reversible isothermal expansion of an ideal gas, $w = -2.303\\,nRT\\log_{10}\\left(\\dfrac{P_1}{P_2}\\right) = -2.303 \\times 1 \\times 2.0 \\times 298 \\times \\log_{10}\\left(\\dfrac{20}{10}\\right) = -2.303 \\times 596 \\times 0.3010 \\approx -413.14\\text{ cal}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442428',
    chapter_id: '00000000-0000-4000-8002-000000110006',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'For the reversible reaction $2A_{(g)} \\rightleftharpoons B_{(g)} + C_{(g)}$, the equilibrium constant is $K_c = 4 \\times 10^{-3}$. At a given instant, the concentrations are $[A] = [B] = [C] = 2 \\times 10^{-3}\\text{ M}$. In which direction will the reaction proceed?',
    image_url: null,
    options: [
      'Forward direction because $Q_c < K_c$',
      'Backward direction because $Q_c > K_c$',
      'The system is already at equilibrium ($Q_c = K_c$)',
      'Reaction stops completely',
    ],
    correct_index: 1,
    explanation:
      'The reaction quotient $Q_c = \\dfrac{[B][C]}{[A]^2} = \\dfrac{(2\\times 10^{-3})(2\\times 10^{-3})}{(2\\times 10^{-3})^2} = 1$. Since $Q_c = 1 > K_c = 4 \\times 10^{-3}$, the reaction proceeds in the backward direction.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442429',
    chapter_id: '00000000-0000-4000-8002-000000110007',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text: 'Which of the following reactions is **NOT** a redox reaction?',
    image_url: null,
    options: [
      '$\\text{BaCl}_2 + \\text{Na}_2\\text{SO}_4 \\to \\text{BaSO}_4 + 2\\text{NaCl}$',
      '$2\\text{KClO}_3 \\to 2\\text{KCl} + 3\\text{O}_2$',
      '$\\text{Zn} + \\text{CuSO}_4 \\to \\text{ZnSO}_4 + \\text{Cu}$',
      '$2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$',
    ],
    correct_index: 0,
    explanation:
      'In the double displacement precipitation $\\text{BaCl}_2 + \\text{Na}_2\\text{SO}_4 \\to \\text{BaSO}_4 + 2\\text{NaCl}$, the oxidation numbers of $\\text{Ba}$ ($+2$), $\\text{Cl}$ ($-1$), $\\text{Na}$ ($+1$), $\\text{S}$ ($+6$), and $\\text{O}$ ($-2$) remain unchanged.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442430',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which method is used for the quantitative estimation of **halogens** present in an organic compound?',
    image_url: null,
    options: [
      'Dumas method',
      'Kjeldahl\'s method',
      'Carius method',
      'Liebig combustion method',
    ],
    correct_index: 2,
    explanation:
      'In the Carius method, a known mass of organic compound is heated with fuming $\\text{HNO}_3$ in the presence of $\\text{AgNO}_3$ in a sealed Carius tube, precipitating halogen quantitatively as $\\text{AgX}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442431',
    chapter_id: '00000000-0000-4000-8002-000000110008',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Among the following alkyl carbocations, which one is the **most stable**?',
    image_url: null,
    options: [
      '$(\\text{CH}_3)_3\\text{C}^+$',
      '$(\\text{CH}_3)_2\\text{CH}^+$',
      '$\\text{CH}_3\\text{CH}_2^+$',
      '$\\text{CH}_3^+$',
    ],
    correct_index: 0,
    explanation:
      'Carbocation stability increases with hyperconjugation and $+I$ effect. $(\\text{CH}_3)_3\\text{C}^+$ ($3^\\circ$) is stabilized by $9$ $\\alpha$-hydrogens (compared to $6$ in $2^\\circ$, $3$ in $1^\\circ$, and $0$ in $\\text{CH}_3^+$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442432',
    chapter_id: '00000000-0000-4000-8002-000000110009',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Given below are two statements regarding isomeric pentanes:\n**Statement I:** The boiling points of the three isomeric pentanes follow the order $n$-pentane $>$ isopentane $>$ neopentane.\n**Statement II:** With increasing branching, an alkane molecule attains a more spherical shape, decreasing its surface area and intermolecular van der Waals forces.\nChoose the correct answer:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 0,
    explanation:
      'Greater branching lowers surface area of contact and weakens van der Waals dispersion forces, reducing the boiling point from $n$-pentane ($309\\text{ K}$) to isopentane ($301\\text{ K}$) to neopentane ($282.5\\text{ K}$). Both statements are true.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442433',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'The plot of osmotic pressure ($\\Pi$) versus molar concentration ($C$ in $\\text{mol L}^{-1}$) for an aqueous solution gives a straight line with slope $25.73\\text{ L bar mol}^{-1}$. At what temperature in $^\\circ\\text{C}$ was the measurement performed? (Given: $R = 0.083\\text{ L bar mol}^{-1}\\text{K}^{-1}$)',
    image_url: null,
    options: ['$310^\\circ\\text{C}$', '$25.73^\\circ\\text{C}$', '$37^\\circ\\text{C}$', '$27^\\circ\\text{C}$'],
    correct_index: 2,
    explanation:
      'From $\\Pi = CRT$, slope $= RT = 25.73$. Thus $T = \\dfrac{25.73}{0.083} = 310\\text{ K} = 310 - 273 = 37^\\circ\\text{C}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442434',
    chapter_id: '00000000-0000-4000-8002-000000120001',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'The Henry\'s law constant ($K_H$) values for three gases $A$, $B$, and $C$ in water at a given temperature are $145\\text{ kbar}$, $2 \\times 10^{-5}\\text{ kbar}$, and $35\\text{ kbar}$, respectively. The solubility of these gases in water follows the order:',
    image_url: null,
    options: ['$A > C > B$', '$A > B > C$', '$B > A > C$', '$B > C > A$'],
    correct_index: 3,
    explanation:
      'By Henry\'s law ($p = K_H x$), at a given partial pressure, gas solubility is inversely proportional to $K_H$. Since $K_H$ follows $A (145) > C (35) > B (2\\times 10^{-5})$, solubility follows $B > C > A$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442435',
    chapter_id: '11111111-1111-4111-8111-111111110202',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Conversion) with **List II** (Number of Faradays required):\nA. $1\\text{ mol}$ of $\\text{H}_2\\text{O}$ to $\\text{O}_2$ — I. $3\\text{F}$\nB. $1\\text{ mol}$ of $\\text{MnO}_4^-$ to $\\text{Mn}^{2+}$ — II. $2\\text{F}$\nC. $1.5\\text{ mol}$ of $\\text{Ca}$ from molten $\\text{CaCl}_2$ — III. $1\\text{F}$\nD. $1\\text{ mol}$ of $\\text{FeO}$ to $\\text{Fe}_2\\text{O}_3$ — IV. $5\\text{F}$\nChoose the correct option:',
    image_url: null,
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-III, C-I, D-IV',
      'A-III, B-IV, C-II, D-I',
    ],
    correct_index: 0,
    explanation:
      'A: $\\text{H}_2\\text{O} \\to \\frac{1}{2}\\text{O}_2 + 2\\text{H}^+ + 2e^-$ ($2\\text{F}$); B: $\\text{Mn}^{+7} \\to \\text{Mn}^{+2}$ ($5\\text{F}$); C: $1.5 \\times 2 = 3\\text{F}$ for $\\text{Ca}^{2+} + 2e^- \\to \\text{Ca}$; D: $\\text{Fe}^{2+} \\to \\text{Fe}^{3+} + e^-$ ($1\\text{F}$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442436',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which graphical feature of a plot of $\\ln k$ versus $\\dfrac{1}{T}$ is consistent with the Arrhenius equation $k = A e^{-E_a/(RT)}$?',
    image_url: null,
    options: [
      'A straight line with slope $-\\dfrac{E_a}{R}$ and $y$-intercept $\\ln A$',
      'A straight line with slope $+\\dfrac{E_a}{R}$ and $y$-intercept $\\ln A$',
      'A straight line with slope $-\\dfrac{E_a}{2.303 R}$ passing through origin',
      'An exponentially decaying curve with positive $y$-intercept $A$',
    ],
    correct_index: 0,
    explanation:
      'Taking natural log of $k = A e^{-E_a/(RT)}$ gives $\\ln k = \\ln A - \\dfrac{E_a}{R}\\left(\\dfrac{1}{T}\\right)$. Comparing with $y = c + mx$, the plot of $\\ln k$ vs $1/T$ is linear with slope $-E_a/R$ and intercept $\\ln A$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442437',
    chapter_id: '00000000-0000-4000-8002-000000120003',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'The activation energy ($E_a$) of any chemical reaction can be calculated if one knows the value of:',
    image_url: null,
    options: [
      'Probability of molecular collision',
      'Orientation factor of reactant molecules during collision',
      'Rate constants at two different temperatures',
      'Rate constant at standard temperature only',
    ],
    correct_index: 2,
    explanation:
      'Using the integrated Arrhenius form $\\log\\left(\\dfrac{k_2}{k_1}\\right) = \\dfrac{E_a}{2.303 R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$, knowing rate constants $k_1$ and $k_2$ at two temperatures $T_1$ and $T_2$ determines $E_a$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442438',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'The spin-only magnetic moment is the **same** for which pair among the following ions?\nA. $\\text{Ti}^{3+}$ ($Z=22$)\nB. $\\text{Cr}^{2+}$ ($Z=24$)\nC. $\\text{Mn}^{2+}$ ($Z=25$)\nD. $\\text{Fe}^{2+}$ ($Z=26$)\nE. $\\text{Sc}^{3+}$ ($Z=21$)\nChoose the most appropriate answer:',
    image_url: null,
    options: ['B and D only', 'A and E only', 'B and C only', 'A and D only'],
    correct_index: 0,
    explanation:
      'Spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ depends on unpaired electrons $n$: $\\text{Ti}^{3+}$ ($3d^1, n=1$), $\\text{Cr}^{2+}$ ($3d^4, n=4$), $\\text{Mn}^{2+}$ ($3d^5, n=5$), $\\text{Fe}^{2+}$ ($3d^6, n=4$), $\\text{Sc}^{3+}$ ($3d^0, n=0$). Thus $\\text{Cr}^{2+}$ and $\\text{Fe}^{2+}$ both have $n=4$ ($\\sqrt{24}\\text{ BM}$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442439',
    chapter_id: '00000000-0000-4000-8002-000000120004',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text: 'Identify the pair of lanthanoid ions that are both **diamagnetic**:',
    image_url: null,
    options: [
      '$\\text{Ce}^{4+}$ and $\\text{Yb}^{2+}$',
      '$\\text{Ce}^{3+}$ and $\\text{Eu}^{2+}$',
      '$\\text{Gd}^{3+}$ and $\\text{Eu}^{3+}$',
      '$\\text{Pm}^{3+}$ and $\\text{Sm}^{3+}$',
    ],
    correct_index: 0,
    explanation:
      '$\\text{Ce}^{4+}$ ($Z=58$, $[\\text{Xe}]4f^0$) and $\\text{Yb}^{2+}$ ($Z=70$, $[\\text{Xe}]4f^{14}$) have zero unpaired $f$-electrons and are therefore diamagnetic.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442440',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Given below are two statements:\n**Statement I:** $[\\text{Co(NH}_3)_6]^{3+}$ is a homoleptic complex whereas $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ is a heteroleptic complex.\n**Statement II:** Complex $[\\text{Co(NH}_3)_6]^{3+}$ has only one kind of ligand, whereas $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ has more than one kind of ligand.\nChoose the correct answer:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 0,
    explanation:
      'Homoleptic complexes contain a metal bound to only one type of donor group ($\\text{NH}_3$ in $[\\text{Co(NH}_3)_6]^{3+}$), whereas heteroleptic complexes contain more than one type of ligand ($\\text{NH}_3$ and $\\text{Cl}^-$ in $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442441',
    chapter_id: '00000000-0000-4000-8002-000000120005',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Given below are two statements regarding octahedral $\\text{Co}^{3+}$ complexes:\n**Statement I:** $[\\text{Co(NH}_3)_6]^{3+}$ is an inner-orbital diamagnetic complex.\n**Statement II:** $[\\text{CoF}_6]^{3-}$ is an outer-orbital paramagnetic complex with four unpaired electrons.\nChoose the correct option:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 0,
    explanation:
      'For $\\text{Co}^{3+}$ ($3d^6$), $\\text{NH}_3$ causes pairing ($t_{2g}^6 e_g^0$, $d^2sp^3$, diamagnetic), whereas weak-field $\\text{F}^-$ keeps $t_{2g}^4 e_g^2$ high-spin configuration ($sp^3d^2$, $4$ unpaired electrons, paramagnetic). Both statements are true.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442442',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which of the following organic halides will undergo an $S_N1$ reaction with the **fastest** rate?',
    image_url: null,
    options: [
      '$\\text{C}_6\\text{H}_5\\text{CH(Br)CH}_3$',
      '$\\text{CH}_3\\text{CH}_2\\text{Br}$',
      '$\\text{CH}_2=\\text{CHBr}$',
      '$\\text{C}_6\\text{H}_5\\text{Br}$',
    ],
    correct_index: 0,
    explanation:
      '$S_N1$ rate depends on carbocation intermediate stability. $\\text{C}_6\\text{H}_5\\text{CH(Br)CH}_3$ yields a secondary, resonance-stabilized benzylic carbocation ($\\text{C}_6\\text{H}_5\\text{CH}^+\\text{CH}_3$), reacting far faster than primary ethyl bromide or unreactive vinylic/aryl bromides.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442443',
    chapter_id: '00000000-0000-4000-8002-000000120006',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'In the **Finkelstein reaction** ($\\text{R–X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R–I} + \\text{NaX}$, where $\\text{X} = \\text{Cl}, \\text{Br}$), why does the use of **dry acetone** drive the reaction in the forward direction?',
    image_url: null,
    options: [
      'Acetone acts as a strong nucleophile to replace $\\text{I}^-$',
      '$\\text{NaCl}$ and $\\text{NaBr}$ are insoluble in dry acetone and precipitate out',
      'Acetone protonates the leaving halide ion',
      '$\\text{NaI}$ precipitates in dry acetone while $\\text{NaX}$ dissolves',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 12 Haloalkanes and Haloarenes, $\\text{NaCl}$ or $\\text{NaBr}$ formed in the reaction is insoluble in dry acetone and precipitates out, shifting the equilibrium forward by Le Chatelier\'s principle.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442444',
    chapter_id: '00000000-0000-4000-8002-000000120007',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'On treating **phenol** with chloroform ($\\text{CHCl}_3$) in the presence of aqueous $\\text{NaOH}$ followed by acidification, the major product formed in this **Reimer–Tiemann reaction** is:',
    image_url: null,
    options: [
      'Salicylic acid',
      'Salicylaldehyde',
      'Benzoic acid',
      '4-Hydroxybenzoic acid',
    ],
    correct_index: 1,
    explanation:
      'In the Reimer–Tiemann reaction (NCERT Class 12 Alcohols, Phenols and Ethers), phenol reacts with $\\text{CHCl}_3 + \\text{aq. NaOH}$ (via dichlorocarbene intermediate) followed by acidification to yield predominantly $o$-hydroxybenzaldehyde (salicylaldehyde).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442445',
    chapter_id: '00000000-0000-4000-8002-000000120008',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text: 'Fehling\'s solution \'A\' used in the test for aldehydes is:',
    image_url: null,
    options: [
      'Alkaline solution of sodium potassium tartrate (Rochelle\'s salt)',
      'Aqueous sodium citrate solution',
      'Aqueous copper sulphate solution',
      'Ammoniacal silver nitrate solution',
    ],
    correct_index: 2,
    explanation:
      'Per NCERT Class 12 Aldehydes, Ketones and Carboxylic Acids, Fehling reagent consists of two solutions: Fehling solution A (aqueous $\\text{CuSO}_4$) and Fehling solution B (alkaline sodium potassium tartrate / Rochelle salt).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442446',
    chapter_id: '00000000-0000-4000-8002-000000120009',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'When diethylamine ($(\\text{C}_2\\text{H}_5)_2\\text{NH}$) is treated with **Hinsberg\'s reagent** (benzenesulphonyl chloride, $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$), the product formed is:',
    image_url: null,
    options: [
      'Soluble in aqueous $\\text{KOH}$ due to an acidic hydrogen on nitrogen',
      'Insoluble in aqueous $\\text{KOH}$ because nitrogen lacks an attached hydrogen',
      'A quaternary ammonium salt that effervesces with $\\text{NaHCO}_3$',
      'No reaction occurs at room temperature',
    ],
    correct_index: 1,
    explanation:
      'Secondary amines react with $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$ to form $N,N$-diethylbenzenesulphonamide, which has no hydrogen atom attached to nitrogen, hence is not acidic and remains insoluble in aqueous alkali.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442447',
    chapter_id: '00000000-0000-4000-8002-000000120010',
    subject: 'chemistry',
    pyq_year: 2024,
    question_text: 'Which one of the following is classified as a **basic amino acid**?',
    image_url: null,
    options: ['Glutamic acid', 'Valine', 'Lysine', 'Glycine'],
    correct_index: 2,
    explanation:
      'Per NCERT Class 12 Biomolecules, amino acids with more amino groups than carboxyl groups are basic, with **Lysine** being the classic NCERT example (Glutamic acid is acidic; Valine and Glycine are neutral).',
    difficulty: 'easy',
  },
];
