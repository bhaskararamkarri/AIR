import type { Mindmap, Question, Synopsis } from '../../types/database';

const PHY_THERMO = '00000000-0000-4000-8001-000000110011';
const PHY_KTG = '00000000-0000-4000-8001-000000110012';
const PHY_OSC = '00000000-0000-4000-8001-000000110013';
const PHY_WAVES = '00000000-0000-4000-8001-000000110014';

export const PHYSICS_11_PART3_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220112',
    chapter_id: PHY_THERMO,
    markdown_content: `## 1. Zeroth Law & First Law of Thermodynamics
- **Zeroth Law:** Defines **Temperature** (two systems in thermal equilibrium with a third system are in thermal equilibrium with each other).
- **First Law of Thermodynamics (Energy Conservation):**
  $$\\Delta Q = \\Delta U + \\Delta W$$
  - **Physics Sign Convention:** $\\Delta Q > 0$ when heat is **supplied to** the system; $\\Delta W = \\int P\\,dV > 0$ when **work is done BY the system** (expansion $+$, compression $-$); $\\Delta U = n C_V \\Delta T$ for an ideal gas (**state function**, path-independent!).
  - $Q$ and $W$ are **path functions**, whereas $Q - W = \\Delta U$ is a **state function**.
- **Mayer's Relation & Molar Specific Heats:** $C_P - C_V = R$ (for ideal gases; $C_P > C_V$ because at constant $P$ extra heat goes into expansion work).
  $$C_V = \\frac{R}{\\gamma - 1}, \\qquad C_P = \\frac{\\gamma R}{\\gamma - 1}, \\qquad \\gamma = \\frac{C_P}{C_V}$$

---

## 2. Thermodynamic Processes for Ideal Gases
| Process | Condition | Work Done ($\\Delta W$) | First Law & Key Features |
|---|---|---|---|
| **Isochoric** | $\\Delta V = 0$ ($V = \\text{const}$) | **$0$** | $\\Delta Q = \\Delta U = n C_V \\Delta T$; vertical line on $P-V$ |
| **Isobaric** | $\\Delta P = 0$ ($P = \\text{const}$) | $P\\Delta V = n R \\Delta T$ | $\\Delta Q = n C_P \\Delta T$; fraction $\\Delta U/\\Delta Q = 1/\\gamma$ |
| **Isothermal** | $\\Delta T = 0$ ($PV = \\text{const}$) | $nRT\\ln\\left(\\dfrac{V_2}{V_1}\\right)$ | $\\Delta U = 0 \\Rightarrow \\Delta Q = \\Delta W$; Slope $= -P/V$; $B_{\\text{iso}} = P$ |
| **Adiabatic** | $\\Delta Q = 0$ ($PV^\\gamma = \\text{const}$) | $\\dfrac{P_1V_1 - P_2V_2}{\\gamma - 1} = \\dfrac{nR(T_1 - T_2)}{\\gamma - 1}$ | $\\Delta U = -\\Delta W$; Slope $= -\\gamma P/V$ (**steeper** than isothermal); $B_{\\text{adi}} = \\gamma P$ |

- **Cyclic Process:** Returns to initial state $\\Rightarrow \\Delta U = 0 \\Rightarrow Q_{\\text{net}} = W_{\\text{net}} =$ **enclosed loop area** in $P-V$ diagram (**Clockwise loop:** $W > 0$; **Anticlockwise loop:** $W < 0$).
- **Free Expansion (against vacuum):** $P_{\\text{ext}} = 0 \\Rightarrow \\Delta W = 0$; in thermally insulated vessel $\\Delta Q = 0 \\Rightarrow \\Delta U = 0 \\Rightarrow \\Delta T = 0$ (ideal gas temperature does **not** change; highly irreversible!).
- **Expansion Work Order (same $V_1 \\to V_2$):** $W_{\\text{isobaric}} > W_{\\text{isothermal}} > W_{\\text{adiabatic}}$. For **compression** ($V_1 \\to V_2$): $|W_{\\text{adiabatic}}| > |W_{\\text{isothermal}}| > |W_{\\text{isobaric}}|$.

---

## 3. Second Law, Reversible Processes & Carnot Engine
- **Second Law of Thermodynamics:**
  - **Kelvin–Planck Statement:** No engine working in a cycle can completely convert absorbed heat into work (100% efficiency impossible).
  - **Clausius Statement:** Heat cannot spontaneously flow from a colder body to a hotter body without external work.
- **Reversible Process:** Idealized quasi-static process free of dissipative forces (friction, viscosity, hysteresis). Real processes are irreversible.
- **Carnot Engine (Reversible cycle: 2 isothermals + 2 adiabatics):** Operating between source $T_1$ and sink $T_2$ (strictly in **Kelvin!**):
  $$\\eta = 1 - \\frac{Q_2}{Q_1} = 1 - \\frac{T_2}{T_1} = \\frac{W}{Q_1}$$
  Carnot's theorem: No engine operating between the same $T_1$ and $T_2$ can have higher efficiency than a reversible Carnot engine, and $\\eta$ depends **only on $T_1$ and $T_2$** (independent of working substance).`,
    trap_lines: [
      'In Physics thermodynamics, ΔQ = ΔU + ΔW where ΔW is work done BY the gas (+ for expansion); watch carefully for Chemistry’s opposite ΔU = q + w sign convention!',
      'Internal energy change ΔU of an ideal gas depends ONLY on initial and final temperatures (ΔU = nCvΔT)—regardless of whether the process is isothermal, adiabatic, or irreversible.',
      'The adiabatic P-V curve is steeper than the isothermal P-V curve by factor γ (slope_adi = γ × slope_iso = -γP/V).',
      'In a clockwise cycle on a P-V diagram (with P on y-axis and V on x-axis), net work is POSITIVE; if axes are swapped (V on y-axis, P on x-axis), clockwise means NEGATIVE work!',
      'During an isobaric heating process of an ideal gas, the fraction of heat converted to internal energy is 1/γ, while the fraction converted into external work is 1 - 1/γ.',
      'Free expansion of an ideal gas into vacuum is irreversible and keeps temperature unchanged (ΔW = 0, ΔQ = 0, ΔU = 0), even though intermediate states are non-equilibrium.',
      'For the same expansion ratio V2/V1, work done follows Isobaric > Isothermal > Adiabatic; for the same compression ratio, work magnitude follows Adiabatic > Isothermal > Isobaric.',
      'Carnot efficiency η = 1 - T2/T1 ALWAYS requires temperatures in KELVIN and depends solely on source/sink temperatures—never on the working gas!',
      'At absolute zero sink (T2 = 0 K), η would reach 100%, which violates the 2nd Law (100% conversion of heat into work in a cycle is impossible).',
      'Cp - Cv = R holds in molar units (J mol^-1 K^-1); for specific heat per unit mass (cp - cv), the difference is R/M!',
    ],
    revision_capsule: [
      '1st Law (Physics): ΔQ = ΔU + ΔW; ΔU = n Cv ΔT always for ideal gas.',
      'Mayer relation: Cp - Cv = R; Cv = R/(γ - 1), Cp = γR/(γ - 1).',
      'Isothermal (ΔU = 0): W = nRT ln(V2/V1); Slope = -P/V; Bulk mod = P.',
      'Adiabatic (ΔQ = 0): PV^γ = const; W = nR(T1 - T2)/(γ - 1); Slope = -γP/V.',
      'Isochoric: W = 0; Isobaric: W = PΔV = nRΔT; Free expansion: W = Q = ΔU = 0.',
      'Carnot efficiency η = 1 - T2/T1 (Kelvin!) = 1 - Q2/Q1.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220113',
    chapter_id: PHY_KTG,
    markdown_content: `## 1. Ideal Gas Equation & Kinetic Pressure
- **Equation of State:** $PV = nRT = N k_B T$, where $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$ and Boltzmann constant $k_B = R/N_A = 1.38 \\times 10^{-23}\\text{ J/K}$. Real gases approach ideal behaviour at **low pressure and high temperature**.
- **Pressure of an Ideal Gas:**
  $$P = \\frac{1}{3}\\frac{N m}{V}v_{\\text{rms}}^2 = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3} E_{\\text{trans}}/V$$
- **Average Translational Kinetic Energy:**
  - Per molecule: $\\langle K_{\\text{trans}} \\rangle = \\dfrac{3}{2} k_B T$ (depends **ONLY on absolute temperature $T$** — identical for $H_2, N_2, O_2$ at the same $T$!).
  - Per mole: $\\dfrac{3}{2} RT$.

---

## 2. Molecular Speeds ($v_{\\text{rms}}, v_{\\text{avg}}, v_{\\text{mp}}$)
- **Root Mean Square Speed:** $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} = \\sqrt{\\dfrac{3k_B T}{m}} = \\sqrt{\\dfrac{3P}{\\rho}}$.
- **Average (Mean) Speed:** $v_{\\text{avg}} = \\sqrt{\\dfrac{8RT}{\\pi M}} \\approx 1.595\\sqrt{\\dfrac{RT}{M}}$.
- **Most Probable Speed:** $v_{\\text{mp}} = \\sqrt{\\dfrac{2RT}{M}} \\approx 1.414\\sqrt{\\dfrac{RT}{M}}$.
- **Strict Speed Inequality:** **$v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$** in the ratio $\\sqrt{3} : \\sqrt{8/\\pi} : \\sqrt{2} \\approx 1.732 : 1.595 : 1.414$.

---

## 3. Degrees of Freedom ($f$) & Law of Equipartition of Energy
Each independent quadratic term in the total energy expression contributes **$\\dfrac{1}{2} k_B T$** per molecule ($\\dfrac{1}{2}RT$ per mole) in thermal equilibrium. Note: each vibrational mode adds **2** quadratic degrees (KE + PE $\\Rightarrow k_B T$).

| Atomicity (at Room Temp) | Translational + Rotational | Total $f$ | $C_V$ | $C_P$ | $\\gamma = C_P/C_V$ |
|---|---|---|---|---|---|
| **Monatomic** ($He, Ne, Ar$) | $3 + 0$ | $3$ | $\\frac{3}{2}R$ | $\\frac{5}{2}R$ | $\\frac{5}{3} \\approx 1.67$ |
| **Diatomic Rigid** ($N_2, O_2, H_2$) | $3 + 2$ | $5$ | $\\frac{5}{2}R$ | $\\frac{7}{2}R$ | $\\frac{7}{5} = 1.40$ |
| **Diatomic Non-Rigid** (+1 vib) | $3 + 2 + 2$ | $7$ | $\\frac{7}{2}R$ | $\\frac{9}{2}R$ | $\\frac{9}{7} \\approx 1.29$ |
| **Polyatomic Non-Linear** ($CH_4, NH_3$) | $3 + 3$ (no vib) | $6$ | $3R$ | $4R$ | $\\frac{4}{3} \\approx 1.33$ |

- **Gas Mixtures ($n_1, n_2$ moles):**
  $$C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \\qquad \\gamma_{\\text{mix}} = \\frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 C_{V1} + n_2 C_{V2}}$$
- **Specific Heat of Solids (Dulong–Petit Law):** $N$ atoms each oscillating in 3D have $6$ quadratic terms ($3\\text{ KE} + 3\\text{ PE}$), giving $U = 3RT$ and $C = 3R \\approx 25\\text{ J mol}^{-1}\\text{K}^{-1}$.

---

## 4. Mean Free Path ($\\lambda$)
Average distance travelled by a molecule between two successive collisions (molecular diameter $d$, number density $n = N/V$):
$$\\lambda = \\frac{1}{\\sqrt{2}\\,n\\pi d^2} = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}$$
- **Dependence Traps:** At constant $P$, $\\lambda \\propto T$; at constant $T$, $\\lambda \\propto 1/P \\propto V$; inside a sealed rigid container ($n = N/V$ fixed), **$\\lambda$ is independent of $T$ and $P$!**`,
    trap_lines: [
      'Average translational kinetic energy per molecule (3/2 kB T) depends ONLY on absolute temperature T—it is identical for H2, N2, and CO2 at the same temperature!',
      'Speed hierarchy for gas molecules at any temperature is strictly v_rms > v_avg > v_mp (ratio √3 : √(8/π) : √2).',
      'At absolute zero (0 K), molecular translational KE is zero (gas freezes before reaching 0 K), and v_rms = √(3RT/M) requires T in KELVIN, never Celsius.',
      'If gas is enclosed in a rigid fixed-volume vessel and heated, pressure increases proportionally with T so number density n = N/V stays fixed—hence mean free path λ remains UNCHANGED!',
      'Each vibrational mode contributes two quadratic degrees of freedom (kinetic + potential = kB T), not one; a vibrating diatomic molecule therefore has f = 5 + 2 = 7.',
      'For mixing two gases at different temperatures, γ_mix is NOT the simple mole-weighted average of γ1 and γ2; compute Cv_mix and Cp_mix first, then divide!',
      'Pressure of an ideal gas equals two-thirds (2/3) of translational kinetic energy per unit volume, NOT total internal energy density unless monatomic!',
      'Average velocity (vector) of gas molecules in equilibrium is ZERO due to random isotropic directions, whereas average speed v_avg is non-zero.',
      'To double v_rms of a gas starting at 27°C (300 K), temperature must be quadrupled to 1200 K (927°C), NOT doubled to 54°C!',
      'Real gases follow ideal gas assumptions closely ONLY at LOW pressure (tiny volume occupied) and HIGH temperature (negligible intermolecular attraction).',
    ],
    revision_capsule: [
      'P = (1/3) ρ v_rms^2 = (2/3)(E_trans / V); E_trans/molecule = (3/2) kB T.',
      'v_rms = √(3RT/M) > v_avg = √(8RT/πM) > v_mp = √(2RT/M).',
      'Degrees of freedom f: Monatomic 3 (γ=5/3), Diatomic 5 (γ=7/5), Polyatomic non-linear 6 (γ=4/3).',
      'Cv = (f/2)R, Cp = (f/2 + 1)R, γ = 1 + 2/f.',
      'Dulong-Petit law for solids: C = 3R (6 quadratic degrees per atom).',
      'Mean free path λ = 1 / (√2 n π d^2) = kB T / (√2 π d^2 P).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220114',
    chapter_id: PHY_OSC,
    markdown_content: `## 1. Simple Harmonic Motion (SHM) Kinematics & Phase
- **Condition for SHM:** Restoring force $F = -kx$ $\\Rightarrow a = \\dfrac{d^2x}{dt^2} = -\\omega^2 x$, where angular frequency $\\omega = \\sqrt{\\dfrac{k}{m}} = \\dfrac{2\\pi}{T} = 2\\pi\\nu$.
- **Equations ($x(t) = A\\sin(\\omega t + \\phi)$):**
  - **Velocity:** $v = \\omega A\\cos(\\omega t + \\phi) = \\pm\\omega\\sqrt{A^2 - x^2}$ ($v_{\\max} = \\omega A$ at $x=0$; $v=0$ at extremes $x = \\pm A$).
  - **Acceleration:** $a = -\\omega^2 A\\sin(\\omega t + \\phi) = -\\omega^2 x$ ($|a|_{\\max} = \\omega^2 A$ at extremes; $a = 0$ at mean $x = 0$).
- **Phase Relations:** Velocity **leads** displacement by **$\\pi/2$**; Acceleration **leads** velocity by **$\\pi/2$**; Acceleration and displacement differ in phase by **$\\pi$ ($180^\\circ$)**.
- **$v-x$ Curve:** $\\dfrac{v^2}{(\\omega A)^2} + \\dfrac{x^2}{A^2} = 1$ (an **ellipse**; circle only if $\\omega = 1$).
- **Time Travel Shortcuts:** From $x=0$ to $x=A/2$ takes **$T/12$**; from $x=A/2$ to $x=A$ takes **$T/6$** ($T/12 + T/6 = T/4$).

---

## 2. Energy in Simple Harmonic Motion
$$K = \\frac{1}{2}m\\omega^2(A^2 - x^2), \\qquad U = \\frac{1}{2}m\\omega^2 x^2, \\qquad E = K + U = \\frac{1}{2}m\\omega^2 A^2 = \\frac{1}{2}kA^2$$
- **Key Highlights:**
  - At **$x = \\pm \\dfrac{A}{\\sqrt{2}}$**, Kinetic Energy equals Potential Energy ($K = U = E/2$).
  - Both $K$ and $U$ oscillate with **frequency $2f$** (twice the SHM frequency $f$, time period $T/2$)!
  - Time-averaged $\\langle K \\rangle = \\langle U \\rangle = \\dfrac{1}{2}E = \\dfrac{1}{4}kA^2$.

---

## 3. Spring–Mass Systems & Simple Pendulum
### A. Spring–Mass Oscillator
$$T = 2\\pi\\sqrt{\\frac{m}{k}}$$
- Completely **independent of $g$** (same on Moon, in satellite, or accelerating elevator!) and independent of amplitude $A$.
- If suspended vertically producing static extension $\\delta$, then $mg = k\\delta \\Rightarrow T = 2\\pi\\sqrt{\\dfrac{\\delta}{g}}$.
- **Spring Combinations:** Parallel: $k_{\\text{eq}} = k_1 + k_2$; Series: $\\dfrac{1}{k_{\\text{eq}}} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}$. Two masses $m_1, m_2$ joined by spring $k$: use reduced mass $\\mu = \\dfrac{m_1 m_2}{m_1 + m_2} \\Rightarrow T = 2\\pi\\sqrt{\\mu/k}$.

### B. Simple Pendulum (Small Angular Amplitude $\\theta$)
$$T = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}}$$
- **Independent of bob mass** and amplitude (for small $\\theta$). **Seconds pendulum** has $T = 2\\text{ s}$ ($l \\approx 1\\text{ m}$ on Earth).
- **Effective Gravity ($g_{\\text{eff}}$):**
  - Lift accelerating UP with $a$: $g_{\\text{eff}} = g + a$ ($T\\downarrow$); DOWN with $a$: $g_{\\text{eff}} = g - a$ ($T\\uparrow$); Free fall / orbiting satellite: $g_{\\text{eff}} = 0 \\Rightarrow T = \\infty$ (no oscillation!).
  - Car accelerating horizontally at $a_0$: $g_{\\text{eff}} = \\sqrt{g^2 + a_0^2}$.
  - Oscillating in downward uniform electric field $E$ (charge $+q$): $g_{\\text{eff}} = g + qE/m$.
- **Very Long Pendulum ($l \\sim R_{\\text{Earth}}$):** $T = 2\\pi\\sqrt{\\dfrac{1}{g(1/l + 1/R)}}$ (as $l \\to \\infty$, $T_{\\max} = 2\\pi\\sqrt{R/g} \\approx 84.6\\text{ min}$; for $l = R$, $T = 2\\pi\\sqrt{R/(2g)}$).
- **Liquid Tunnel / Floating Cylinder / Mercury in U-Tube:** Oscillating vertical cylinder of cross-section immersed height $h$: $T = 2\\pi\\sqrt{h/g}$; U-tube liquid column of total length $L$: $T = 2\\pi\\sqrt{L/(2g)}$.`,
    trap_lines: [
      'Every SHM is periodic and oscillatory, but oscillatory motions like uniform circular motion (periodic, non-oscillatory) or anharmonic bouncing balls (oscillatory, non-SHM) are NOT SHM.',
      'Time taken to travel from mean position (x = 0) to A/2 is T/12, whereas from A/2 to extreme (x = A) takes TWICE as long (T/6), NOT T/8 each!',
      'While SHM displacement oscillates with frequency f, both Kinetic Energy and Potential Energy oscillate with frequency 2f (period T/2).',
      'Time period of a spring-mass oscillator T = 2π√(m/k) is completely INDEPENDENT of acceleration due to gravity g—it ticks identically inside an orbiting space station!',
      'In a simple pendulum, if a hollow bob filled with water leaks slowly, its centre of mass first lowers (l ↑, T ↑) and once completely empty jumps back up to the original centre (T returns to its initial value).',
      'At extreme positions of SHM (x = ±A), velocity is zero while acceleration is MAXIMUM; at mean position (x = 0), acceleration is zero while velocity is MAXIMUM.',
      'Phase difference between displacement x and acceleration a in SHM is π radians (180°), NOT π/2 (which is between x and v, and between v and a).',
      'For two springs in parallel on either side of a block (even anchored to opposite walls!), their spring constants ADD: keq = k1 + k2.',
      'A very long pendulum (l -> ∞) does NOT have an infinite time period near Earth; instead T approaches 2π√(R/g) ≈ 84.6 minutes!',
      'At x = ±A/√2, kinetic energy equals potential energy (K = U = E/2), whereas at x = ±A/2, U = E/4 and K = 3E/4.',
    ],
    revision_capsule: [
      'SHM: a = -ω^2 x; v = ω√(A^2 - x^2); vmax = ωA; amax = ω^2 A.',
      'Phase: v leads x by π/2; a leads v by π/2; a & x differ by π.',
      'Energy: E = (1/2)kA^2; K = U at x = A/√2; KE & PE oscillate at frequency 2f.',
      'x: 0 -> A/2 takes T/12; A/2 -> A takes T/6.',
      'Spring T = 2π√(m/k) (indep of g); Pendulum T = 2π√(l/g_eff) (free fall -> T = ∞).',
      'Very long pendulum l >> R: T_max = 2π√(R/g) ≈ 84.6 min.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220115',
    chapter_id: PHY_WAVES,
    markdown_content: `## 1. Progressive Waves & Speed of Sound
- **Types of Mechanical Waves:**
  - **Transverse Waves:** Require shear elasticity $\\Rightarrow$ propagate **only in solids and on liquid surfaces** (NOT inside liquids or gases).
  - **Longitudinal Waves:** Require bulk elasticity $\\Rightarrow$ propagate in **solids, liquids, and gases**.
- **Travelling Harmonic Wave Equation:** $y(x,t) = A\\sin(\\omega t \\mp kx + \\phi)$ ($-$ for $+x$ direction, $+$ for $-x$ direction).
  - Wave speed $v = \\dfrac{\\omega}{k} = \\nu\\lambda$. Maximum particle velocity $v_{p,\\max} = \\omega A$.
  - **Particle Velocity vs Wave Velocity:** $v_p = \\dfrac{\\partial y}{\\partial t} = -v\\left(\\dfrac{\\partial y}{\\partial x}\\right)$ (never confuse $v_p$ with $v$!).
  - **Phase–Path–Time Relation:** $\\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x = \\dfrac{2\\pi}{T}\\Delta t$.
- **Speed Equations:**
  - **Transverse Wave on Stretched String:** $v = \\sqrt{\\dfrac{T}{\\mu}}$ ($\\mu = \\text{mass/unit length} = \\rho\\pi r^2$).
  - **Sound in Gas (Laplace Adiabatic Correction):** Newton's isothermal formula ($v = \\sqrt{P/\\rho} \\approx 280\\text{ m/s}$) failed; Laplace proved compressions/rarefactions are **adiabatic**:
    $$v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}}$$
  - *Dependence Traps:* Speed of sound in an ideal gas is **independent of pressure $P$** (at constant $T$), scales as **$\\sqrt{T}$** (in Kelvin), and **increases with humidity** (water vapour has lower molar mass $18$ than dry air $\\approx 29$, lowering $\\rho$).

---

## 2. Superposition, Intensity & Boundary Reflection
- **Resultant Intensity ($I \\propto A^2$):**
  $$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi, \\qquad \\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{A_1 + A_2}{A_1 - A_2}\\right)^2$$
- **Boundary Reflection Phase Shift:**
  - From **rigid (denser) boundary:** Phase change of **$\\pi$ ($180^\\circ$)** (crest returns as trough!).
  - From **free (open / rarer) boundary:** **Zero ($0$) phase change** (crest returns as crest).

---

## 3. Standing Waves, Organ Pipes & Beats
Superposition of two identical waves moving in opposite directions forms **stationary waves** ($y = 2A\\sin(kx)\\cos(\\omega t)$) with **zero net energy flow** across nodes.
- **Node–Antinode Spacing:** Adjacent $N-N$ or $A-A$ distance $= \\lambda/2$; adjacent $N-A$ distance $= \\lambda/4$. All particles between two consecutive nodes vibrate in the **same phase**.

| System | Harmonics Present | Fundamental $\\nu_1$ | Frequency Ratio |
|---|---|---|---|
| **Stretched String (fixed ends)** | All (even & odd) | $\\dfrac{1}{2L}\\sqrt{\\dfrac{T}{\\mu}}$ | $1 : 2 : 3 : 4\\dots$ |
| **Open Organ Pipe (both open)** | All (even & odd) | $\\dfrac{v}{2L}$ | $1 : 2 : 3 : 4\\dots$ |
| **Closed Organ Pipe (one closed)** | **Odd ONLY** | $\\dfrac{v}{4L}$ | **$1 : 3 : 5 : 7\\dots$** |

- **Fundamental Comparison:** Same-length open pipe has fundamental frequency **twice** that of closed pipe ($\\nu_{\\text{open}} = 2\\nu_{\\text{closed}}$). First overtone of closed pipe $= 3\\nu_1$ (**third harmonic!**).
- **Beats:** Interference in time of two waves of nearly equal frequencies $\\nu_1, \\nu_2$:
  $$f_{\\text{beat}} = |\\nu_1 - \\nu_2|$$
  - Waxing/loading a tuning fork **lowers** its frequency ($\\nu \\downarrow$); filing/polishing the prongs **raises** its frequency ($\\nu \\uparrow$).`,
    trap_lines: [
      'Speed of sound in an ideal gas depends ONLY on √(T/M) and is completely INDEPENDENT of changes in atmospheric pressure at constant temperature!',
      'Speed of sound is HIGHER in moist (humid) air than in dry air because water vapour lowers the effective density ρ of air.',
      'Laplace showed sound propagation in air is ADIABATIC (v = √(γP/ρ)), correcting Newton’s faulty isothermal assumption (√(P/ρ)).',
      'A closed organ pipe produces ONLY ODD harmonics (1 : 3 : 5 : ...); its FIRST overtone is the THIRD harmonic (3v / 4L), not 2v / 4L!',
      'In standing waves, no net energy is transmitted past nodes, and all particles within a single loop (between two adjacent nodes) oscillate in phase.',
      'Reflection of a wave pulse from a fixed/rigid boundary flips its phase by π radians (180°), whereas reflection from a free end introduces ZERO phase change.',
      'Do NOT confuse wave velocity (v = ω/k = const) with particle velocity (vp = -v dy/dx, max ωA at mean position).',
      'In a transverse wave on a string, v = √(T/μ) means doubling radius r of the same material wire increases linear density μ ∝ r^2 fourfold, HALVING the wave speed!',
      'Filing the prongs of a tuning fork reduces mass/inertia and INCREASES its frequency, whereas sticking wax INCREASES mass and DECREASES frequency.',
      'If amplitude ratio is given in an interference problem, always remember intensity scales as amplitude SQUARED (I ∝ A^2)!',
    ],
    revision_capsule: [
      'Progressive wave: y = A sin(ωt ∓ kx); v = ω/k = νλ; vp_max = ωA.',
      'Phase–path: Δφ = (2π/λ) Δx = (2π/T) Δt; Reflection at rigid end = π shift.',
      'String wave speed v = √(T/μ); Laplace sound speed v = √(γP/ρ) = √(γRT/M).',
      'Sound v increases with √T and humidity, independent of P at fixed T.',
      'Open pipe / String: all harmonics (v/2L, 1:2:3); Closed pipe: odd ONLY (v/4L, 1:3:5).',
      'Beats f_beat = |ν1 - ν2|; Wax lowers ν, filing raises ν.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_11_PART3_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330112',
    chapter_id: PHY_THERMO,
    title: 'Thermodynamics: Laws, P-V Processes & Carnot',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Thermodynamics (Physics)"] --> B["1st Law: ΔQ = ΔU + ΔW"]
  A --> C["Ideal Gas Processes"]
  A --> D["2nd Law & Carnot"]

  B --> B1["ΔU = n Cv ΔT (State Function)"]
  B --> B2["Cp - Cv = R | γ = Cp/Cv"]

  C --> C1["Isochoric (V const): W = 0, ΔQ = ΔU"]
  C --> C2["Isobaric (P const): W = PΔV, ΔU/ΔQ = 1/γ"]
  C --> C3["Isothermal (ΔU = 0): W = nRT ln(V2/V1), Slope -P/V"]
  C --> C4["Adiabatic (ΔQ = 0): PV^γ const, Slope -γP/V (Steeper)"]

  D --> D1["Free Expansion (Ideal Gas): W = Q = ΔU = 0 (ΔT = 0)"]
  D --> D2["Carnot Efficiency η = 1 - T2/T1 (Kelvin!)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330113',
    chapter_id: PHY_KTG,
    title: 'Kinetic Theory: Speeds, Equipartition & Mean Free Path',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Kinetic Theory of Gases"] --> B["Pressure & Temperature"]
  A --> C["Equipartition (1/2 kB T per dof)"]
  A --> D["Mean Free Path"]

  B --> B1["P = 1/3 ρ v_rms² | Trans KE/mol = 3/2 RT"]
  B --> B2["v_rms > v_avg > v_mp (√3 : √(8/π) : √2)"]

  C --> C1["Monatomic: f=3 -> Cv=3R/2, γ=5/3 (1.67)"]
  C --> C2["Diatomic Rigid: f=5 -> Cv=5R/2, γ=7/5 (1.40)"]
  C --> C3["Polyatomic Non-linear: f=6 -> Cv=3R, γ=4/3 (1.33)"]

  D --> D1["λ = 1 / (√2 n π d²) = kB T / (√2 π d² P)"]
  D --> D2["Fixed V vessel: n const -> λ indep of T, P"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330114',
    chapter_id: PHY_OSC,
    title: 'Oscillations: SHM Kinematics, Energy & Pendulums',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Oscillations (SHM)"] --> B["Kinematics & Phase"]
  A --> C["Energy & Fractions"]
  A --> D["Spring vs Pendulum"]

  B --> B1["a = -ω² x | v = ω√(A² - x²)"]
  B --> B2["v leads x by π/2 | a & x differ by π"]
  B --> B3["0 -> A/2 takes T/12 | A/2 -> A takes T/6"]

  C --> C1["E = 1/2 k A² (const) | K = U at x = ±A/√2"]
  C --> C2["KE and PE oscillate at frequency 2f"]

  D --> D1["Spring: T = 2π√(m/k) [Independent of g!]"]
  D --> D2["Pendulum: T = 2π√(l/g_eff) | Free fall -> T = ∞"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330115',
    chapter_id: PHY_WAVES,
    title: 'Waves: Speed, Standing Waves, Organ Pipes & Beats',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Mechanical Waves"] --> B["Progressive Waves"]
  A --> C["Sound Speed (Laplace)"]
  A --> D["Standing Waves & Beats"]

  B --> B1["y = A sin(ωt - kx) | v = ω/k | Δφ = (2π/λ)Δx"]
  B --> B2["Rigid boundary flips phase by π; Free end 0"]

  C --> C1["String: v = √(T/μ) | Air: v = √(γRT/M)"]
  C --> C2["Air v: Indep of P (fixed T), increases with Humidity"]

  D --> D1["Open Pipe & String: All harmonics 1:2:3 (v/2L)"]
  D --> D2["Closed Pipe: Odd ONLY 1:3:5 (v/4L)"]
  D --> D3["Beats f = |ν1 - ν2| | Wax ↓ν, Filing ↑ν"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_11_PART3_QUESTIONS: Question[] = [
  // ================= CH 11: THERMODYNAMICS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440156',
    chapter_id: PHY_THERMO,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'In a thermodynamic process, an ideal gas absorbs $2\\text{ kcal}$ of heat and performs $500\\text{ J}$ of work. What is the change in internal energy of the gas? ($1\\text{ cal} = 4.2\\text{ J}$)',
    image_url: null,
    options: [
      '$7900\\text{ J}$',
      '$8900\\text{ J}$',
      '$7400\\text{ J}$',
      '$1900\\text{ J}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 11 (Physics convention): $\\Delta Q = 2000 \\times 4.2 = 8400\\text{ J}$, $\\Delta W = +500\\text{ J}$. By First Law, $\\Delta U = \\Delta Q - \\Delta W = 8400 - 500 = 7900\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440157',
    chapter_id: PHY_THERMO,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A Carnot engine has an efficiency of $50\\%$ when its source is at a temperature of $327^\\circ\\text{C}$. The temperature of the sink is:',
    image_url: null,
    options: [
      '$15^\\circ\\text{C}$',
      '$27^\\circ\\text{C}$',
      '$100^\\circ\\text{C}$',
      '$200^\\circ\\text{C}$',
    ],
    correct_index: 1,
    explanation:
      'Convert source to Kelvin: $T_1 = 327 + 273 = 600\\text{ K}$. Efficiency $\\eta = 1 - \\dfrac{T_2}{T_1} \\Rightarrow 0.5 = 1 - \\dfrac{T_2}{600} \\Rightarrow T_2 = 300\\text{ K} = 300 - 273 = 27^\\circ\\text{C}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440158',
    chapter_id: PHY_THERMO,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'An ideal gas undergoes four different processes from the same initial state to the same final volume: Isothermal, Adiabatic, Isobaric, and Isochoric (constant $P$ vs expanding $V$). For a given **expansion** from $V_1$ to $V_2$, which process does the **least** work?',
    image_url: null,
    options: [
      'Isobaric',
      'Isothermal',
      'Adiabatic',
      'All do equal work',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 11 Ch. 11: On a $P-V$ diagram starting from $(P_1, V_1)$ and expanding to $V_2$, the isobaric curve stays highest, isothermal lies in the middle, and the steeper **adiabatic** curve drops fastest—so **adiabatic** encloses the least $P\\,dV$ area (work).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440159',
    chapter_id: PHY_THERMO,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The ratio of specific heats ($\\gamma = C_P/C_V$) of a gas is $1.4$. When heat $Q$ is supplied to this gas at **constant pressure**, what fraction of supplied heat is converted into **external work**?',
    image_url: null,
    options: [
      '$\\dfrac{2}{7}$',
      '$\\dfrac{5}{7}$',
      '$\\dfrac{2}{5}$',
      '$\\dfrac{1}{7}$',
    ],
    correct_index: 0,
    explanation:
      'At constant pressure, $\\dfrac{\\Delta W}{\\Delta Q} = \\dfrac{nR\\Delta T}{nC_P\\Delta T} = \\dfrac{C_P - C_V}{C_P} = 1 - \\dfrac{1}{\\gamma} = 1 - \\dfrac{1}{7/5} = \\dfrac{2}{7}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440160',
    chapter_id: PHY_THERMO,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'In which of the following processes is heat neither absorbed nor released by a system?',
    image_url: null,
    options: [
      'Isothermal',
      'Adiabatic',
      'Isobaric',
      'Isochoric',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 11 Ch. 11: By definition, an **adiabatic process** takes place in complete thermal isolation from the surroundings so that $\\Delta Q = 0$.',
    difficulty: 'easy',
  },

  // ================= CH 12: KINETIC THEORY (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440161',
    chapter_id: PHY_KTG,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Two vessels of equal volume contain hydrogen ($H_2$) and oxygen ($O_2$) gases at the **same temperature**. The ratio of the average translational kinetic energy per molecule of $H_2$ to that of $O_2$ is:',
    image_url: null,
    options: [
      '$1 : 1$',
      '$16 : 1$',
      '$1 : 16$',
      '$4 : 1$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 12: Average translational kinetic energy per molecule is $\\langle K_{\\text{trans}} \\rangle = \\dfrac{3}{2} k_B T$, which depends **strictly on temperature $T$** and is independent of molecular mass. Hence the ratio is $1 : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440162',
    chapter_id: PHY_KTG,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The ratio of **root mean square speed** ($v_{\\text{rms}}$), **average speed** ($v_{\\text{avg}}$), and **most probable speed** ($v_{\\text{mp}}$) of gas molecules at a given temperature satisfies:',
    image_url: null,
    options: [
      '$v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$',
      '$v_{\\text{mp}} > v_{\\text{avg}} > v_{\\text{rms}}$',
      '$v_{\\text{avg}} > v_{\\text{rms}} > v_{\\text{mp}}$',
      '$v_{\\text{rms}} = v_{\\text{avg}} = v_{\\text{mp}}$',
    ],
    correct_index: 0,
    explanation:
      'Since $\\sqrt{3} \\approx 1.732$, $\\sqrt{8/\\pi} \\approx 1.595$, and $\\sqrt{2} \\approx 1.414$, Maxwellian speeds always follow $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440163',
    chapter_id: PHY_KTG,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'Match List I with List II for ideal gases (rigid molecules, room temperature):\n(a) Monatomic gas $C_V$ — (i) $3R$\n(b) Diatomic gas $C_V$ — (ii) $\\frac{3}{2}R$\n(c) Polyatomic non-linear gas $C_V$ — (iii) $\\frac{5}{2}R$\n(d) One mole of ideal solid (Dulong–Petit) — (iv) $\\gamma = \\frac{5}{3}$ (for monatomic)',
    image_url: null,
    options: [
      '(a)-(ii), (b)-(iii), (c)-(i), (d)-(i)',
      '(a)-(iii), (b)-(ii), (c)-(i), (d)-(ii)',
      '(a)-(ii), (b)-(i), (c)-(iii), (d)-(iii)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
    ],
    correct_index: 0,
    explanation:
      'By Law of Equipartition ($C_V = \\frac{f}{2}R$): Monatomic ($f=3$) $\\Rightarrow \\frac{3}{2}R$; Diatomic rigid ($f=5$) $\\Rightarrow \\frac{5}{2}R$; Non-linear polyatomic ($f=6$) $\\Rightarrow 3R$; Solid ($6$ quadratic vibrational terms) $\\Rightarrow 3R$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440164',
    chapter_id: PHY_KTG,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The mean free path $\\lambda$ for a gas molecule depends upon the molecular diameter $d$ as:',
    image_url: null,
    options: [
      '$\\lambda \\propto d$',
      '$\\lambda \\propto d^2$',
      '$\\lambda \\propto d^{-1}$',
      '$\\lambda \\propto d^{-2}$',
    ],
    correct_index: 3,
    explanation:
      'NCERT Class 11 Ch. 12: Mean free path is given by $\\lambda = \\dfrac{1}{\\sqrt{2}\\,n\\pi d^2}$, so $\\lambda$ is inversely proportional to $d^2$ ($\\lambda \\propto d^{-2}$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440165',
    chapter_id: PHY_KTG,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'An ideal gas is initially at $27^\\circ\\text{C}$. To **double** the root mean square speed ($v_{\\text{rms}}$) of its gas molecules, the temperature must be raised to:',
    image_url: null,
    options: [
      '$54^\\circ\\text{C}$',
      '$327^\\circ\\text{C}$',
      '$600^\\circ\\text{C}$',
      '$927^\\circ\\text{C}$',
    ],
    correct_index: 3,
    explanation:
      'Since $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} \\propto \\sqrt{T}$ (in Kelvin), doubling $v_{\\text{rms}}$ requires $T\' = 4T = 4 \\times (27 + 273)\\text{ K} = 1200\\text{ K} = 927^\\circ\\text{C}$.',
    difficulty: 'medium',
  },

  // ================= CH 13: OSCILLATIONS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440166',
    chapter_id: PHY_OSC,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'If a particle executes simple harmonic motion with amplitude $A$ and frequency $f$, what is the frequency with which its **kinetic energy** oscillates?',
    image_url: null,
    options: [
      '$f/2$',
      '$f$',
      '$2f$',
      '$4f$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 11 Ch. 13: $K = \\frac{1}{2}m\\omega^2 A^2 \\cos^2(\\omega t) = \\frac{1}{4}m\\omega^2 A^2 [1 + \\cos(2\\omega t)]$. Since angular frequency doubles ($2\\omega$), KE (and PE) oscillates with frequency **$2f$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440167',
    chapter_id: PHY_OSC,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'For a particle executing SHM, the phase difference between its **displacement** and **acceleration** is:',
    image_url: null,
    options: [
      '$\\pi/2\\text{ rad}$',
      '$\\pi\\text{ rad}$',
      '$0\\text{ rad}$',
      '$2\\pi\\text{ rad}$',
    ],
    correct_index: 1,
    explanation:
      'In SHM, $x = A\\sin(\\omega t)$ and $a = -\\omega^2 A\\sin(\\omega t) = \\omega^2 A\\sin(\\omega t + \\pi)$. Thus acceleration and displacement differ in phase by **$\\pi\\text{ rad}$** ($180^\\circ$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440168',
    chapter_id: PHY_OSC,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'A spring is stretched by $5\\text{ cm}$ by a force of $10\\text{ N}$. The time period of oscillations when a mass of $2\\text{ kg}$ is suspended by it is:',
    image_url: null,
    options: [
      '$0.0628\\text{ s}$',
      '$6.28\\text{ s}$',
      '$3.14\\text{ s}$',
      '$0.628\\text{ s}$',
    ],
    correct_index: 3,
    explanation:
      'Spring constant $k = F/x = 10 / 0.05 = 200\\text{ N/m}$. Time period $T = 2\\pi\\sqrt{\\dfrac{m}{k}} = 2\\pi\\sqrt{\\dfrac{2}{200}} = \\dfrac{2\\pi}{10} \\approx 0.628\\text{ s}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440169',
    chapter_id: PHY_OSC,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Identify the function which represents a **periodic** motion that is **non-oscillatory / non-SHM**, versus a **simple harmonic motion**: specifically, which phase-distance displacement gives equal kinetic and potential energy ($K = U$)?',
    image_url: null,
    options: [
      '$x = \\pm \\dfrac{A}{2}$',
      '$x = \\pm \\dfrac{A}{\\sqrt{2}}$',
      '$x = \\pm \\dfrac{A}{4}$',
      '$x = \\pm \\dfrac{\\sqrt{3}A}{2}$',
    ],
    correct_index: 1,
    explanation:
      'Setting $K = U \\Rightarrow \\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}kx^2 \\Rightarrow A^2 = 2x^2 \\Rightarrow x = \\pm \\dfrac{A}{\\sqrt{2}}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440170',
    chapter_id: PHY_OSC,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'The displacement of a particle executing SHM is given by $x = 3\\sin(\\omega t) + 4\\cos(\\omega t)\\text{ cm}$. What is the resultant amplitude of the oscillation?',
    image_url: null,
    options: [
      '$7\\text{ cm}$',
      '$5\\text{ cm}$',
      '$1\\text{ cm}$',
      '$25\\text{ cm}$',
    ],
    correct_index: 1,
    explanation:
      'Since $\\sin(\\omega t)$ and $\\cos(\\omega t)$ are $90^\\circ$ out of phase, resultant amplitude is $A = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5\\text{ cm}$.',
    difficulty: 'easy',
  },

  // ================= CH 14: WAVES (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440171',
    chapter_id: PHY_WAVES,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A closed organ pipe and an open organ pipe have their **first overtones** identical in frequency. What is the ratio of the length of the closed pipe to that of the open pipe ($L_c : L_o$)?',
    image_url: null,
    options: [
      '$3 : 4$',
      '$4 : 3$',
      '$1 : 2$',
      '$2 : 3$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 14: First overtone of closed organ pipe is $3\\nu_{1,c} = \\dfrac{3v}{4L_c}$ (third harmonic); first overtone of open pipe is $2\\nu_{1,o} = \\dfrac{2v}{2L_o} = \\dfrac{v}{L_o}$. Equating gives $\\dfrac{3v}{4L_c} = \\dfrac{v}{L_o} \\Rightarrow \\dfrac{L_c}{L_o} = \\dfrac{3}{4}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440172',
    chapter_id: PHY_WAVES,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'An organ pipe closed at one end has fundamental frequency $1500\\text{ Hz}$. The maximum number of **overtones** generated by this pipe which a normal person can hear (upper audible limit $20{,}000\\text{ Hz}$) is:',
    image_url: null,
    options: [
      '$14$',
      '$13$',
      '$6$',
      '$9$',
    ],
    correct_index: 2,
    explanation:
      'Closed organ pipe produces odd harmonics: $\\nu_k = (2k + 1)\\nu_1 = (2k + 1)\\times 1500\\text{ Hz}$, where $k$ is the overtone number ($k = 1, 2, \\dots$). Requiring $(2k + 1) \\times 1500 \\le 20000 \\Rightarrow 2k + 1 \\le 13.33 \\Rightarrow k \\le 6$ (harmonics $3, 5, 7, 9, 11, 13$, i.e., **6 overtones**).',
    difficulty: 'hard',
  },
  {
    id: '44444444-4444-4444-8444-444444440173',
    chapter_id: PHY_WAVES,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'In a guitar, two strings $A$ and $B$ made of the same material are slightly out of tune and produce beats of frequency $6\\text{ Hz}$. When tension in $B$ is slightly **decreased**, the beat frequency increases to $7\\text{ Hz}$. If the frequency of $A$ is $530\\text{ Hz}$, the original frequency of $B$ is:',
    image_url: null,
    options: [
      '$536\\text{ Hz}$',
      '$537\\text{ Hz}$',
      '$523\\text{ Hz}$',
      '$524\\text{ Hz}$',
    ],
    correct_index: 3,
    explanation:
      'Initially $|530 - \\nu_B| = 6 \\Rightarrow \\nu_B = 536\\text{ Hz}$ or $524\\text{ Hz}$. Since $\\nu \\propto \\sqrt{T}$, decreasing tension lowers $\\nu_B$. Lowering $\\nu_B$ increases $|530 - \\nu_B|$ from $6$ to $7\\text{ Hz}$ ONLY when $\\nu_B < 530\\text{ Hz}$, so original $\\nu_B = 524\\text{ Hz}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440174',
    chapter_id: PHY_WAVES,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'With propagation of **longitudinal waves** through a medium, the quantity transmitted is:',
    image_url: null,
    options: [
      'Matter',
      'Energy',
      'Energy and matter both',
      'Energy, matter, and momentum',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 11 Ch. 14: During wave propagation, particles oscillate locally about their mean positions without net displacement of matter; the disturbance transfers **energy** (and momentum), NOT matter.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440175',
    chapter_id: PHY_WAVES,
    subject: 'physics',
    pyq_year: 2018,
    question_text:
      'The fundamental frequency in an **open organ pipe** is equal to the **third harmonic** of a **closed organ pipe**. If the length of the closed organ pipe is $20\\text{ cm}$, the length of the open organ pipe is:',
    image_url: null,
    options: [
      '$13.2\\text{ cm}$',
      '$8\\text{ cm}$',
      '$12.5\\text{ cm}$',
      '$16\\text{ cm}$',
    ],
    correct_index: 0,
    explanation:
      'Fundamental of open pipe $\\dfrac{v}{2L_o}$ equals third harmonic of closed pipe $\\dfrac{3v}{4L_c} \\Rightarrow L_o = \\dfrac{2L_c}{3} = \\dfrac{2 \\times 20}{3} = 13.3\\text{ cm} \\approx 13.2\\text{ cm}$.',
    difficulty: 'medium',
  },
];
