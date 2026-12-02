import type { Question } from '../../types/database';

export const NEET_2019_PHYSICS_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444448001',
    chapter_id: '11111111-1111-4111-8111-111111110101',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'In an experiment, the **percentage of error** occurred in the measurement of physical quantities $A$, $B$, $C$ and $D$ are $1\\%$, $2\\%$, $3\\%$ and $4\\%$ respectively. Then the maximum percentage of error in the measurement of $X$, where $X = \\dfrac{A^2 B^{1/2}}{C^{1/3} D^3}$, will be:',
    image_url: null,
    options: [
      '$\\left(\\dfrac{3}{13}\\right)\\%$',
      '$16\\%$',
      '$-10\\%$',
      '$10\\%$',
    ],
    correct_index: 1,
    explanation:
      'Maximum fractional error adds every term: $\\dfrac{\\Delta X}{X}\\% = 2(1\\%) + \\dfrac{1}{2}(2\\%) + \\dfrac{1}{3}(3\\%) + 3(4\\%) = 2 + 1 + 1 + 12 = 16\\%$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448002',
    chapter_id: '00000000-0000-4000-8001-000000110003',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'The speed of a swimmer in still water is $20\\text{ m/s}$. The speed of river water is $10\\text{ m/s}$ and is flowing due east. If he is standing on the south bank and wishes to cross the river along the **shortest path**, the angle at which he should make his strokes w.r.t. north is given by:',
    image_url: null,
    options: [
      '$45^\\circ$ west',
      '$30^\\circ$ west',
      '$0^\\circ$',
      '$60^\\circ$ west',
    ],
    correct_index: 1,
    explanation:
      'To drift zero along east–west, $v_s\\sin\\theta = v_r \\implies 20\\sin\\theta = 10 \\implies \\sin\\theta = \\dfrac{1}{2} \\implies \\theta = 30^\\circ$ **west** of north.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448003',
    chapter_id: '00000000-0000-4000-8001-000000110005',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A force $F = 20 + 10y$ acts on a particle in the $y$-direction where $F$ is in newton and $y$ in meter. **Work done** by this force to move the particle from $y = 0$ to $y = 1\\text{ m}$ is:',
    image_url: null,
    options: ['$30\\text{ J}$', '$5\\text{ J}$', '$25\\text{ J}$', '$20\\text{ J}$'],
    correct_index: 2,
    explanation:
      '$W = \\int_0^1 (20 + 10y)\\,dy = \\left[20y + 5y^2\\right]_0^1 = 20(1) + 5(1)^2 = 25\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448004',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A disc of radius $2\\text{ m}$ and mass $100\\text{ kg}$ rolls on a horizontal floor without slipping. Its centre of mass has speed of $20\\text{ cm/s}$. How much **work is needed to stop it**?',
    image_url: null,
    options: ['$1\\text{ J}$', '$3\\text{ J}$', '$30\\text{ kJ}$', '$2\\text{ J}$'],
    correct_index: 1,
    explanation:
      'Total rolling kinetic energy of a disc ($I = \\frac{1}{2}mR^2$) is $K = \\frac{1}{2}mv^2\\left(1 + \\frac{1}{2}\\right) = \\frac{3}{4}mv^2 = \\frac{3}{4} \\times 100 \\times (0.2)^2 = 3\\text{ J}$. Work needed to stop it equals $3\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448005',
    chapter_id: '00000000-0000-4000-8001-000000110006',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A solid cylinder of mass $2\\text{ kg}$ and radius $4\\text{ cm}$ is rotating about its axis at the rate of $3\\text{ rpm}$. The **torque required to stop it** after $2\\pi$ revolutions is:',
    image_url: null,
    options: [
      '$2 \\times 10^{-6}\\text{ N m}$',
      '$2 \\times 10^{-3}\\text{ N m}$',
      '$12 \\times 10^{-4}\\text{ N m}$',
      '$2 \\times 10^6\\text{ N m}$',
    ],
    correct_index: 0,
    explanation:
      '$I = \\frac{1}{2}MR^2 = \\frac{1}{2}(2)(0.04)^2 = 1.6 \\times 10^{-3}\\text{ kg m}^2$, $\\omega_0 = \\frac{2\\pi \\times 3}{60} = \\frac{\\pi}{10}\\text{ rad/s}$, and $\\theta = 2\\pi(2\\pi) = 4\\pi^2\\text{ rad}$. By work–energy theorem, $\\tau\\theta = \\frac{1}{2}I\\omega_0^2 \\implies \\tau = \\frac{(1.6 \\times 10^{-3})(\\pi^2/100)}{2 \\times 4\\pi^2} = 2 \\times 10^{-6}\\text{ N m}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448006',
    chapter_id: '00000000-0000-4000-8001-000000110009',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A soap bubble, having radius of $1\\text{ mm}$, is blown from a detergent solution having a surface tension of $2.5 \\times 10^{-2}\\text{ N/m}$. The pressure inside the bubble equals at a point $Z_0$ below the free surface of water in a container. Taking $g = 10\\text{ m/s}^2$ and density of water $= 10^3\\text{ kg/m}^3$, the value of $Z_0$ is:',
    image_url: null,
    options: ['$100\\text{ cm}$', '$10\\text{ cm}$', '$1\\text{ cm}$', '$0.5\\text{ cm}$'],
    correct_index: 2,
    explanation:
      'Excess pressure inside a soap bubble $\\dfrac{4T}{R} = \\rho g Z_0 \\implies Z_0 = \\dfrac{4 \\times 2.5 \\times 10^{-2}}{10^{-3} \\times 10^3 \\times 10} = 0.01\\text{ m} = 1\\text{ cm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448007',
    chapter_id: '00000000-0000-4000-8001-000000110010',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A copper rod of $88\\text{ cm}$ and an aluminium rod of unknown length have their **difference in lengths independent of increase in temperature**. The length of the aluminium rod is ($\\alpha_{\\text{Cu}} = 1.7 \\times 10^{-5}\\text{ K}^{-1}$, $\\alpha_{\\text{Al}} = 2.2 \\times 10^{-5}\\text{ K}^{-1}$):',
    image_url: null,
    options: ['$6.8\\text{ cm}$', '$113.9\\text{ cm}$', '$88\\text{ cm}$', '$68\\text{ cm}$'],
    correct_index: 3,
    explanation:
      'For $\\Delta L_{\\text{Cu}} = \\Delta L_{\\text{Al}}$, $L_{\\text{Cu}}\\alpha_{\\text{Cu}} = L_{\\text{Al}}\\alpha_{\\text{Al}} \\implies L_{\\text{Al}} = \\dfrac{88 \\times 1.7}{2.2} = 68\\text{ cm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448008',
    chapter_id: '00000000-0000-4000-8001-000000110012',
    subject: 'physics',
    pyq_year: 2019,
    question_text: 'Increase in **temperature** of a gas filled in a container would lead to:',
    image_url: null,
    options: [
      'Increase in its mass',
      'Increase in its kinetic energy',
      'Decrease in its pressure',
      'Decrease in intermolecular distance',
    ],
    correct_index: 1,
    explanation:
      'Average translational kinetic energy of gas molecules is directly proportional to absolute temperature ($K_{\\text{avg}} = \\frac{3}{2}k_B T$); hence heating increases kinetic energy.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448009',
    chapter_id: '00000000-0000-4000-8001-000000120001',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'Two point charges $A$ and $B$, having charges $+Q$ and $-Q$ respectively, are placed at certain distance apart and force acting between them is $F$. If $25\\%$ charge of $A$ is transferred to $B$, then **force between the charges** becomes:',
    image_url: null,
    options: [
      '$\\dfrac{4F}{3}$',
      '$F$',
      '$\\dfrac{9F}{16}$',
      '$\\dfrac{16F}{9}$',
    ],
    correct_index: 2,
    explanation:
      'After transferring $0.25Q$, charges become $Q_A = +\\frac{3}{4}Q$ and $Q_B = -\\frac{3}{4}Q$. By Coulomb\'s law, $F\' = \\left(\\frac{3}{4}\\right)\\left(\\frac{3}{4}\\right)F = \\frac{9F}{16}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448010',
    chapter_id: '00000000-0000-4000-8001-000000120001',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A **hollow metal sphere** of radius $R$ is uniformly charged. The **electric field** due to the sphere at a distance $r$ from the centre:',
    image_url: null,
    options: [
      'Is zero as $r$ increases for $r < R$, and decreases as $r$ increases for $r > R$',
      'Is zero as $r$ increases for $r < R$, and increases as $r$ increases for $r > R$',
      'Decreases as $r$ increases for $r < R$ and for $r > R$',
      'Increases as $r$ increases for $r < R$ and for $r > R$',
    ],
    correct_index: 0,
    explanation:
      'By Gauss\'s law, enclosed charge inside $r < R$ is zero so $E = 0$, whereas outside ($r > R$) the charge acts as if concentrated at the centre, giving $E = \\dfrac{kQ}{r^2}$ (decreasing with $r$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448011',
    chapter_id: '00000000-0000-4000-8001-000000120008',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A parallel plate capacitor of capacitance $20\\,\\mu\\text{F}$ is being charged by a voltage source whose potential is changing at the rate of $3\\text{ V/s}$. The **conduction current** through the connecting wires and the **displacement current** through the plates of the capacitor would be, respectively:',
    image_url: null,
    options: [
      'Zero, $60\\,\\mu\\text{A}$',
      '$60\\,\\mu\\text{A}$, $60\\,\\mu\\text{A}$',
      '$60\\,\\mu\\text{A}$, zero',
      'Zero, zero',
    ],
    correct_index: 1,
    explanation:
      'Conduction current equals displacement current: $I_c = I_d = C\\dfrac{dV}{dt} = (20 \\times 10^{-6})(3) = 60 \\times 10^{-6}\\text{ A} = 60\\,\\mu\\text{A}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448012',
    chapter_id: '00000000-0000-4000-8001-000000120003',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'Six similar bulbs (each of resistance $R$) are arranged into two sections $A$ and $B$ connected in series across a DC source of EMF $E$ and zero internal resistance. Section $A$ has $3$ bulbs in parallel and section $B$ also has $3$ bulbs in parallel. What is the **ratio of power consumption** by the circuit when (i) all six bulbs are glowing to (ii) when $2$ bulbs from section $A$ and $1$ bulb from section $B$ are glowing?',
    image_url: null,
    options: ['$4 : 9$', '$9 : 4$', '$1 : 2$', '$2 : 1$'],
    correct_index: 1,
    explanation:
      'Case (i): $R_1 = \\frac{R}{3} + \\frac{R}{3} = \\frac{2R}{3} \\implies P_1 = \\frac{3E^2}{2R}$. Case (ii): $R_2 = \\frac{R}{2} + R = \\frac{3R}{2} \\implies P_2 = \\frac{2E^2}{3R}$. Hence $P_1 : P_2 = \\frac{3}{2} : \\frac{2}{3} = 9 : 4$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448013',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A cylindrical conductor of radius $R$ carries a uniform constant current across its cross-section. How does the magnitude of the **magnetic field ($B$)** vary with perpendicular distance ($d$) from the axis of the conductor?',
    image_url: null,
    options: [
      'Constant inside ($d < R$) and decreases linearly outside ($d > R$)',
      'Increases linearly with $d$ for $d < R$ and decreases inversely as $1/d$ for $d > R$',
      'Zero for $d < R$ and decreases as $1/d^2$ for $d > R$',
      'Decreases inversely as $1/d$ inside ($d < R$) and remains constant outside ($d > R$)',
    ],
    correct_index: 1,
    explanation:
      'By Ampere\'s circuital law, $B = \\dfrac{\\mu_0 I d}{2\\pi R^2} \\propto d$ inside ($d < R$) and $B = \\dfrac{\\mu_0 I}{2\\pi d} \\propto \\dfrac{1}{d}$ outside ($d > R$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448014',
    chapter_id: '00000000-0000-4000-8001-000000120004',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'Ionised hydrogen atoms ($H^+$) and $\\alpha$-particles ($He^{2+}$) with the **same momenta** enter perpendicular to a constant magnetic field $B$. The **ratio of their radii of paths** $r_{\\text{H}} : r_\\alpha$ will be:',
    image_url: null,
    options: ['$1 : 4$', '$2 : 1$', '$1 : 2$', '$4 : 1$'],
    correct_index: 1,
    explanation:
      'Radius $r = \\dfrac{mv}{qB} = \\dfrac{p}{qB}$. For identical $p$ and $B$, $r \\propto \\dfrac{1}{q}$, so $\\dfrac{r_{\\text{H}}}{r_\\alpha} = \\dfrac{q_\\alpha}{q_{\\text{H}}} = \\dfrac{2e}{e} = 2 : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448015',
    chapter_id: '00000000-0000-4000-8001-000000120009',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'In total internal reflection, when the **angle of incidence is equal to the critical angle** for the pair of media in contact, what will be the **angle of refraction**?',
    image_url: null,
    options: [
      '$90^\\circ$',
      '$180^\\circ$',
      '$0^\\circ$',
      'Equal to angle of incidence',
    ],
    correct_index: 0,
    explanation:
      'Critical angle $i_c$ is the angle of incidence in the denser medium for which the refracted ray grazes the interface ($r = 90^\\circ$) in the rarer medium.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448016',
    chapter_id: '00000000-0000-4000-8001-000000120009',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'Two similar thin equiconvex lenses, of focal length $f$ each, are kept coaxially in contact with each other such that the focal length of the combination is $F_1$. When the space between the two lenses is filled with glycerin (which has the same refractive index $\\mu = 1.5$ as that of glass), the equivalent focal length is $F_2$. The **ratio $F_1 : F_2$** will be:',
    image_url: null,
    options: ['$2 : 1$', '$1 : 2$', '$2 : 3$', '$3 : 4$'],
    correct_index: 1,
    explanation:
      'Initially $\\frac{1}{F_1} = \\frac{1}{f} + \\frac{1}{f} = \\frac{2}{f} \\implies F_1 = \\frac{f}{2}$. Glycerin ($\\mu = 1.5$) forms a symmetric biconcave lens of focal length $f_g = -f$ between them, giving $\\frac{1}{F_2} = \\frac{1}{f} - \\frac{1}{f} + \\frac{1}{f} = \\frac{1}{f} \\implies F_2 = f$. Thus $F_1 : F_2 = 1 : 2$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448017',
    chapter_id: '00000000-0000-4000-8001-000000120009',
    subject: 'physics',
    pyq_year: 2019,
    question_text: 'Pick the **wrong** statement in the context of a **rainbow**:',
    image_url: null,
    options: [
      'When light rays undergo two internal reflections in a water drop, a secondary rainbow is formed',
      'The order of colours is reversed in the secondary rainbow',
      'An observer can see a rainbow when their front is towards the Sun',
      'Rainbow is a combined effect of dispersion, refraction and internal reflection of sunlight',
    ],
    correct_index: 2,
    explanation:
      'A rainbow is visible only when sunlight falls from **behind the observer** (back towards the Sun), never when facing the Sun.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448018',
    chapter_id: '00000000-0000-4000-8001-000000120011',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'An electron is accelerated through a potential difference of $10{,}000\\text{ V}$. Its **de Broglie wavelength** is nearly ($m_e = 9 \\times 10^{-31}\\text{ kg}$):',
    image_url: null,
    options: [
      '$12.2 \\times 10^{-13}\\text{ m}$',
      '$12.2 \\times 10^{-12}\\text{ m}$',
      '$12.2 \\times 10^{-14}\\text{ m}$',
      '$12.2\\text{ nm}$',
    ],
    correct_index: 1,
    explanation:
      '$\\lambda = \\dfrac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\dfrac{12.27}{\\sqrt{10000}}\\text{ \\AA} = 0.1227\\text{ \\AA} = 1.227 \\times 10^{-11}\\text{ m} = 12.27 \\times 10^{-12}\\text{ m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448019',
    chapter_id: '00000000-0000-4000-8001-000000120012',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'The **total energy** of an electron in an atom in an orbit is $-3.4\\text{ eV}$. Its **kinetic** and **potential energies** are, respectively:',
    image_url: null,
    options: [
      '$-3.4\\text{ eV},\\ -3.4\\text{ eV}$',
      '$-3.4\\text{ eV},\\ -6.8\\text{ eV}$',
      '$3.4\\text{ eV},\\ -6.8\\text{ eV}$',
      '$3.4\\text{ eV},\\ 3.4\\text{ eV}$',
    ],
    correct_index: 2,
    explanation:
      'In a Bohr orbit, $K = -E = +3.4\\text{ eV}$ and $U = 2E = -6.8\\text{ eV}$ (satisfying $E = K + U = 3.4 - 6.8 = -3.4\\text{ eV}$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448020',
    chapter_id: '00000000-0000-4000-8001-000000120013',
    subject: 'physics',
    pyq_year: 2019,
    question_text: 'An **$\\alpha$-particle** consists of:',
    image_url: null,
    options: [
      '$2$ protons and $2$ neutrons only',
      '$2$ electrons, $2$ protons and $2$ neutrons',
      '$2$ electrons and $4$ protons only',
      '$2$ protons only',
    ],
    correct_index: 0,
    explanation:
      'An $\\alpha$-particle is the doubly ionised helium nucleus $^4_2\\text{He}^{2+}$, containing **$2$ protons and $2$ neutrons** with zero orbital electrons.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448021',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2019,
    question_text: 'For a **$p$-type semiconductor**, which of the following statements is **true**?',
    image_url: null,
    options: [
      'Electrons are the majority carriers and trivalent atoms are the dopants',
      'Holes are the majority carriers and trivalent atoms are the dopants',
      'Holes are the majority carriers and pentavalent atoms are the dopants',
      'Electrons are the majority carriers and pentavalent atoms are the dopants',
    ],
    correct_index: 1,
    explanation:
      'Doping pure $Si$ or $Ge$ with a **trivalent (Group 13)** acceptor impurity ($B, Al, In$) creates a $p$-type semiconductor in which **holes** are majority charge carriers.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448022',
    chapter_id: '00000000-0000-4000-8001-000000110002',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A car covers the first half of the total distance between two places at $40\\text{ km h}^{-1}$ and the second half at $60\\text{ km h}^{-1}$. What is the **average speed** of the car for the entire journey?',
    image_url: null,
    options: [
      '$50\\text{ km h}^{-1}$',
      '$48\\text{ km h}^{-1}$',
      '$52\\text{ km h}^{-1}$',
      '$45\\text{ km h}^{-1}$',
    ],
    correct_index: 1,
    explanation:
      'For equal distances at speeds $v_1$ and $v_2$, average speed $= \\dfrac{2v_1 v_2}{v_1 + v_2} = \\dfrac{2 \\times 40 \\times 60}{40 + 60} = 48\\text{ km h}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448023',
    chapter_id: '00000000-0000-4000-8001-000000110003',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A projectile is fired at angle $\\theta = 45^\\circ$ with initial speed $u$. What is the ratio of its **horizontal range ($R$)** to **maximum vertical height ($H$)**?',
    image_url: null,
    options: ['$2 : 1$', '$4 : 1$', '$1 : 4$', '$1 : 2$'],
    correct_index: 1,
    explanation:
      'For a projectile, $\\dfrac{H}{R} = \\dfrac{\\tan\\theta}{4}$. At $\\theta = 45^\\circ$, $\\tan 45^\\circ = 1$, so $R = 4H \\implies R : H = 4 : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448024',
    chapter_id: '00000000-0000-4000-8001-000000110004',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'What is the **maximum safe speed** for a car negotiating a **level circular road** of radius $R = 90\\text{ m}$ if the coefficient of static friction between the tyres and the road is $\\mu_s = 0.4$? (Take $g = 10\\text{ m s}^{-2}$)',
    image_url: null,
    options: [
      '$12\\text{ m s}^{-1}$',
      '$19\\text{ m s}^{-1}$',
      '$6\\text{ m s}^{-1}$',
      '$36\\text{ m s}^{-1}$',
    ],
    correct_index: 1,
    explanation:
      'On a flat circular turn, centripetal force comes from static friction: $v_{\\max} = \\sqrt{\\mu_s R g} = \\sqrt{0.4 \\times 90 \\times 10} = \\sqrt{360} \\approx 18.97\\text{ m s}^{-1} \\approx 19\\text{ m s}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448025',
    chapter_id: '00000000-0000-4000-8001-000000110007',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'According to **Kepler\'s third law (Law of Periods)**, if a planet\'s average orbital radius is increased to $4$ times that of Earth ($R_p = 4R_E$), what will be its orbital time period around the Sun?',
    image_url: null,
    options: ['$2\\text{ years}$', '$4\\text{ years}$', '$8\\text{ years}$', '$16\\text{ years}$'],
    correct_index: 2,
    explanation:
      'By Kepler\'s third law, $T^2 \\propto R^3 \\implies T_p = T_E\\left(\\dfrac{R_p}{R_E}\\right)^{3/2} = 1 \\times 4^{3/2} = 8\\text{ years}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448026',
    chapter_id: '00000000-0000-4000-8001-000000110008',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'What is the ratio of **Young\'s modulus** ($Y$) to **Bulk modulus** ($B$) for a Poisson ratio $\\sigma$ if you consider the **elastic potential energy per unit volume** ($u$) of a stretched wire under stress $S$ and strain $\\epsilon$?',
    image_url: null,
    options: [
      '$u = S\\epsilon$',
      '$u = \\dfrac{1}{2} S\\epsilon = \\dfrac{S^2}{2Y}$',
      '$u = \\dfrac{S^2}{Y}$',
      '$u = 2Y\\epsilon^2$',
    ],
    correct_index: 1,
    explanation:
      'According to NCERT Class 11 Mechanical Properties of Solids, elastic potential energy density stored in a stretched wire is $u = \\dfrac{1}{2} \\times \\text{stress} \\times \\text{strain} = \\dfrac{1}{2}Y\\epsilon^2 = \\dfrac{S^2}{2Y}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448027',
    chapter_id: '00000000-0000-4000-8001-000000110011',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'During an **isothermal expansion** of $n$ moles of an ideal gas at constant temperature $T$ from volume $V_1$ to $V_2$, what is the **change in internal energy ($\\Delta U$)** and **work done ($W$)**?',
    image_url: null,
    options: [
      '$\\Delta U = nC_V T$; $W = 0$',
      '$\\Delta U = 0$; $W = nRT \\ln\\left(\\dfrac{V_2}{V_1}\\right)$',
      '$\\Delta U = nRT$; $W = P\\Delta V$',
      '$\\Delta U = Q$; $W = 0$',
    ],
    correct_index: 1,
    explanation:
      'For an ideal gas, internal energy depends solely on temperature ($\\Delta U = 0$ in an isothermal process), so from the First Law $Q = W = nRT \\ln(V_2/V_1)$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448028',
    chapter_id: '00000000-0000-4000-8001-000000110014',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'What is the ratio of the **fundamental frequency** of an **open organ pipe** (open at both ends) to that of a **closed organ pipe** (closed at one end) of the exact same length $L$?',
    image_url: null,
    options: ['$1 : 2$', '$2 : 1$', '$1 : 1$', '$4 : 1$'],
    correct_index: 1,
    explanation:
      'Fundamental frequency of an open pipe is $f_{\\text{open}} = \\dfrac{v}{2L}$, while for a closed pipe $f_{\\text{closed}} = \\dfrac{v}{4L}$. Thus $f_{\\text{open}} : f_{\\text{closed}} = 2 : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448029',
    chapter_id: '11111111-1111-4111-8111-111111110102',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'An **equipotential surface** is always:',
    image_url: null,
    options: [
      'Parallel to the electric field lines at every point',
      'Perpendicular to the electric field lines at every point',
      'At $45^\\circ$ to the electric field lines',
      'Always planar regardless of charge distribution',
    ],
    correct_index: 1,
    explanation:
      'Since $dV = -\\vec{E}\\cdot d\\vec{r} = 0$ for any displacement $d\\vec{r}$ along an equipotential surface, the electric field vector $\\vec{E}$ must be normal (**perpendicular**) to the equipotential surface everywhere.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448030',
    chapter_id: '00000000-0000-4000-8001-000000120006',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'Two concentric circular coils of radii $r$ and $R$ ($r \\ll R$) are placed coaxially with centres coinciding. What is their **mutual inductance ($M$)**?',
    image_url: null,
    options: [
      '$M = \\dfrac{\\mu_0 \\pi r^2}{2R}$',
      '$M = \\dfrac{\\mu_0 \\pi R^2}{2r}$',
      '$M = \\dfrac{\\mu_0 r}{2R^2}$',
      '$M = \\dfrac{\\mu_0 \\pi r}{R}$',
    ],
    correct_index: 0,
    explanation:
      'Field at the centre of the larger coil is $B = \\dfrac{\\mu_0 I}{2R}$. Flux linked with the small inner coil ($r \\ll R$) is $\\Phi = B(\\pi r^2) = \\dfrac{\\mu_0 \\pi r^2}{2R}I$, giving $M = \\dfrac{\\mu_0 \\pi r^2}{2R}$ (NCERT Class 12 Example 6.8).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448031',
    chapter_id: '00000000-0000-4000-8001-000000120007',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'What is the **average power** dissipated over a complete AC cycle in an **ideal pure inductor** or **ideal pure capacitor** connected across an AC supply?',
    image_url: null,
    options: [
      '$V_{\\text{rms}} I_{\\text{rms}}$',
      '$\\dfrac{1}{2}V_0 I_0$',
      'Zero (wattless current)',
      '$I_{\\text{rms}}^2 X_L$',
    ],
    correct_index: 2,
    explanation:
      'For a pure inductor or capacitor, the phase angle between voltage and current is $\\phi = \\pm \\dfrac{\\pi}{2}$. Average power $P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\dfrac{\\pi}{2} = 0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448032',
    chapter_id: '00000000-0000-4000-8001-000000120014',
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'In a **full-wave rectifier** circuit operated from a $50\\text{ Hz}$ AC mains supply, what is the **fundamental ripple frequency** of the pulsating DC output?',
    image_url: null,
    options: ['$25\\text{ Hz}$', '$50\\text{ Hz}$', '$100\\text{ Hz}$', '$200\\text{ Hz}$'],
    correct_index: 2,
    explanation:
      'A full-wave rectifier converts both positive and negative half-cycles into unidirectional pulses, doubling the ripple frequency relative to the input mains frequency: $f_{\\text{out}} = 2 \\times 50 = 100\\text{ Hz}$.',
    difficulty: 'easy',
  },
];
