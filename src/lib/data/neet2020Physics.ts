import type { Question } from '../../types/database';

export const NEET_2020_PHYSICS_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444447001',
    chapter_id: '11111111-1111-4111-8111-111111110101',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A screw gauge has a **least count** of $0.01\\text{ mm}$ and there are $50$ divisions in its circular scale. The **pitch** of the screw gauge is:',
    image_url: null,
    options: [
      '$0.5\\text{ mm}$',
      '$1.0\\text{ mm}$',
      '$0.01\\text{ mm}$',
      '$0.25\\text{ mm}$',
    ],
    correct_index: 0,
    explanation:
      'Least count $= \\dfrac{\\text{Pitch}}{\\text{Number of circular scale divisions}}$, so $\\text{Pitch} = 0.01\\text{ mm} \\times 50 = 0.5\\text{ mm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447002',
    chapter_id: '11111111-1111-4111-8111-111111110101',
    subject: 'physics',
    pyq_year: 2020,
    question_text: 'Dimensions of **stress** are:',
    image_url: null,
    options: [
      '$[ML^0T^{-2}]$',
      '$[ML^{-1}T^{-2}]$',
      '$[MLT^{-2}]$',
      '$[ML^2T^{-2}]$',
    ],
    correct_index: 1,
    explanation:
      'Stress $= \\dfrac{\\text{Force}}{\\text{Area}}$, so $[\\text{Stress}] = \\dfrac{[MLT^{-2}]}{[L^2]} = [ML^{-1}T^{-2}]$ (same as pressure and Young\'s modulus).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447003',
    chapter_id: '00000000-0000-4000-8001-000000110004',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Two bodies of mass $4\\text{ kg}$ and $6\\text{ kg}$ are tied to the ends of a massless string. The string passes over a pulley which is frictionless. The **acceleration** of the system in terms of acceleration due to gravity ($g$) is:',
    image_url: null,
    options: [
      '$g$',
      '$\\dfrac{g}{2}$',
      '$\\dfrac{g}{5}$',
      '$\\dfrac{g}{10}$',
    ],
    correct_index: 2,
    explanation:
      'For an ideal Atwood machine, $a = \\left(\\dfrac{m_2 - m_1}{m_2 + m_1}\\right)g = \\left(\\dfrac{6 - 4}{6 + 4}\\right)g = \\dfrac{2}{10}g = \\dfrac{g}{5}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447004',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Find the **torque** about the origin when a force of $3\\hat{j}\\text{ N}$ acts on a particle whose position vector is $2\\hat{k}\\text{ m}$:',
    image_url: null,
    options: [
      '$6\\hat{k}\\text{ N m}$',
      '$6\\hat{i}\\text{ N m}$',
      '$6\\hat{j}\\text{ N m}$',
      '$-6\\hat{i}\\text{ N m}$',
    ],
    correct_index: 3,
    explanation:
      'Torque $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = (2\\hat{k}) \\times (3\\hat{j}) = 6(\\hat{k} \\times \\hat{j}) = -6\\hat{i}\\text{ N m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447005',
    chapter_id: '00000000-0000-4000-8001-000000110008',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A wire of length $L$ and area of cross-section $A$ is hanging from a fixed support. The length of the wire changes to $L_1$ when mass $M$ is suspended from its free end. The expression for **Young\'s modulus** is:',
    image_url: null,
    options: [
      '$\\dfrac{MgL_1}{AL}$',
      '$\\dfrac{Mg(L_1 - L)}{AL}$',
      '$\\dfrac{MgL}{AL_1}$',
      '$\\dfrac{MgL}{A(L_1 - L)}$',
    ],
    correct_index: 3,
    explanation:
      'Longitudinal stress $= \\dfrac{Mg}{A}$ and longitudinal strain $= \\dfrac{L_1 - L}{L}$. Hence Young\'s modulus $Y = \\dfrac{\\text{Stress}}{\\text{Strain}} = \\dfrac{MgL}{A(L_1 - L)}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447006',
    chapter_id: '00000000-0000-4000-8001-000000110012',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A cylinder contains hydrogen gas at a pressure of $249\\text{ kPa}$ and temperature $27^\\circ\\text{C}$. Its **density** is ($R = 8.3\\text{ J mol}^{-1}\\text{K}^{-1}$):',
    image_url: null,
    options: [
      '$0.02\\text{ kg/m}^3$',
      '$0.5\\text{ kg/m}^3$',
      '$0.2\\text{ kg/m}^3$',
      '$0.1\\text{ kg/m}^3$',
    ],
    correct_index: 2,
    explanation:
      'From $PV = nRT$, density $\\rho = \\dfrac{PM}{RT} = \\dfrac{(249 \\times 10^3)(2 \\times 10^{-3})}{8.3 \\times 300} = 0.2\\text{ kg/m}^3$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444447007',
    chapter_id: '00000000-0000-4000-8001-000000110012',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The **average thermal energy** for a monoatomic gas molecule is ($k_B =$ Boltzmann\'s constant):',
    image_url: null,
    options: [
      '$\\dfrac{1}{2}k_B T$',
      '$\\dfrac{3}{2}k_B T$',
      '$\\dfrac{5}{2}k_B T$',
      '$\\dfrac{7}{2}k_B T$',
    ],
    correct_index: 1,
    explanation:
      'By equipartition of energy, a monoatomic gas molecule has $3$ translational degrees of freedom, each contributing $\\dfrac{1}{2}k_B T$, giving total average energy $\\dfrac{3}{2}k_B T$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447008',
    chapter_id: '00000000-0000-4000-8001-000000110011',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Two cylinders $A$ and $B$ of equal capacity are connected to each other via a stopcock. $A$ contains an ideal gas at standard temperature and pressure, while $B$ is completely evacuated. The entire system is thermally insulated. The stopcock is suddenly opened. The process is:',
    image_url: null,
    options: ['Isobaric', 'Isothermal', 'Adiabatic', 'Isochoric'],
    correct_index: 2,
    explanation:
      'Because the entire system is thermally insulated, no heat enters or leaves ($\\Delta Q = 0$), making the free expansion **adiabatic** (for an ideal gas, $W = 0$ and $\\Delta U = 0$ as well, so temperature also remains unchanged).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447009',
    chapter_id: '00000000-0000-4000-8001-000000110013',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The **phase difference** between displacement and acceleration of a particle in simple harmonic motion is:',
    image_url: null,
    options: [
      '$\\pi\\text{ rad}$',
      '$\\dfrac{3\\pi}{2}\\text{ rad}$',
      '$\\dfrac{\\pi}{2}\\text{ rad}$',
      'Zero',
    ],
    correct_index: 0,
    explanation:
      'If displacement $x = A\\sin(\\omega t)$, then acceleration $a = -\\omega^2 A\\sin(\\omega t) = \\omega^2 A\\sin(\\omega t + \\pi)$, so the phase difference is $\\pi\\text{ rad}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447010',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A short electric dipole has a dipole moment of $16 \\times 10^{-9}\\text{ C m}$. The **electric potential** due to the dipole at a point at a distance of $0.6\\text{ m}$ from the centre of the dipole, situated on a line making an angle of $60^\\circ$ with the dipole axis is ($\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N m}^2\\text{C}^{-2}$):',
    image_url: null,
    options: ['$50\\text{ V}$', '$200\\text{ V}$', '$400\\text{ V}$', 'Zero'],
    correct_index: 1,
    explanation:
      '$V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2} = 9 \\times 10^9 \\times \\dfrac{16 \\times 10^{-9} \\times \\cos 60^\\circ}{(0.6)^2} = \\dfrac{144 \\times 0.5}{0.36} = 200\\text{ V}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447011',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The capacitance of a parallel plate capacitor with air as medium is $6\\,\\mu\\text{F}$. With the introduction of a dielectric medium, the capacitance becomes $30\\,\\mu\\text{F}$. The **permittivity of the medium** is ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$):',
    image_url: null,
    options: [
      '$0.44 \\times 10^{-10}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
      '$1.77 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
      '$5.00\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
      '$0.44 \\times 10^{-13}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
    ],
    correct_index: 0,
    explanation:
      'Dielectric constant $K = \\dfrac{C_{\\text{med}}}{C_{\\text{air}}} = \\dfrac{30}{6} = 5$. Absolute permittivity $\\varepsilon = K\\varepsilon_0 = 5 \\times 8.85 \\times 10^{-12} = 44.25 \\times 10^{-12} \\approx 0.44 \\times 10^{-10}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447012',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A resistance wire connected in the left gap of a metre bridge balances a $10\\,\\Omega$ resistance in the right gap at a point which divides the bridge wire in the ratio $3 : 2$. If the length of the resistance wire is $1.5\\text{ m}$, then the **length of $1\\,\\Omega$** of the resistance wire is:',
    image_url: null,
    options: [
      '$1.0 \\times 10^{-1}\\text{ m}$',
      '$1.5 \\times 10^{-1}\\text{ m}$',
      '$1.5 \\times 10^{-2}\\text{ m}$',
      '$1.0 \\times 10^{-2}\\text{ m}$',
    ],
    correct_index: 0,
    explanation:
      'By balanced Wheatstone/metre bridge condition, $\\dfrac{R_X}{10} = \\dfrac{3}{2} \\implies R_X = 15\\,\\Omega$. Since $15\\,\\Omega$ has length $1.5\\text{ m}$, length of $1\\,\\Omega$ wire $= \\dfrac{1.5}{15} = 0.1\\text{ m} = 1.0 \\times 10^{-1}\\text{ m}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444447013',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A long solenoid of $50\\text{ cm}$ length having $100$ turns carries a current of $2.5\\text{ A}$. The **magnetic field** at the centre of the solenoid is ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$):',
    image_url: null,
    options: [
      '$6.28 \\times 10^{-5}\\text{ T}$',
      '$3.14 \\times 10^{-5}\\text{ T}$',
      '$6.28 \\times 10^{-4}\\text{ T}$',
      '$3.14 \\times 10^{-4}\\text{ T}$',
    ],
    correct_index: 2,
    explanation:
      'Turns per unit length $n = \\dfrac{100}{0.5} = 200\\text{ m}^{-1}$. Magnetic field inside solenoid $B = \\mu_0 n I = (4\\pi \\times 10^{-7}) \\times 200 \\times 2.5 = 2\\pi \\times 10^{-4} \\approx 6.28 \\times 10^{-4}\\text{ T}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447014',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A series $LCR$ circuit is connected to an AC voltage source. When $L$ is removed from the circuit, the phase difference between current and voltage is $\\dfrac{\\pi}{3}$. If instead $C$ is removed from the circuit, the phase difference is again $\\dfrac{\\pi}{3}$ between current and voltage. The **power factor** of the complete circuit is:',
    image_url: null,
    options: ['$0.5$', '$1.0$', '$-1.0$', 'Zero'],
    correct_index: 1,
    explanation:
      'Removing $L$ gives $\\tan\\dfrac{\\pi}{3} = \\dfrac{X_C}{R}$; removing $C$ gives $\\tan\\dfrac{\\pi}{3} = \\dfrac{X_L}{R}$. Hence $X_L = X_C$ (resonance condition), so impedance $Z = R$ and power factor $\\cos\\phi = \\dfrac{R}{Z} = 1.0$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444447015',
    chapter_id: '00000000-0000-4000-8001-000000120010',
    subject: 'physics',
    pyq_year: 2020,
    question_text: "The **Brewster's angle** $i_b$ for an air-to-glass (or rarer-to-denser) interface should be:",
    image_url: null,
    options: [
      '$0^\\circ < i_b < 30^\\circ$',
      '$30^\\circ < i_b < 45^\\circ$',
      '$45^\\circ < i_b < 90^\\circ$',
      '$i_b = 90^\\circ$',
    ],
    correct_index: 2,
    explanation:
      "By Brewster's law, $\\tan i_b = \\mu$. For light going from air into a denser medium ($1 < \\mu < \\infty$), $\\tan i_b > 1 = \\tan 45^\\circ$, so $45^\\circ < i_b < 90^\\circ$.",
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447016',
    chapter_id: '00000000-0000-4000-8001-000000120011',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Light of frequency $1.5$ times the threshold frequency is incident on a photosensitive material. What will be the **photoelectric current** if the frequency is halved and intensity is doubled?',
    image_url: null,
    options: ['Four times', 'One-fourth', 'Zero', 'Doubled'],
    correct_index: 2,
    explanation:
      'Initial frequency $\\nu_1 = 1.5\\nu_0$. On halving, $\\nu_2 = 0.75\\nu_0 < \\nu_0$. Since incident frequency falls below threshold frequency $\\nu_0$, no photoelectrons are emitted regardless of intensity, so photoelectric current is **zero**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447017',
    chapter_id: '00000000-0000-4000-8001-000000120012',
    subject: 'physics',
    pyq_year: 2020,
    question_text: 'For which one of the following is the **Bohr model** NOT valid?',
    image_url: null,
    options: [
      'Hydrogen atom ($H$)',
      'Singly ionised helium atom ($He^+$)',
      'Deuteron atom ($^2H$)',
      'Singly ionised neon atom ($Ne^+$)',
    ],
    correct_index: 3,
    explanation:
      'Bohr\'s atomic model applies strictly to single-electron (hydrogen-like) atoms or ions. $Ne^+$ ($Z = 10$) retains $9$ electrons with inter-electronic repulsions, so Bohr\'s model is not valid for it.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447018',
    chapter_id: '00000000-0000-4000-8001-000000120013',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'When a uranium isotope $^{235}_{92}\\text{U}$ is bombarded with a neutron, it generates $^{89}_{36}\\text{Kr}$, three neutrons, and:',
    image_url: null,
    options: [
      '$^{144}_{56}\\text{Ba}$',
      '$^{91}_{40}\\text{Zr}$',
      '$^{101}_{36}\\text{Kr}$',
      '$^{103}_{36}\\text{Kr}$',
    ],
    correct_index: 0,
    explanation:
      'By conservation of atomic number ($92 + 0 = 36 + 0 + Z \\implies Z = 56$, Barium) and mass number ($235 + 1 = 89 + 3(1) + A \\implies A = 144$), the missing nucleus is $^{144}_{56}\\text{Ba}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444447019',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The **increase in the width** of the depletion region in a $p\\text{-}n$ junction diode is due to:',
    image_url: null,
    options: [
      'Forward bias only',
      'Reverse bias only',
      'Both forward bias and reverse bias',
      'Increase in forward current',
    ],
    correct_index: 1,
    explanation:
      'Under reverse bias, majority carriers (holes in $p$-side, electrons in $n$-side) are pulled away from the junction, increasing the barrier potential and **widening the depletion region**.',
    difficulty: 'easy',
  },
];
