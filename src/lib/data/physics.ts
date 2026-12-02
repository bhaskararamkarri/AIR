import type { Mindmap, Question, Synopsis } from '../../types/database';
import { STARTER_CHAPTER_IDS } from './chapters';
import {
  PHYSICS_11_PART1_MINDMAPS,
  PHYSICS_11_PART1_QUESTIONS,
  PHYSICS_11_PART1_SYNOPSES,
} from './physicsClass11Part1';
import {
  PHYSICS_11_PART2_MINDMAPS,
  PHYSICS_11_PART2_QUESTIONS,
  PHYSICS_11_PART2_SYNOPSES,
} from './physicsClass11Part2';
import {
  PHYSICS_11_PART3_MINDMAPS,
  PHYSICS_11_PART3_QUESTIONS,
  PHYSICS_11_PART3_SYNOPSES,
} from './physicsClass11Part3';
import {
  PHYSICS_12_PART1_MINDMAPS,
  PHYSICS_12_PART1_QUESTIONS,
  PHYSICS_12_PART1_SYNOPSES,
} from './physicsClass12Part1';
import { NEET_2024_PHYSICS_QUESTIONS } from './neet2024Physics';
import { NEET_2023_PHYSICS_QUESTIONS } from './neet2023Physics';
import { NEET_2022_PHYSICS_QUESTIONS } from './neet2022Physics';
import { NEET_2021_PHYSICS_QUESTIONS } from './neet2021Physics';
import { NEET_2020_PHYSICS_QUESTIONS } from './neet2020Physics';
import { NEET_2019_PHYSICS_QUESTIONS } from './neet2019Physics';
import { NEET_2025_PHYSICS_QUESTIONS } from './neet2025Physics';
import {
  PHYSICS_12_PART2_MINDMAPS,
  PHYSICS_12_PART2_QUESTIONS,
  PHYSICS_12_PART2_SYNOPSES,
} from './physicsClass12Part2';
import {
  PHYSICS_12_PART3_MINDMAPS,
  PHYSICS_12_PART3_QUESTIONS,
  PHYSICS_12_PART3_SYNOPSES,
} from './physicsClass12Part3';

const CORE_PHYSICS_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220101',
    chapter_id: STARTER_CHAPTER_IDS.phyUnits,
    markdown_content: `# Units and Measurements

## 1. SI Base & Supplementary Quantities
Seven base quantities define the SI system: Length ($m$), Mass ($kg$), Time ($s$), Electric Current ($A$), Thermodynamic Temperature ($K$), Amount of Substance ($mol$), and Luminous Intensity ($cd$).
- **Plane Angle ($d\\theta = ds/r$):** Radian ($rad$) — dimensionless ($[M^0L^0T^0]$).
- **Solid Angle ($d\\Omega = dA/r^2$):** Steradian ($sr$) — dimensionless ($[M^0L^0T^0]$).

---

## 2. Significant Figures & Rounding Rules
- All non-zero digits and zeros **between** non-zero digits are significant.
- Trailing zeros **without** a decimal point are **not** significant ($1200 \\rightarrow 2$ SF), whereas trailing zeros **with** a decimal point **are** significant ($1.200 \\rightarrow 4$ SF).
- **Addition/Subtraction:** Round result to the **least number of decimal places**.
- **Multiplication/Division:** Round result to the **least number of significant figures**.

---

## 3. High-Yield Dimensional Formulae

| Physical Quantity | Relation | Dimensional Formula |
|---|---|---|
| **Planck's Constant ($h$)** | $E / \\nu$ | $[ML^2T^{-1}]$ (same as Angular Momentum) |
| **Gravitational Constant ($G$)** | $Fr^2 / (m_1m_2)$ | $[M^{-1}L^3T^{-2}]$ |
| **Coefficient of Viscosity ($\\eta$)** | $F / (A\\,dv/dx)$ | $[ML^{-1}T^{-1}]$ |
| **Permittivity of Free Space ($\\varepsilon_0$)** | $q_1q_2 / (4\\pi F r^2)$ | $[M^{-1}L^{-3}T^4A^2]$ |
| **Surface Tension ($T$)** | $F / l$ | $[ML^0T^{-2}]$ (same as Spring Constant $k$) |

---

## 4. Vernier Callipers & Screw Gauge
- **Vernier Callipers:** $\\text{Least Count (LC)} = 1\\,\\text{MSD} - 1\\,\\text{VSD}$.
- **Screw Gauge:** $\\text{LC} = \\dfrac{\\text{Pitch}}{\\text{Total Divisions on Circular Scale}}$.
- **True Reading:** $\\text{Observed Reading} - (\\pm \\text{Zero Error})$.
`,
    trap_lines: [
      'Angle and solid angle have SI units (radian, steradian) even though they are dimensionless.',
      'Power-of-10 exponents (e.g., 10^5) do NOT contribute to significant figures.',
      'In addition/subtraction, preserve the least DECIMAL PLACES—not the least significant figures.',
      'Zero error is ALWAYS subtracted algebraically: positive zero error is subtracted, negative zero error gets added.',
      'Dimensional consistency is a necessary condition for equation correctness, NOT a sufficient condition (dimensionless constants cannot be found).',
      'Torque and Work/Energy share the same dimension [ML^2T^-2] though one is axial vector and one is scalar.',
      'Pressure, Stress, Young modulus, and Energy Density all share identical dimensions [ML^-1T^-2].',
      'Arguments of sin, cos, log, and exp functions MUST always be dimensionless.',
      '1 astronomical unit (AU) ≈ 1.496 × 10^11 m; 1 light year ≈ 9.46 × 10^15 m; 1 parsec ≈ 3.08 × 10^16 m (1 parsec > 1 ly > 1 AU).',
      'Percentage error in Z = A^p B^q / C^r adds positively: ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C).',
    ],
    revision_capsule: [
      'Planck constant h ≡ Angular momentum L = [ML^2T^-1].',
      'RC, L/R, and √(LC) all have dimensions of Time [T].',
      '1/√(μ0 ε0) equals speed of light c = [LT^-1].',
      'Relative error adds even for division operations.',
      '1 parsec = 3.26 light years.',
      'Surface tension ≡ Spring constant = [MT^-2].',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220102',
    chapter_id: STARTER_CHAPTER_IDS.phyElectrostatics,
    markdown_content: `# Electrostatic Potential and Capacitance

## 1. Electric Potential ($V$) & Potential Energy ($U$)
- **Point Charge Potential:** $V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r}$ (scalar; algebraic sum applies).
- **Electric Dipole Potential:** $V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}$ ($V = 0$ everywhere on the **equatorial plane**).
- **Field–Potential Relation:** $\\vec{E} = -\\nabla V$ ($E_x = -\\partial V/\\partial x$). Field points toward decreasing potential.
- **Equipotential Surfaces:** Work done moving charge along an equipotential surface is **zero**; $\\vec{E}$ is always $\\perp$ to the surface.

---

## 2. Capacitors & Dielectrics

| Configuration | Formula | Notes |
|---|---|---|
| **Parallel Plate (Vacuum)** | $C_0 = \\dfrac{\\varepsilon_0 A}{d}$ | Independent of charge $Q$ and potential $V$ |
| **With Dielectric ($K$, full)** | $C = K C_0$ | Electric field inside drops to $E_0 / K$ |
| **Partial Dielectric Slab ($t$)** | $C = \\dfrac{\\varepsilon_0 A}{d - t + t/K}$ | For metal slab ($K \\to \\infty$): $C = \\dfrac{\\varepsilon_0 A}{d - t}$ |
| **Series Combination** | $\\dfrac{1}{C_{\\text{eq}}} = \\sum \\dfrac{1}{C_i}$ | Same charge $Q$ on each capacitor |
| **Parallel Combination** | $C_{\\text{eq}} = \\sum C_i$ | Same potential $V$ across each capacitor |

---

## 3. Energy Stored & Battery Connections
- **Energy Stored:** $U = \\dfrac{1}{2}CV^2 = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}QV$.
- **Energy Density (in field $E$):** $u = \\dfrac{1}{2}\\varepsilon_0 E^2$ (vacuum) or $\\dfrac{1}{2}K\\varepsilon_0 E^2$.
- **Dielectric Inserted (Battery Connected, $V$ const):** $Q$ increases $K\\times$, $C$ increases $K\\times$, $U$ increases $K\\times$, $E$ unchanged.
- **Dielectric Inserted (Battery Disconnected, $Q$ const):** $V$ drops $1/K$, $E$ drops $1/K$, $U$ drops $1/K$!
`,
    trap_lines: [
      'On the equatorial line of an electric dipole, V = 0, but electric field E is NOT zero.',
      'Inside a charged spherical conductor, electric field E = 0, while potential V is constant and equals surface potential (kQ/R).',
      'Inserting a dielectric with battery DISCONNECTED decreases stored energy U to U0/K (work done by field pulls the slab in).',
      'Inserting a dielectric with battery CONNECTED increases stored energy U to K·U0.',
      'Two capacitors connected in series have the SAME charge, NOT the same potential difference.',
      'When two charged capacitors share charge, total charge is conserved, but total electrostatic energy DECREASES (lost as heat/spark).',
      'Equipotential surfaces are closer together where electric field E is stronger (E = -dV/dr).',
      'Work done by electrostatic field around any closed path is zero (conservative force).',
      'Potential energy of a dipole in uniform field: U = -p·E = -pE cosθ (stable equilibrium at θ = 0°, unstable at θ = 180°).',
      'Dielectric strength is the maximum electric field a medium can withstand without breakdown (air ≈ 3 × 10^6 V/m).',
    ],
    revision_capsule: [
      'Equatorial dipole: V = 0, E ≠ 0.',
      'Hollow/solid conductor interior: E = 0, V = kQ/R.',
      'Battery disconnected -> Q constant -> inserting K makes V, E, U all divide by K.',
      'Battery connected -> V constant -> inserting K makes Q, C, U all multiply by K.',
      'Energy density in electric field: u = (1/2) ε0 E^2.',
      'Heat lost on sharing charges: ΔH = [C1 C2 / 2(C1 + C2)] (V1 - V2)^2.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_PHYSICS_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330101',
    chapter_id: STARTER_CHAPTER_IDS.phyUnits,
    title: 'Measurement, Errors & Dimensional Analysis',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Physical Quantity = n × u"] --> B["SI System: 7 Base + 2 Supplementary (rad, sr)"]
  A --> C["Dimensional Analysis"]
  C --> C1["Check Homogeneity of Equations"]
  C --> C2["Derive Relations (fails for dimensionless constants)"]
  A --> D["Errors & Significant Figures"]
  D --> D1["Add/Sub: ΔZ = ΔA + ΔB (Least Decimal Places)"]
  D --> D2["Mul/Div: ΔZ/Z = p(ΔA/A) + q(ΔB/B) (Least Sig Figs)"]
  D --> D3["Instruments: Vernier & Screw Gauge LC"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330102',
    chapter_id: STARTER_CHAPTER_IDS.phyElectrostatics,
    title: 'Electrostatic Potential & Dielectric Rules',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Electrostatic Potential V = W / q0"] --> B["Point Charge: kq/r | Dipole: kp cosθ / r²"]
  A --> C["Equipotential Surfaces: E ⊥ Surface, W = 0"]
  A --> D["Parallel Plate Capacitor C = ε0 A / d"]
  D --> E["Dielectric Inserted (K)"]
  E --> F["Battery Connected (V const): Q↑ K×, U↑ K×, E same"]
  E --> G["Battery Disconnected (Q const): V↓ 1/K, U↓ 1/K, E↓ 1/K"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_PHYSICS_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444440101',
    chapter_id: STARTER_CHAPTER_IDS.phyUnits,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'In a vernier callipers, $(N+1)$ divisions of vernier scale coincide with $N$ divisions of main scale. If $1\\text{ MSD} = 0.1\\text{ cm}$, what is the least count of the instrument?',
    image_url: null,
    options: [
      '$\\dfrac{0.1}{N+1}\\text{ cm}$',
      '$\\dfrac{0.1}{N}\\text{ cm}$',
      '$0.1(N+1)\\text{ cm}$',
      '$\\dfrac{1}{N+1}\\text{ cm}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 1: Since $(N+1)\\,\\text{VSD} = N\\,\\text{MSD}$, we get $1\\,\\text{VSD} = \\frac{N}{N+1}\\,\\text{MSD}$. Therefore $\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD} = \\frac{1}{N+1}\\,\\text{MSD} = \\frac{0.1}{N+1}\\text{ cm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440102',
    chapter_id: STARTER_CHAPTER_IDS.phyUnits,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The errors in the measurement which arise due to unpredictable fluctuations in temperature and voltage supply are classified as:',
    image_url: null,
    options: [
      'Random errors',
      'Instrumental errors',
      'Personal errors',
      'Least count errors',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 1: Random errors occur irregularly with respect to sign and size due to unpredictable fluctuations in experimental conditions like temperature, voltage supply, and mechanical vibrations.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440103',
    chapter_id: STARTER_CHAPTER_IDS.phyUnits,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Plane angle and solid angle have:',
    image_url: null,
    options: [
      'Units but no dimensions',
      'Dimensions but no units',
      'No units and no dimensions',
      'Both units and dimensions',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 1: Plane angle ($radian$) and solid angle ($steradian$) are ratios of lengths or areas ($ds/r$ and $dA/r^2$), so they have SI units but are dimensionless ($[M^0L^0T^0]$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440104',
    chapter_id: STARTER_CHAPTER_IDS.phyUnits,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'If force $[F]$, acceleration $[A]$, and time $[T]$ are chosen as the fundamental physical quantities, find the dimensions of energy.',
    image_url: null,
    options: [
      '$[F][A][T]^2$',
      '$[F][A][T]^{-1}$',
      '$[F][A]^{-1}[T]$',
      '$[F][A]^2[T]$',
    ],
    correct_index: 0,
    explanation:
      'Energy = Force × Displacement. Displacement $s \\propto a t^2$, so $[E] = [F][A][T]^2$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440105',
    chapter_id: STARTER_CHAPTER_IDS.phyUnits,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Taking into account the significant figures, what is the value of $9.99\\text{ m} - 0.0099\\text{ m}$?',
    image_url: null,
    options: [
      '$9.98\\text{ m}$',
      '$9.9801\\text{ m}$',
      '$9.980\\text{ m}$',
      '$9.9\\text{ m}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 1: $9.99 - 0.0099 = 9.9801$. In subtraction, retain the least number of decimal places ($9.99$ has 2 decimal places), rounding to $9.98\\text{ m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440106',
    chapter_id: STARTER_CHAPTER_IDS.phyElectrostatics,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A parallel plate capacitor with air between the plates has capacitance $C$. When a dielectric slab of dielectric constant $K$ completely fills the space between the plates while the battery remains **disconnected**, the stored electrostatic energy changes by a factor of:',
    image_url: null,
    options: [
      '$1/K$',
      '$K$',
      '$K^2$',
      'Remains unchanged',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 2: With the battery disconnected, charge $Q$ remains constant. Since $U = Q^2/(2C)$ and $C = KC_0$, the stored energy becomes $U = U_0 / K$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440107',
    chapter_id: STARTER_CHAPTER_IDS.phyElectrostatics,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Two hollow conducting spheres of radii $R_1$ and $R_2$ ($R_1 \\gg R_2$) have equal charges. The potential would be:',
    image_url: null,
    options: [
      'More on smaller sphere',
      'More on bigger sphere',
      'Equal on both spheres',
      'Dependent on the material property of the sphere',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 2: Potential of a charged conducting sphere is $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R}$. For equal charge $Q$, $V \\propto 1/R$, so the smaller sphere ($R_2$) has higher potential.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440108',
    chapter_id: STARTER_CHAPTER_IDS.phyElectrostatics,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The angle between the electric lines of force and the equipotential surface is:',
    image_url: null,
    options: [
      '$90^\\circ$',
      '$0^\\circ$',
      '$45^\\circ$',
      '$180^\\circ$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 2: Since no work is done in moving a test charge on an equipotential surface ($dW = \\vec{E}\\cdot d\\vec{r} = 0$), the electric field is always perpendicular ($90^\\circ$) to the equipotential surface.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440109',
    chapter_id: STARTER_CHAPTER_IDS.phyElectrostatics,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'Two capacitors of capacitances $C_1 = 6\\,\\mu\\text{F}$ and $C_2 = 3\\,\\mu\\text{F}$ are connected in series across a $12\\text{ V}$ battery. The potential difference across the $3\\,\\mu\\text{F}$ capacitor is:',
    image_url: null,
    options: [
      '$8\\text{ V}$',
      '$4\\text{ V}$',
      '$6\\text{ V}$',
      '$12\\text{ V}$',
    ],
    correct_index: 0,
    explanation:
      'In series, $C_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = 2\\,\\mu\\text{F}$, so charge $Q = C_{\\text{eq}} V = 24\\,\\mu\\text{C}$. Thus $V_2 = Q/C_2 = 24/3 = 8\\text{ V}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440110',
    chapter_id: STARTER_CHAPTER_IDS.phyElectrostatics,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'In a certain region of space with volume $0.2\\text{ m}^3$, the electric potential is found to be $5\\text{ V}$ throughout. The magnitude of electric field in this region is:',
    image_url: null,
    options: [
      'Zero',
      '$0.5\\text{ N/C}$',
      '$1\\text{ N/C}$',
      '$5\\text{ N/C}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 2: Because $E = -dV/dr$ and potential $V = 5\\text{ V}$ is constant throughout the volume, its spatial derivative is zero ($E = 0$).',
    difficulty: 'easy',
  },
];

export const PHYSICS_SYNOPSES: Synopsis[] = [
  ...CORE_PHYSICS_SYNOPSES,
  ...PHYSICS_11_PART1_SYNOPSES,
  ...PHYSICS_11_PART2_SYNOPSES,
  ...PHYSICS_11_PART3_SYNOPSES,
  ...PHYSICS_12_PART1_SYNOPSES,
  ...PHYSICS_12_PART2_SYNOPSES,
  ...PHYSICS_12_PART3_SYNOPSES,
];

export const PHYSICS_MINDMAPS: Mindmap[] = [
  ...CORE_PHYSICS_MINDMAPS,
  ...PHYSICS_11_PART1_MINDMAPS,
  ...PHYSICS_11_PART2_MINDMAPS,
  ...PHYSICS_11_PART3_MINDMAPS,
  ...PHYSICS_12_PART1_MINDMAPS,
  ...PHYSICS_12_PART2_MINDMAPS,
  ...PHYSICS_12_PART3_MINDMAPS,
];

export const PHYSICS_QUESTIONS: Question[] = [
  ...CORE_PHYSICS_QUESTIONS,
  ...PHYSICS_11_PART1_QUESTIONS,
  ...PHYSICS_11_PART2_QUESTIONS,
  ...PHYSICS_11_PART3_QUESTIONS,
  ...PHYSICS_12_PART1_QUESTIONS,
  ...PHYSICS_12_PART2_QUESTIONS,
  ...PHYSICS_12_PART3_QUESTIONS,
  ...NEET_2024_PHYSICS_QUESTIONS,
  ...NEET_2023_PHYSICS_QUESTIONS,
  ...NEET_2022_PHYSICS_QUESTIONS,
  ...NEET_2021_PHYSICS_QUESTIONS,
  ...NEET_2020_PHYSICS_QUESTIONS,
  ...NEET_2019_PHYSICS_QUESTIONS,
  ...NEET_2025_PHYSICS_QUESTIONS,
];
