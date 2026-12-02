import type { Mindmap, Question, Synopsis } from '../../types/database';

const PHY_GRAVITATION = '00000000-0000-4000-8001-000000110007';
const PHY_SOLIDS = '00000000-0000-4000-8001-000000110008';
const PHY_FLUIDS = '00000000-0000-4000-8001-000000110009';
const PHY_THERMAL = '00000000-0000-4000-8001-000000110010';

export const PHYSICS_11_PART2_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220108',
    chapter_id: PHY_GRAVITATION,
    markdown_content: `## 1. Kepler's Laws of Planetary Motion
1. **Law of Orbits:** Every planet revolves around the Sun in an elliptical orbit with the Sun at one of the foci.
2. **Law of Areas:** The line joining Sun and planet sweeps out **equal areas in equal intervals of time**:
   $$\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant}$$
   Direct consequence of **Conservation of Angular Momentum** (gravitational force is central $\\Rightarrow \\vec{\\tau} = 0$). Speed is **maximum at perihelion** (closest) and **minimum at aphelion** (farthest).
3. **Law of Periods:** $T^2 \\propto a^3$, where $a$ is the **semi-major axis** ($a = \\frac{r_{\\min} + r_{\\max}}{2}$).

---

## 2. Universal Law of Gravitation & Acceleration Due to Gravity ($g$)
- **Newton's Law:** $F = \\dfrac{G m_1 m_2}{r^2}$ ($G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$, Cavendish 1798). Gravitational force is **strictly attractive**, central, conservative, and **independent of the intervening medium**.
- **Shell Theorem:** Gravitational force inside a uniform spherical shell is **zero**; outside, the shell behaves as a point mass at its centre.
- **Relation on Surface:** $g = \\dfrac{GM}{R^2} = \\dfrac{4}{3}\\pi G\\rho R$.
- **Variation of $g$:**
  - **At Height $h$:** $g_h = \\dfrac{g}{(1 + h/R)^2}$; for $h \\ll R$, $g_h \\approx g\\left(1 - \\dfrac{2h}{R}\\right)$.
  - **At Depth $d$:** $g_d = g\\left(1 - \\dfrac{d}{R}\\right)$ (decreases linearly to **$0$ at Earth's centre**). For small $h, d \\ll R$, **$g_d = g_h$ when $d = 2h$**.
  - **Effect of Shape & Rotation:** $g_{\\text{poles}} > g_{\\text{equator}}$ (Earth bulges at equator and rotates: $g' = g - R\\omega^2\\cos^2\\lambda$).

---

## 3. Gravitational Field ($I$), Potential ($V$) & Potential Energy ($U$)
| Body ($M, R$) | Outside ($r > R$) | Surface ($r = R$) | Inside ($r < R$) |
|---|---|---|---|
| **Spherical Shell (Field $I$)** | $GM/r^2$ | $GM/R^2$ | **$0$** |
| **Spherical Shell (Potential $V$)** | $-GM/r$ | $-GM/R$ | **$-GM/R$ (Constant!)** |
| **Solid Sphere (Field $I$)** | $GM/r^2$ | $GM/R^2$ | **$GMr/R^3 \\propto r$** ($0$ at centre) |
| **Solid Sphere (Potential $V$)** | $-GM/r$ | $-GM/R$ | **$-\\dfrac{GM}{2R^3}(3R^2 - r^2)$** ($V_{\\text{centre}} = \\dfrac{3}{2}V_{\\text{surf}}$) |

- **Gravitational PE of Two Masses:** $U = -\\dfrac{GMm}{r}$. Work done to lift mass $m$ from Earth's surface ($R$) to height $h$:
  $$\\Delta U = \\frac{mgh}{1 + h/R}$$
  *(Approximation $\\Delta U = mgh$ is valid ONLY when $h \\ll R$! For $h = R$, $\\Delta U = \\frac{1}{2}mgR$.)*

---

## 4. Escape Speed ($v_e$) & Satellite Motion
- **Escape Speed:** Minimum speed from surface to reach $\\infty$ with $v = 0$:
  $$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km/s for Earth}$$
  **Independent of mass of projectile AND angle of projection!**
- **Orbital Speed ($v_o$) & Time Period ($T$):** For satellite at radius $r = R + h$:
  $$v_o = \\sqrt{\\frac{GM}{r}} = R\\sqrt{\\frac{g}{R+h}}, \\qquad T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$$
  Close to Earth ($h \\ll R$): $v_o = \\sqrt{gR} \\approx 7.92\\text{ km/s} = \\dfrac{v_e}{\\sqrt{2}}$ and $T \\approx 84.6\\text{ min}$.
- **Energy of Bound Satellite:**
  $$K = +\\frac{GMm}{2r}, \\qquad U = -\\frac{GMm}{r}, \\qquad E = K + U = -\\frac{GMm}{2r} = -K = \\frac{U}{2}$$
  **Binding Energy** $= |E| = +\\dfrac{GMm}{2r}$. Note: if a satellite loses energy due to atmospheric drag, $r$ **decreases** and its orbital speed **$v_o$ INCREASES**!`,
    trap_lines: [
      'Escape speed ve = √(2GM/R) is completely independent of BOTH the mass of the thrown body and its angle of projection.',
      'Gravitational potential inside a uniform spherical shell is constant and NON-ZERO (-GM/R), even though the gravitational field inside is zero.',
      'At the centre of a uniform solid sphere, gravitational field is zero, whereas gravitational potential is 1.5 times the surface potential (-3GM/(2R)).',
      'Total mechanical energy of a bound orbiting satellite is negative: E = -K = U/2; wait—if friction decreases total energy E, orbital radius r decreases and kinetic energy K INCREASES!',
      'Using ΔU = mgh is ONLY valid for h << R; for height comparable to R, exact formula ΔU = mgh / (1 + h/R) must be used (e.g., h = R gives ΔU = mgR/2).',
      'At equal small change in g, depth d below Earth surface equals TWICE the height h above surface (d = 2h for g_d = g_h).',
      'Kepler’s 2nd Law (equal areas in equal times) is directly equivalent to Conservation of Angular Momentum (L = const), and holds for ANY central force.',
      'At the centre of the Earth, weight of an object is zero (g = 0), but its inertial mass remains unchanged.',
      'Kepler’s 3rd Law uses semi-major axis a = (r_min + r_max)/2 in T^2 ∝ a^3, not circular radius unless orbit is circular.',
      'Universal gravitational constant G does NOT depend on medium, temperature, pressure, or presence of other masses.',
    ],
    revision_capsule: [
      'Kepler II: dA/dt = L/(2m) = const (faster at perihelion); Kepler III: T^2 ∝ a^3.',
      'g_h = g / (1 + h/R)^2; g_d = g(1 - d/R); d = 2h for equal small drop in g.',
      'Shell inside: I = 0, V = -GM/R; Solid sphere centre: I = 0, V = -3GM/(2R).',
      'Exact lifting work from surface to h: ΔU = mgh / (1 + h/R).',
      've = √(2gR) = √2 vo (11.2 km/s vs 7.92 km/s near Earth); independent of m and θ.',
      'Satellite energy: E = -K = U/2 = -GMm/(2r).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220109',
    chapter_id: PHY_SOLIDS,
    markdown_content: `## 1. Stress, Strain & Stress–Strain Curve
- **Stress ($\\sigma = F/A$):** Internal restoring force per unit cross-sectional area (SI: $\\text{N/m}^2$ or $\\text{Pa}$, $[ML^{-1}T^{-2}]$).
- **Strain ($\\varepsilon$):** Ratio of change in configuration to original configuration (**dimensionless**, unitless): longitudinal ($\\Delta L/L$), shearing ($\\Delta x/L = \\tan\\theta \\approx \\theta$), volumetric ($\\Delta V/V$).
- **Hooke's Law:** Within proportional limit, $\\text{Stress} \\propto \\text{Strain}$ ($E = \\text{Stress}/\\text{Strain}$).
- **Material Types (Stress–Strain Graph):**
  - **Ductile Materials (Cu, Al):** Large plastic deformation region between yield point and fracture point (drawn into wires).
  - **Brittle Materials (Glass, Cast iron):** Break shortly after elastic limit (small plastic region).
  - **Elastomers (Rubber, Aorta tissue):** Stretch several times original length with **no linear Hookean region** and practically no plastic region; return to original size when force is removed (**hysteresis loop** during loading/unloading).

---

## 2. Elastic Moduli & Poisson's Ratio
| Modulus | Formula | Applicable State | Key Facts |
|---|---|---|---|
| **Young's ($Y$)** | $\\dfrac{FL}{A\\Delta L}$ | **Solids only** | $Y_{\\text{steel}} > Y_{\\text{rubber}}$ (Steel is **more elastic**) |
| **Shear / Rigidity ($G$)** | $\\dfrac{F}{A\\theta}$ | **Solids only** | Shape change without volume change ($G \\approx Y/3$) |
| **Bulk ($B$)** | $-\\dfrac{\\Delta P}{\\Delta V/V}$ | **Solids, Liquids, Gases** | $B_{\\text{solid}} > B_{\\text{liquid}} > B_{\\text{gas}}$; Compressibility $k = 1/B$ |

- **Poisson's Ratio ($\\sigma$):** Ratio of lateral strain to longitudinal strain:
  $$\\sigma = -\\frac{\\Delta d/d}{\\Delta L/L}$$
  Theoretical limits: $-1 \\le \\sigma \\le 0.5$; practical values for most substances lie between **$0$ and $0.5$** ($\\sigma = 0.5$ means zero volume change / incompressible).
- **Important NEET Results:**
  - **Breaking Stress:** Depends ONLY on the **material and temperature** — independent of wire length or cross-sectional area ($F_{\\text{breaking}} = \\sigma_{\\text{break}} \\times A$).
  - **Elongation Under Own Weight ($M, L, A$):** $\\Delta L = \\dfrac{MgL}{2AY} = \\dfrac{\\rho g L^2}{2Y}$ (half the extension produced when full weight $Mg$ hangs from the bottom end!).
  - **Thermal Stress & Force (Clamped Rod):** $\\sigma_{\\text{thermal}} = Y\\alpha\\Delta T$; Thermal Force $F = Y A \\alpha \\Delta T$ (**independent of rod length $L$!**).

---

## 3. Elastic Potential Energy
- **Work Done in Stretching a Wire:** $U = \\dfrac{1}{2} F\\,\\Delta L = \\dfrac{YA(\\Delta L)^2}{2L} = \\dfrac{F^2 L}{2YA}$.
- **Elastic Energy Density (Energy per Unit Volume):**
  $$u = \\frac{1}{2} \\times \\text{Stress} \\times \\text{Strain} = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$$
- **Comparison Trap:**
  - Two wires stretched with **same force $F$** ($L, A$ equal): softer wire (smaller $Y$) stores **more** energy ($U = \\frac{F^2L}{2AY} \\propto 1/Y$).
  - Two wires stretched by **same extension $\\Delta L$**: stiffer wire (larger $Y$) stores **more** energy ($U = \\frac{YA(\\Delta L)^2}{2L} \\propto Y$).
- **Effect of Temperature & Impurities:** For metals, elasticity **decreases** with rising temperature (exception: **Invar** alloy nearly independent); adding controlled impurity can increase or decrease $Y$ (e.g., carbon in iron increases $Y$).`,
    trap_lines: [
      'Steel is MORE elastic than rubber because for the same applied stress, steel develops a much smaller strain (Y_steel >> Y_rubber).',
      'Elastomers (rubber, aorta) do NOT obey Hooke’s law cleanly—their stress-strain curve is non-linear and shows elastic hysteresis.',
      'Breaking stress is an intensive material property independent of wire length or thickness, whereas breaking force scales directly with cross-sectional area A.',
      'A uniform wire hanging freely under its own weight elongates by ΔL = MgL/(2AY)—only HALF as much as when the same load Mg hangs from its free end.',
      'Thermal stress developed in a rigidly clamped heated rod (YαΔT) and thermal force (YAαΔT) are completely INDEPENDENT of the rod’s length L.',
      'Only Bulk Modulus (B) exists for liquids and gases; Young’s modulus (Y) and Shear modulus (G) are defined ONLY for solids.',
      'Elastic energy stored per unit volume is (1/2) × stress × strain = (1/2) Y ε^2 = σ^2 / (2Y)—do NOT forget the factor of 1/2!',
      'Under equal stretching force, the softer wire stores MORE elastic potential energy (U ∝ 1/Y), whereas under equal extension, the stiffer wire stores MORE (U ∝ Y).',
      'Most metallic solids generally suffer a decrease in Young’s modulus when heated; Invar alloy is nearly unaffected by moderate temperature changes.',
      'Poisson’s ratio has theoretical limits -1 to +0.5, and practical limits 0 to +0.5 for real solids; σ = 0.5 corresponds to zero volume change.',
    ],
    revision_capsule: [
      'Y = FL / (A ΔL); G = F / (A θ); B = -ΔP / (ΔV/V); Compressibility k = 1/B.',
      'Y_steel > Y_rubber -> steel is more elastic.',
      'Elastic energy density u = (1/2) × Stress × Strain = (1/2) Y ε^2 = σ^2/(2Y).',
      'Own-weight elongation ΔL = MgL/(2AY) = ρgL^2/(2Y).',
      'Thermal force F = YAαΔT (independent of rod length L).',
      'Breaking stress depends ONLY on material (not length or area).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220110',
    chapter_id: PHY_FLUIDS,
    markdown_content: `## 1. Hydrostatics, Pascal's Law & Buoyancy
- **Fluid Pressure:** Scalar quantity ($P = F_\\perp/A$; $1\\text{ atm} = 1.013 \\times 10^5\\text{ Pa} = 76\\text{ cm Hg} = 1.013\\text{ bar}$).
- **Variation with Depth:** $P = P_a + \\rho g h$ (**Gauge pressure** $= P - P_a = \\rho g h$). Depends ONLY on vertical depth $h$, NOT on vessel shape (**Hydrostatic paradox**).
- **Pascal's Law:** External pressure applied to an enclosed fluid is transmitted undiminished equally in all directions (**Hydraulic lift:** $F_2 = F_1 \\frac{A_2}{A_1}$, work $W_1 = W_2$).
- **Archimedes Principle (Buoyant Force):** Upthrust $F_B = V_{\\text{sub}}\\rho_L g$ (acts through **centre of buoyancy**). Fraction submerged while floating $= \\dfrac{\\rho_{\\text{body}}}{\\rho_L}$.
  - *Ice Melting Trap:* Ice floating in pure water melts with **no change in water level**; in denser brine (saltwater) water level **rises**; in alcohol (less dense than water) level **falls**.

---

## 2. Fluid Dynamics & Bernoulli's Principle
- **Equation of Continuity (Mass Conservation):** $A_1 v_1 = A_2 v_2$ for incompressible steady flow (speed increases in narrower cross-sections).
- **Bernoulli's Theorem (Energy Conservation for steady, non-viscous, incompressible, irrotational flow):**
  $$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$$
  - *Applications:* **Venturimeter** (flow rate measurement), **Atomizer/Sprayer**, **Aerofoil lift**, **Magnus effect** (dynamic lift on spinning ball).
- **Torricelli's Law (Speed of Efflux):** Orifice at depth $h$ below surface in wide open tank ($H$ tall):
  $$v = \\sqrt{2gh}, \\qquad \\text{Horizontal Range } R = 2\\sqrt{h(H - h)}$$
  Range is **maximum** ($R_{\\max} = H$) when orifice is at $h = H/2$, and is identical for depths $h$ and $(H - h)$!

---

## 3. Viscosity & Stokes' Law
- **Newton's Viscous Drag:** $F = -\\eta A \\dfrac{dv}{dx}$. SI unit of $\\eta$: $\\text{Pa s}$ or $\\text{N s m}^{-2}$ (Poiseuille; $1\\text{ Pl} = 10\\text{ poise}$; dimensions $[ML^{-1}T^{-1}]$).
- **Opposite Temperature Trend:** As temperature rises, **viscosity of liquids DECREASES**, whereas **viscosity of gases INCREASES**!
- **Stokes' Law & Terminal Velocity:** Viscous drag on sphere of radius $r$: **$F = 6\\pi\\eta r v$**.
  - Terminal velocity in medium of density $\\sigma$ (sphere density $\\rho$):
    $$v_t = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\propto r^2$$
  - *Reynolds Number ($R_e = \\dfrac{\\rho v d}{\\eta}$):* $R_e < 1000 \\Rightarrow$ streamline/laminar flow; $R_e > 2000 \\Rightarrow$ turbulent flow; $1000-2000 \\Rightarrow$ unsteady transition.

---

## 4. Surface Tension, Excess Pressure & Capillarity
- **Surface Tension ($S$):** $S = \\dfrac{F}{l} = \\dfrac{\\Delta E}{\\Delta A}$ ($\\text{N/m}$ or $\\text{J/m}^2$). Decreases with temperature (zero at critical temp) and drops sharply upon adding **detergents/surfactants** (increasing wetting).
- **Work Done Forming/Blowing:**
  - Liquid drop of radius $R$ (1 free surface): $W = 4\\pi R^2 S$.
  - Soap bubble of radius $R$ (**2 free surfaces!**): **$W = 8\\pi R^2 S$**.
  - Coalescence of $n$ small drops ($r$) into 1 big drop ($R = n^{1/3}r$): surface area decreases $\\Rightarrow$ **energy is RELEASED** ($\Delta U = 4\\pi S (n r^2 - R^2)$), raising temperature!
- **Excess Pressure Inside:**
  - Liquid drop in air / Air bubble in liquid (1 surface): $\\Delta P = \\dfrac{2S}{R}$.
  - **Soap bubble in air (2 surfaces):** $\\Delta P = \\dfrac{4S}{R}$ (smaller bubble has **higher** internal pressure, so when connected by a tube to a larger bubble, air flows from small $\\rightarrow$ large!).
- **Angle of Contact ($\\theta$):** Acute ($< 90^\\circ$, concave meniscus, wets glass: pure water–glass $\\theta \\approx 0^\\circ$, tap water ~$8^\\circ$); Obtuse ($> 90^\\circ$, convex meniscus, does not wet: Hg–glass ~$135^\\circ$–$140^\\circ$); Clean water–silver $\\theta = 90^\\circ$.
- **Capillary Rise (Ascent Formula):**
  $$h = \\frac{2S\\cos\\theta}{r\\rho g} = \\frac{2S}{R_{\\text{meniscus}}\\,\\rho g}$$
  In a capillary tube of **insufficient length** ($L < h$), liquid rises to the top edge and **NEVER overflows**; instead, meniscus radius of curvature $R_{\\text{meniscus}}$ increases so that $hR_{\\text{meniscus}} = L R' = \\text{constant}$! (In **weightlessness / $g = 0$**, liquid fills the entire tube regardless of length!)`,
    trap_lines: [
      'A soap bubble has TWO free air-liquid surfaces, so surface energy W = 8πR^2 S and excess pressure ΔP = 4S/R (TWICE that of a liquid drop 2S/R or an air bubble inside liquid!).',
      'When two soap bubbles of unequal radii are connected via a tube, air ALWAYS flows from the SMALLER bubble (higher ΔP = 4S/R) into the LARGER bubble, making the small one shrink!',
      'With rising temperature, viscosity of LIQUIDS decreases (weaker cohesive forces), whereas viscosity of GASES increases (faster momentum transfer).',
      'A capillary tube of insufficient length never produces a fountain or overflow: water rises to the rim and adjusts its meniscus to a larger radius of curvature (less concave).',
      'When n small liquid drops coalesce into a single big drop, total surface area decreases and heat energy is RELEASED (temperature rises).',
      'An ice cube with an embedded iron nail floating in water causes the water level to FALL after melting; pure ice floating in pure water keeps the level UNCHANGED.',
      'Torricelli’s efflux velocity √(2gh) applies ONLY when tank cross-section A >> orifice area a; maximum horizontal range R = H occurs at depth h = H/2.',
      'Terminal velocity of a falling sphere is proportional to r^2 (not r!), so doubling radius quadruples terminal speed.',
      'Adding detergent lowers surface tension S AND reduces contact angle θ to wet clothes effectively.',
      'Bernoulli’s theorem holds strictly for steady, incompressible, non-viscous (zero viscosity), and irrotational streamlines.',
    ],
    revision_capsule: [
      'Hydrostatic P = Pa + ρgh (shape independent); Continuity: A1 v1 = A2 v2.',
      'Bernoulli: P + (1/2)ρv^2 + ρgh = const; Efflux v = √(2gh), max R = H at h = H/2.',
      'Stokes drag F = 6πηrv; Terminal vt = 2 r^2 (ρ - σ) g / (9η) ∝ r^2.',
      'Viscosity vs T: Liquids ↓ as T↑; Gases ↑ as T↑.',
      'Excess pressure: Drop/air-in-liquid = 2S/R; Soap bubble = 4S/R (small -> large flow).',
      'Capillary ascent h = 2S cosθ / (r ρ g); Insufficient tube flattens meniscus, zero overflow.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220111',
    chapter_id: PHY_THERMAL,
    markdown_content: `## 1. Thermometry & Thermal Expansion
- **Scale Conversion:** $\\dfrac{C}{100} = \\dfrac{F - 32}{180} = \\dfrac{K - 273.15}{100}$. Notable equal point: **$-40^\\circ\\text{C} = -40^\\circ\\text{F}$**. Triple point of water $= 273.16\\text{ K}$ ($0.01^\\circ\\text{C}$). **Absolute zero:** $0\\text{ K} = -273.15^\\circ\\text{C}$.
- **Thermal Expansion (Isotropic Solids):**
  - Linear: $\\Delta L = L\\alpha\\Delta T$; Area: $\\Delta A = A\\beta\\Delta T$; Volume: $\\Delta V = V\\gamma\\Delta T$.
  - **Exact Relation:** $\\alpha : \\beta : \\gamma = 1 : 2 : 3$ ($\\beta = 2\\alpha, \\gamma = 3\\alpha$). For ideal gas at constant $P$, $\\gamma = 1/T$.
  - **Cavity / Hole Expansion:** Heating a metal plate with a circular hole causes the hole diameter to **EXPAND** just like a solid metal disc (never shrinks!).
  - **Anomalous Expansion of Water:** Density of water is **maximum at $4^\\circ\\text{C}$** ($1000\\text{ kg/m}^3$; volume is minimum at $4^\\circ\\text{C}$), allowing aquatic life to survive under frozen lake surfaces ($0^\\circ\\text{C}$ ice atop $4^\\circ\\text{C}$ bottom water).
  - **Bimetallic Strip:** Metal with larger $\\alpha$ stays on the **outer (convex)** side when heated and inner side when cooled.
  - **Pendulum Clock Error:** Fractional change in time period $\\dfrac{\\Delta T}{T} = \\dfrac{1}{2}\\alpha\\Delta\\theta$; in summer ($T\\uparrow$), pendulum clock **runs slow (loses time)**.

---

## 2. Calorimetry, Specific Heat & Latent Heat
- **Specific Heat ($c$):** $Q = m c \\Delta T$. Water has unusually high $c = 4186\\text{ J kg}^{-1}\\text{K}^{-1}$ ($1\\text{ cal g}^{-1}\\,^\\circ\\text{C}^{-1}$).
- **Latent Heat (Isothermal Phase Change):** $Q = mL$:
  - Latent heat of fusion of ice: $L_f = 80\\text{ cal/g} = 3.33 \\times 10^5\\text{ J/kg}$.
  - Latent heat of vaporisation of water: $L_v = 540\\text{ cal/g} = 2.26 \\times 10^6\\text{ J/kg}$ (explains why steam at $100^\\circ\\text{C}$ causes far worse burns than boiling water at $100^\\circ\\text{C}$!).
- **Regelation:** Ice melts under increased pressure (M.P. decreases with pressure for ice/water since water is denser than ice!) and refreezes when pressure is released.

---

## 3. Modes of Heat Transfer: Conduction, Convection & Radiation
### A. Conduction (Steady State)
$$H = \\frac{dQ}{dt} = -kA\\frac{dT}{dx} = \\frac{T_1 - T_2}{R_{\\text{th}}}, \\qquad R_{\\text{th}} = \\frac{L}{kA}$$
- **Series Rods:** $R_{\\text{eq}} = R_1 + R_2$; equal lengths give $k_{\\text{eq}} = \\dfrac{2k_1k_2}{k_1 + k_2}$ (harmonic mean).
- **Parallel Rods:** $\\dfrac{1}{R_{\\text{eq}}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$; equal areas give $k_{\\text{eq}} = \\dfrac{k_1 + k_2}{2}$ (arithmetic mean).
- **Growth of Ice Layer on Pond:** Time $t$ to freeze thickness $x$ scales as **$t \\propto x^2$** (so freezing from $0 \\rightarrow x$ takes $t_1$, while from $x \\rightarrow 2x$ takes $3t_1$!).

### B. Thermal Radiation Laws
- **Kirchhoff's Law:** Ratio of emissive power to absorptive power at fixed $T$ and $\\lambda$ is constant ($e_\\lambda / a_\\lambda = E_\\lambda$) $\\Rightarrow$ **good absorbers are good emitters**.
- **Stefan–Boltzmann Law:** Total radiant power emitted per unit area $E = e\\sigma T^4$ ($\\sigma = 5.67 \\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$, temperature strictly in **Kelvin!**). Net rate of heat loss to surroundings at $T_0$:
  $$H_{\\text{net}} = e\\sigma A\\,(T^4 - T_0^4)$$
- **Wien's Displacement Law:** Peak emission wavelength $\\lambda_m$ is inversely proportional to absolute temperature:
  $$\\lambda_m T = b \\approx 2.898 \\times 10^{-3}\\text{ m K}$$
  *(Hotter star shifts peak towards shorter, bluer wavelengths; cooler star looks redder.)*
- **Newton's Law of Cooling:** Rate of cooling $-\\dfrac{dT}{dt} = K(T - T_0)$ — valid **ONLY when temperature difference $(T - T_0)$ is small**!
  - Exact integrated / average form for numericals: $\\dfrac{T_1 - T_2}{t} = K\\left(\\dfrac{T_1 + T_2}{2} - T_0\\right)$.`,
    trap_lines: [
      'Newton’s Law of Cooling (-dT/dt = K(T - T0)) holds ONLY for small temperature differences between the body and surroundings; for large ΔT, Stefan’s T^4 - T0^4 law must be used.',
      'Heating a flat metal sheet with a circular hole causes the hole to EXPAND with the exact same linear thermal coefficient α as the solid sheet—it never shrinks!',
      'Water exhibits anomalous expansion between 0°C and 4°C: its density is MAXIMUM (and specific volume MINIMUM) at 4°C, not 0°C.',
      'Temperature values inside Stefan’s Law (T^4) and Wien’s Law (λm T = b) MUST strictly be converted into KELVIN, never Celsius!',
      'At -40°, Celsius and Fahrenheit scales coincide exactly (-40°C = -40°F); Fahrenheit and Kelvin coincide at +574.25.',
      'Two metal rods joined end-to-end (same cross-section & length) in series have equivalent conductivity k_eq = 2k1k2/(k1+k2) [harmonic], while in parallel k_eq = (k1+k2)/2 [arithmetic].',
      'If ice layer thickness grows from 0 to x in time t, the time required to grow further from x to 2x is 3t (NOT t!), because freezing time scales as t ∝ x^2.',
      'When hot copper and cold ice-water are mixed, always compare Q_max available before phase change vs mL required—excess heat melts only part of ice or stops mixture at 0°C!',
      'Steam at 100°C produces much severer burns than boiling water at 100°C because steam delivers extra latent heat of 540 cal/g upon condensing.',
      'For equal heat loss rate via radiation, a sphere cools slowest or fastest depending on surface area/mass ratio: hollow vs solid sphere rate of cooling dT/dt ∝ A/m.',
    ],
    revision_capsule: [
      'C/100 = (F - 32)/180 = (K - 273.15)/100; -40°C = -40°F.',
      'Isotropic solids: α : β : γ = 1 : 2 : 3; Water max density at 4°C.',
      'Latent heat: Ice 80 cal/g, Steam 540 cal/g; Pendulum clock ΔT/T = (1/2)αΔθ.',
      'Conduction H = kAΔT / L; R_th = L / (kA); Pond ice time t ∝ x^2.',
      'Stefan: E = eσAT^4; Wien: λm T = b (2.898 × 10^-3 m K) [T in Kelvin!].',
      'Newton cooling (small ΔT): (T1 - T2)/t = K [(T1 + T2)/2 - T0].',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_11_PART2_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330108',
    chapter_id: PHY_GRAVITATION,
    title: 'Gravitation, g Variation & Satellite Energies',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Gravitation"] --> B["Kepler's Laws"]
  A --> C["Variation of g & V"]
  A --> D["Escape & Satellites"]

  B --> B1["2nd Law: dA/dt = L/(2m) = const"]
  B --> B2["3rd Law: T² ∝ a³ (a = semi-major axis)"]

  C --> C1["Height h: gh = g/(1+h/R)² | Small: g(1 - 2h/R)"]
  C --> C2["Depth d: gd = g(1 - d/R) -> 0 at centre (d = 2h)"]
  C --> C3["Solid Sphere Centre: I=0, V = -3GM/(2R)"]

  D --> D1["ve = √(2gR) = 11.2 km/s (indep of m, θ)"]
  D --> D2["Orbital vo = √(GM/r) = ve / √2 near Earth"]
  D --> D3["Energy: E = -K = U/2 = -GMm/(2r)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330109',
    chapter_id: PHY_SOLIDS,
    title: 'Elasticity, Moduli & Strain Energy Density',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Mechanical Properties of Solids"] --> B["Stress-Strain Behavior"]
  A --> C["Three Elastic Moduli"]
  A --> D["Strain Energy & Traps"]

  B --> B1["Hooke: Stress ∝ Strain (Proportional Limit)"]
  B --> B2["Ductile vs Brittle vs Elastomers (non-linear)"]

  C --> C1["Young Y = FL/(AΔL) [Solids only; Steel > Rubber]"]
  C --> C2["Shear G = F/(Aθ) [Solids only]"]
  C --> C3["Bulk B = -ΔP/(ΔV/V) [Solids, Liquids, Gases]"]

  D --> D1["u = (1/2) Stress × Strain = σ² / (2Y)"]
  D --> D2["Own weight ΔL = MgL / (2AY)"]
  D --> D3["Thermal Force F = YAαΔT (indep of length L)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330110',
    chapter_id: PHY_FLUIDS,
    title: 'Fluids: Bernoulli, Viscosity & Surface Tension',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Mechanical Properties of Fluids"] --> B["Statics & Dynamics"]
  A --> C["Viscosity & Terminal Speed"]
  A --> D["Surface Tension & Capillarity"]

  B --> B1["P = Pa + ρgh | Pascal: F2/F1 = A2/A1"]
  B --> B2["Bernoulli: P + 1/2 ρv² + ρgh = const"]
  B --> B3["Torricelli Efflux: v = √(2gh) | Max R at h=H/2"]

  C --> C1["Stokes: F = 6πηrv | Terminal vt ∝ r²"]
  C --> C2["Temp Effect: Liquids η↓ vs Gases η↑"]

  D --> D1["Excess ΔP: Drop 2S/R vs Soap Bubble 4S/R"]
  D --> D2["Connected Bubbles: Small shrinks into Large"]
  D --> D3["Capillary h = 2S cosθ / (rρg) (no overflow)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330111',
    chapter_id: PHY_THERMAL,
    title: 'Thermal Expansion, Calorimetry & Radiation Laws',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Thermal Properties of Matter"] --> B["Expansion & Water"]
  A --> C["Calorimetry & Conduction"]
  A --> D["Radiation & Cooling"]

  B --> B1["α : β : γ = 1 : 2 : 3 | Hole expands like disc"]
  B --> B2["Water Max Density at 4°C | -40°C = -40°F"]

  C --> C1["Ice L = 80 cal/g | Steam L = 540 cal/g"]
  C --> C2["Conduction H = kAΔT / L | Ice Pond t ∝ x²"]

  D --> D1["Stefan: E = eσAT⁴ (Kelvin!)"]
  D --> D2["Wien: λm T = 2.898 × 10^-3 m K"]
  D --> D3["Newton Cooling: -dT/dt = K(T-T0) [Small ΔT ONLY]"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_11_PART2_QUESTIONS: Question[] = [
  // ================= CH 7: GRAVITATION (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440136',
    chapter_id: PHY_GRAVITATION,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A body weighs $200\\text{ N}$ on the surface of the Earth. How much will it weigh half-way down to the centre of the Earth?',
    image_url: null,
    options: [
      '$100\\text{ N}$',
      '$150\\text{ N}$',
      '$200\\text{ N}$',
      '$50\\text{ N}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 7: At depth $d = R/2$, $g_d = g\\left(1 - \\dfrac{d}{R}\\right) = g\\left(1 - \\dfrac{1}{2}\\right) = \\dfrac{g}{2}$. Hence weight becomes $W_d = mg_d = \\dfrac{200}{2} = 100\\text{ N}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440137',
    chapter_id: PHY_GRAVITATION,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A satellite is orbiting just above the surface of the Earth with period $T$. If $d$ is the average density of the Earth and $G$ is the universal gravitational constant, the quantity $\\dfrac{3\\pi}{G d}$ represents:',
    image_url: null,
    options: [
      '$T^2$',
      '$T^3$',
      '$\\sqrt{T}$',
      '$T$',
    ],
    correct_index: 0,
    explanation:
      'Near Earth surface ($r \\approx R$), $T = 2\\pi\\sqrt{\\dfrac{R^3}{GM}}$. Substituting $M = \\dfrac{4}{3}\\pi R^3 d$, we get $T^2 = \\dfrac{4\\pi^2 R^3}{G (4/3)\\pi R^3 d} = \\dfrac{3\\pi}{G d}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440138',
    chapter_id: PHY_GRAVITATION,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Match List I with List II for a point mass inside or outside a uniform solid sphere of mass $M$ and radius $R$:\n(a) Gravitational potential energy ($r > R$) — (i) $-\\dfrac{GMm}{2r}$ (total satellite energy)\n(b) Escape speed from surface — (ii) $\\sqrt{\\dfrac{2GM}{R}}$\n(c) Kinetic energy of orbiting satellite — (iii) $-\\dfrac{GMm}{r}$\n(d) Total mechanical energy of satellite — (iv) $+\\dfrac{GMm}{2r}$',
    image_url: null,
    options: [
      '(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)',
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(iii), (b)-(iv), (c)-(ii), (d)-(i)',
      '(a)-(i), (b)-(ii), (c)-(iv), (d)-(iii)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 7: Potential energy $U = -GMm/r$; escape speed $v_e = \\sqrt{2GM/R}$; satellite KE $= +GMm/(2r)$; and total energy $E = -GMm/(2r)$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440139',
    chapter_id: PHY_GRAVITATION,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'The escape velocity from the Earth\'s surface is $v$. The escape velocity from the surface of another planet having a radius **four times** that of Earth and the **same mass density** is:',
    image_url: null,
    options: [
      '$v$',
      '$2v$',
      '$3v$',
      '$4v$',
    ],
    correct_index: 3,
    explanation:
      'Since $M = \\frac{4}{3}\\pi R^3 \\rho$, $v_e = \\sqrt{\\dfrac{2GM}{R}} = R\\sqrt{\\dfrac{8\\pi G\\rho}{3}} \\propto R$ at constant density $\\rho$. Thus $R\' = 4R \\Rightarrow v_e\' = 4v$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440140',
    chapter_id: PHY_GRAVITATION,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'What is the minimum energy required to launch a satellite of mass $m$ from the surface of a planet of mass $M$ and radius $R$ into a circular orbit at an altitude of $2R$?',
    image_url: null,
    options: [
      '$\\dfrac{5GmM}{6R}$',
      '$\\dfrac{2GmM}{3R}$',
      '$\\dfrac{GmM}{2R}$',
      '$\\dfrac{GmM}{3R}$',
    ],
    correct_index: 0,
    explanation:
      'Initial energy on surface $E_i = -\\dfrac{GMm}{R}$. Orbit at altitude $h = 2R$ has radius $r = R + 2R = 3R$, so total energy $E_f = -\\dfrac{GMm}{2(3R)} = -\\dfrac{GMm}{6R}$. Minimum launch energy $= E_f - E_i = \\dfrac{5GMm}{6R}$.',
    difficulty: 'hard',
  },

  // ================= CH 8: MECHANICAL PROPERTIES OF SOLIDS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440141',
    chapter_id: PHY_SOLIDS,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'The maximum load a wire can withstand without breaking, when its length is reduced to **half** of its original length, will:',
    image_url: null,
    options: [
      'Be double',
      'Be half',
      'Be four times',
      'Remain same',
    ],
    correct_index: 3,
    explanation:
      'NCERT Class 11 Ch. 8: Breaking load $= \\text{Breaking stress} \\times A$. Since breaking stress is an intrinsic property of the material and cross-sectional area $A$ is unchanged, reducing length has no effect — breaking load **remains the same**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440142',
    chapter_id: PHY_SOLIDS,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Given below are two statements:\nStatement I: The stretching of a spring is determined by the **shear modulus** of the material of the spring.\nStatement II: A coil spring of copper has more tensile strength than a steel spring of same dimensions.',
    image_url: null,
    options: [
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 8: Stretching a helical spring twists the wire, so restoring force depends on the **shear modulus** ($G$) — Statement I is true! Steel has higher Young\'s modulus and tensile strength than copper, so Statement II is false.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440143',
    chapter_id: PHY_SOLIDS,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'Two wires $A$ and $B$ of the same material have lengths in the ratio $1 : 2$ and diameters in the ratio $2 : 1$. If stretched by the same force, the ratio of increase in their lengths $\\Delta L_A : \\Delta L_B$ is:',
    image_url: null,
    options: [
      '$1 : 8$',
      '$8 : 1$',
      '$1 : 4$',
      '$1 : 2$',
    ],
    correct_index: 0,
    explanation:
      '$\\Delta L = \\dfrac{FL}{AY} = \\dfrac{4FL}{\\pi d^2 Y} \\propto \\dfrac{L}{d^2}$ (same $F, Y$). Therefore $\\dfrac{\\Delta L_A}{\\Delta L_B} = \\left(\\dfrac{L_A}{L_B}\\right)\\left(\\dfrac{d_B}{d_A}\\right)^2 = \\left(\\dfrac{1}{2}\\right)\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{8}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440144',
    chapter_id: PHY_SOLIDS,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'When a block of mass $M$ is suspended by a long wire of length $L$ and cross-sectional area $A$, the length of the wire becomes $L + l$. The elastic potential energy stored in the extended wire is:',
    image_url: null,
    options: [
      '$Mgl$',
      '$MgL$',
      '$\\dfrac{1}{2}Mgl$',
      '$\\dfrac{1}{2}MgL$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 11 Ch. 8: Work done in stretching wire slowly by extension $l$ under tension rising from $0$ to $Mg$ is $U = \\dfrac{1}{2} \\times \\text{Force} \\times \\text{Extension} = \\dfrac{1}{2} M g l$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440145',
    chapter_id: PHY_SOLIDS,
    subject: 'physics',
    pyq_year: 2018,
    question_text:
      'The bulk modulus of a spherical object is $B$. If it is subjected to uniform hydraulic pressure $p$, the fractional decrease in radius ($-\\Delta r / r$) is:',
    image_url: null,
    options: [
      '$\\dfrac{p}{B}$',
      '$\\dfrac{p}{3B}$',
      '$\\dfrac{3p}{B}$',
      '$\\dfrac{B}{3p}$',
    ],
    correct_index: 1,
    explanation:
      'Volume of sphere $V = \\frac{4}{3}\\pi r^3 \\Rightarrow \\dfrac{\\Delta V}{V} = 3\\dfrac{\\Delta r}{r}$. By definition, $B = -\\dfrac{p}{\\Delta V/V}$, so $-\\dfrac{\\Delta r}{r} = \\dfrac{1}{3}\\left(-\\dfrac{\\Delta V}{V}\\right) = \\dfrac{p}{3B}$.',
    difficulty: 'medium',
  },

  // ================= CH 9: MECHANICAL PROPERTIES OF FLUIDS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440146',
    chapter_id: PHY_FLUIDS,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The amount of energy required to form a **soap bubble** of radius $2\\text{ cm}$ from a soap solution is nearly (surface tension of soap solution $= 0.03\\text{ N/m}$):',
    image_url: null,
    options: [
      '$5.06 \\times 10^{-4}\\text{ J}$',
      '$3.01 \\times 10^{-4}\\text{ J}$',
      '$50.1 \\times 10^{-4}\\text{ J}$',
      '$30.16 \\times 10^{-4}\\text{ J}$',
    ],
    correct_index: 1,
    explanation:
      'A soap bubble has **two** free liquid-air surfaces. Therefore energy required is $W = 2 \\times 4\\pi R^2 S = 8 \\times 3.14 \\times (0.02)^2 \\times 0.03 = 3.01 \\times 10^{-4}\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440147',
    chapter_id: PHY_FLUIDS,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The Venturi-meter works on:',
    image_url: null,
    options: [
      'Bernoulli\'s principle',
      'The principle of parallel axes',
      'The principle of perpendicular axes',
      'Huygen\'s principle',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 9: The Venturimeter measures the flow speed of an incompressible fluid by applying **Bernoulli\'s principle** alongside the equation of continuity across a constriction.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440148',
    chapter_id: PHY_FLUIDS,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'If a soap bubble expands isothermally, the pressure inside the bubble:',
    image_url: null,
    options: [
      'Increases',
      'Decreases',
      'Remains the same',
      'Becomes zero',
    ],
    correct_index: 1,
    explanation:
      'Internal pressure is $P_{\\text{in}} = P_{\\text{atm}} + \\dfrac{4S}{R}$. When radius $R$ expands, $\\dfrac{4S}{R}$ drops, so the pressure inside the bubble **decreases**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440149',
    chapter_id: PHY_FLUIDS,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'The velocity of a small ball of mass $M$ and density $d$, when dropped in a container filled with glycerine, becomes constant after some time. If the density of glycerine is $d/2$, then the viscous force acting on the ball will be:',
    image_url: null,
    options: [
      '$\\dfrac{Mg}{2}$',
      '$Mg$',
      '$\\dfrac{3}{2}Mg$',
      '$2Mg$',
    ],
    correct_index: 0,
    explanation:
      'At terminal velocity, downward weight equals upward buoyancy plus viscous drag: $Mg = F_B + F_v$. Buoyant force $F_B = V\\left(\\frac{d}{2}\\right)g = \\dfrac{Mg}{2}$, so viscous force $F_v = Mg - \\dfrac{Mg}{2} = \\dfrac{Mg}{2}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440150',
    chapter_id: PHY_FLUIDS,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A capillary tube of radius $r$ is immersed in water and water rises in it to a height $h$. The mass of water in the capillary is $5\\text{ g}$. Another capillary tube of radius $2r$ is immersed in water. The mass of water that will rise in this tube is:',
    image_url: null,
    options: [
      '$2.5\\text{ g}$',
      '$5.0\\text{ g}$',
      '$10.0\\text{ g}$',
      '$20.0\\text{ g}$',
    ],
    correct_index: 2,
    explanation:
      'Capillary force balancing weight is $2\\pi r S \\cos\\theta = m g \\Rightarrow m \\propto r$ (since $h \\propto 1/r$ and $m = \\pi r^2 h \\rho \\propto r$). Doubling radius to $2r$ doubles raised water mass to $2 \\times 5 = 10.0\\text{ g}$.',
    difficulty: 'medium',
  },

  // ================= CH 10: THERMAL PROPERTIES OF MATTER (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440151',
    chapter_id: PHY_THERMAL,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'On the Celsius and Fahrenheit temperature scales, at what numerical reading do both scales give the **exact same value**?',
    image_url: null,
    options: [
      '$-40^\\circ$',
      '$+40^\\circ$',
      '$0^\\circ$',
      '$-32^\\circ$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 10: Setting $C = F = x$ in $\\dfrac{C}{5} = \\dfrac{F - 32}{9}$ gives $9x = 5x - 160 \\Rightarrow 4x = -160 \\Rightarrow x = -40^\\circ$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440152',
    chapter_id: PHY_THERMAL,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'A cup of coffee cools from $90^\\circ\\text{C}$ to $80^\\circ\\text{C}$ in $t$ minutes when the room temperature is $20^\\circ\\text{C}$. The time taken by a similar cup of coffee to cool from $80^\\circ\\text{C}$ to $60^\\circ\\text{C}$ at room temperature $20^\\circ\\text{C}$ is:',
    image_url: null,
    options: [
      '$\\dfrac{13}{5}t$',
      '$\\dfrac{10}{13}t$',
      '$\\dfrac{5}{13}t$',
      '$\\dfrac{13}{10}t$',
    ],
    correct_index: 0,
    explanation:
      'By Newton\'s Law of Cooling: $\\dfrac{90 - 80}{t} = K\\left(\\dfrac{90+80}{2} - 20\\right) = 65K \\Rightarrow K = \\dfrac{10}{65t}$. For $80^\\circ\\text{C} \\rightarrow 60^\\circ\\text{C}$: $\\dfrac{80 - 60}{t\'} = K\\left(\\dfrac{80+60}{2} - 20\\right) = 50K \\Rightarrow t\' = \\dfrac{20}{50 \\times (10/65t)} = \\dfrac{13}{5}t$.',
    difficulty: 'hard',
  },
  {
    id: '44444444-4444-4444-8444-444444440153',
    chapter_id: PHY_THERMAL,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The quantities of heat required to raise the temperature of two solid copper spheres of radii $r_1$ and $r_2$ ($r_1 = 1.5\\,r_2$) through $1\\text{ K}$ are in the ratio:',
    image_url: null,
    options: [
      '$\\dfrac{27}{8}$',
      '$\\dfrac{9}{4}$',
      '$\\dfrac{3}{2}$',
      '$\\dfrac{5}{3}$',
    ],
    correct_index: 0,
    explanation:
      'Heat capacity $Q = mc\\Delta T = \\left(\\frac{4}{3}\\pi r^3 \\rho\\right)c(1) \\propto r^3$. Hence $\\dfrac{Q_1}{Q_2} = \\left(\\dfrac{r_1}{r_2}\\right)^3 = (1.5)^3 = \\left(\\dfrac{3}{2}\\right)^3 = \\dfrac{27}{8}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440154',
    chapter_id: PHY_THERMAL,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A deep rectangular pond of surface area $A$ containing water (density $\\rho$, latent heat $L$) is located in a region where external air is below $0^\\circ\\text{C}$. If thermal conductivity of ice is $k$, the time taken for ice thickness to increase from $x$ to $2x$ compared to freezing from $0$ to $x$ ($t_1$) is:',
    image_url: null,
    options: [
      '$t_1$',
      '$2t_1$',
      '$3t_1$',
      '$4t_1$',
    ],
    correct_index: 2,
    explanation:
      'For ice layer growth via conduction, $t = \\dfrac{\\rho L}{2k|\\Delta\\theta|}x^2 \\propto x^2$. Time to freeze $0 \\rightarrow 2x$ is $4t_1$, so time to grow from $x \\rightarrow 2x$ is $4t_1 - t_1 = 3t_1$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440155',
    chapter_id: PHY_THERMAL,
    subject: 'physics',
    pyq_year: 2018,
    question_text:
      'The power radiated by a black body is $P$ and it radiates maximum energy at wavelength $\\lambda_0$. If the temperature of the black body is now changed so that it radiates maximum energy at wavelength $\\dfrac{3}{4}\\lambda_0$, the power radiated by it becomes $nP$. The value of $n$ is:',
    image_url: null,
    options: [
      '$\\dfrac{3}{4}$',
      '$\\dfrac{4}{3}$',
      '$\\dfrac{256}{81}$',
      '$\\dfrac{81}{256}$',
    ],
    correct_index: 2,
    explanation:
      'By Wien\'s Law, $\\lambda_m T = \\text{const}$, so $T\' = \\frac{4}{3}T$. By Stefan\'s Law, radiated power $P \\propto T^4$, hence $P\'/P = (4/3)^4 = \\dfrac{256}{81}$.',
    difficulty: 'medium',
  },
];
