import type { Mindmap, Question, Synopsis } from '../../types/database';

const PHY12_CHARGES = '00000000-0000-4000-8001-000000120001';
const PHY12_CURRENT = '00000000-0000-4000-8001-000000120003';
const PHY12_MOVING_MAG = '00000000-0000-4000-8001-000000120004';
const PHY12_MATTER_MAG = '00000000-0000-4000-8001-000000120005';

export const PHYSICS_12_PART1_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220116',
    chapter_id: PHY12_CHARGES,
    markdown_content: `## 1. Electric Charge & Coulomb's Law
- **Basic Properties:** Charge is **conserved**, **additive**, **quantised** ($q = \\pm ne$, where $e = 1.6 \\times 10^{-19}\\text{ C}$), and **relativistically invariant** (independent of speed, unlike mass!).
- **Coulomb's Law:** $F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{|q_1 q_2|}{r^2}$, where $\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$ and $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{m}^{-2}$.
  - In a medium of dielectric constant $K$: $F_{\\text{med}} = F_{\\text{vac}} / K$ (force between two charges directly due to each other stays same; net force reduces due to induced polarisation).
  - **Superposition Principle:** Net force on any charge is vector sum of individual two-body forces.

---

## 2. Electric Field ($\\vec{E}$) & Electric Dipole
- **Electric Field Intensity:** $\\vec{E} = \\lim_{q_0 \\to 0}\\dfrac{\\vec{F}}{q_0} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\hat{r}$ ($\\text{N/C}$ or $\\text{V/m}$).
- **Electric Field Lines:** Originate on $+q$, end on $-q$ (never form closed loops in electrostatics!), **never intersect**, tangent gives $\\vec{E}$ direction, line density $\\propto |\\vec{E}|$, perpendicular to conductor surfaces, and **absent inside a conductor**.
- **Electric Dipole ($\\vec{p} = q\\cdot 2\\vec{a}$, directed from $-q$ to $+q$):**
  - **Axial Line ($r \\gg a$):** $\\vec{E}_{\\text{axial}} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2\\vec{p}}{r^3}$ (**parallel** to $\\vec{p}$).
  - **Equatorial Line ($r \\gg a$):** $\\vec{E}_{\\text{eq}} = -\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{\\vec{p}}{r^3}$ (**antiparallel** to $\\vec{p}$; $|\\vec{E}_{\\text{axial}}| = 2|\\vec{E}_{\\text{eq}}|$ at same $r$).
  - **In Uniform Field $\\vec{E}$:** Net force **$F_{\\text{net}} = 0$** always; Torque **$\\vec{\\tau} = \\vec{p}\\times\\vec{E}$** ($pE\\sin\\theta$). **Stable equilibrium** at $\\theta = 0^\\circ$, **unstable** at $\\theta = 180^\\circ$. *(In a **non-uniform** field, both net force AND torque act on dipole!)*

---

## 3. Electric Flux & Gauss's Law Applications
- **Electric Flux:** $\\Phi_E = \\int \\vec{E}\\cdot d\\vec{A} = E A\\cos\\theta$ ($\\text{N m}^2\\text{ C}^{-1}$, scalar; $\\theta$ is between $\\vec{E}$ and **outward area normal**).
- **Gauss's Law:** Total flux through any closed Gaussian surface equals $\\dfrac{q_{\\text{enclosed}}}{\\varepsilon_0}$ (independent of surface shape/size and charges outside!).
  - Cube symmetry: charge $q$ at centre $\\Rightarrow \\Phi_{\\text{face}} = \\dfrac{q}{6\\varepsilon_0}$; charge $q$ at one corner of cube $\\Rightarrow \\Phi_{\\text{cube}} = \\dfrac{q}{8\\varepsilon_0}$ and $\\Phi_{\\text{each opposite face}} = \\dfrac{q}{24\\varepsilon_0}$.

| Charge Distribution | Electric Field Formula ($E$) | Spatial Dependence |
|---|---|---|
| **Infinitely Long Straight Wire ($\\lambda$)** | $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$ | $E \\propto 1/r$ (radial) |
| **Infinite Plane Sheet ($\\sigma$)** | $E = \\dfrac{\\sigma}{2\\varepsilon_0}$ | **Independent of distance $r$!** |
| **Thin Spherical Shell ($Q, R$)** | Inside ($r < R$): **$E = 0$**; Outside ($r \\ge R$): $\\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$ | Inside $0$; Outside $\\propto 1/r^2$ |`,
    trap_lines: [
      'Electric charge is invariant under relativistic motion (independent of observer speed), unlike relativistic mass.',
      'Dipole field decays as 1/r^3 (NOT 1/r^2), and at equal far distance r, axial field strength is TWICE the equatorial field strength and opposite in direction to equatorial field!',
      'In a uniform electric field, a dipole experiences zero net force (only torque), whereas in a non-uniform electric field it experiences both net force and torque.',
      'Gauss’s Law flux Φ = q_in/ε0 depends ONLY on enclosed charge inside the closed surface—NOT on charges outside, NOR on the shape/size of the Gaussian surface (though electric field E on the surface depends on ALL charges inside and outside!).',
      'Electrostatic field lines NEVER form closed loops because the electrostatic field is conservative.',
      'For an infinite uniform non-conducting plane sheet of surface charge density σ, E = σ/(2ε0) is completely INDEPENDENT of distance r; near a charged conductor surface, E = σ/ε0.',
      'If a dipole is placed at θ = 180° (antiparallel to E), torque is zero but equilibrium is UNSTABLE; stable equilibrium is only at θ = 0°.',
      'Electric field inside a uniformly charged hollow spherical shell is strictly ZERO everywhere, even though electric potential inside is constant non-zero (kQ/R).',
      'Charging a body by induction does NOT involve any physical contact and the inducing body loses zero charge.',
      'If an electric charge q is placed at one corner of a cube, flux through each of the 3 adjacent faces is ZERO and through the whole cube is q/(8ε0).',
    ],
    revision_capsule: [
      'Quantisation q = ±ne; Coulomb F = k q1 q2 / r^2; Medium reduces F by 1/K.',
      'Dipole p = q(2a) from -q to +q; E_axial = 2kp/r^3, E_eq = -kp/r^3.',
      'Dipole in uniform E: F_net = 0, τ = p × E (stable θ = 0°, unstable 180°).',
      'Gauss Law: ∮ E·dA = q_in / ε0; Infinite wire E = λ/(2πε0 r).',
      'Plane sheet E = σ/(2ε0) (independent of r); Charged conductor surface E = σ/ε0.',
      'Charged spherical shell: E_inside = 0, E_outside = kQ/r^2.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220117',
    chapter_id: PHY12_CURRENT,
    markdown_content: `## 1. Electric Current, Drift Velocity & Ohm's Law
- **Current:** $I = \\dfrac{dq}{dt}$ (scalar! Does **not** obey vector addition). Current density $\\vec{J} = \\dfrac{\\Delta I}{\\Delta A}\\hat{n}$ is a **vector**.
- **Drift Velocity ($v_d$) & Mobility ($\\mu$):**
  $$\\vec{v}_d = -\\frac{e\\vec{E}}{m}\\tau, \\qquad I = n e A v_d, \\qquad \\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$$
- **Microscopic Ohm's Law:** $\\vec{J} = \\sigma\\vec{E}$, where **conductivity** $\\sigma = \\dfrac{1}{\\rho} = \\dfrac{n e^2 \\tau}{m}$ and **resistivity** $\\rho = \\dfrac{m}{n e^2 \\tau}$.
  - **Ohm's Law Limitations (Non-ohmic devices):** Semiconductor $p-n$ diodes, vacuum tubes, electrolytes, and **$GaAs$** (exhibits **negative differential resistance** region!).

---

## 2. Resistance, Wire Stretching & Temperature Dependence
- **Resistance ($R = \\rho L / A$):**
  - **Stretching / Compressing Wire (Constant Volume $V = AL$):**
    $$R = \\rho\\frac{L^2}{V} = \\rho\\frac{V}{A^2} \\propto L^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$$
    *If a wire is stretched to $n$ times its length, resistance increases **$n^2$ times**! Resistivity $\\rho$ remains **unchanged**.*
- **Temperature Coefficient ($\\alpha = \\dfrac{R_2 - R_1}{R_1 \\Delta T}$):** $\\rho_T = \\rho_0 [1 + \\alpha(T - T_0)]$.
  - **Metals:** $\\alpha > 0$ ($T\\uparrow \\Rightarrow \\tau\\downarrow \\Rightarrow \\rho\\uparrow$).
  - **Semiconductors & Electrolytes:** $\\alpha < 0$ ($T\\uparrow \\Rightarrow$ carrier concentration $n\\uparrow$ exponentially, dominating $\\tau\\downarrow \\Rightarrow \\rho\\downarrow$!).
  - **Standard Alloys (Manganin, Constantan, Nichrome):** High $\\rho$ and **negligibly small $\\alpha$** (used for standard resistance coils).

---

## 3. Electric Power, Cells, Kirchhoff's Rules & Wheatstone Bridge
- **Joule Heating & Power:** $P = VI = I^2 R = \\dfrac{V^2}{R}$ (Series bulbs: same $I \\Rightarrow P \\propto R \\Rightarrow$ lower-wattage rated bulb glows **brighter**! Parallel bulbs: same $V \\Rightarrow P \\propto 1/R \\Rightarrow$ higher-wattage bulb glows brighter!).
- **Cell EMF ($\\mathcal{E}$), Terminal Voltage ($V$) & Internal Resistance ($r$):**
  - **Discharging:** $V = \\mathcal{E} - Ir$ ($V < \\mathcal{E}$); **Charging:** $V = \\mathcal{E} + Ir$ ($V > \\mathcal{E}$); **Open circuit ($I = 0$):** $V = \\mathcal{E}$.
  - **Parallel Combination of Two Unequal Cells ($\\mathcal{E}_1, r_1$ & $\\mathcal{E}_2, r_2$):**
    $$\\mathcal{E}_{\\text{eq}} = \\frac{\\mathcal{E}_1/r_1 + \\mathcal{E}_2/r_2}{1/r_1 + 1/r_2} = \\frac{\\mathcal{E}_1 r_2 + \\mathcal{E}_2 r_1}{r_1 + r_2}, \\qquad \\frac{1}{r_{\\text{eq}}} = \\frac{1}{r_1} + \\frac{1}{r_2}$$
  - **Maximum Power Transfer:** External resistor $R$ receives maximum power when **$R = r_{\\text{eq}}$** ($P_{\\max} = \\dfrac{\\mathcal{E}^2}{4r}$, efficiency $50\\%$).
- **Kirchhoff's Laws:**
  1. **Junction Rule ($\\sum I = 0$):** Law of **Conservation of Charge**.
  2. **Loop Rule ($\\sum \\Delta V = 0$):** Law of **Conservation of Energy** (electrostatic field is conservative).
- **Wheatstone Bridge:** Balanced condition (zero galvanometer current $I_g = 0$) when $\\dfrac{P}{Q} = \\dfrac{R}{S}$ (remains balanced even if battery and galvanometer are interchanged!).`,
    trap_lines: [
      'Electric current has both magnitude and direction yet is a SCALAR quantity because it adds algebraically rather than obeying vector addition.',
      'Stretching a wire to n times its original length increases its resistance n^2 times (R ∝ L^2 at fixed volume), whereas resistivity ρ remains strictly unchanged.',
      'For small fractional stretch (ΔL/L <= 5%), ΔR/R = 2(ΔL/L), whereas for doubling length (100% increase), R becomes 4R (300% increase—do NOT use differential shortcut!).',
      'Metals have positive α (ρ increases with T due to shorter relaxation time τ), whereas semiconductors have NEGATIVE α (ρ drops sharply as carrier density n rises exponentially).',
      'Terminal potential difference V is LESS than EMF during discharging (E - Ir) but GREATER than EMF during charging (E + Ir).',
      'When two identical bulbs rated for the same voltage (say 40 W and 100 W at 220 V) are connected in SERIES across 220 V, the 40 W bulb has higher resistance and glows BRIGHTER!',
      'Kirchhoff’s First Law (junction rule) expresses Conservation of Charge, while Kirchhoff’s Second Law (loop rule) expresses Conservation of Energy.',
      'Manganin and Constantan are chosen for standard resistors because they combine high resistivity with an exceedingly small temperature coefficient α.',
      'In a non-uniform cross-section wire carrying steady DC current, current I is uniform, while current density J, electric field E, and drift speed vd all vary inversely with area A.',
      'At balanced Wheatstone bridge condition (P/Q = R/S), interchanging the galvanometer and the battery leaves the null balance undisturbed.',
    ],
    revision_capsule: [
      'I = n e A vd; vd = (eE/m)τ; μ = vd/E; ρ = m/(n e^2 τ).',
      'Wire stretched by n× -> R_new = n^2 R (ρ depends ONLY on material & T).',
      'Metals α > 0; Semiconductors α < 0; Manganin/Constantan α ≈ 0.',
      'Cell discharging: V = E - Ir; Charging: V = E + Ir; Max power when R = r.',
      'Parallel cells: E_eq = (E1/r1 + E2/r2) / (1/r1 + 1/r2).',
      'Kirchhoff Junction = Charge conserved; Loop = Energy conserved; Bridge P/Q = R/S.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220118',
    chapter_id: PHY12_MOVING_MAG,
    markdown_content: `## 1. Magnetic Force & Motion of Charged Particle
- **Lorentz Force:** $\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$. Magnetic component $\\vec{F}_m = q(\\vec{v}\\times\\vec{B})$ is always $\\perp$ to $\\vec{v} \\Rightarrow$ **does ZERO work** (speed & KE stay constant; velocity direction changes!).
- **Trajectory in Uniform $\\vec{B}$:**
  - $\\theta = 0^\\circ$ or $180^\\circ \\Rightarrow$ Straight line (undeviated).
  - $\\theta = 90^\\circ \\Rightarrow$ **Circular path:** Radius $r = \\dfrac{mv}{qB} = \\dfrac{\\sqrt{2mK}}{qB}$, Angular speed $\\omega = \\dfrac{qB}{m}$, and Time Period **$T = \\dfrac{2\\pi m}{qB}$** (**completely independent of speed $v$, energy $K$, and radius $r$!**).
  - Arbitrary $\\theta \\Rightarrow$ **Helical path** with $r = \\dfrac{mv\\sin\\theta}{qB}$ and **Pitch** $p = (v\\cos\\theta)T = \\dfrac{2\\pi m v\\cos\\theta}{qB}$.
- **Velocity Selector:** Crossed $\\vec{E} \\perp \\vec{B}$ passes undeflected particles with speed **$v = \\dfrac{E}{B}$** (independent of $q$ and $m$).

---

## 2. Force on Conductors, Biot–Savart & Ampere's Laws
- **Current-Carrying Conductor:** $\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B})$ ($L_{\\text{eff}}$ is vector from start to end; **zero net force on any closed loop in uniform $\\vec{B}$!**).
- **Two Parallel Currents:** Force per unit length $\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ (**attractive** for parallel currents, **repulsive** for antiparallel currents). Defines the **Ampere**.
- **Biot–Savart Law:** $d\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l}\\times\\vec{r}}{r^3}$ ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$).
  - **Circular Arc ($\\theta$ rad):** $B = \\dfrac{\\mu_0 I\\theta}{4\\pi R}$ (Full loop centre: $\\dfrac{\\mu_0 I}{2R}$).
  - **Axis of Circular Coil ($N$ turns, distance $x$):** $B = \\dfrac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$.
- **Ampere's Circuital Law:** $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enclosed}}$.
  - **Infinite Straight Wire:** $B = \\dfrac{\\mu_0 I}{2\\pi r}$.
  - **Thick Cylindrical Wire (Radius $R$):** Inside ($r < R$) **$B = \\dfrac{\\mu_0 I r}{2\\pi R^2} \\propto r$**; Outside ($r > R$) $B \\propto 1/r$.
  - **Long Straight Solenoid ($n = N/L$):** Inside $B = \\mu_0 n I$ (independent of cross-section area!); at edges $B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I$.

---

## 3. Magnetic Dipole Moment & Moving Coil Galvanometer
- **Current Loop as Magnetic Dipole:** $\\vec{m} = N I \\vec{A}$; Torque $\\vec{\\tau} = \\vec{m}\\times\\vec{B} = NIAB\\sin\\theta$.
- **Moving Coil Galvanometer (MCG):** Uses soft-iron cylinder + concave poles for **radial magnetic field** ($\\tau = NIAB = k\\phi$, linear scale!).
  - **Current Sensitivity:** $I_s = \\dfrac{\\phi}{I} = \\dfrac{NBA}{k}$.
  - **Voltage Sensitivity:** $V_s = \\dfrac{\\phi}{V} = \\dfrac{NBA}{k R} = \\dfrac{I_s}{R}$. *(Trap: doubling $N$ doubles $I_s$, but wire length & $R$ also double, leaving **$V_s$ unchanged**!)*
- **Meter Conversions:**
  - **Ammeter** = MCG + **small Shunt resistance $S$ in PARALLEL**: $S = \\dfrac{I_g G}{I - I_g}$ (Ideal ammeter $R = 0$).
  - **Voltmeter** = MCG + **high Multiplier resistance $R_s$ in SERIES**: $R_s = \\dfrac{V}{I_g} - G$ (Ideal voltmeter $R = \\infty$).`,
    trap_lines: [
      'A magnetic field B NEVER changes the speed or kinetic energy of a charged particle because the magnetic Lorentz force q(v × B) is always perpendicular to velocity v.',
      'Time period T = 2πm/(qB) and angular frequency ω = qB/m of a charge in uniform magnetic field are completely INDEPENDENT of particle speed and circular radius!',
      'Parallel conductors carrying currents in the SAME direction ATTRACT each other, whereas parallel electron beams in vacuum REPEL electrostatically (at ordinary speeds Fe > Fm)!',
      'Doubling the number of turns N in a Moving Coil Galvanometer doubles its Current Sensitivity (NBA/k), while its Voltage Sensitivity (NBA/kR) generally stays UNCHANGED because coil resistance R also doubles!',
      'Any arbitrarily shaped CLOSED current loop placed in a UNIFORM magnetic field experiences ZERO net translational force (though it may experience torque).',
      'Inside a long solid cylindrical wire carrying uniform current, magnetic field B INCREASES linearly with radial distance (B ∝ r), whereas outside it decays as 1/r.',
      'To convert a galvanometer into an ammeter, connect a LOW resistance (shunt) in PARALLEL; into a voltmeter, connect a HIGH resistance in SERIES.',
      'Velocity selector condition v = E/B passes charged particles undeflected regardless of their charge q or mass m.',
      'Magnetic field inside a long solenoid (μ0 n I) depends ONLY on turns per unit length n and current I—completely independent of solenoid radius or length (far from ends).',
      'At the ends of a very long solenoid, the magnetic field B drops to half (μ0 n I / 2) of the central interior field.',
    ],
    revision_capsule: [
      'Lorentz F = q(E + v × B); Magnetic force does zero work (KE constant).',
      'Circular motion in B: r = mv/(qB) = √(2mK)/(qB); T = 2πm/(qB) indep of v.',
      'Wire force/length: F/L = μ0 I1 I2 / (2π d) (same dir attract, opp repel).',
      'Biot-Savart centre: B = μ0 I/(2R); Long wire: μ0 I/(2π r); Solenoid: μ0 n I.',
      'MCG: Is = NBA/k, Vs = NBA/(kR) (increasing N does not guarantee higher Vs).',
      'Ammeter: low shunt S = Ig G/(I - Ig) parallel; Voltmeter: high Rs = V/Ig - G series.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220119',
    chapter_id: PHY12_MATTER_MAG,
    markdown_content: `## 1. Bar Magnet & Gauss's Law in Magnetism
- **Bar Magnet as Equivalent Solenoid:** Dipole moment $\\vec{m} = q_m (2\\vec{l})$ from S to N pole ($\\text{A m}^2$ or $\\text{J/T}$).
  - **Axial Field ($r \\gg l$):** $B_{\\text{axial}} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2m}{r^3}$ (**parallel** to $\\vec{m}$).
  - **Equatorial Field ($r \\gg l$):** $B_{\\text{eq}} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r^3}$ (**antiparallel** to $\\vec{m}$).
  - **Cutting a Bar Magnet ($m = q_m \\cdot 2l$):** Cut **transversely** into $n$ equal parts $\\Rightarrow$ $q_m$ unchanged, $l$ divides by $n$, so $m' = m/n$; cut **longitudinally** (along axis) into $n$ strips $\\Rightarrow$ pole strength & $m$ both divide by $n$! Bending a straight magnet of length $L$ and moment $m$ into a semicircular arc gives $m_{\\text{new}} = \\dfrac{2m}{\\pi}$.
- **Torque & Potential Energy in Uniform $\\vec{B}$:** $\\vec{\\tau} = \\vec{m}\\times\\vec{B}$, $U = -\\vec{m}\\cdot\\vec{B} = -mB\\cos\\theta$ (minimum/stable at $\\theta = 0^\\circ$, max/unstable at $\\theta = 180^\\circ$; work to rotate $0^\\circ \\to \\theta$ is $W = mB(1 - \\cos\\theta)$).
- **Gauss's Law in Magnetism:**
  $$\\oint \\vec{B}\\cdot d\\vec{A} = 0$$
  Magnetic field lines ALWAYS form **closed continuous loops**; isolated magnetic monopoles do **not** exist!

---

## 2. Magnetisation ($M$), Intensity ($H$) & Susceptibility ($\\chi$)
- **Fundamental Relations:** Total field inside material: $\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu\\vec{H}$, where:
  - Magnetic Susceptibility $\\chi = \\dfrac{M}{H}$ (dimensionless!).
  - Relative Permeability $\\mu_r = \\dfrac{\\mu}{\\mu_0} = 1 + \\chi$.

---

## 3. Diamagnetic, Paramagnetic & Ferromagnetic Materials
| Property | Diamagnetic | Paramagnetic | Ferromagnetic |
|---|---|---|---|
| **Origin** | Paired electrons (induced orbital dipole) | Permanent dipoles (unpaired $e^-$) | Strong exchange coupling (**Domains**) |
| **Behaviour in Non-Uniform $\\vec{B}$** | Weakly **repelled** (strong $\\to$ weak) | Weakly **attracted** (weak $\\to$ strong) | Strongly **attracted** (weak $\\to$ strong) |
| **Susceptibility ($\\chi$)** | **Small & Negative** ($-1 \\le \\chi < 0$) | **Small & Positive** ($0 < \\chi < \\epsilon$) | **Very Large & Positive** ($\\chi \\gg 1$) |
| **Relative Permeability ($\\mu_r$)** | **$0 \\le \\mu_r < 1$** | $1 < \\mu_r < 1 + \\epsilon$ | **$\\mu_r \\gg 1$** |
| **Temperature Dependence** | **Independent of $T$** | **Curie's Law:** $\\chi = \\dfrac{C}{T}$ ($\\chi \\propto 1/T$) | Decreases with $T$; becomes **para above $T_c$** |
| **NCERT Examples** | **Bi, Cu, Pb, Si, $N_2$, $H_2O$, NaCl** | **Al, Na, Ca, $O_2$ (liquid/gas), $CuCl_2$** | **Fe, Co, Ni, Gadolinium, Alnico** |

- **Superconductors (Meissner Effect):** Perfect diamagnetism at cryogenic $T$: **$B_{\\text{inside}} = 0$**, **$\\mu_r = 0$**, and **$\\chi = -1$**!
- **Curie–Weiss Law:** Above Curie temperature $T_c$, a ferromagnetic substance turns paramagnetic obeying $\\chi = \\dfrac{C}{T - T_c}$ (e.g., Fe $T_c \\approx 1043\\text{ K}$).`,
    trap_lines: [
      'Magnetic field lines ALWAYS form closed continuous loops inside and outside a magnet (Gauss’s law ∮ B·dA = 0), unlike electric field lines which start and end on charges.',
      'Susceptibility χ of a DIAMAGNETIC substance is small, negative, and completely INDEPENDENT of temperature!',
      'A superconductor exhibits perfect diamagnetism (Meissner effect): internal magnetic field B = 0, relative permeability μr = 0, and susceptibility χ = -1.',
      'Above the Curie temperature Tc, ferromagnetic materials lose domain alignment and transition reversibly into PARAMAGNETIC materials obeying χ = C / (T - Tc).',
      'Paramagnetic susceptibility obeys Curie’s Law (χ ∝ μ0 / T): cooling a paramagnet increases its magnetisation, whereas heating weakens it.',
      'Cutting a bar magnet of magnetic moment M either transversely into two halves OR longitudinally into two thin halves ALWAYS halves its magnetic moment to M/2!',
      'Bending a straight bar magnet of moment M into a semicircular arc reduces its effective pole separation from L to 2R = 2L/π, making new moment M_new = 2M/π.',
      'In a non-uniform magnetic field, diamagnetic liquids/solids move from STRONGER to WEAKER regions (U-tube liquid depresses in the field arm!), whereas para/ferromagnetic move weak -> strong.',
      'Magnetic intensity H = nI depends ONLY on free external conduction currents, NOT on the medium’s magnetisation (whereas total B = μ0(H + M) depends strongly on the core!).',
      'Nitrogen (N2) and water (H2O) are diamagnetic, whereas oxygen (O2, with two unpaired π* electrons) is classically PARAMAGNETIC!',
    ],
    revision_capsule: [
      'Gauss law in magnetism: ∮ B·dA = 0 (no monopoles, closed loops always).',
      'B = μ0(H + M) = μ0(1 + χ)H; μr = 1 + χ.',
      'Diamagnetic: -1 <= χ < 0, μr < 1, indep of T (Bi, Cu, H2O, superconductor χ = -1).',
      'Paramagnetic: χ > 0 small, Curie law χ = C/T (Al, O2, Na).',
      'Ferromagnetic: χ >> 1 domains, becomes paramagnetic above Tc (Fe, Co, Ni, Gd).',
      'Cutting magnet either along or across halves M; Semicircle arc M_new = 2M/π.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_12_PART1_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330116',
    chapter_id: PHY12_CHARGES,
    title: 'Electric Charges, Dipole & Gauss Law Applications',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Electric Charges & Fields"] --> B["Coulomb & Dipole"]
  A --> C["Gauss's Law: Φ = q_in / ε0"]

  B --> B1["Charge quantized (ne) & invariant; F_med = F0 / K"]
  B --> B2["Dipole: E_axial = 2kp/r³ | E_eq = -kp/r³"]
  B --> B3["Uniform E: F_net = 0, τ = p × E (stable θ=0°)"]

  C --> C1["Infinite Wire: E = λ / (2π ε0 r)"]
  C --> C2["Infinite Sheet: E = σ / (2ε0) [Indep of r!]"]
  C --> C3["Spherical Shell: E_in = 0 | E_out = kQ / r²"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330117',
    chapter_id: PHY12_CURRENT,
    title: 'Current Electricity: Drift, Cells & Kirchhoff',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Current Electricity"] --> B["Drift & Resistivity"]
  A --> C["Cells & Power"]
  A --> D["Kirchhoff & Bridge"]

  B --> B1["I = n e A vd | ρ = m / (n e² τ)"]
  B --> B2["Stretched Wire n×: R_new = n² R (ρ unchanged)"]
  B --> B3["Metals α > 0 | Semiconductors α < 0 | Manganin α ≈ 0"]

  C --> C1["Discharging V = E - Ir | Charging V = E + Ir"]
  C --> C2["Max Power to Load when R = r | Series: lower W glows"]

  D --> D1["Junction (ΣI=0): Charge | Loop (ΣΔV=0): Energy"]
  D --> D2["Wheatstone Bridge Null: P/Q = R/S"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330118',
    chapter_id: PHY12_MOVING_MAG,
    title: 'Moving Charges, Biot-Savart, Ampere & Galvanometer',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Moving Charges & Magnetism"] --> B["Lorentz Force"]
  A --> C["Magnetic Fields"]
  A --> D["Galvanometer Conversions"]

  B --> B1["F = q(v × B) does ZERO work (speed const)"]
  B --> B2["Circle r = mv/(qB), T = 2πm/(qB) indep of v"]

  C --> C1["Circular Loop: μ0 I/(2R) | Wire: μ0 I/(2πr)"]
  C --> C2["Solenoid: B = μ0 n I | Parallel Currents Attract"]

  D --> D1["Ammeter: Low Shunt S parallel [S = Ig G / (I-Ig)]"]
  D --> D2["Voltmeter: High Rs series [Rs = V/Ig - G]"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330119',
    chapter_id: PHY12_MATTER_MAG,
    title: 'Magnetism & Matter: Bar Magnet & Magnetic Classes',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Magnetism and Matter"] --> B["Bar Magnet & Gauss Law"]
  A --> C["Magnetic Properties (μr = 1 + χ)"]

  B --> B1["∮ B·dA = 0 (Closed loops, no monopoles)"]
  B --> B2["τ = m × B | U = -m·B | Cut -> M/2"]

  C --> C1["Diamagnetic: -1 <= χ < 0 (Bi, Cu, Supercond χ=-1)"]
  C --> C2["Paramagnetic: χ = C/T small +ve (Al, O2)"]
  C --> C3["Ferromagnetic: χ >> 1 domains (Fe, Ni -> Para > Tc)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_12_PART1_QUESTIONS: Question[] = [
  // ================= CH 1: ELECTRIC CHARGES & FIELDS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440501',
    chapter_id: PHY12_CHARGES,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A thin spherical shell is given a charge $q = +4\\,\\mu\\text{C}$, uniformly distributed over its surface. Consider a point $P$ outside the shell at distance $2\\text{ m}$ from its centre. If the radius of the shell is $1\\text{ m}$, what is the ratio of electric field inside the shell (at $0.5\\text{ m}$) to that at point $P$?',
    image_url: null,
    options: [
      '$0$',
      '$1 : 4$',
      '$4 : 1$',
      '$16 : 1$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 1 (Gauss\'s Law): Inside a uniformly charged spherical shell ($r < R$), no charge is enclosed by the concentric Gaussian sphere, so $E_{\\text{inside}} = 0$. Therefore the ratio is $0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440502',
    chapter_id: PHY12_CHARGES,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'An electric dipole is placed at an angle of $30^\\circ$ with an electric field of intensity $2 \\times 10^5\\text{ N/C}$. It experiences a torque equal to $4\\text{ N m}$. Calculate the magnitude of charge on the dipole, if the dipole length is $2\\text{ cm}$:',
    image_url: null,
    options: [
      '$2\\text{ mC}$',
      '$8\\text{ mC}$',
      '$6\\text{ mC}$',
      '$4\\text{ mC}$',
    ],
    correct_index: 0,
    explanation:
      'Torque $\\tau = pE\\sin\\theta = (q \\cdot 2a)E\\sin 30^\\circ \\Rightarrow 4 = q(0.02)(2 \\times 10^5)(0.5) = 2000q \\Rightarrow q = 2 \\times 10^{-3}\\text{ C} = 2\\text{ mC}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440503',
    chapter_id: PHY12_CHARGES,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'If $\\oint_S \\vec{E}\\cdot d\\vec{S} = 0$ over a closed surface, then:',
    image_url: null,
    options: [
      'The electric field inside the surface is necessarily uniform',
      'The number of flux lines entering the surface must be equal to the number of flux lines leaving it',
      'The magnitude of electric field on the surface is constant',
      'All charges must necessarily be inside the surface',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 1: Zero net electric flux over a closed surface implies total inward flux equals total outward flux (net enclosed charge $q_{\\text{in}} = 0$, e.g., an electric dipole inside or no net charge).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440504',
    chapter_id: PHY12_CHARGES,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A spherical conductor of radius $10\\text{ cm}$ has a charge of $3.2 \\times 10^{-7}\\text{ C}$ distributed uniformly. What is the magnitude of electric field at a point $15\\text{ cm}$ from the centre of the sphere? ($\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$)',
    image_url: null,
    options: [
      '$1.28 \\times 10^5\\text{ N/C}$',
      '$1.28 \\times 10^6\\text{ N/C}$',
      '$1.28 \\times 10^7\\text{ N/C}$',
      '$1.28 \\times 10^4\\text{ N/C}$',
    ],
    correct_index: 0,
    explanation:
      'Outside the spherical conductor ($r = 0.15\\text{ m} > 0.10\\text{ m}$), $E = \\dfrac{kQ}{r^2} = \\dfrac{9 \\times 10^9 \\times 3.2 \\times 10^{-7}}{(0.15)^2} = \\dfrac{2880}{0.0225} = 1.28 \\times 10^5\\text{ N/C}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440505',
    chapter_id: PHY12_CHARGES,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'Two parallel infinite line charges with linear charge densities $+\\lambda\\text{ C/m}$ and $-\\lambda\\text{ C/m}$ are placed at a distance $2R$ in free space. What is the electric field mid-way between the two line charges?',
    image_url: null,
    options: [
      '$\\dfrac{\\lambda}{2\\pi\\varepsilon_0 R}\\text{ N/C}$',
      'Zero',
      '$\\dfrac{2\\lambda}{\\pi\\varepsilon_0 R}\\text{ N/C}$',
      '$\\dfrac{\\lambda}{\\pi\\varepsilon_0 R}\\text{ N/C}$',
    ],
    correct_index: 3,
    explanation:
      'Mid-way at distance $R$ from each wire, fields from $+\\lambda$ (away) and $-\\lambda$ (towards) point in the **same direction** and add: $E_{\\text{net}} = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 R} + \\dfrac{\\lambda}{2\\pi\\varepsilon_0 R} = \\dfrac{\\lambda}{\\pi\\varepsilon_0 R}$.',
    difficulty: 'medium',
  },

  // ================= CH 3: CURRENT ELECTRICITY (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440506',
    chapter_id: PHY12_CURRENT,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A wire of resistance $R$ is stretched uniformly until its length becomes **double** its original length (volume remaining constant). Its new resistance will be:',
    image_url: null,
    options: [
      '$2R$',
      '$4R$',
      '$R/2$',
      '$R/4$',
    ],
    correct_index: 1,
    explanation:
      'At constant volume $V = AL$, $R = \\rho\\dfrac{L^2}{V} \\propto L^2$. Doubling length ($2L$) quadruples resistance to $2^2 R = 4R$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440507',
    chapter_id: PHY12_CURRENT,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Resistance of a platinum wire of a platinum resistance thermometer at ice point ($0^\\circ\\text{C}$) is $5\\,\\Omega$ and at steam point ($100^\\circ\\text{C}$) is $5.23\\,\\Omega$. When inserted in a hot bath, its resistance is $5.795\\,\\Omega$. Calculate the temperature of the bath:',
    image_url: null,
    options: [
      '$345.65^\\circ\\text{C}$',
      '$245.65^\\circ\\text{C}$',
      '$145.65^\\circ\\text{C}$',
      '$300^\\circ\\text{C}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 3 Exercise: $T = \\dfrac{R_T - R_0}{R_{100} - R_0} \\times 100 = \\dfrac{5.795 - 5}{5.23 - 5} \\times 100 = \\dfrac{0.795}{0.23} \\times 100 = 345.65^\\circ\\text{C}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440508',
    chapter_id: PHY12_CURRENT,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Two resistors of resistance $100\\,\\Omega$ and $200\\,\\Omega$ are connected in **parallel** in an electrical circuit. The ratio of thermal energy developed in $100\\,\\Omega$ to that in $200\\,\\Omega$ in a given time is:',
    image_url: null,
    options: [
      '$1 : 2$',
      '$2 : 1$',
      '$1 : 4$',
      '$4 : 1$',
    ],
    correct_index: 1,
    explanation:
      'In parallel, voltage $V$ across both resistors is identical, so heat $H = \\dfrac{V^2}{R}t \\propto \\dfrac{1}{R}$. Hence $H_1 : H_2 = R_2 : R_1 = 200 : 100 = 2 : 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440509',
    chapter_id: PHY12_CURRENT,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'In an incandescent circuit, how does the **effective resistivity $\\rho$** of a **semiconductor** and a **copper conductor** change when their temperature is raised?',
    image_url: null,
    options: [
      'Both increase',
      'Copper increases, semiconductor decreases',
      'Copper decreases, semiconductor increases',
      'Both remain constant',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 3: In **copper (metal)**, $\\rho$ increases as temperature drops relaxation time $\\tau$. In **semiconductors**, charge carrier concentration $n$ rises exponentially with $T$, causing $\\rho = m/(ne^2\\tau)$ to **decrease** sharply.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440510',
    chapter_id: PHY12_CURRENT,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'For a cell of EMF $E$ and internal resistance $r$ connected across variable external resistance $R$, the terminal potential difference $V$ when the cell is **being charged** by current $I$ is:',
    image_url: null,
    options: [
      '$V = E - Ir$',
      '$V = E + Ir$',
      '$V = Ir$',
      '$V = E$',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 3: During discharging, $V = E - Ir < E$, whereas when an external charger pushes current $I$ into the positive terminal (**charging**), terminal voltage rises to $V = E + Ir > E$.',
    difficulty: 'easy',
  },

  // ================= CH 4: MOVING CHARGES & MAGNETISM (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440511',
    chapter_id: PHY12_MOVING_MAG,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A closely wound **solenoid** of $1000$ turns and cross-sectional area $2 \\times 10^{-4}\\text{ m}^2$ has length $0.5\\text{ m}$ and carries a current of $2\\text{ A}$. What is the magnetic field at its central interior? ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m/A}$)',
    image_url: null,
    options: [
      '$1.6\\pi \\times 10^{-3}\\text{ T}$',
      '$8\\pi \\times 10^{-4}\\text{ T}$',
      '$4\\pi \\times 10^{-4}\\text{ T}$',
      '$3.2\\pi \\times 10^{-3}\\text{ T}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 4: Number density of turns $n = N/L = 1000 / 0.5 = 2000\\text{ m}^{-1}$. Magnetic field inside long solenoid $B = \\mu_0 n I = (4\\pi \\times 10^{-7})(2000)(2) = 1.6\\pi \\times 10^{-3}\\text{ T}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440512',
    chapter_id: PHY12_MOVING_MAG,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A long straight wire of circular cross-section (radius $a$) carries a steady current $I$ uniformly distributed across its cross-section. The ratio of magnitudes of magnetic field at $r = a/2$ and $r = 2a$ from the axis is:',
    image_url: null,
    options: [
      '$1 : 1$',
      '$1 : 2$',
      '$2 : 1$',
      '$1 : 4$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 4 (Ampere\'s Law): Inside ($r = a/2$), $B_{\\text{in}} = \\dfrac{\\mu_0 I r}{2\\pi a^2} = \\dfrac{\\mu_0 I}{4\\pi a}$. Outside ($r = 2a$), $B_{\\text{out}} = \\dfrac{\\mu_0 I}{2\\pi (2a)} = \\dfrac{\\mu_0 I}{4\\pi a}$. Hence the ratio is $1 : 1$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440513',
    chapter_id: PHY12_MOVING_MAG,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'From Ampere\'s circuital law for a long straight wire of circular cross-section carrying steady current, which of the following holds inside the wire ($r < R$)?',
    image_url: null,
    options: [
      '$B \\propto r$',
      '$B \\propto 1/r$',
      '$B \\propto r^2$',
      '$B$ is zero inside',
    ],
    correct_index: 0,
    explanation:
      'Inside a uniform solid cylindrical conductor ($r < R$), enclosed current $I_{\\text{enc}} = I(r^2/R^2)$, giving $B(2\\pi r) = \\mu_0 I (r^2/R^2) \\Rightarrow B \\propto r$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440514',
    chapter_id: PHY12_MOVING_MAG,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'A proton and an $\\alpha$-particle enter a uniform magnetic field perpendicular to $\\vec{B}$ with the **same kinetic energy**. What is the ratio of the radii of their circular paths ($r_p : r_\\alpha$)?',
    image_url: null,
    options: [
      '$1 : 1$',
      '$1 : 2$',
      '$2 : 1$',
      '$1 : 4$',
    ],
    correct_index: 0,
    explanation:
      'Radius $r = \\dfrac{\\sqrt{2mK}}{qB} \\propto \\dfrac{\\sqrt{m}}{q}$ at fixed $K, B$. For $\\alpha$-particle, $m_\\alpha = 4m_p$ and $q_\\alpha = 2q_p$, so $\\dfrac{r_p}{r_\\alpha} = \\dfrac{\\sqrt{1}}{1} \\Big/ \\dfrac{\\sqrt{4}}{2} = 1 : 1$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440515',
    chapter_id: PHY12_MOVING_MAG,
    subject: 'physics',
    pyq_year: 2018,
    question_text:
      'Current sensitivity of a moving coil galvanometer is $5\\text{ div/mA}$ and its voltage sensitivity is $20\\text{ div/V}$. The resistance of the galvanometer is:',
    image_url: null,
    options: [
      '$40\\,\\Omega$',
      '$25\\,\\Omega$',
      '$250\\,\\Omega$',
      '$500\\,\\Omega$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 4: $V_s = \\dfrac{I_s}{R} \\Rightarrow R = \\dfrac{I_s}{V_s} = \\dfrac{5\\text{ div}/10^{-3}\\text{ A}}{20\\text{ div/V}} = \\dfrac{5000}{20} = 250\\,\\Omega$.',
    difficulty: 'medium',
  },

  // ================= CH 5: MAGNETISM & MATTER (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440516',
    chapter_id: PHY12_MATTER_MAG,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'In a uniform magnetic field of $0.25\\text{ T}$, a short bar magnet placed with its axis at $30^\\circ$ to the field experiences a torque of $4.5 \\times 10^{-2}\\text{ N m}$. What is the magnetic moment of the bar magnet?',
    image_url: null,
    options: [
      '$0.36\\text{ J/T}$',
      '$0.18\\text{ J/T}$',
      '$0.72\\text{ J/T}$',
      '$0.09\\text{ J/T}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 5: Torque $\\tau = mB\\sin\\theta \\Rightarrow m = \\dfrac{\\tau}{B\\sin 30^\\circ} = \\dfrac{4.5 \\times 10^{-2}}{0.25 \\times 0.5} = 0.36\\text{ J/T}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440517',
    chapter_id: PHY12_MATTER_MAG,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'What is the net **magnetic flux** through **any closed surface** in a magnetic field according to **Gauss\'s Law in Magnetism**?',
    image_url: null,
    options: [
      '$\\mu_0 m$',
      'Depends on volume enclosed',
      'Zero',
      '$\\mu_0 / m$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 5: Because magnetic monopoles do not exist and magnetic field lines form closed loops, $\\oint \\vec{B}\\cdot d\\vec{A} = 0$ always.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440518',
    chapter_id: PHY12_MATTER_MAG,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Match List I (Material) with List II (Magnetic Susceptibility $\\chi$):\n(a) Diamagnetic — (i) $\\chi = 0$\n(b) Ferromagnetic — (ii) $0 > \\chi \\ge -1$\n(c) Paramagnetic — (iii) $\\chi \\gg 1$\n(d) Non-magnetic (vacuum) — (iv) Small positive $\\chi$',
    image_url: null,
    options: [
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
      '(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)',
      '(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 5: Diamagnetic materials have small negative $-1 \\le \\chi < 0$ (superconductor $\\chi = -1$); ferromagnetic have huge positive $\\chi \\gg 1$; paramagnetic have small positive $\\chi$; vacuum has $\\chi = 0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440519',
    chapter_id: PHY12_MATTER_MAG,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'An iron rod of susceptibility $599$ is subjected to a magnetising field of $1200\\text{ A m}^{-1}$. The permeability of the material of the rod is ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$):',
    image_url: null,
    options: [
      '$2.4\\pi \\times 10^{-4}\\text{ T m A}^{-1}$',
      '$8.0 \\times 10^{-5}\\text{ T m A}^{-1}$',
      '$2.4\\pi \\times 10^{-5}\\text{ T m A}^{-1}$',
      '$2.4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$',
    ],
    correct_index: 0,
    explanation:
      'Relative permeability $\\mu_r = 1 + \\chi = 1 + 599 = 600$. Thus permeability $\\mu = \\mu_r \\mu_0 = 600 \\times 4\\pi \\times 10^{-7} = 2.4\\pi \\times 10^{-4}\\text{ T m A}^{-1}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440520',
    chapter_id: PHY12_MATTER_MAG,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'At which temperature does a **ferromagnetic** material lose its permanent domain alignment and behave as a **paramagnetic** substance?',
    image_url: null,
    options: [
      'Boyle temperature',
      'Curie temperature ($T_c$)',
      'Critical temperature ($T_k$)',
      'Inversion temperature',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 5: Heating a ferromagnet above its **Curie temperature ($T_c$)** breaks domain alignment into a paramagnetic phase obeying Curie–Weiss law $\\chi = C/(T - T_c)$.',
    difficulty: 'easy',
  },
];
