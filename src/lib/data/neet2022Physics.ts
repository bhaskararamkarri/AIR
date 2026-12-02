import type { Question } from '../../types/database';

export const NEET_2022_PHYSICS_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444445001',
    chapter_id: '11111111-1111-4111-8111-111111110101',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Match List I with List II:\n(a) Gravitational constant ($G$) — (i) $[L^2 T^{-2}]$\n(b) Gravitational potential energy — (ii) $[M^{-1} L^3 T^{-2}]$\n(c) Gravitational potential — (iii) $[L T^{-2}]$\n(d) Gravitational intensity — (iv) $[M L^2 T^{-2}]$',
    image_url: null,
    options: [
      '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)',
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)',
      '(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)',
      '(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)',
    ],
    correct_index: 1,
    explanation:
      'From $F = \\dfrac{Gm_1m_2}{r^2}$, $[G] = [M^{-1}L^3T^{-2}]$ (ii). Energy has $[ML^2T^{-2}]$ (iv). Gravitational potential $V = U/m$ has $[L^2T^{-2}]$ (i). Gravitational intensity $g = F/m$ has $[LT^{-2}]$ (iii).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445002',
    chapter_id: '00000000-0000-4000-8001-000000110004',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A shell of mass $m$ is at rest initially. It explodes into three fragments having mass in the ratio $2 : 2 : 1$. If the fragments having equal mass fly off along **mutually perpendicular** directions with speed $v$, the speed of the third (lighter) fragment is:',
    image_url: null,
    options: [
      '$v$',
      '$\\sqrt{2}\\,v$',
      '$2\\sqrt{2}\\,v$',
      '$3\\sqrt{2}\\,v$',
    ],
    correct_index: 2,
    explanation:
      'Fragment masses are $\\frac{2}{5}m$, $\\frac{2}{5}m$, and $\\frac{1}{5}m$. By momentum conservation, $|\\vec{p}_3| = \\sqrt{p_1^2 + p_2^2} = \\sqrt{2}\\left(\\frac{2}{5}mv\\right) = \\frac{1}{5}mv_3 \\implies v_3 = 2\\sqrt{2}\\,v$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445003',
    chapter_id: '00000000-0000-4000-8001-000000110005',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The energy that will be ideally radiated by a $100\\text{ kW}$ transmitter in $1\\text{ hour}$ is:',
    image_url: null,
    options: [
      '$36 \\times 10^7\\text{ J}$',
      '$36 \\times 10^4\\text{ J}$',
      '$36 \\times 10^5\\text{ J}$',
      '$1 \\times 10^5\\text{ J}$',
    ],
    correct_index: 0,
    explanation:
      'Energy $E = P \\times t = (100 \\times 10^3\\text{ W}) \\times (3600\\text{ s}) = 3.6 \\times 10^8\\text{ J} = 36 \\times 10^7\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445004',
    chapter_id: '00000000-0000-4000-8001-000000110005',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'An electric lift with a maximum load of $2000\\text{ kg}$ (lift + passengers) is moving up with a constant speed of $1.5\\text{ m s}^{-1}$. The frictional force opposing the motion is $3000\\text{ N}$. The minimum power delivered by the motor to the lift in watts is ($g = 10\\text{ m s}^{-2}$):',
    image_url: null,
    options: [
      '$23000\\text{ W}$',
      '$20000\\text{ W}$',
      '$34500\\text{ W}$',
      '$23500\\text{ W}$',
    ],
    correct_index: 2,
    explanation:
      'For constant upward speed, required upward force $F = mg + f = (2000 \\times 10) + 3000 = 23000\\text{ N}$. Minimum power $P = Fv = 23000 \\times 1.5 = 34500\\text{ W}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445005',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Two objects of mass $10\\text{ kg}$ and $20\\text{ kg}$ respectively are connected to the two ends of a rigid rod of length $10\\text{ m}$ with negligible mass. The distance of the **centre of mass** of the system from the $10\\text{ kg}$ mass is:',
    image_url: null,
    options: [
      '$\\dfrac{10}{3}\\text{ m}$',
      '$\\dfrac{20}{3}\\text{ m}$',
      '$10\\text{ m}$',
      '$5\\text{ m}$',
    ],
    correct_index: 1,
    explanation:
      'Taking the $10\\text{ kg}$ mass at $x_1 = 0$ and the $20\\text{ kg}$ mass at $x_2 = 10\\text{ m}$, $x_{\\text{cm}} = \\dfrac{10(0) + 20(10)}{10 + 20} = \\dfrac{200}{30} = \\dfrac{20}{3}\\text{ m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445006',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The angular speed of a fly wheel moving with uniform angular acceleration changes from $1200\\text{ rpm}$ to $3120\\text{ rpm}$ in $16\\text{ seconds}$. The angular acceleration in $\\text{rad s}^{-2}$ is:',
    image_url: null,
    options: [
      '$2\\pi$',
      '$4\\pi$',
      '$12\\pi$',
      '$104\\pi$',
    ],
    correct_index: 1,
    explanation:
      '$\\omega_1 = \\dfrac{1200 \\times 2\\pi}{60} = 40\\pi\\text{ rad s}^{-1}$ and $\\omega_2 = \\dfrac{3120 \\times 2\\pi}{60} = 104\\pi\\text{ rad s}^{-1}$. Thus $\\alpha = \\dfrac{\\omega_2 - \\omega_1}{t} = \\dfrac{104\\pi - 40\\pi}{16} = 4\\pi\\text{ rad s}^{-2}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445007',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The ratio of the **radius of gyration** of a thin uniform disc about an axis passing through its centre and normal to its plane to the radius of gyration of the disc about its diameter is:',
    image_url: null,
    options: [
      '$2 : 1$',
      '$\\sqrt{2} : 1$',
      '$4 : 1$',
      '$1 : \\sqrt{2}$',
    ],
    correct_index: 1,
    explanation:
      'About the normal axis through centre, $I_1 = \\frac{1}{2}MR^2 \\implies k_1 = \\frac{R}{\\sqrt{2}}$. About a diameter, $I_2 = \\frac{1}{4}MR^2 \\implies k_2 = \\frac{R}{2}$. Hence $\\dfrac{k_1}{k_2} = \\dfrac{R/\\sqrt{2}}{R/2} = \\sqrt{2} : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445008',
    chapter_id: '00000000-0000-4000-8001-000000110013',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Two pendulums of length $121\\text{ cm}$ and $100\\text{ cm}$ start vibrating in phase. At some instant, the two are at their mean position in the same phase. The minimum number of vibrations of the **shorter pendulum** after which the two are again in phase at the mean position is:',
    image_url: null,
    options: [
      '$11$',
      '$9$',
      '$10$',
      '$8$',
    ],
    correct_index: 0,
    explanation:
      'Since $T \\propto \\sqrt{l}$, $n_1 T_1 = n_2 T_2 \\implies n_1\\sqrt{100} = n_2\\sqrt{121} \\implies 10n_1 = 11n_2$. The smallest positive integers are $n_1 = 11$ (shorter pendulum) and $n_2 = 10$ (longer pendulum).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445009',
    chapter_id: '00000000-0000-4000-8001-000000110014',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'If the initial tension on a stretched string is **doubled**, then the ratio of the initial and final speeds of a transverse wave along the string is:',
    image_url: null,
    options: [
      '$1 : 1$',
      '$\\sqrt{2} : 1$',
      '$1 : \\sqrt{2}$',
      '$1 : 2$',
    ],
    correct_index: 2,
    explanation:
      'Transverse wave speed on a stretched string is $v = \\sqrt{\\dfrac{T}{\\mu}} \\propto \\sqrt{T}$. When $T_2 = 2T_1$, $\\dfrac{v_1}{v_2} = \\sqrt{\\dfrac{T_1}{2T_1}} = \\dfrac{1}{\\sqrt{2}}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445010',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Two hollow conducting spheres of radii $R_1$ and $R_2$ ($R_1 \\gg R_2$) have equal charges. The electric potential would be:',
    image_url: null,
    options: [
      'More on bigger sphere',
      'More on smaller sphere',
      'Equal on both the spheres',
      'Dependent on the material property of the sphere',
    ],
    correct_index: 1,
    explanation:
      'The potential on the surface of a charged conducting sphere is $V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{R}$. For equal charges $Q$, $V \\propto \\dfrac{1}{R}$, so the smaller sphere ($R_2$) has higher potential.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445011',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A capacitor of capacitance $C = 900\\text{ pF}$ is charged fully by $100\\text{ V}$ battery $B$. Then it is disconnected from the battery and connected to another uncharged capacitor of capacitance $C = 900\\text{ pF}$. The electrostatic energy stored by the system is:',
    image_url: null,
    options: [
      '$4.5 \\times 10^{-6}\\text{ J}$',
      '$3.25 \\times 10^{-6}\\text{ J}$',
      '$2.25 \\times 10^{-6}\\text{ J}$',
      '$1.5 \\times 10^{-6}\\text{ J}$',
    ],
    correct_index: 2,
    explanation:
      'Initial energy $U_i = \\frac{1}{2}CV^2 = \\frac{1}{2}(900 \\times 10^{-12})(100)^2 = 4.5 \\times 10^{-6}\\text{ J}$. After connecting an identical uncharged capacitor in parallel, the common potential becomes $V/2$ and total capacitance $2C$, so $U_f = \\frac{1}{2}(2C)(V/2)^2 = \\frac{U_i}{2} = 2.25 \\times 10^{-6}\\text{ J}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445012',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A copper wire of length $10\\text{ m}$ and radius $\\left(\\dfrac{10^{-2}}{\\sqrt{\\pi}}\\right)\\text{ m}$ has electrical resistance of $10\\,\\Omega$. The **current density** in the wire for an electric field strength of $10\\text{ V/m}$ is:',
    image_url: null,
    options: [
      '$10^4\\text{ A/m}^2$',
      '$10^6\\text{ A/m}^2$',
      '$10^{-5}\\text{ A/m}^2$',
      '$10^5\\text{ A/m}^2$',
    ],
    correct_index: 3,
    explanation:
      'Area $A = \\pi r^2 = \\pi \\cdot \\dfrac{10^{-4}}{\\pi} = 10^{-4}\\text{ m}^2$. Potential drop $V = EL = 10 \\times 10 = 100\\text{ V}$, so $I = \\dfrac{V}{R} = \\dfrac{100}{10} = 10\\text{ A}$. Hence current density $J = \\dfrac{I}{A} = \\dfrac{10}{10^{-4}} = 10^5\\text{ A/m}^2$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445013',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A Wheatstone bridge is used to determine the value of unknown resistance $X$ by adjusting the variable resistance $Y$. For the **most precise measurement** of $X$, the resistances $P$ and $Q$:',
    image_url: null,
    options: [
      'Should be approximately equal to $2X$',
      'Should be approximately equal and are small',
      'Should be very large and unequal',
      'Do not play any significant role',
    ],
    correct_index: 1,
    explanation:
      'According to NCERT Class 12 Physics (Current Electricity), a Wheatstone bridge achieves highest sensitivity and minimal percentage error when all four resistances are of the same order of magnitude, with ratio arms $P$ and $Q$ approximately equal and small.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445014',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Given below are two statements:\n**Statement I:** Biot-Savart\'s law gives us the expression for the magnetic field strength of an infinitesimal current element ($I\\,d\\vec{l}$) of a current carrying conductor only.\n**Statement II:** Biot-Savart\'s law is analogous to Coulomb\'s inverse square law of charge $q$, with the former being related to the field produced by a **scalar source**, $I\\,d\\vec{l}$ while the latter being produced by a **vector source**, $q$.',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct and Statement II is incorrect',
      'Statement I is incorrect and Statement II is correct',
    ],
    correct_index: 2,
    explanation:
      'Statement I is a direct NCERT line and is correct. Statement II is incorrect because the current element $I\\,d\\vec{l}$ is a **vector source**, whereas electric charge $q$ is a **scalar source**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444445015',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A long solenoid of radius $1\\text{ mm}$ has $100\\text{ turns per mm}$. If $1\\text{ A}$ current flows in the solenoid, the magnetic field strength at the centre of the solenoid is:',
    image_url: null,
    options: [
      '$6.28 \\times 10^{-2}\\text{ T}$',
      '$12.56 \\times 10^{-2}\\text{ T}$',
      '$12.56 \\times 10^{-4}\\text{ T}$',
      '$6.28 \\times 10^{-4}\\text{ T}$',
    ],
    correct_index: 1,
    explanation:
      'Turns per unit length $n = \\dfrac{100}{10^{-3}\\text{ m}} = 10^5\\text{ m}^{-1}$. Inside a long solenoid, $B = \\mu_0 n I = (4\\pi \\times 10^{-7}) \\times 10^5 \\times 1 = 4\\pi \\times 10^{-2}\\text{ T} \\approx 12.56 \\times 10^{-2}\\text{ T}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445016',
    chapter_id: '00000000-0000-4000-8001-000000120006',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A square loop of side $1\\text{ m}$ and resistance $1\\,\\Omega$ is placed in a magnetic field of $0.5\\text{ T}$. If the **plane of loop is perpendicular** to the direction of magnetic field, the magnetic flux through the loop is:',
    image_url: null,
    options: [
      '$2\\text{ Weber}$',
      '$0.5\\text{ Weber}$',
      '$1\\text{ Weber}$',
      'Zero Weber',
    ],
    correct_index: 1,
    explanation:
      'Since the plane of the loop is perpendicular to $\\vec{B}$, the area vector $\\vec{A}$ is parallel to $\\vec{B}$ ($\\theta = 0^\\circ$). Thus $\\Phi = B A \\cos 0^\\circ = 0.5 \\times (1)^2 \\times 1 = 0.5\\text{ Wb}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445017',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The peak voltage of the ac source is equal to:',
    image_url: null,
    options: [
      'The value of voltage supplied to the circuit',
      'The rms value of the ac source',
      '$\\sqrt{2}$ times the rms value of the ac source',
      '$1/\\sqrt{2}$ times the rms value of the ac source',
    ],
    correct_index: 2,
    explanation:
      'For a sinusoidal alternating voltage, $V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}}$, so the peak voltage is $V_0 = \\sqrt{2}\\,V_{\\text{rms}}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445018',
    chapter_id: '00000000-0000-4000-8001-000000120010',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'In a Young\'s double slit experiment, a student observes $8$ fringes in a certain segment of screen when a monochromatic light of $600\\text{ nm}$ wavelength is used. If the wavelength of light is changed to $400\\text{ nm}$, then the number of fringes he would observe in the same region of the screen is:',
    image_url: null,
    options: [
      '$6$',
      '$8$',
      '$9$',
      '$12$',
    ],
    correct_index: 3,
    explanation:
      'The segment width is $L = n\\beta = n\\dfrac{\\lambda D}{d}$, so $n_1\\lambda_1 = n_2\\lambda_2 \\implies 8 \\times 600 = n_2 \\times 400 \\implies n_2 = 12$ fringes.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445019',
    chapter_id: '00000000-0000-4000-8001-000000120013',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A nucleus of mass number $189$ splits into two nuclei having mass numbers $125$ and $64$. The ratio of **radius** of two daughter nuclei respectively is:',
    image_url: null,
    options: [
      '$1 : 1$',
      '$4 : 5$',
      '$5 : 4$',
      '$25 : 16$',
    ],
    correct_index: 2,
    explanation:
      'Nuclear radius $R = R_0 A^{1/3}$. Therefore $\\dfrac{R_1}{R_2} = \\left(\\dfrac{A_1}{A_2}\\right)^{1/3} = \\left(\\dfrac{125}{64}\\right)^{1/3} = \\dfrac{5}{4}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444445020',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'In half wave rectification, if the input frequency is $60\\text{ Hz}$, then the output frequency would be:',
    image_url: null,
    options: [
      'Zero',
      '$30\\text{ Hz}$',
      '$60\\text{ Hz}$',
      '$120\\text{ Hz}$',
    ],
    correct_index: 2,
    explanation:
      'A half-wave rectifier passes only one half-cycle per AC period, producing one output pulse per input cycle. Hence output frequency equals input frequency ($60\\text{ Hz}$).',
    difficulty: 'easy',
  },
];
