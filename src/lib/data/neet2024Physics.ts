import type { Question } from '../../types/database';

export const NEET_2024_PHYSICS_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444442401',
    chapter_id: '00000000-0000-4000-8001-000000110002',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A body starts from rest ($v = 0$ at $t = 0$) in a resistive medium such that its acceleration is governed by $\\dfrac{dv}{dt} = (4 - 2v)$, where $v$ is velocity in $\\text{m s}^{-1}$ and $t$ is time in seconds. What are the initial acceleration and terminal velocity of the body, respectively?',
    image_url: null,
    options: [
      '$4\\text{ m s}^{-2}$ and $2\\text{ m s}^{-1}$',
      '$2\\text{ m s}^{-2}$ and $4\\text{ m s}^{-1}$',
      '$6\\text{ m s}^{-2}$ and $2\\text{ m s}^{-1}$',
      '$2\\text{ m s}^{-2}$ and $6\\text{ m s}^{-1}$',
    ],
    correct_index: 0,
    explanation:
      'At $t = 0$, $v = 0$, so initial acceleration $a_0 = 4 - 2(0) = 4\\text{ m s}^{-2}$. Terminal velocity is attained when acceleration becomes zero: $4 - 2v_T = 0 \\implies v_T = 2\\text{ m s}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442402',
    chapter_id: '00000000-0000-4000-8001-000000110003',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A pebble is thrown horizontally from the top of a $20\\text{ m}$ high tower with an initial speed of $10\\text{ m s}^{-1}$. Neglecting air drag and taking $g = 10\\text{ m s}^{-2}$, what is the speed of the pebble when it is at the same distance from the top as well as from the base of the tower?',
    image_url: null,
    options: [
      '$10\\sqrt{2}\\text{ m s}^{-1}$',
      '$10\\sqrt{3}\\text{ m s}^{-1}$',
      '$20\\text{ m s}^{-1}$',
      '$25\\text{ m s}^{-1}$',
    ],
    correct_index: 1,
    explanation:
      'At the midpoint of the tower, vertical fall $y = 10\\text{ m}$. Vertical speed $v_y = \\sqrt{2gy} = \\sqrt{2 \\times 10 \\times 10} = \\sqrt{200}\\text{ m s}^{-1}$, while horizontal speed $v_x = 10\\text{ m s}^{-1}$ stays constant. Resultant speed $v = \\sqrt{10^2 + 200} = 10\\sqrt{3}\\text{ m s}^{-1}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442403',
    chapter_id: '00000000-0000-4000-8001-000000110004',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Two blocks of masses $2\\text{ kg}$ and $3\\text{ kg}$ are connected by a light inextensible string passing over a smooth, fixed frictionless pulley. Taking $g = 10\\text{ m s}^{-2}$, what are the common magnitude of acceleration of the blocks and the tension in the string?',
    image_url: null,
    options: [
      '$2\\text{ m s}^{-2}$ and $24\\text{ N}$',
      '$4\\text{ m s}^{-2}$ and $24\\text{ N}$',
      '$2\\text{ m s}^{-2}$ and $12\\text{ N}$',
      '$5\\text{ m s}^{-2}$ and $30\\text{ N}$',
    ],
    correct_index: 0,
    explanation:
      'For an Atwood machine, $a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2} = \\dfrac{(3 - 2) \\times 10}{3 + 2} = 2\\text{ m s}^{-2}$ and $T = \\dfrac{2 m_1 m_2 g}{m_1 + m_2} = \\dfrac{2 \\times 2 \\times 3 \\times 10}{5} = 24\\text{ N}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442404',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'The moment of inertia of a thin uniform rod about an axis passing through its mid-point and perpendicular to the rod is $2400\\text{ g cm}^2$. If the mass of the rod is $400\\text{ g}$, its length is nearly:',
    image_url: null,
    options: ['$20.7\\text{ cm}$', '$72.0\\text{ cm}$', '$8.5\\text{ cm}$', '$17.5\\text{ cm}$'],
    correct_index: 2,
    explanation:
      'For a thin uniform rod about its perpendicular bisector, $I = \\dfrac{ML^2}{12}$. Thus $2400 = \\dfrac{400 \\times L^2}{12} \\implies L^2 = 72 \\implies L = \\sqrt{72} \\approx 8.49\\text{ cm} \\approx 8.5\\text{ cm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442405',
    chapter_id: '00000000-0000-4000-8001-000000110007',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'The escape speed from the surface of the Earth is $11.2\\text{ km s}^{-1}$. What will be the escape speed from the surface of another planet having the same mean density as Earth but twice its radius?',
    image_url: null,
    options: [
      '$5.6\\text{ km s}^{-1}$',
      '$11.2\\text{ km s}^{-1}$',
      '$22.4\\text{ km s}^{-1}$',
      '$44.8\\text{ km s}^{-1}$',
    ],
    correct_index: 2,
    explanation:
      'Escape speed $v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{\\dfrac{8}{3}\\pi G\\rho}\\,R \\propto R\\sqrt{\\rho}$. With equal mean density $\\rho$ and radius $2R$, $v_e\' = 2 \\times 11.2 = 22.4\\text{ km s}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442406',
    chapter_id: '00000000-0000-4000-8001-000000110009',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A thin flat circular disc of radius $4.5\\text{ cm}$ is placed gently over the surface of water. If the surface tension of water is $0.07\\text{ N m}^{-1}$, the excess force required to lift it away from the water surface is:',
    image_url: null,
    options: ['$198\\text{ N}$', '$1.98\\text{ mN}$', '$99\\text{ N}$', '$19.8\\text{ mN}$'],
    correct_index: 3,
    explanation:
      'For a flat circular disc, surface tension acts along its outer circumference $2\\pi R$: $F = S \\times 2\\pi R = 0.07 \\times 2 \\times \\dfrac{22}{7} \\times 4.5 \\times 10^{-2} = 1.98 \\times 10^{-2}\\text{ N} = 19.8\\text{ mN}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442407',
    chapter_id: '00000000-0000-4000-8001-000000110010',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A metallic bar of Young\'s modulus $0.5 \\times 10^{11}\\text{ N m}^{-2}$, coefficient of linear thermal expansion $10^{-5}\\text{ }^\\circ\\text{C}^{-1}$, length $1\\text{ m}$, and cross-sectional area $10^{-3}\\text{ m}^2$ is heated from $0^\\circ\\text{C}$ to $100^\\circ\\text{C}$ without expansion or bending. The compressive force developed in it is:',
    image_url: null,
    options: [
      '$2 \\times 10^3\\text{ N}$',
      '$5 \\times 10^3\\text{ N}$',
      '$100 \\times 10^3\\text{ N}$',
      '$50 \\times 10^3\\text{ N}$',
    ],
    correct_index: 3,
    explanation:
      'Thermal compressive force $F = Y A \\alpha \\Delta T = (0.5 \\times 10^{11}) \\times 10^{-3} \\times 10^{-5} \\times 100 = 0.5 \\times 10^5 = 50 \\times 10^3\\text{ N}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442408',
    chapter_id: '00000000-0000-4000-8001-000000110011',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'For a reversible adiabatic process of an ideal gas (symbols carry their usual meaning), which quantity remains constant?',
    image_url: null,
    options: [
      '$P^{\\gamma - 1} T^\\gamma$',
      '$T V^{1 - \\gamma}$',
      '$V^{\\gamma - 1} T^\\gamma$',
      '$P^{1 - \\gamma} T^\\gamma$',
    ],
    correct_index: 3,
    explanation:
      'From $PV^\\gamma = \\text{constant}$ and $V = nRT/P$, substituting $V$ yields $P(T/P)^\\gamma = P^{1-\\gamma}T^\\gamma = \\text{constant}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442409',
    chapter_id: '00000000-0000-4000-8001-000000110013',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'If the mass of the bob in a simple pendulum is increased to thrice its original mass and its length is made half of its original length, the new time period becomes $\\dfrac{x}{2}$ times its original time period. The value of $x$ is:',
    image_url: null,
    options: ['$\\sqrt{2}$', '$2\\sqrt{3}$', '$4$', '$\\sqrt{3}$'],
    correct_index: 0,
    explanation:
      'Time period $T = 2\\pi\\sqrt{L/g}$ is independent of the bob mass. Halving the length gives $T\' = \\dfrac{T}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}T$, so $x = \\sqrt{2}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442410',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).\n**Assertion (A):** The potential $V$ at any axial point at a distance $2\\text{ m}$ from the centre of an electric dipole of dipole moment $\\vec{P}$ of magnitude $4 \\times 10^{-6}\\text{ C m}$ is $\\pm 9 \\times 10^3\\text{ V}$.\n**Reason (R):** Electric potential due to an electric dipole at an axial point distance $r$ from its centre is $V = \\pm \\dfrac{2P}{4\\pi\\varepsilon_0 r^2}$.\nChoose the correct option:',
    image_url: null,
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is true but (R) is false',
      '(A) is false but (R) is true',
    ],
    correct_index: 2,
    explanation:
      'Along the dipole axis, $V = \\pm \\dfrac{P}{4\\pi\\varepsilon_0 r^2} = \\pm \\dfrac{9 \\times 10^9 \\times 4 \\times 10^{-6}}{2^2} = \\pm 9 \\times 10^3\\text{ V}$, so (A) is true. Reason (R) has an extraneous factor of $2$ (which applies to electric field, not potential), so (R) is false.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442411',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Five identical capacitors, each of capacitance $1\\,\\mu\\text{F}$, are arranged in a Wheatstone bridge between terminals $A$ and $B$: four $1\\,\\mu\\text{F}$ capacitors form the outer arms $AC$, $CB$, $AD$, and $DB$, while the fifth $1\\,\\mu\\text{F}$ capacitor is connected across the central bridge $CD$. What is the equivalent capacitance between $A$ and $B$?',
    image_url: null,
    options: ['$0.5\\,\\mu\\text{F}$', '$4\\,\\mu\\text{F}$', '$2\\,\\mu\\text{F}$', '$1\\,\\mu\\text{F}$'],
    correct_index: 3,
    explanation:
      'Because $C_{AC}/C_{CB} = C_{AD}/C_{DB} = 1$, the bridge is balanced and nodes $C$ and $D$ are at the same potential; no charge sits on the central capacitor $CD$. Each outer branch has two $1\\,\\mu\\text{F}$ capacitors in series ($0.5\\,\\mu\\text{F}$), and both branches in parallel give $0.5 + 0.5 = 1\\,\\mu\\text{F}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442412',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Given below are two statements regarding Kirchhoff\'s rules:\n**Statement I:** Kirchhoff\'s junction law follows the conservation of charge.\n**Statement II:** Kirchhoff\'s loop law follows the conservation of energy.\nChoose the most appropriate answer:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are correct',
    ],
    correct_index: 3,
    explanation:
      'Per NCERT Class 12 Current Electricity, Kirchhoff\'s junction rule ($\\sum I = 0$) expresses conservation of electric charge, and the loop rule ($\\sum \\Delta V = 0$) expresses conservation of energy for an electrostatic field.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442413',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A tightly wound $100$-turn circular coil of radius $10\\text{ cm}$ carries a steady current of $7\\text{ A}$. What is the magnitude of the magnetic field at the centre of the coil? (Use $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$ and $\\pi = \\dfrac{22}{7}$)',
    image_url: null,
    options: ['$4.4\\text{ mT}$', '$44\\text{ mT}$', '$4.4\\text{ T}$', '$0.44\\text{ mT}$'],
    correct_index: 0,
    explanation:
      'At the centre of a circular coil, $B = \\dfrac{\\mu_0 N I}{2R} = \\dfrac{4 \\times (22/7) \\times 10^{-7} \\times 100 \\times 7}{2 \\times 0.1} = 4.4 \\times 10^{-3}\\text{ T} = 4.4\\text{ mT}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442414',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'In an ideal transformer, the turns ratio is $\\dfrac{N_p}{N_s} = \\dfrac{1}{2}$. The ratio $V_s : V_p$ is equal to (where $N_p, N_s$ and $V_p, V_s$ have their usual meanings):',
    image_url: null,
    options: ['$1 : 2$', '$2 : 1$', '$1 : 1$', '$1 : 4$'],
    correct_index: 1,
    explanation:
      'For an ideal transformer, $\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$. Since $\\dfrac{N_p}{N_s} = \\dfrac{1}{2}$, we get $V_s : V_p = 2 : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442415',
    chapter_id: '00000000-0000-4000-8001-000000120008',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Electromagnetic wave) with **List II** (Production source):\nA. Microwaves — I. Electrons in atoms emitting light during transition from higher to lower energy level\nB. Visible light — II. Radioactive decay of the nucleus\nC. Gamma rays — III. Vibration of atoms and molecules\nD. Infra-red rays — IV. Klystron valve or magnetron valve\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-I, C-II, D-III',
      'A-IV, B-III, C-II, D-I',
    ],
    correct_index: 2,
    explanation:
      'Per NCERT Class 12 Electromagnetic Waves: Microwaves are produced by klystron/magnetron valves (A-IV), visible light by atomic electronic transitions (B-I), gamma rays by radioactive nuclear decay (C-II), and infrared waves by vibrations of atoms and molecules (D-III).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442416',
    chapter_id: '00000000-0000-4000-8001-000000120010',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'If the monochromatic source in a Young\'s double-slit experiment is replaced by a source of white light, what will be observed on the screen?',
    image_url: null,
    options: [
      'A central dark fringe surrounded by a few coloured fringes',
      'A central bright white fringe surrounded by a few coloured fringes',
      'All bright fringes of equal width across the entire screen',
      'The interference pattern disappears completely',
    ],
    correct_index: 1,
    explanation:
      'At the central point ($\\Delta x = 0$), all wavelengths interfere constructively to produce a central bright white fringe. Nearby points satisfy constructive conditions for different colours at different positions, producing a few coloured fringes around the centre.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442417',
    chapter_id: '00000000-0000-4000-8001-000000120011',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Which relationship accurately describes the graph of $\\dfrac{1}{\\lambda^2}$ versus kinetic energy $E$ of a non-relativistic free particle of mass $m$, where $\\lambda$ is its de Broglie wavelength?',
    image_url: null,
    options: [
      'A straight line passing through the origin with positive slope $\\dfrac{2m}{h^2}$',
      'A rectangular hyperbola with negative slope everywhere',
      'A parabola concave upwards passing through the origin',
      'A straight line with a negative slope and positive $y$-intercept',
    ],
    correct_index: 0,
    explanation:
      'Since $\\lambda = \\dfrac{h}{\\sqrt{2mE}}$, squaring and inverting gives $\\dfrac{1}{\\lambda^2} = \\left(\\dfrac{2m}{h^2}\\right)E$, which is a straight line through the origin with positive slope $\\dfrac{2m}{h^2}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442418',
    chapter_id: '00000000-0000-4000-8001-000000120012',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Spectral transitions of Hydrogen Balmer series to $n_1 = 2$) with **List II** (Wavelengths in $\\text{nm}$):\nA. $n_2 = 3 \\to n_1 = 2$ — I. $410.2\\text{ nm}$\nB. $n_2 = 4 \\to n_1 = 2$ — II. $434.1\\text{ nm}$\nC. $n_2 = 5 \\to n_1 = 2$ — III. $656.3\\text{ nm}$\nD. $n_2 = 6 \\to n_1 = 2$ — IV. $486.1\\text{ nm}$\nChoose the correct option:',
    image_url: null,
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-III, C-I, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    correct_index: 1,
    explanation:
      'In the Balmer series of hydrogen, photon energy increases (wavelength decreases) as $n_2$ rises: $3\\to 2$ ($\\text{H}_\\alpha = 656.3\\text{ nm}$), $4\\to 2$ ($\\text{H}_\\beta = 486.1\\text{ nm}$), $5\\to 2$ ($\\text{H}_\\gamma = 434.1\\text{ nm}$), and $6\\to 2$ ($\\text{H}_\\delta = 410.2\\text{ nm}$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442419',
    chapter_id: '00000000-0000-4000-8001-000000120013',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A heavy nucleus of mass number $A = 240$ having binding energy per nucleon $7.6\\text{ MeV}$ splits into two equal fragments each of mass number $120$ having binding energy per nucleon $8.5\\text{ MeV}$. The total energy released in this nuclear fission process is:',
    image_url: null,
    options: ['$108\\text{ MeV}$', '$216\\text{ MeV}$', '$200\\text{ MeV}$', '$180\\text{ MeV}$'],
    correct_index: 1,
    explanation:
      'Energy released $Q = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactant}} = 2(120 \\times 8.5) - (240 \\times 7.6) = 240 \\times (8.5 - 7.6) = 240 \\times 0.9 = 216\\text{ MeV}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442420',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A logic circuit produces output $Y$ from inputs $A$ and $B$ according to the truth table: $(A=0, B=0 \\to Y=1)$, $(A=0, B=1 \\to Y=0)$, $(A=1, B=0 \\to Y=1)$, $(A=1, B=1 \\to Y=0)$. The Boolean expression for output $Y$ is:',
    image_url: null,
    options: ['$A \\cdot B + \\bar{A}$', '$A \\cdot \\bar{B} + \\bar{A}$', '$\\bar{B}$', '$B$'],
    correct_index: 2,
    explanation:
      'Inspecting the truth table shows $Y = 1$ whenever $B = 0$ and $Y = 0$ whenever $B = 1$, completely independent of $A$. Hence $Y = \\bar{B}$.',
    difficulty: 'easy',
  },
];
