import type { Question } from '../../types/database';

export const NEET_2023_PHYSICS_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444443001',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The **angular acceleration** ($\\vec{\\alpha}$) of a body moving along the circumference of a circle is directed:',
    image_url: null,
    options: [
      'Along the radius, away from the centre',
      'Along the radius, towards the centre',
      'Along the tangent to its instantaneous position',
      'Along the axis of rotation',
    ],
    correct_index: 3,
    explanation:
      'Angular acceleration $\\vec{\\alpha} = \\dfrac{d\\vec{\\omega}}{dt}$ is an axial vector perpendicular to the plane of circular motion, oriented **along the axis of rotation** by the right-hand rule.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443002',
    chapter_id: '00000000-0000-4000-8001-000000110007',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Two bodies of masses $m$ and $9m$ are separated by a distance $R$. What is the net **gravitational potential** on the line joining them at the point where the resultant gravitational field is zero? ($G$ is the universal gravitational constant)',
    image_url: null,
    options: [
      '$-\\dfrac{12Gm}{R}$',
      '$-\\dfrac{16Gm}{R}$',
      '$-\\dfrac{20Gm}{R}$',
      '$-\\dfrac{8Gm}{R}$',
    ],
    correct_index: 1,
    explanation:
      'At the null point distance $x$ from mass $m$, $\\dfrac{Gm}{x^2} = \\dfrac{G(9m)}{(R-x)^2} \\implies \\dfrac{1}{x} = \\dfrac{3}{R-x} \\implies x = \\dfrac{R}{4}$. The net potential there is $V = -\\dfrac{Gm}{R/4} - \\dfrac{9Gm}{3R/4} = -\\dfrac{4Gm}{R} - \\dfrac{12Gm}{R} = -\\dfrac{16Gm}{R}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443003',
    chapter_id: '00000000-0000-4000-8001-000000110007',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The escape speed of a body from the Earth\'s surface is $11.2\\text{ km s}^{-1}$. If the same body is projected vertically upwards with a speed of $22.4\\text{ km s}^{-1}$, its speed at an infinite distance from the centre of the Earth will be:',
    image_url: null,
    options: [
      '$11.2\\sqrt{2}\\text{ km s}^{-1}$',
      'Zero',
      '$11.2\\text{ km s}^{-1}$',
      '$11.2\\sqrt{3}\\text{ km s}^{-1}$',
    ],
    correct_index: 3,
    explanation:
      'By conservation of mechanical energy, $v_\\infty^2 = v_i^2 - v_e^2 = (22.4)^2 - (11.2)^2 = (4 - 1)(11.2)^2 = 3(11.2)^2 \\implies v_\\infty = 11.2\\sqrt{3}\\text{ km s}^{-1}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443004',
    chapter_id: '00000000-0000-4000-8001-000000110014',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'What is the ratio of the **fundamental harmonic frequency** of an open organ pipe to that of a closed organ pipe having the exact same length $l$?',
    image_url: null,
    options: ['$1 : 2$', '$2 : 1$', '$1 : 3$', '$3 : 1$'],
    correct_index: 1,
    explanation:
      'Fundamental frequency of an open pipe is $f_{\\text{open}} = \\dfrac{v}{2l}$, and of a closed pipe is $f_{\\text{closed}} = \\dfrac{v}{4l}$. Hence $\\dfrac{f_{\\text{open}}}{f_{\\text{closed}}} = \\dfrac{v/(2l)}{v/(4l)} = 2 : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443005',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The resistance of a carbon resistor determined from its standard four-band colour code is $(22000 \\pm 5\\%)\\,\\Omega$. What must be the colour of the **third** band (decimal multiplier)?',
    image_url: null,
    options: ['Red', 'Green', 'Orange', 'Yellow'],
    correct_index: 2,
    explanation:
      'Writing $22000\\,\\Omega = 22 \\times 10^3\\,\\Omega \\pm 5\\%$, the first two digits ($2, 2$) are Red, Red; the multiplier $10^3$ corresponds to colour digit $3$, which is **Orange**; and $\\pm 5\\%$ tolerance is Gold.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443006',
    chapter_id: '00000000-0000-4000-8001-000000120005',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A uniform bar magnet of length $l$ and magnetic dipole moment $M$ is bent smoothly into a circular arc that subtends an angle of $120^\\circ$ at its centre. Its new magnetic dipole moment will be:',
    image_url: null,
    options: [
      '$\\dfrac{3\\sqrt{3}}{2\\pi} M$',
      '$\\dfrac{3}{2\\pi} M$',
      '$\\dfrac{2\\sqrt{3}}{\\pi} M$',
      '$\\dfrac{M}{2}$',
    ],
    correct_index: 0,
    explanation:
      'Arc length $l = R\\left(\\dfrac{2\\pi}{3}\\right) \\implies R = \\dfrac{3l}{2\\pi}$. The straight-line separation between poles is $d = 2R\\sin(60^\\circ) = R\\sqrt{3} = \\dfrac{3\\sqrt{3}\\,l}{2\\pi}$. Hence $M\' = q_m d = \\dfrac{3\\sqrt{3}}{2\\pi}M$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443007',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'In a series $LCR$ circuit, inductance $L = 10\\text{ mH}$, capacitance $C = 1\\,\\mu\\text{F}$, and resistance $R = 100\\,\\Omega$. The linear frequency at which **resonance** occurs is:',
    image_url: null,
    options: ['$15.9\\text{ rad s}^{-1}$', '$15.9\\text{ kHz}$', '$1.59\\text{ rad s}^{-1}$', '$1.59\\text{ kHz}$'],
    correct_index: 3,
    explanation:
      'Resonant frequency $f_r = \\dfrac{1}{2\\pi\\sqrt{LC}} = \\dfrac{1}{2\\pi\\sqrt{10^{-2} \\times 10^{-6}}} = \\dfrac{10^4}{2\\pi} \\approx 1591.5\\text{ Hz} \\approx 1.59\\text{ kHz}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443008',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A $12\\text{ V}$, $60\\text{ W}$ electric lamp is connected across the secondary winding of an ideal step-down transformer whose primary is connected to $220\\text{ V}$ AC mains. What is the current drawn in the primary winding?',
    image_url: null,
    options: ['$2.7\\text{ A}$', '$3.7\\text{ A}$', '$0.37\\text{ A}$', '$0.27\\text{ A}$'],
    correct_index: 3,
    explanation:
      'For an ideal transformer, input power equals output power: $V_p I_p = P_{\\text{out}} \\implies 220 \\times I_p = 60 \\implies I_p = \\dfrac{60}{220} \\approx 0.27\\text{ A}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443009',
    chapter_id: '00000000-0000-4000-8001-000000120008',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'An AC source of fixed RMS voltage is connected across an ideal capacitor $C$. If the operating frequency of the source is **decreased**, then:',
    image_url: null,
    options: [
      'Capacitive reactance decreases',
      'Displacement current increases',
      'Displacement current decreases',
      'Capacitive reactance remains constant',
    ],
    correct_index: 2,
    explanation:
      'Since $X_C = \\dfrac{1}{2\\pi f C}$, decreasing frequency $f$ increases capacitive reactance $X_C$. Consequently, current $I = \\dfrac{V}{X_C} = 2\\pi f C V$ (which equals displacement current across the capacitor plates) **decreases**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443010',
    chapter_id: '00000000-0000-4000-8001-000000120009',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Light travels a distance $x$ in time $t_1$ in air and $10x$ in time $t_2$ in another denser medium. What is the **critical angle** for this medium with respect to air?',
    image_url: null,
    options: [
      '$\\sin^{-1}\\left(\\dfrac{10t_2}{t_1}\\right)$',
      '$\\sin^{-1}\\left(\\dfrac{10t_1}{t_2}\\right)$',
      '$\\sin^{-1}\\left(\\dfrac{t_1}{t_2}\\right)$',
      '$\\sin^{-1}\\left(\\dfrac{t_2}{10t_1}\\right)$',
    ],
    correct_index: 1,
    explanation:
      'Speed in air $v_1 = \\dfrac{x}{t_1}$ and speed in denser medium $v_2 = \\dfrac{10x}{t_2}$. Refractive index $\\mu = \\dfrac{v_1}{v_2} = \\dfrac{t_2}{10t_1}$, so $\\sin C = \\dfrac{1}{\\mu} = \\dfrac{10t_1}{t_2} \\implies C = \\sin^{-1}\\left(\\dfrac{10t_1}{t_2}\\right)$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443011',
    chapter_id: '00000000-0000-4000-8001-000000120009',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A horizontal ray of light is incident normally on the first refracting face of a thin prism having prism angle $A = 6^\\circ$ and refractive index $\\mu = 1.5$. The **angle of emergence** (relative to the normal at the second face) will be approximately:',
    image_url: null,
    options: ['$4^\\circ$', '$6^\\circ$', '$9^\\circ$', '$10^\\circ$'],
    correct_index: 2,
    explanation:
      'With normal incidence on the first face ($i_1 = 0, r_1 = 0$), the internal incidence angle at the second face is $r_2 = A = 6^\\circ$. For a small prism angle, Snell\'s law gives $e \\approx \\mu r_2 = 1.5 \\times 6^\\circ = 9^\\circ$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443012',
    chapter_id: '00000000-0000-4000-8001-000000120011',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The work functions of Caesium ($\\text{Cs}$), Potassium ($\\text{K}$), and Sodium ($\\text{Na}$) are $2.14\\text{ eV}$, $2.30\\text{ eV}$, and $2.75\\text{ eV}$, respectively. If incident electromagnetic radiation has photon energy $2.20\\text{ eV}$, which metal surface(s) can emit photoelectrons?',
    image_url: null,
    options: ['Both $\\text{Na}$ and $\\text{K}$', '$\\text{K}$ only', '$\\text{Na}$ only', '$\\text{Cs}$ only'],
    correct_index: 3,
    explanation:
      'Photoelectric emission occurs only when photon energy $E \\ge \\phi_0$. Since $2.20\\text{ eV} > 2.14\\text{ eV}$ ($\\text{Cs}$) but $< 2.30\\text{ eV}$ ($\\text{K}$) and $< 2.75\\text{ eV}$ ($\\text{Na}$), only **Caesium** emits photoelectrons.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443013',
    chapter_id: '00000000-0000-4000-8001-000000120012',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'In the hydrogen emission spectrum, the shortest wavelength in the **Balmer series** is $\\lambda$. What is the shortest wavelength in the **Brackett series**?',
    image_url: null,
    options: ['$2\\lambda$', '$4\\lambda$', '$9\\lambda$', '$16\\lambda$'],
    correct_index: 1,
    explanation:
      'At the series limit ($n_2 = \\infty$), $\\dfrac{1}{\\lambda_{\\min}} = \\dfrac{R}{n_1^2} \\implies \\lambda_{\\min} \\propto n_1^2$. Since $n_1 = 2$ (Balmer) and $n_1 = 4$ (Brackett), $\\dfrac{\\lambda_{\\text{Brackett}}}{\\lambda_{\\text{Balmer}}} = \\dfrac{4^2}{2^2} = 4 \\implies \\lambda_{\\text{Brackett}} = 4\\lambda$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443014',
    chapter_id: '00000000-0000-4000-8001-000000120013',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The half-life of a radioactive substance is $20\\text{ minutes}$. In how much time will the activity of the sample drop to $\\dfrac{1}{16}$ of its initial value?',
    image_url: null,
    options: ['$20\\text{ minutes}$', '$40\\text{ minutes}$', '$60\\text{ minutes}$', '$80\\text{ minutes}$'],
    correct_index: 3,
    explanation:
      'Since $\\dfrac{A}{A_0} = \\left(\\dfrac{1}{2}\\right)^n = \\dfrac{1}{16} = \\left(\\dfrac{1}{2}\\right)^4$, $n = 4$ half-lives have elapsed: $t = 4 \\times 20 = 80\\text{ minutes}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443015',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Given below are two statements:\n**Statement I:** Photovoltaic devices can convert optical radiation into electricity.\n**Statement II:** A Zener diode is designed to operate under reverse bias in the breakdown region.\nChoose the most appropriate option:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correct_index: 0,
    explanation:
      'Solar/photovoltaic cells convert light energy directly into electrical power, and heavily doped Zener diodes operate reliably in the reverse-bias breakdown region as voltage regulators. Both statements are true.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443016',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'In a **full-wave rectifier** circuit, which circuit element is connected in parallel across the load to filter out the AC ripple and obtain a steady DC output?',
    image_url: null,
    options: [
      'A high-capacitance capacitor',
      'A step-down centre-tapped transformer',
      'An additional forward-biased p-n junction diode',
      'A Zener diode in series with the primary coil',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT Class 12 Semiconductor Electronics, a **capacitor** connected in parallel across the output terminals provides a low-impedance bypass path to AC ripple while storing and releasing charge to smooth the DC voltage across the load.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443017',
    chapter_id: '11111111-1111-4111-8111-111111110101',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Which physical pair shares the exact same dimensional formula $[M^1 L^2 T^{-1}]$?',
    image_url: null,
    options: [
      'Torque and Angular momentum',
      'Planck\'s constant and Angular momentum',
      'Work and Power',
      'Impulse and Surface tension',
    ],
    correct_index: 1,
    explanation:
      'Planck\'s constant $h = E/\\nu$ has dimensions $\\dfrac{[ML^2T^{-2}]}{[T^{-1}]} = [ML^2T^{-1}]$, which matches angular momentum $L = mvr \\implies [M][LT^{-1}][L] = [ML^2T^{-1}]$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443018',
    chapter_id: '00000000-0000-4000-8001-000000110002',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A stone is thrown vertically upwards with an initial speed of $20\\text{ m s}^{-1}$ from the ground. Neglecting air resistance and taking $g = 10\\text{ m s}^{-2}$, what are the **maximum height** reached and the **total time of flight** before returning to the ground?',
    image_url: null,
    options: [
      '$10\\text{ m}$ and $2\\text{ s}$',
      '$20\\text{ m}$ and $2\\text{ s}$',
      '$20\\text{ m}$ and $4\\text{ s}$',
      '$40\\text{ m}$ and $4\\text{ s}$',
    ],
    correct_index: 2,
    explanation:
      'Maximum height $H = \\dfrac{u^2}{2g} = \\dfrac{20^2}{2 \\times 10} = 20\\text{ m}$. Total time of flight $T = \\dfrac{2u}{g} = \\dfrac{2 \\times 20}{10} = 4\\text{ s}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443019',
    chapter_id: '00000000-0000-4000-8001-000000110008',
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Two cylindrical wires $A$ and $B$ made of the same material carry the same tensile load. If their lengths are in the ratio $L_A : L_B = 2 : 1$ and their diameters are in the ratio $d_A : d_B = 1 : 2$, what is the ratio of their longitudinal extensions $\\Delta L_A : \\Delta L_B$?',
    image_url: null,
    options: ['$1 : 2$', '$4 : 1$', '$8 : 1$', '$1 : 8$'],
    correct_index: 2,
    explanation:
      'Extension $\\Delta L = \\dfrac{4FL}{\\pi d^2 Y} \\propto \\dfrac{L}{d^2}$ for identical material ($Y$) and load ($F$). Thus $\\dfrac{\\Delta L_A}{\\Delta L_B} = \\left(\\dfrac{L_A}{L_B}\\right)\\left(\\dfrac{d_B}{d_A}\\right)^2 = 2 \\times 2^2 = 8 : 1$.',
    difficulty: 'medium',
  },
];
