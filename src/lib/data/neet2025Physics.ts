import type { Question } from '../../types/database';

export const NEET_2025_PHYSICS_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444449001',
    chapter_id: '11111111-1111-4111-8111-111111110101',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Consider the diameter of a spherical object being measured with the help of a **Vernier callipers**. Suppose its $10$ Vernier Scale Divisions ($\\text{V.S.D.}$) are equal to its $9$ Main Scale Divisions ($\\text{M.S.D.}$). The least division in the $\\text{M.S.}$ is $0.1\\text{ cm}$ and the zero of $\\text{V.S.}$ is at $x = +0.1\\text{ cm}$ when the jaws of Vernier callipers are closed. If the main scale reading for the diameter is $M = 5\\text{ cm}$ and the number of coinciding vernier division is $8$, the **measured diameter** after zero error correction is:',
    image_url: null,
    options: ['$5.18\\text{ cm}$', '$5.08\\text{ cm}$', '$4.98\\text{ cm}$', '$5.00\\text{ cm}$'],
    correct_index: 2,
    explanation:
      'Least count $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\dfrac{1}{10} \\times 0.1\\text{ cm} = 0.01\\text{ cm}$. Observed reading $= 5 + 8(0.01) = 5.08\\text{ cm}$. Subtracting positive zero error ($+0.1\\text{ cm}$) gives $5.08 - 0.10 = 4.98\\text{ cm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449002',
    chapter_id: '00000000-0000-4000-8001-000000120009',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A **compound microscope** has an objective of focal length $2\\text{ cm}$, eyepiece of focal length $4\\text{ cm}$ and the tube length of $40\\text{ cm}$. If the distance of distinct vision of the eye is $25\\text{ cm}$, the **magnification** in the microscope (for normal adjustment) is:',
    image_url: null,
    options: ['$100$', '$125$', '$150$', '$250$'],
    correct_index: 1,
    explanation:
      'In normal adjustment (final image at infinity), magnifying power $m = \\left(\\dfrac{L}{f_o}\\right)\\left(\\dfrac{D}{f_e}\\right) = \\left(\\dfrac{40}{2}\\right)\\left(\\dfrac{25}{4}\\right) = 20 \\times 6.25 = 125$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449003',
    chapter_id: '00000000-0000-4000-8001-000000110009',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Consider a wide water tank bounded by one vertical wall at $x = L$ (very wide in the $z$-direction). When filled with a liquid of surface tension $S$ and density $\\rho$, the curved liquid surface makes a small angle $\\theta_0$ ($\\theta_0 \\ll 1$) with the horizontal $x$-axis at $x = L$. If $y(x)$ is the height of the meniscus above the flat free level and $\\dfrac{1}{R} \\approx \\dfrac{d^2y}{dx^2}$, the differential equation for $y(x)$ is:',
    image_url: null,
    options: [
      '$\\dfrac{d^2y}{dx^2} = \\dfrac{\\rho g}{S} x$',
      '$\\dfrac{d^2y}{dx^2} = \\dfrac{\\rho g}{S} y$',
      '$\\dfrac{d^2y}{dx^2} = \\sqrt{\\dfrac{\\rho g}{S}}$',
      '$\\dfrac{dy}{dx} = \\sqrt{\\dfrac{\\rho g}{S}} x$',
    ],
    correct_index: 1,
    explanation:
      'Hydrostatic suction at height $y$ balances Laplace capillary pressure: $\\rho g y = \\dfrac{S}{R} \\approx S\\dfrac{d^2y}{dx^2} \\implies \\dfrac{d^2y}{dx^2} = \\dfrac{\\rho g}{S} y$.',
    difficulty: 'hard',
  },
  {
    id: '44444444-4444-4444-8444-444444449004',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A model for **quantised motion of an electron** in a uniform magnetic field $B$ states that the magnetic flux passing through the circular orbit of the electron is $\\Phi = n\\left(\\dfrac{h}{e}\\right)$, where $n$ is an integer, $h$ is Planck\'s constant, and $e$ is the magnitude of the electron\'s charge. According to this model, the **magnetic moment** of an electron (of mass $m$) in its **lowest energy state** ($n = 1$) will be:',
    image_url: null,
    options: [
      '$\\dfrac{he}{\\pi m}$',
      '$\\dfrac{he}{2\\pi m}$',
      '$\\dfrac{heB}{\\pi m}$',
      '$\\dfrac{heB}{2\\pi m}$',
    ],
    correct_index: 1,
    explanation:
      'Uniform magnetic force gives $evB = \\dfrac{mv^2}{r} \\implies v = \\dfrac{eBr}{m}$. Magnetic moment $M = \\dfrac{evr}{2} = \\dfrac{e^2 B r^2}{2m} = \\dfrac{e^2}{2\\pi m}(B\\pi r^2) = \\dfrac{e^2}{2\\pi m}\\left(\\dfrac{h}{e}\\right) = \\dfrac{he}{2\\pi m}$ for $n = 1$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449005',
    chapter_id: '00000000-0000-4000-8001-000000110004',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A ball of mass $0.5\\text{ kg}$ is dropped from a height of $40\\text{ m}$. The ball hits the ground and rises to a height of $10\\text{ m}$. The **impulse imparted to the ball** during its collision with the ground is (Take $g = 9.8\\text{ m s}^{-2}$):',
    image_url: null,
    options: ['$21\\text{ N s}$', '$7\\text{ N s}$', '$0\\text{ N s}$', '$84\\text{ N s}$'],
    correct_index: 0,
    explanation:
      'Impact speed $v_1 = \\sqrt{2g(40)} = \\sqrt{784} = 28\\text{ m s}^{-1}$ (downward); rebound speed $v_2 = \\sqrt{2g(10)} = \\sqrt{196} = 14\\text{ m s}^{-1}$ (upward). Impulse magnitude $J = m(v_2 - (-v_1)) = 0.5(14 + 28) = 21\\text{ N s}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449006',
    chapter_id: '00000000-0000-4000-8001-000000120012',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A particle of mass $m$ moves in a circular orbit around the origin under the influence of a **constant radial force $F$** pulling it toward the origin. If the **Bohr quantisation model** is applied to its motion, how do the radius $r$ of the $n^{\\text{th}}$ orbit and the particle\'s speed $v$ depend on the quantum number $n$?',
    image_url: null,
    options: [
      '$r \\propto n^{1/3},\\ v \\propto n^{1/3}$',
      '$r \\propto n^{1/3},\\ v \\propto n^{2/3}$',
      '$r \\propto n^{2/3},\\ v \\propto n^{1/3}$',
      '$r \\propto n^{4/3},\\ v \\propto n^{-1/3}$',
    ],
    correct_index: 2,
    explanation:
      'Centripetal balance $\\dfrac{mv^2}{r} = F$ (constant) gives $r \\propto v^2$. Bohr quantisation $mvr = \\dfrac{nh}{2\\pi}$ gives $vr \\propto n \\implies v^3 \\propto n \\implies v \\propto n^{1/3}$ and $r \\propto n^{2/3}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449007',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'The plates of a parallel plate capacitor are separated by $d$. Two slabs of different dielectric constants $K_1$ and $K_2$ with thicknesses $\\dfrac{3}{8}d$ and $\\dfrac{d}{2}$ respectively are inserted parallel to the plates (leaving $\\dfrac{d}{8}$ filled with air). Due to this, the capacitance becomes **two times larger** than with nothing between the plates. If $K_1 = 1.25 K_2$, the value of $K_1$ is:',
    image_url: null,
    options: ['$2.66$', '$2.33$', '$1.60$', '$1.33$'],
    correct_index: 0,
    explanation:
      'Series slab formula gives $C_{\\text{eq}} = \\dfrac{\\varepsilon_0 A}{d\\left(\\dfrac{3}{8K_1} + \\dfrac{1}{2K_2} + \\dfrac{1}{8}\\right)} = 2\\dfrac{\\varepsilon_0 A}{d}$. Since $K_2 = \\dfrac{K_1}{1.25} = \\dfrac{4}{5}K_1$, $\\dfrac{3}{8K_1} + \\dfrac{5}{8K_1} + \\dfrac{1}{8} = \\dfrac{1}{2} \\implies \\dfrac{1}{K_1} = \\dfrac{3}{8} \\implies K_1 = \\dfrac{8}{3} \\approx 2.66$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449008',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A uniform solid sphere of radius $R$ is cut out from a larger solid sphere of radius $2R$ such that the smaller sphere\'s surface touches both the centre and outer surface of the larger sphere (centre of the cut sphere lies at distance $R$ from the $Y$-axis passing through the centre of the large sphere). The **ratio of the moment of inertia of the smaller sphere to that of the remaining part** about that $Y$-axis is:',
    image_url: null,
    options: ['$\\dfrac{7}{57}$', '$\\dfrac{7}{64}$', '$\\dfrac{7}{8}$', '$\\dfrac{7}{40}$'],
    correct_index: 0,
    explanation:
      'If mass of small sphere is $m$, total large sphere mass is $8m$ ($\\propto R^3$). About the $Y$-axis, $I_s = \\dfrac{2}{5}mR^2 + mR^2 = \\dfrac{7}{5}mR^2$, and $I_{\\text{total}} = \\dfrac{2}{5}(8m)(2R)^2 = \\dfrac{64}{5}mR^2$. Thus $I_{\\text{rest}} = \\dfrac{57}{5}mR^2$, giving $\\dfrac{I_s}{I_{\\text{rest}}} = \\dfrac{7}{57}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449009',
    chapter_id: '00000000-0000-4000-8001-000000120008',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A parallel plate capacitor made of circular plates is being charged such that the surface charge density on its plates is increasing at a constant rate with time. The **magnetic field** arising due to displacement current is:',
    image_url: null,
    options: [
      'Non-zero everywhere with maximum at the imaginary cylindrical surface connecting peripheries of the plates',
      'Zero between the plates and non-zero outside',
      'Zero at all places',
      'Constant between the plates and zero outside the plates',
    ],
    correct_index: 0,
    explanation:
      'Uniform displacement current density $J_d = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{d\\sigma}{dt}$ produces an azimuthal magnetic field $B = \\dfrac{\\mu_0 J_d r}{2}$ inside ($r \\le R$) and $B = \\dfrac{\\mu_0 J_d R^2}{2r}$ outside ($r > R$), reaching its **maximum at the rim ($r = R$)**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449010',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'To an AC power supply of $220\\text{ V}$ at $50\\text{ Hz}$, a resistor of $20\\ \\Omega$, a capacitor of reactance $25\\ \\Omega$ and an inductor of reactance $45\\ \\Omega$ are connected in series. The **corresponding current** in the circuit and the **phase angle** between the current and the voltage are, respectively:',
    image_url: null,
    options: [
      '$15.6\\text{ A}$ and $30^\\circ$',
      '$15.6\\text{ A}$ and $45^\\circ$',
      '$7.8\\text{ A}$ and $30^\\circ$',
      '$7.8\\text{ A}$ and $45^\\circ$',
    ],
    correct_index: 3,
    explanation:
      'Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{20^2 + (45 - 25)^2} = 20\\sqrt{2}\\ \\Omega$. RMS current $I = \\dfrac{220}{20\\sqrt{2}} = \\dfrac{11}{1.414} \\approx 7.8\\text{ A}$, and $\\tan\\phi = \\dfrac{X_L - X_C}{R} = 1 \\implies \\phi = 45^\\circ$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449011',
    chapter_id: '00000000-0000-4000-8001-000000120011',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'What is the **de Broglie wavelength** of an electron orbiting in the $n = 2$ state of a hydrogen atom? (Given Bohr radius $r_0 \\approx 0.052\\text{ nm}$):',
    image_url: null,
    options: ['$0.067\\text{ nm}$', '$0.67\\text{ nm}$', '$1.67\\text{ nm}$', '$2.67\\text{ nm}$'],
    correct_index: 1,
    explanation:
      'By Bohr\'s quantisation, $n\\lambda = 2\\pi r_n$ with $r_n = n^2 r_0$. For $n = 2$, $2\\lambda = 2\\pi(4r_0) \\implies \\lambda = 4\\pi r_0 \\approx 4 \\times 3.14 \\times 0.053 \\approx 0.67\\text{ nm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449012',
    chapter_id: '00000000-0000-4000-8001-000000110007',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A body weighs $48\\text{ N}$ on the surface of the Earth. The **gravitational force** experienced by the body due to the Earth at a height equal to **one-third the radius of the Earth** ($h = R/3$) from its surface is:',
    image_url: null,
    options: ['$16\\text{ N}$', '$27\\text{ N}$', '$32\\text{ N}$', '$36\\text{ N}$'],
    correct_index: 1,
    explanation:
      'At height $h$, $W\' = W\\left(\\dfrac{R}{R + h}\\right)^2 = 48\\left(\\dfrac{R}{R + R/3}\\right)^2 = 48 \\times \\left(\\dfrac{3}{4}\\right)^2 = 48 \\times \\dfrac{9}{16} = 27\\text{ N}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449013',
    chapter_id: '00000000-0000-4000-8001-000000110014',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A pipe open at both ends has a fundamental frequency $f$ in air. The pipe is now dipped vertically in a water drum to **half of its length**. The **fundamental frequency** of the air column is now equal to:',
    image_url: null,
    options: ['$\\dfrac{f}{2}$', '$f$', '$\\dfrac{3f}{2}$', '$2f$'],
    correct_index: 1,
    explanation:
      'Initially $f = \\dfrac{v}{2L}$. Dipping half the pipe in water creates a closed organ pipe of length $L\' = \\dfrac{L}{2}$, whose fundamental frequency is $f\' = \\dfrac{v}{4L\'} = \\dfrac{v}{4(L/2)} = \\dfrac{v}{2L} = f$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449014',
    chapter_id: '11111111-1111-4111-8111-111111110101',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'If energy $E$, velocity $v$, and time $T$ are chosen as fundamental physical quantities, what is the **dimensional formula** of **surface tension**?',
    image_url: null,
    options: [
      '$[E v^{-2} T^{-2}]$',
      '$[E v^{-1} T^{-2}]$',
      '$[E^2 v^{-1} T^{-3}]$',
      '$[E v^{-2} T^{-1}]$',
    ],
    correct_index: 0,
    explanation:
      'Surface tension $S = \\dfrac{\\text{Force}}{\\text{Length}} = \\dfrac{\\text{Energy}}{\\text{Area}} = \\dfrac{E}{(vT)^2} = [E v^{-2} T^{-2}]$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449015',
    chapter_id: '00000000-0000-4000-8001-000000110002',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A particle starts from rest at $t = 0$ and moves along a straight line with constant acceleration $a$. What is the **ratio of displacements** covered during the $1^{\\text{st}}$, $2^{\\text{nd}}$, and $3^{\\text{rd}}$ seconds of its motion?',
    image_url: null,
    options: ['$1 : 2 : 3$', '$1 : 3 : 5$', '$1 : 4 : 9$', '$2 : 3 : 5$'],
    correct_index: 1,
    explanation:
      'By Galileo\'s law of odd numbers, $S_n = u + \\dfrac{a}{2}(2n - 1)$. With $u = 0$, distances in consecutive equal seconds scale as $1 : 3 : 5$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449016',
    chapter_id: '00000000-0000-4000-8001-000000110002',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A stone is thrown vertically upward with initial speed $u = 30\\text{ m s}^{-1}$ ($g = 10\\text{ m s}^{-2}$). What is its **velocity** and **position above the throw point** at $t = 4\\text{ s}$?',
    image_url: null,
    options: [
      '$10\\text{ m s}^{-1}$ upward; $80\\text{ m}$',
      '$10\\text{ m s}^{-1}$ downward; $40\\text{ m}$',
      '$10\\text{ m s}^{-1}$ downward; $80\\text{ m}$',
      '$20\\text{ m s}^{-1}$ downward; $45\\text{ m}$',
    ],
    correct_index: 1,
    explanation:
      '$v = u - gt = 30 - 10(4) = -10\\text{ m s}^{-1}$ ($10\\text{ m s}^{-1}$ downward). Height $s = ut - \\dfrac{1}{2}gt^2 = 30(4) - 5(16) = 120 - 80 = 40\\text{ m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449017',
    chapter_id: '00000000-0000-4000-8001-000000110003',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'For two vectors $\\vec{A}$ and $\\vec{B}$, if $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$, what is the **angle between $\\vec{A}$ and $\\vec{B}$** (for non-zero vectors)?',
    image_url: null,
    options: ['$0^\\circ$', '$45^\\circ$', '$90^\\circ$', '$180^\\circ$'],
    correct_index: 2,
    explanation:
      'Squaring both sides: $A^2 + B^2 + 2AB\\cos\\theta = A^2 + B^2 - 2AB\\cos\\theta \\implies 4AB\\cos\\theta = 0 \\implies \\cos\\theta = 0 \\implies \\theta = 90^\\circ$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449018',
    chapter_id: '00000000-0000-4000-8001-000000110003',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A projectile is launched with kinetic energy $K$ at an angle of $60^\\circ$ with the horizontal. Neglecting air resistance, what is its **kinetic energy at the highest point** of its trajectory?',
    image_url: null,
    options: ['$K$', '$\\dfrac{K}{2}$', '$\\dfrac{K}{4}$', '$\\dfrac{3K}{4}$'],
    correct_index: 2,
    explanation:
      'At the highest point, vertical velocity is zero and only $v_x = u\\cos 60^\\circ = \\dfrac{u}{2}$ remains. Thus $K_{\\text{top}} = \\dfrac{1}{2}m\\left(\\dfrac{u}{2}\\right)^2 = \\dfrac{K}{4}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449019',
    chapter_id: '00000000-0000-4000-8001-000000110004',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A block of mass $4\\text{ kg}$ rests on a rough horizontal floor ($\\mu_s = 0.5,\\ \\mu_k = 0.4,\\ g = 10\\text{ m s}^{-2}$). If a horizontal force of $15\\text{ N}$ is applied on the block, what is the **frictional force** acting on it?',
    image_url: null,
    options: ['$20\\text{ N}$', '$16\\text{ N}$', '$15\\text{ N}$', '$10\\text{ N}$'],
    correct_index: 2,
    explanation:
      'Limiting static friction $f_{\\max} = \\mu_s mg = 0.5 \\times 4 \\times 10 = 20\\text{ N}$. Because applied force $15\\text{ N} < 20\\text{ N}$, the block stays at rest and static friction matches $15\\text{ N}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449020',
    chapter_id: '00000000-0000-4000-8001-000000110005',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'An engine pumps $300\\text{ kg}$ of water per minute vertically to a height of $20\\text{ m}$ and ejects it with a speed of $10\\text{ m s}^{-1}$ ($g = 10\\text{ m s}^{-2}$). What is the **useful mechanical power** delivered by the pump?',
    image_url: null,
    options: ['$1000\\text{ W}$', '$1250\\text{ W}$', '$1500\\text{ W}$', '$2500\\text{ W}$'],
    correct_index: 1,
    explanation:
      'Mass flow rate $\\dfrac{dm}{dt} = \\dfrac{300}{60} = 5\\text{ kg s}^{-1}$. Power $P = \\dfrac{dm}{dt}\\left(gh + \\dfrac{1}{2}v^2\\right) = 5\\left(10 \\times 20 + \\dfrac{1}{2}(10)^2\\right) = 5(200 + 50) = 1250\\text{ W}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449021',
    chapter_id: '00000000-0000-4000-8001-000000110005',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A light spring of force constant $k$ is cut into two equal halves. If each half-spring is stretched by the same force $F$, the **spring constant** of each half-spring is:',
    image_url: null,
    options: ['$\\dfrac{k}{2}$', '$k$', '$2k$', '$4k$'],
    correct_index: 2,
    explanation:
      'Spring constant is inversely proportional to natural length ($k \\propto \\dfrac{1}{L}$). Cutting a spring into two equal parts of length $L/2$ doubles each stiffness to $2k$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449022',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'If all the polar ice caps on Earth melt so that water redistributes toward the equator (increasing Earth\'s **moment of inertia $I$** about its spin axis without any external torque), what happens to the **duration of the day**?',
    image_url: null,
    options: [
      'Decreases because $\\omega$ increases',
      'Increases because angular velocity $\\omega$ decreases to conserve angular momentum',
      'Remains $24\\text{ hours}$',
      'Drops to zero',
    ],
    correct_index: 1,
    explanation:
      'With zero external torque, angular momentum $L = I\\omega = I\\left(\\dfrac{2\\pi}{T}\\right)$ is conserved. Increasing $I$ decreases $\\omega$, making the time period $T$ (length of the day) increase.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449023',
    chapter_id: '00000000-0000-4000-8001-000000110007',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'What is the **escape velocity** from the surface of a planet having **twice the mass** and **half the radius** of the Earth, if Earth\'s escape velocity is $11.2\\text{ km s}^{-1}$?',
    image_url: null,
    options: [
      '$5.6\\text{ km s}^{-1}$',
      '$11.2\\text{ km s}^{-1}$',
      '$22.4\\text{ km s}^{-1}$',
      '$44.8\\text{ km s}^{-1}$',
    ],
    correct_index: 2,
    explanation:
      '$v_e = \\sqrt{\\dfrac{2GM}{R}}$. Replacing $M \\to 2M$ and $R \\to R/2$ gives $v_e\' = \\sqrt{\\dfrac{2G(2M)}{R/2}} = \\sqrt{4}\\,v_e = 2 \\times 11.2 = 22.4\\text{ km s}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449024',
    chapter_id: '00000000-0000-4000-8001-000000110008',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Two wires $A$ and $B$ of the **same material** have lengths in the ratio $1 : 2$ and diameters in the ratio $2 : 1$. When stretched by the **same tension force**, the ratio of their **elongations** ($\\Delta L_A : \\Delta L_B$) is:',
    image_url: null,
    options: ['$1 : 8$', '$8 : 1$', '$1 : 4$', '$2 : 1$'],
    correct_index: 0,
    explanation:
      '$\\Delta L = \\dfrac{FL}{AY} = \\dfrac{4FL}{\\pi d^2 Y}$. Thus $\\dfrac{\\Delta L_A}{\\Delta L_B} = \\left(\\dfrac{L_A}{L_B}\\right)\\left(\\dfrac{d_B}{d_A}\\right)^2 = \\left(\\dfrac{1}{2}\\right)\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{8}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449025',
    chapter_id: '00000000-0000-4000-8001-000000110009',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Eight small spherical drops of mercury, each of radius $r$ and falling with **terminal velocity $v$**, coalesce in air to form a single large spherical drop. What is the **terminal velocity** of the combined drop?',
    image_url: null,
    options: ['$2v$', '$4v$', '$8v$', '$16v$'],
    correct_index: 1,
    explanation:
      'Volume conservation gives $R = 8^{1/3}r = 2r$. Since Stokes\' terminal velocity $v_t \\propto R^2$, the new terminal speed is $2^2 v = 4v$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449026',
    chapter_id: '00000000-0000-4000-8001-000000110010',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'According to **Wien\'s displacement law**, if the absolute temperature of a blackbody doubles from $T$ to $2T$, how do the **peak emission wavelength ($\\lambda_m$)** and **total radiated power ($E$)** change?',
    image_url: null,
    options: [
      '$\\lambda_m$ halves and total power becomes $16$ times',
      '$\\lambda_m$ doubles and total power becomes $4$ times',
      '$\\lambda_m$ halves and total power becomes $4$ times',
      'Both remain unchanged',
    ],
    correct_index: 0,
    explanation:
      'By Wien\'s law $\\lambda_m T = b$, doubling $T$ halves $\\lambda_m$. By Stefan–Boltzmann law $E = \\sigma A T^4$, doubling $T$ increases radiated power by $2^4 = 16$ times.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449027',
    chapter_id: '00000000-0000-4000-8001-000000110011',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A **Carnot heat engine** operates between a source at $500\\text{ K}$ and a sink at $300\\text{ K}$. If it absorbs $1000\\text{ J}$ of heat from the source per cycle, how much **work** does it perform per cycle?',
    image_url: null,
    options: ['$200\\text{ J}$', '$400\\text{ J}$', '$600\\text{ J}$', '$800\\text{ J}$'],
    correct_index: 1,
    explanation:
      'Efficiency $\\eta = 1 - \\dfrac{T_2}{T_1} = 1 - \\dfrac{300}{500} = 0.4$ ($40\\%$). Work output $W = \\eta Q_1 = 0.4 \\times 1000 = 400\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449028',
    chapter_id: '00000000-0000-4000-8001-000000110012',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'What is the ratio of **root mean square ($v_{\\text{rms}}$)** speeds of **$O_2$** molecules ($M = 32$) at $600\\text{ K}$ to **$H_2$** molecules ($M = 2$) at $300\\text{ K}$?',
    image_url: null,
    options: ['$1 : 2\\sqrt{2}$', '$1 : 4$', '$2 : 1$', '$1 : 8$'],
    correct_index: 0,
    explanation:
      '$v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} \\implies \\dfrac{v_{O_2}}{v_{H_2}} = \\sqrt{\\dfrac{T_{O_2}}{T_{H_2}} \\cdot \\dfrac{M_{H_2}}{M_{O_2}}} = \\sqrt{\\dfrac{600}{300} \\times \\dfrac{2}{32}} = \\sqrt{\\dfrac{1}{8}} = \\dfrac{1}{2\\sqrt{2}}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449029',
    chapter_id: '00000000-0000-4000-8001-000000110013',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'In **simple harmonic motion (SHM)** of amplitude $A$, at what displacement $x$ from the mean position are the **kinetic energy** and **potential energy** of the oscillator **equal**?',
    image_url: null,
    options: [
      '$x = \\pm \\dfrac{A}{2}$',
      '$x = \\pm \\dfrac{A}{\\sqrt{2}}$',
      '$x = \\pm \\dfrac{\\sqrt{3}A}{2}$',
      '$x = \\pm \\dfrac{A}{4}$',
    ],
    correct_index: 1,
    explanation:
      'Kinetic energy $K = \\dfrac{1}{2}k(A^2 - x^2)$ and potential energy $U = \\dfrac{1}{2}kx^2$. Setting $K = U$ gives $A^2 - x^2 = x^2 \\implies x = \\pm \\dfrac{A}{\\sqrt{2}}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449030',
    chapter_id: '00000000-0000-4000-8001-000000110013',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A simple pendulum has a time period $T_1 = 2\\text{ s}$ when suspended inside a stationary elevator. If the elevator accelerates **upward** at $a = \\dfrac{g}{3}$, what becomes the new time period $T_2$?',
    image_url: null,
    options: [
      '$\\sqrt{3}\\text{ s}$',
      '$\\dfrac{\\sqrt{3}}{2}\\text{ s}$',
      '$2\\sqrt{\\dfrac{3}{4}}\\text{ s}$ ($\\sqrt{3}\\text{ s}$)',
      '$4\\text{ s}$',
    ],
    correct_index: 0,
    explanation:
      'Inside an upward-accelerating lift, $g_{\\text{eff}} = g + \\dfrac{g}{3} = \\dfrac{4g}{3}$. Thus $T_2 = T_1\\sqrt{\\dfrac{g}{g_{\\text{eff}}}} = 2\\sqrt{\\dfrac{3}{4}} = \\sqrt{3}\\text{ s}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449031',
    chapter_id: '00000000-0000-4000-8001-000000110014',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Two tuning forks $A$ and $B$ sounded together produce **$4\\text{ beats per second}$**. Fork $A$ has frequency $256\\text{ Hz}$. When a little wax is loaded on prong $B$, the beat frequency increases to **$6\\text{ beats per second}$**. What is the original frequency of fork $B$?',
    image_url: null,
    options: ['$260\\text{ Hz}$', '$252\\text{ Hz}$', '$250\\text{ Hz}$', '$262\\text{ Hz}$'],
    correct_index: 1,
    explanation:
      'Initially $f_B = 256 \\pm 4 = 260\\text{ Hz}$ or $252\\text{ Hz}$. Loading wax lowers $f_B$; since $|256 - f_B|$ increases from $4$ to $6$, $f_B$ must originally be below $256\\text{ Hz}$, i.e., $252\\text{ Hz}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449032',
    chapter_id: '00000000-0000-4000-8001-000000120001',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A charge $q$ is placed at the **centre of one face** of a cube. Using Gauss\'s law, what is the **electric flux** passing through the entire closed cube (or through one closed surface enclosing it)? Wait — more precisely, if $q$ sits at the **centre of a cube** vs **at one corner**, what is the flux through **one face** when $q$ is at the centre of the cube?',
    image_url: null,
    options: [
      '$\\dfrac{q}{\\varepsilon_0}$',
      '$\\dfrac{q}{6\\varepsilon_0}$',
      '$\\dfrac{q}{8\\varepsilon_0}$',
      '$\\dfrac{q}{24\\varepsilon_0}$',
    ],
    correct_index: 1,
    explanation:
      'Total flux through all $6$ symmetric faces of the cube with $q$ at its centre is $\\dfrac{q}{\\varepsilon_0}$. By symmetry, flux through **one face** is $\\dfrac{q}{6\\varepsilon_0}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449033',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'An electric dipole of moment $\\vec{p}$ is rotated in a uniform electric field $\\vec{E}$ from **stable equilibrium ($\\theta = 0^\\circ$)** to **unstable equilibrium ($\\theta = 180^\\circ$)**. What is the **work done by the external agent**?',
    image_url: null,
    options: ['$0$', '$pE$', '$2pE$', '$-2pE$'],
    correct_index: 2,
    explanation:
      'Work done $W = \\Delta U = U(180^\\circ) - U(0^\\circ) = (-pE\\cos 180^\\circ) - (-pE\\cos 0^\\circ) = (+pE) - (-pE) = 2pE$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449034',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A uniform wire of resistance $R = 12\\ \\Omega$ is bent into the form of an **equilateral triangle**. What is the **effective resistance** between any two corners of the triangle?',
    image_url: null,
    options: ['$\\dfrac{8}{3}\\ \\Omega$', '$4\\ \\Omega$', '$6\\ \\Omega$', '$\\dfrac{4}{3}\\ \\Omega$'],
    correct_index: 0,
    explanation:
      'Each side has resistance $\\dfrac{12}{3} = 4\\ \\Omega$. Between any two corners, two sides in series ($4 + 4 = 8\\ \\Omega$) are in parallel with the third side ($4\\ \\Omega$): $R_{\\text{eq}} = \\dfrac{8 \\times 4}{8 + 4} = \\dfrac{8}{3}\\ \\Omega$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449035',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'A galvanometer of coil resistance $G = 50\\ \\Omega$ gives full-scale deflection for a current $I_g = 2\\text{ mA}$. What **shunt resistance $S$** should be connected in parallel to convert it into an **ammeter of range $0\\text{–}1\\text{ A}$**?',
    image_url: null,
    options: ['$\\approx 0.1\\ \\Omega$', '$\\approx 1.0\\ \\Omega$', '$\\approx 0.5\\ \\Omega$', '$\\approx 2.5\\ \\Omega$'],
    correct_index: 0,
    explanation:
      '$S = \\dfrac{I_g G}{I - I_g} = \\dfrac{(2 \\times 10^{-3}) \\times 50}{1 - 0.002} = \\dfrac{0.1}{0.998} \\approx 0.1\\ \\Omega$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449036',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Two long straight parallel wires separated by distance $d$ carry equal currents $I$ in the **same direction**. What is the nature and magnitude of **magnetic force per unit length** acting between them?',
    image_url: null,
    options: [
      'Repulsive, $\\dfrac{\\mu_0 I^2}{2\\pi d}$',
      'Attractive, $\\dfrac{\\mu_0 I^2}{2\\pi d}$',
      'Attractive, $\\dfrac{\\mu_0 I^2}{4\\pi d}$',
      'Zero force',
    ],
    correct_index: 1,
    explanation:
      'Parallel currents flowing in the **same direction attract** each other with force per unit length $f = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d} = \\dfrac{\\mu_0 I^2}{2\\pi d}$ (NCERT Class 12).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449037',
    chapter_id: '00000000-0000-4000-8001-000000120005',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Which type of magnetic material has a small, **temperature-independent negative magnetic susceptibility** ($-1 \\le \\chi < 0$) and tends to move from **stronger to weaker parts** of a non-uniform magnetic field?',
    image_url: null,
    options: ['Paramagnetic', 'Ferromagnetic', '**Diamagnetic**', 'Ferrimagnetic'],
    correct_index: 2,
    explanation:
      '**Diamagnetic materials** (e.g., bismuth, copper, water) have small negative $\\chi$ independent of temperature ($0 > \\chi \\ge -1$) and experience repulsion toward weaker field regions.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449038',
    chapter_id: '00000000-0000-4000-8001-000000120006',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'When the current in a coil of self-inductance $L = 4\\text{ H}$ decreases uniformly from $5\\text{ A}$ to $1\\text{ A}$ in $0.2\\text{ s}$, what is the **magnitude of self-induced EMF** in the coil?',
    image_url: null,
    options: ['$20\\text{ V}$', '$40\\text{ V}$', '$80\\text{ V}$', '$100\\text{ V}$'],
    correct_index: 2,
    explanation:
      'Induced EMF magnitude $|\\varepsilon| = L\\left|\\dfrac{\\Delta I}{\\Delta t}\\right| = 4 \\times \\dfrac{5 - 1}{0.2} = 4 \\times 20 = 80\\text{ V}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449039',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'In a series $LCR$ circuit with $L = 10\\text{ mH}$, $C = 1\\ \\mu\\text{F}$, and $R = 20\\ \\Omega$, what is the **resonant angular frequency ($\\omega_0$)** and the **quality factor ($Q$-factor)** at resonance?',
    image_url: null,
    options: [
      '$\\omega_0 = 10^4\\text{ rad s}^{-1}$; $Q = 5$',
      '$\\omega_0 = 10^5\\text{ rad s}^{-1}$; $Q = 10$',
      '$\\omega_0 = 10^4\\text{ rad s}^{-1}$; $Q = 20$',
      '$\\omega_0 = 5 \\times 10^3\\text{ rad s}^{-1}$; $Q = 5$',
    ],
    correct_index: 0,
    explanation:
      '$\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{10^{-2} \\times 10^{-6}}} = 10^4\\text{ rad s}^{-1}$. Quality factor $Q = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{1}{20}\\sqrt{\\dfrac{10^{-2}}{10^{-6}}} = \\dfrac{100}{20} = 5$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444449040',
    chapter_id: '00000000-0000-4000-8001-000000120009',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'An equilateral glass prism ($A = 60^\\circ$) produces a **minimum deviation** of $30^\\circ$ for a monochromatic ray. What is the **refractive index ($\\mu$)** of the prism material?',
    image_url: null,
    options: ['$\\sqrt{3}$', '$\\sqrt{2}$', '$1.5$', '$\\dfrac{\\sqrt{3}}{\\sqrt{2}}$'],
    correct_index: 1,
    explanation:
      '$\\mu = \\dfrac{\\sin\\left(\\dfrac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)} = \\dfrac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\dfrac{1/\\sqrt{2}}{1/2} = \\sqrt{2}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449041',
    chapter_id: '00000000-0000-4000-8001-000000120010',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'In **Young\'s double-slit experiment**, two coherent waves of equal intensity $I_0$ interfere. What is the **resultant intensity** at a point on the screen where the phase difference between the two waves is $\\dfrac{\\pi}{3}$?',
    image_url: null,
    options: ['$I_0$', '$2I_0$', '$3I_0$', '$4I_0$'],
    correct_index: 2,
    explanation:
      '$I = 4I_0\\cos^2\\left(\\dfrac{\\phi}{2}\\right) = 4I_0\\cos^2\\left(\\dfrac{\\pi}{6}\\right) = 4I_0\\left(\\dfrac{3}{4}\\right) = 3I_0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449042',
    chapter_id: '00000000-0000-4000-8001-000000120010',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Unpolarised light of intensity $I_0$ passes sequentially through two polaroids whose pass-axes are inclined at **$60^\\circ$** to each other. What is the **intensity of the light emerging from the second polaroid**?',
    image_url: null,
    options: ['$\\dfrac{I_0}{2}$', '$\\dfrac{I_0}{4}$', '$\\dfrac{I_0}{8}$', '$\\dfrac{3I_0}{8}$'],
    correct_index: 2,
    explanation:
      'After the first polaroid, $I_1 = \\dfrac{I_0}{2}$. By Malus\'s law, $I_2 = I_1\\cos^2 60^\\circ = \\dfrac{I_0}{2}\\left(\\dfrac{1}{4}\\right) = \\dfrac{I_0}{8}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449043',
    chapter_id: '00000000-0000-4000-8001-000000120011',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'Photons of energy $4.5\\text{ eV}$ are incident on a metallic surface of **work function $\\phi_0 = 2.0\\text{ eV}$**. What is the **stopping potential** needed to stop the most energetic photoelectrons?',
    image_url: null,
    options: ['$1.5\\text{ V}$', '$2.0\\text{ V}$', '$2.5\\text{ V}$', '$6.5\\text{ V}$'],
    correct_index: 2,
    explanation:
      'By Einstein\'s photoelectric equation, $eV_0 = h\\nu - \\phi_0 = 4.5 - 2.0 = 2.5\\text{ eV} \\implies V_0 = 2.5\\text{ V}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449044',
    chapter_id: '00000000-0000-4000-8001-000000120013',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'If the radius of the $^{27}_{13}\\text{Al}$ nucleus is $R_{\\text{Al}}$, what is the approximate radius of the $^{125}_{52}\\text{Te}$ nucleus according to the empirical nuclear radius formula $R = R_0 A^{1/3}$?',
    image_url: null,
    options: [
      '$\\dfrac{3}{5}R_{\\text{Al}}$',
      '$\\dfrac{5}{3}R_{\\text{Al}}$',
      '$\\dfrac{25}{9}R_{\\text{Al}}$',
      '$\\dfrac{125}{27}R_{\\text{Al}}$',
    ],
    correct_index: 1,
    explanation:
      '$\\dfrac{R_{\\text{Te}}}{R_{\\text{Al}}} = \\left(\\dfrac{125}{27}\\right)^{1/3} = \\dfrac{5}{3}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444449045',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2025,
    question_text:
      'In a $p$-$n$ junction diode under **reverse bias**, what happens to the **width of the depletion region** and the **effective barrier height**?',
    image_url: null,
    options: [
      'Both width and barrier height decrease',
      'Both width and barrier height **increase**',
      'Width increases while barrier height decreases',
      'Both remain constant regardless of bias voltage',
    ],
    correct_index: 1,
    explanation:
      'Under reverse bias, the applied voltage aids the built-in barrier field, pulling majority carriers away from the junction and thereby **increasing both depletion width and effective barrier height** (NCERT Class 12).',
    difficulty: 'easy',
  },
];
