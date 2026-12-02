import type { Mindmap, Question, Synopsis } from '../../types/database';

const PHY12_DUAL = '00000000-0000-4000-8001-000000120011';
const PHY12_ATOMS = '00000000-0000-4000-8001-000000120012';
const PHY12_NUCLEI = '00000000-0000-4000-8001-000000120013';
const PHY12_SEMI = '00000000-0000-4000-8001-000000120014';

export const PHYSICS_12_PART3_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220125',
    chapter_id: PHY12_DUAL,
    markdown_content: `## 1. Electron Emission & Photoelectric Effect
- **Work Function ($\\phi_0$):** Minimum energy required by an electron to just escape from metal surface (measured in $\\text{eV}$, $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$). Lowest for **Caesium ($2.14\\text{ eV}$)**, highest for **Platinum ($5.65\\text{ eV}$)**.
- **Laws of Photoelectric Emission (Hertz 1887, Hallwachs, Lenard):**
  1. For a given metal, emission occurs ONLY if incident frequency **$\\nu \\ge \\nu_0$** (threshold frequency, $\\lambda \\le \\lambda_0 = hc/\\phi_0$).
  2. **Photoelectric current (saturation current)** is directly proportional to **intensity** of light (for $\\nu > \\nu_0$), **independent of frequency**.
  3. **Maximum Kinetic Energy ($K_{\\max}$) & Stopping Potential ($V_0$):** Depend linearly on frequency $\\nu$ and the metal ($\phi_0$) — **strictly INDEPENDENT of intensity!**
  4. Process is **instantaneous** ($\sim 10^{-9}\\text{ s}$ lag or less) with no threshold intensity.

---

## 2. Einstein's Photoelectric Equation & Photon Picture
$$K_{\\max} = e V_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0}$$
- **Graph ($V_0$ vs $\\nu$):** Straight line:
  $$V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e}$$
  - **Slope $= \\dfrac{h}{e}$** is a **universal constant** (parallel lines for ALL metals!).
  - $x$-intercept $= \\nu_0$; $y$-intercept $= -\\phi_0 / e$.
- **Properties of Photons:** Energy $E = h\\nu = \\dfrac{hc}{\\lambda}$ ($hc \\approx 1240\\text{ eV nm} = 12400\\text{ eV \\AA}$); Momentum $p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}$; **Zero rest mass**, electrically **neutral** (undeflected by $\\vec{E}$ and $\\vec{B}$). Increasing intensity increases **number of photons per second**, NOT energy per photon.

---

## 3. Matter Waves (de Broglie Hypothesis)
All moving particles possess wave nature with **de Broglie wavelength**:
$$\\lambda = \\frac{h}{p} = \\frac{h}{m v} = \\frac{h}{\\sqrt{2 m K}} = \\frac{h}{\\sqrt{2 m q V}}$$
- **Shortcut for Electron Accelerated Across Potential $V$:**
  $$\\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$$
- **Thermal Neutron ($K = \\frac{3}{2} k_B T$ or $k_B T$):** $\\lambda = \\dfrac{h}{\\sqrt{2 m_n k_B T}}$ (scales as $1/\\sqrt{T}$).
- **Equal KE Trap:** Among $e^-, p^+, \\alpha$-particle at equal KE, **electron** (smallest mass) has longest $\\lambda$ ($\\lambda \\propto 1/\\sqrt{m}$); at equal speed $v$, $\\lambda \\propto 1/m$.`,
    trap_lines: [
      'Stopping potential V0 and maximum photoelectron KE depend ONLY on incident frequency ν and metal work function φ0—increasing intensity NEVER increases Kmax or V0!',
      'Slope of the stopping potential (V0) versus frequency (ν) straight line is h/e, which is identical (parallel lines) for ALL photosensitive metals.',
      'Even a tiny weak beam of UV light ejects electrons instantaneously if ν > ν0, whereas an intense bright red beam below threshold frequency ejects ZERO electrons!',
      'Increasing light intensity at fixed frequency increases saturation photoelectric current by supplying MORE photons per second, keeping energy per photon (hν) unchanged.',
      'Photons are electrically neutral, have ZERO rest mass, and are NOT deflected by electric or magnetic fields.',
      'For an electron, proton, and α-particle accelerated through the same potential difference V, λ = h/√(2mqV) depends on both mass and charge, not just mass.',
      'When electron, proton, and α-particle share the SAME kinetic energy K, de Broglie wavelength follows λ ∝ 1/√m (so λ_e > λ_p > λ_α).',
      'Not every absorbed photon ejects an electron—most lose energy via collisions inside the metal (photoelectric efficiency is typically far below 100%, and K varies from 0 up to Kmax).',
      'Shortcut hc ≈ 1240 eV·nm enables rapid mental calculation of threshold wavelength and maximum kinetic energy in NEET questions.',
      'Thermal neutron de Broglie wavelength varies inversely as square root of absolute Kelvin temperature: λ ∝ 1/√T.',
    ],
    revision_capsule: [
      'Einstein equation: Kmax = e V0 = hν - φ0 = hc(1/λ - 1/λ0).',
      'V0 vs ν slope = h/e (universal for all metals); V0 independent of intensity.',
      'Saturation current ∝ Intensity (for ν >= ν0); hc ≈ 1240 eV·nm.',
      'Photon: E = hν, p = h/λ, zero rest mass, neutral (undeflected by E, B).',
      'de Broglie: λ = h/p = h/√(2mK) = h/√(2mqV).',
      'Electron shortcut: λe = 12.27 / √V Å = 1.227 / √V nm.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220126',
    chapter_id: PHY12_ATOMS,
    markdown_content: `## 1. Rutherford $\\alpha$-Scattering Experiment (Geiger–Marsden)
- Gold foil ($2.1 \\times 10^{-7}\\text{ m}$), $5.5\\text{ MeV}$ $\\alpha$-particles from $^{214}_{83}\\text{Bi}$: $>99.8\\%$ passed undeflected, ~$0.14\\%$ scattered $>1^\\circ$, and ~$1\\text{ in }8000$ bounced $>90^\\circ$ $\\Rightarrow$ positive charge & mass concentrated in tiny nucleus ($10^{-15}\\text{ m}$ vs atom $10^{-10}\\text{ m}$).
- **Distance of Closest Approach ($r_0$, head-on $b = 0$):** Initial $K = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{(2e)(Ze)}{r_0} \\Rightarrow r_0 = \\dfrac{2 Z e^2}{4\\pi\\varepsilon_0 K}$.
- **Impact Parameter ($b$):** Perpendicular distance of initial velocity vector from nucleus ($b = \\dfrac{Ze^2 \\cot(\\theta/2)}{4\\pi\\varepsilon_0 K}$; $b = 0 \\Rightarrow \\theta = 180^\\circ$!).

---

## 2. Bohr's Model of Hydrogen & Hydrogen-Like Ions ($Z$)
- **Postulates:**
  1. Centripetal force by Coulomb attraction: $\\dfrac{m v^2}{r} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Z e^2}{r^2}$.
  2. **Angular Momentum Quantisation:** $L = mvr = \\dfrac{n h}{2\\pi}$ ($n = 1, 2, 3\\dots$ — later explained by de Broglie standing matter waves: **$2\\pi r_n = n\\lambda$**!).
  3. Radiation emitted/absorbed ONLY during transition: $h\\nu = E_i - E_f$.

| Bohr Quantity ($n^{\\text{th}}$ Orbit) | Scaling ($n, Z$) | Value for H ($Z=1, n=1$) |
|---|---|---|
| **Radius ($r_n$)** | $\\propto \\dfrac{n^2}{Z}$ | $a_0 = 0.529\\text{ \\AA}$ ($5.29 \\times 10^{-11}\\text{ m}$) |
| **Speed ($v_n$)** | $\\propto \\dfrac{Z}{n}$ | $\\dfrac{c}{137} \\approx 2.18 \\times 10^6\\text{ m/s}$ |
| **Total Energy ($E_n$)** | $-13.6\\,\\dfrac{Z^2}{n^2}\\text{ eV}$ | $-13.6\\text{ eV}$ ($n=2: -3.4, n=3: -1.51, n=4: -0.85\\text{ eV}$) |
| **Kinetic ($K_n$) & Potential ($U_n$)** | $K_n = -E_n$, $U_n = 2E_n$ | $K_1 = +13.6\\text{ eV}$, $U_1 = -27.2\\text{ eV}$ |
| **Orbital Period ($T_n$) & Current** | $T_n \\propto \\dfrac{n^3}{Z^2}$, $I_n \\propto \\dfrac{Z^2}{n^3}$ | $T_1 \\approx 1.5 \\times 10^{-16}\\text{ s}$ |

---

## 3. Hydrogen Atomic Spectra & Limitations
$$\\frac{1}{\\lambda} = R Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\qquad R = 1.097 \\times 10^7\\text{ m}^{-1}$$
- **Five Spectral Series ($n_i > n_f$):**
  - **Lyman ($n_f = 1$):** **Ultraviolet (UV)** (longest $\\lambda = \\frac{4}{3R} \\approx 121.6\\text{ nm}$, series limit $91.2\\text{ nm}$).
  - **Balmer ($n_f = 2$):** **Visible** ($H_\\alpha: 3\\to 2$ red $656.3\\text{ nm}$; $H_\\beta: 4\\to 2$; series limit $\\infty\\to 2$: $364.6\\text{ nm}$).
  - **Paschen ($n_f = 3$), Brackett ($n_f = 4$), Pfund ($n_f = 5$):** **Infrared (IR)**.
- **Maximum Spectral Lines from Excited Level $n \\to 1$:** $\\dfrac{n(n - 1)}{2}$ lines (e.g., $n=4$ gives $6$ distinct emission lines!).
- **Bohr Model Limitations:** Fails for multi-electron atoms (like He), fails to explain relative intensities of spectral lines, and violates Heisenberg uncertainty by treating orbit as sharp 2D trajectory.`,
    trap_lines: [
      'In a Bohr orbit, Kinetic Energy K = |E| (+13.6 eV/n^2), Potential Energy U = 2E (-27.2 eV/n^2), and Total Energy E = -K = U/2; when n increases, K DECREASES while U and E INCREASE (become less negative)!',
      'Bohr radius scales as n^2/Z, speed as Z/n, and orbital time period T = 2πr/v scales as n^3/Z^2 (NOT n^2!).',
      'Only Lyman transitions end in n=1 (UV); Balmer lines fall in the VISIBLE region; Paschen, Brackett, and Pfund all lie in the INFRARED region.',
      'In a single-atom vs bulk-gas sample excited to level n=4: a gas sample emits up to n(n-1)/2 = 6 spectral lines, whereas a SINGLE isolated atom can emit at most (n-1) = 3 photons on its cascade down!',
      'Series limit (shortest wavelength / highest energy) of any spectral series corresponds to transition from n_i = ∞ down to n_f; longest wavelength (Hα/first line) corresponds to n_i = n_f + 1.',
      'Ionisation energy of He+ (Z=2, n=1) is 13.6 × 2^2 = 54.4 eV (4 times hydrogen!), whereas first excitation energy of H is 10.2 eV.',
      'According to de Broglie’s matter-wave interpretation of Bohr orbits, the circumference of the nth orbit holds exactly n integral wavelengths: 2πrn = nλ.',
      'Impact parameter b = 0 corresponds to head-on collision with scattering angle θ = 180°, where minimum separation equals distance of closest approach r0.',
      'Bohr’s model applies strictly to single-electron hydrogenic species (H, He+, Li2+, Be3+)—it CANNOT predict the spectrum of neutral Helium!',
      'Ratio of longest wavelength of Lyman series (2->1) to longest wavelength of Balmer series (3->2) is [(1/4 - 1/9) / (1 - 1/4)] = 5 : 27.',
    ],
    revision_capsule: [
      'Closest approach r0 = 2Ze^2 / (4πε0 K); Impact parameter b ∝ cot(θ/2).',
      'rn = 0.529 (n^2/Z) Å; vn ∝ Z/n; Tn ∝ n^3/Z^2; L = nh/(2π).',
      'En = -13.6 (Z^2/n^2) eV; K = -E, U = 2E.',
      '1/λ = R Z^2 (1/nf^2 - 1/ni^2); R = 1.097 × 10^7 m^-1.',
      'Series: Lyman (1, UV), Balmer (2, Visible), Paschen/Brackett/Pfund (3,4,5, IR).',
      'Max emission lines from level n in gas sample = n(n-1)/2.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220127',
    chapter_id: PHY12_NUCLEI,
    markdown_content: `## 1. Atomic Mass Unit, Nuclear Size & Constant Density
- **Nucleus Notation ($^A_Z X$):** Atomic number $Z =$ protons; Mass number $A = Z + N$ nucleons.
  - **Isotopes:** Same $Z$ (e.g., $_1^1H, _1^2H, _1^3H$).
  - **Isobars:** Same $A$ (e.g., $_1^3H, _2^3He$).
  - **Isotones:** Same $N = A - Z$ (e.g., $^{198}_{80}Hg, ^{197}_{79}Au$).
- **Atomic Mass Unit ($\\text{u}$):** $1\\text{ u} = \\dfrac{1}{12}\\text{ mass of } ^{12}_6C = 1.6605 \\times 10^{-27}\\text{ kg}$; energy equivalent **$1\\text{ u} \\equiv 931.5\\text{ MeV}$**.
- **Nuclear Radius & Volume:** $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2 \\times 10^{-15}\\text{ m} = 1.2\\text{ fm}$), so nuclear volume $V = \\frac{4}{3}\\pi R_0^3 A \\propto A$.
- **Nuclear Density ($\\rho$):**
  $$\\rho = \\frac{\\text{Mass}}{\\text{Volume}} = \\frac{A m_u}{\\frac{4}{3}\\pi R_0^3 A} \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3$$
  **Nuclear density is CONSTANT and completely INDEPENDENT of mass number $A$!**

---

## 2. Mass Defect, Binding Energy & Saturation Curve
- **Mass Defect ($\\Delta m$):** $\\Delta m = [Z m_p + (A - Z) m_n] - M_{\\text{nucleus}}$.
- **Binding Energy ($E_b$):** $E_b = \\Delta m\\,c^2$ ($\\Delta m$ in $\\text{u} \\times 931.5\\text{ MeV}$). Binding Energy per Nucleon $= E_b / A$.
- **Features of Binding Energy per Nucleon ($E_b / A$) Curve:**
  - Practically **constant (~$8.0\\text{ MeV}$)** for middle nuclei **$30 < A < 170$**, peaking at **$^{56}_{26}\\text{Fe}$ ($8.75\\text{ MeV}$)** (highest stability!).
  - Lower for very light nuclei ($^2_1H \\approx 1.1\\text{ MeV}$, sharp spike at **$^4_2He \\approx 7.07\\text{ MeV}$**) and heavy nuclei ($^{238}_{92}U \\approx 7.6\\text{ MeV}$).
  - Constancy in $30 < A < 170$ directly proves the **short-range & saturation property** of the nuclear force!

---

## 3. Nuclear Force, Fission & Fusion
- **Properties of Nuclear Force:**
  1. Strongest known attractive force in nature (~$100\\times$ Coulomb, ~$10^{38}\\times$ gravity).
  2. **Short-ranged** (falls rapidly to zero beyond a few femtometres; exhibits saturation).
  3. Potential energy minimum at ~$0.8\\text{ fm}$: **attractive** for $r > 0.8\\text{ fm}$ and **strongly repulsive** for $r < 0.8\\text{ fm}$.
  4. **Charge-independent:** Nuclear force between $p-p$, $n-n$, and $p-n$ is nearly identical!
- **Nuclear Fission:** Heavy nucleus splits into two intermediate fragments ($A \sim 100-140$, **higher BE/nucleon**), releasing ~$200\\text{ MeV}$ per $^{235}_{92}U$ fission by thermal neutron ($Q$-value $= (\\sum m_{\\text{reactants}} - \\sum m_{\\text{products}})c^2 = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactants}}$).
- **Nuclear Fusion:** Light nuclei ($A \le 10$) combine into heavier nuclei (higher BE/nucleon), releasing energy (**proton–proton cycle in Sun & stars**: $4\\,^1_1H \\to\\ ^4_2He + 2e^+ + 2\\nu + 26.7\\text{ MeV}$). Requires extreme temperature ($\\sim 10^7 - 10^9\\text{ K}$) to overcome electrostatic Coulomb barrier (**thermonuclear fusion**).`,
    trap_lines: [
      'Nuclear density (~2.3 × 10^17 kg/m^3) is virtually CONSTANT across all nuclei from Hydrogen to Uranium—completely independent of mass number A!',
      'Nuclear radius scales as R ∝ A^(1/3), NOT A: a nucleus with 8× the nucleons (e.g., A2 = 8 A1) has ONLY 2× the radius!',
      'Nuclear force is strongly attractive above ~0.8 fm, becomes sharply REPULSIVE below 0.8 fm (preventing nuclear collapse), and drops to zero beyond a few fm.',
      'The nuclear force is CHARGE-INDEPENDENT: n-n, p-p (nuclear part), and n-p interactions have essentially equal strength.',
      'In a nuclear reaction, Q-value = (mass of reactants - mass of products)c^2 = (Binding energy of PRODUCTS) - (Binding energy of REACTANTS)—watch the opposite sign order!',
      'Constancy of Binding Energy per nucleon (~8 MeV) for 30 < A < 170 proves that nuclear forces are SHORT-RANGE and show SATURATION.',
      'Iron-56 (56Fe) sits at the peak of the Binding Energy per nucleon curve (~8.75 MeV), making mid-mass nuclei most stable; both fission of heavy nuclei and fusion of light nuclei release energy by climbing toward higher BE/A!',
      '1 atomic mass unit (1 u = 1.66 × 10^-27 kg) corresponds to an energy equivalence of 931.5 MeV (using m_c = 12 u for carbon-12).',
      'He-4 shows an anomalously sharp spike (~7.07 MeV/nucleon) above its neighbours 2H, 3H, and 6Li due to closed nuclear shell pairing.',
      'Free neutrons inside empty space are unstable (unlike stable neutrons bound inside nuclei!), whereas nuclear fusion demands ~10^8 K purely to overcome proton-proton Coulomb repulsion.',
    ],
    revision_capsule: [
      'R = R0 A^(1/3) (R0 ≈ 1.2 fm); Nuclear density ρ ≈ 2.3 × 10^17 kg/m^3 (independent of A!).',
      '1 u ≡ 931.5 MeV; Δm = Z mp + (A-Z)mn - M.',
      'Peak BE/A ≈ 8.75 MeV at 56Fe; constant ~8 MeV for 30 < A < 170 proves saturation.',
      'Nuclear force: strongest, short-range, charge-independent (nn ≈ pp ≈ np), repulsive < 0.8 fm.',
      'Q-value = (m_react - m_prod)c^2 = BE_products - BE_reactants.',
      'Sun energy: p-p fusion cycle (4 protons -> He-4 + 26.7 MeV).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220128',
    chapter_id: PHY12_SEMI,
    markdown_content: `## 1. Energy Bands & Semiconductor Types
- **Band Classification ($E_g$ = Forbidden Energy Gap):**
  - **Conductors/Metals:** Conduction & valence bands overlap ($E_g \\approx 0$).
  - **Insulators:** $E_g > 3\\text{ eV}$ (Diamond $\\approx 5.4\\text{ eV}$).
  - **Semiconductors:** $E_g < 3\\text{ eV}$ (**Silicon $1.1\\text{ eV}$**, **Germanium $0.7\\text{ eV}$**). At $0\\text{ K}$, a pure semiconductor behaves as a **perfect insulator**!
- **Intrinsic Semiconductors:** Pure $Si$ or $Ge$; thermal bond breaking creates equal electrons and holes:
  $$n_e = n_h = n_i, \\qquad I = I_e + I_h$$
- **Extrinsic Semiconductors (Doped, obeys Mass Action Law $n_e n_h = n_i^2$):**
  - **$n$-type:** Doped with **pentavalent** donors (Group 15: **P, As, Sb, Bi**); majority electrons ($n_e \\gg n_h$). Donor level lies just below conduction band. **Electrically NEUTRAL overall!**
  - **$p$-type:** Doped with **trivalent** acceptors (Group 13: **B, Al, In, Ga**); majority holes ($n_h \\gg n_e$). Acceptor level lies just above valence band. **Electrically NEUTRAL overall!**

---

## 2. $p-n$ Junction Diode & Rectifiers
- **Depletion Region & Barrier Potential:** Mobile carriers diffuse across junction leaving **immobile ionised cores** ($+$ ions on $n$-side, $-$ ions on $p$-side!), creating internal electric field from $n \\to p$ and barrier potential (**Ge $\\approx 0.3\\text{ V}$, Si $\\approx 0.7\\text{ V}$**, width $\\sim 10^{-6}\\text{ m}$).
- **Biasing Behaviour:**

| Property | Forward Bias ($p$ to $+$, $n$ to $-$) | Reverse Bias ($p$ to $-$, $n$ to $+$) |
|---|---|---|
| **Effective Barrier** | **Decreases** ($V_0 - V$) | **Increases** ($V_0 + V$) |
| **Depletion Width** | **Narrower** (decreases) | **Wider** (increases) |
| **Current & Carrier** | Large ($\\text{mA}$) by **Majority** carriers (diffusion) | Tiny ($\\mu\\text{A}$, voltage-indep up to $V_{\\text{br}}$) by **Minority** drift |
| **Dynamic Resistance** | Low ($10 - 100\\,\\Omega$) | Very High ($10^6\\,\\Omega$) |

- **Rectifiers (Convert AC $\\to$ Pulsating DC):**
  - **Half-Wave Rectifier (1 diode):** Conducts half cycle; output ripple frequency $= f_{\\text{in}}$ (e.g., $50\\text{ Hz} \\to 50\\text{ Hz}$).
  - **Full-Wave Rectifier (2 diodes + centre-tap transformer, or 4-diode bridge):** Conducts both half cycles; output ripple frequency **$2 f_{\\text{in}}$** (e.g., $50\\text{ Hz} \\to 100\\text{ Hz}$). **Capacitor filter** connected in parallel across load smooths pulsating DC using large $RC$ time constant.

---

## 3. Digital Logic Gates (High-Yield NEET Reference)
| Gate | Boolean Expression | Output $= 1$ When |
|---|---|---|
| **NOT** | $Y = \\overline{A}$ | Input $A = 0$ (Inverter) |
| **OR** | $Y = A + B$ | At least ONE input $= 1$ |
| **AND** | $Y = A \\cdot B$ | BOTH inputs $= 1$ |
| **NAND (Universal)** | $Y = \\overline{A \\cdot B}$ | At least ONE input $= 0$ ($0$ only when $A=B=1$) |
| **NOR (Universal)** | $Y = \\overline{A + B}$ | BOTH inputs $= 0$ ($1$ only when $A=B=0$) |

*(**Universal Gates:** Both **NAND** and **NOR** can construct ANY other gate — e.g., tying inputs of NAND/NOR gives NOT; De Morgan's Theorems: $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$ and $\\overline{A\\cdot B} = \\overline{A} + \\overline{B}$.)*`,
    trap_lines: [
      'Both n-type and p-type semiconductors are STRICTLY ELECTRICALLY NEUTRAL overall (never negatively or positively charged—every donor electron or acceptor hole balances an immobile nucleus!).',
      'At absolute zero (0 K), a pure intrinsic semiconductor behaves as a PERFECT INSULATOR because no covalent bonds are broken.',
      'Increasing temperature of a semiconductor INCREASES its conductivity (DECREASES resistivity) exponentially, opposite to metallic conductors.',
      'Depletion region of an unbiased p-n junction contains ONLY immobile ionised donor (+) and acceptor (-) cores—it is depleted of mobile electrons and holes!',
      'Barrier potential in Si is ~0.7 V and in Ge is ~0.3 V; an ideal forward-biased diode acts as zero-resistance closed switch, while reverse-biased acts as open switch.',
      'In reverse bias, small saturation current (μA) is carried by MINORITY carriers via drift and is practically independent of reverse voltage until breakdown.',
      'For a 50 Hz AC mains input, a Half-Wave Rectifier outputs fundamental ripple frequency 50 Hz, whereas a FULL-WAVE Rectifier doubles output ripple frequency to 100 Hz!',
      'Doping with pentavalent Group 15 (P, As, Sb) produces n-type, while trivalent Group 13 (B, Al, In) produces p-type; always apply mass-action law ne nh = ni^2!',
      'Silicon (Eg = 1.1 eV) and Germanium (Eg = 0.7 eV) are semiconductors, whereas Carbon/Diamond (Eg = 5.4 eV) is an insulator.',
      'NAND and NOR are universal gates: shorting the two inputs of a NAND gate produces a NOT gate, and inverting a NAND output yields an AND gate.',
    ],
    revision_capsule: [
      'Bands: Insulator Eg > 3 eV, Semiconductor Eg < 3 eV (Si 1.1 eV, Ge 0.7 eV); 0 K -> insulator.',
      'Intrinsic ne = nh = ni; Doped ne nh = ni^2 (both n-type & p-type are electrically NEUTRAL!).',
      'n-type = Group 15 (P, As, Sb); p-type = Group 13 (B, Al, In).',
      'Forward bias: narrower depletion, low R, majority mA current; Reverse: wider depletion, μA minority current.',
      'Full-wave rectifier frequency = 2 f_in (50 Hz -> 100 Hz); Half-wave = f_in.',
      'Universal gates: NAND & NOR; De Morgan: NOT(A+B) = (NOT A)·(NOT B).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_12_PART3_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330125',
    chapter_id: PHY12_DUAL,
    title: 'Dual Nature: Photoelectric Effect & de Broglie Waves',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Dual Nature of Radiation & Matter"] --> B["Photoelectric Laws"]
  A --> C["Einstein Equation"]
  A --> D["Matter Waves"]

  B --> B1["Needs ν >= ν0 (Instantaneous < 10^-9 s)"]
  B --> B2["Saturation Current ∝ Intensity"]
  B --> B3["V0 & Kmax depend ONLY on ν, NOT Intensity"]

  C --> C1["e V0 = hν - φ0 (Graph V0 vs ν slope = h/e)"]
  C --> C2["Photon: E = hc/λ, p = h/λ, Neutral, m0 = 0"]

  D --> D1["λ = h/p = h/√(2mK) = h/√(2mqV)"]
  D --> D2["Electron Shortcut: λe = 12.27 / √V Å"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330126',
    chapter_id: PHY12_ATOMS,
    title: 'Atoms: Rutherford Scattering, Bohr Orbits & H-Spectra',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Atoms"] --> B["Rutherford Scattering"]
  A --> C["Bohr Quantisation (H-like Z)"]
  A --> D["Hydrogen Spectral Series"]

  B --> B1["Closest Approach r0 = 2Ze²/(4πε0 K)"]
  B --> B2["Impact Parameter b = 0 -> θ = 180°"]

  C --> C1["L = nh/(2π) | 2πr = nλ (de Broglie)"]
  C --> C2["rn = 0.529 n²/Z Å | vn ∝ Z/n | Tn ∝ n³/Z²"]
  C --> C3["En = -13.6 Z²/n² eV | K = |E| | U = 2E"]

  D --> D1["Lyman (1, UV) | Balmer (2, Visible)"]
  D --> D2["Paschen(3), Brackett(4), Pfund(5): IR | Lines = n(n-1)/2"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330127',
    chapter_id: PHY12_NUCLEI,
    title: 'Nuclei: Constant Density, Binding Energy & Nuclear Force',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Nuclei"] --> B["Size & Constant Density"]
  A --> C["Mass Defect & BE Curve"]
  A --> D["Nuclear Force, Fission & Fusion"]

  B --> B1["R = R0 A^(1/3) | 1 u ≡ 931.5 MeV"]
  B --> B2["Density ρ ≈ 2.3×10^17 kg/m³ (INDEP of A!)"]

  C --> C1["BE = Δm c² | Q = BE_prod - BE_react"]
  C --> C2["Peak 56Fe (8.75 MeV) | Plateau ~8 MeV (Saturation)"]

  D --> D1["Strongest, Short-range, Charge-indep, Repulsive < 0.8 fm"]
  D --> D2["Heavy Fission (~200 MeV) & Light Fusion (p-p cycle in Sun)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330128',
    chapter_id: PHY12_SEMI,
    title: 'Semiconductors: Bands, Doping, p-n Junction & Logic',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Semiconductor Electronics"] --> B["Bands & Doping (All Neutral!)"]
  A --> C["p-n Junction & Rectifiers"]
  A --> D["Logic Gates"]

  B --> B1["Si (1.1 eV), Ge (0.7 eV) | Insulator at 0 K"]
  B --> B2["n-type (P, As, Sb) | p-type (B, Al, In) | ne nh = ni²"]

  C --> C1["Forward: Narrow depletion, mA | Reverse: Wide, μA"]
  C --> C2["Half-wave: f_out = f_in | Full-wave: f_out = 2 f_in"]

  D --> D1["Universal Gates: NAND & NOR"]
  D --> D2["De Morgan: NOT(A+B) = NOT(A)·NOT(B)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_12_PART3_QUESTIONS: Question[] = [
  // ================= CH 11: DUAL NATURE OF RADIATION & MATTER (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440546',
    chapter_id: PHY12_DUAL,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'In a photoelectric effect experiment, if the **intensity** of incident light (above threshold frequency) is doubled while keeping frequency constant, what happens to the **stopping potential ($V_0$)** and **saturation current**?',
    image_url: null,
    options: [
      'Both stopping potential and saturation current double',
      'Stopping potential stays constant and saturation current doubles',
      'Stopping potential doubles and saturation current stays constant',
      'Both stay unchanged',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 11: Increasing light intensity doubles the photon flux per second (so **saturation photocurrent doubles**), while individual photon energy $h\\nu$ is unchanged (so **$V_0$ stays constant**).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440547',
    chapter_id: PHY12_DUAL,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The minimum wavelength of X-rays produced by an electron accelerated through a potential difference of $V$ volts is proportional to:',
    image_url: null,
    options: [
      '$\\sqrt{V}$',
      '$\\dfrac{1}{V}$',
      '$\\dfrac{1}{\\sqrt{V}}$',
      '$V^2$',
    ],
    correct_index: 1,
    explanation:
      'Complete conversion of electron kinetic energy $eV$ into a single X-ray photon gives $eV = \\dfrac{hc}{\\lambda_{\\min}} \\Rightarrow \\lambda_{\\min} = \\dfrac{hc}{eV} \\propto \\dfrac{1}{V}$ (whereas electron **de Broglie** wavelength scales as $1/\\sqrt{V}$!).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440548',
    chapter_id: PHY12_DUAL,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The work functions of Caesium ($Cs$), Potassium ($K$), and Sodium ($Na$) are $2.14\\text{ eV}$, $2.30\\text{ eV}$, and $2.75\\text{ eV}$ respectively. If incident electromagnetic radiation has an energy of $2.20\\text{ eV}$, which of these photosensitive surfaces may emit photoelectrons?',
    image_url: null,
    options: [
      'Both $Cs$ and $K$',
      '$Cs$ only',
      'All three ($Cs, K, Na$)',
      'None of these',
    ],
    correct_index: 1,
    explanation:
      'Photoelectric emission occurs only when photon energy $h\\nu \\ge \\phi_0$. Since $2.20\\text{ eV} > 2.14\\text{ eV}$ ($Cs$) but $< 2.30\\text{ eV}$ ($K$) and $< 2.75\\text{ eV}$ ($Na$), **only $Cs$ emits electrons**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440549',
    chapter_id: PHY12_DUAL,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'An electromagnetic wave of wavelength $\\lambda$ is incident on a photosensitive surface of negligible work function. If the photoelectrons emitted from this surface have the **de Broglie wavelength $\\lambda_1$**, prove that $\\lambda = \\left(\\dfrac{2mc}{h}\\right)\\lambda_1^2$ holds; equivalently, find the de Broglie wavelength of an electron accelerated from rest across $100\\text{ V}$:',
    image_url: null,
    options: [
      '$1.227\\text{ \\AA}$',
      '$12.27\\text{ \\AA}$',
      '$0.1227\\text{ \\AA}$',
      '$6.13\\text{ \\AA}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 11: Using $\\lambda_e = \\dfrac{12.27}{\\sqrt{V}}\\text{ \\AA}$ for $V = 100\\text{ V}$ gives $\\lambda_e = \\dfrac{12.27}{10} = 1.227\\text{ \\AA}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440550',
    chapter_id: PHY12_DUAL,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'An electron is accelerated from rest through a potential difference of $V$ volt. If the de Broglie wavelength of the electron is $1.227 \\times 10^{-2}\\text{ nm}$, the potential difference is:',
    image_url: null,
    options: [
      '$10^2\\text{ V}$',
      '$10^3\\text{ V}$',
      '$10^4\\text{ V}$',
      '$10\\text{ V}$',
    ],
    correct_index: 2,
    explanation:
      'Using $\\lambda_e = \\dfrac{1.227}{\\sqrt{V}}\\text{ nm} = 1.227 \\times 10^{-2}\\text{ nm} \\Rightarrow \\sqrt{V} = 100 \\Rightarrow V = 10^4\\text{ V}$.',
    difficulty: 'easy',
  },

  // ================= CH 12: ATOMS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440551',
    chapter_id: PHY12_ATOMS,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'In the Bohr model of the hydrogen atom, the ratio of the **kinetic energy** to the **total energy** of an electron in a stationary orbit is:',
    image_url: null,
    options: [
      '$1 : 1$',
      '$-1 : 1$',
      '$2 : -1$',
      '$1 : -2$',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 12: In Bohr orbit, $K = +\\dfrac{13.6}{n^2}\\text{ eV}$ while $E = -\\dfrac{13.6}{n^2}\\text{ eV}$, so $K : E = -1 : 1$ (or magnitude equal, opposite sign).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440552',
    chapter_id: PHY12_ATOMS,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The radius of the innermost electron orbit of a hydrogen atom ($n=1$) is $5.3 \\times 10^{-11}\\text{ m}$. What is the radius of the $n=3$ orbit?',
    image_url: null,
    options: [
      '$1.06 \\times 10^{-10}\\text{ m}$',
      '$4.77 \\times 10^{-10}\\text{ m}$',
      '$2.12 \\times 10^{-10}\\text{ m}$',
      '$1.59 \\times 10^{-10}\\text{ m}$',
    ],
    correct_index: 1,
    explanation:
      'Bohr orbit radius $r_n = n^2 a_0$. For $n = 3$, $r_3 = 9 \\times 5.3 \\times 10^{-11}\\text{ m} = 4.77 \\times 10^{-10}\\text{ m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440553',
    chapter_id: PHY12_ATOMS,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Let $T_1$ and $T_2$ be the energy of an electron in the first ($n=1$) and second ($n=2$) excited states of hydrogen atom, respectively. According to Bohr\'s model, the ratio **$T_1 : T_2$** (of total energies in $n=2$ vs $n=3$) is:',
    image_url: null,
    options: [
      '$1 : 4$',
      '$4 : 1$',
      '$4 : 9$',
      '$9 : 4$',
    ],
    correct_index: 3,
    explanation:
      'Careful NCERT wording! "First excited state" $= n=2$; "second excited state" $= n=3$. Since $E_n = -13.6/n^2 \\propto 1/n^2$, ratio $E_2 : E_3 = (1/4) : (1/9) = 9 : 4$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440554',
    chapter_id: PHY12_ATOMS,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'In Rutherford\'s alpha-particle scattering experiment, what happens when the **impact parameter** $b = 0$?',
    image_url: null,
    options: [
      'Scattering angle $\\theta = 0^\\circ$ (undeflected)',
      'Scattering angle $\\theta = 90^\\circ$',
      'Scattering angle $\\theta = 180^\\circ$ (rebounds straight back)',
      'The alpha particle gets absorbed completely',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 12: Impact parameter $b = 0$ signifies a head-on collision straight toward the nucleus centre, so the $\\alpha$-particle stops at distance of closest approach $r_0$ and rebounds at $\\theta = 180^\\circ$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440555',
    chapter_id: PHY12_ATOMS,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'For which of the following spectral series of hydrogen atom do all emitted lines lie strictly in the **ultraviolet** region?',
    image_url: null,
    options: [
      'Balmer series',
      'Paschen series',
      'Brackett series',
      'Lyman series',
    ],
    correct_index: 3,
    explanation:
      'NCERT Class 12 Ch. 12: Transitions terminating at $n_f = 1$ (**Lyman series**) fall entirely in the **ultraviolet** region, whereas Balmer is visible and Paschen/Brackett/Pfund are infrared.',
    difficulty: 'easy',
  },

  // ================= CH 13: NUCLEI (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440556',
    chapter_id: PHY12_NUCLEI,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Given below are two statements:\nStatement I: The nuclear density of all atomic nuclei is approximately constant and independent of mass number $A$.\nStatement II: The radius of a nucleus scales with mass number $A$ as $R = R_0 A^{1/3}$.',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 13: Because $R = R_0 A^{1/3}$, nuclear volume $V = \\frac{4}{3}\\pi R_0^3 A \\propto A$, cancelling $A$ in density $\\rho = M/V \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3$. Both statements are true.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440557',
    chapter_id: PHY12_NUCLEI,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'In a nuclear reaction, if the radius of $^{27}_{13}\\text{Al}$ nucleus is estimated to be $3.6\\text{ fm}$, then the radius of $^{125}_{52}\\text{Te}$ nucleus is nearly:',
    image_url: null,
    options: [
      '$6\\text{ fm}$',
      '$8\\text{ fm}$',
      '$4\\text{ fm}$',
      '$5\\text{ fm}$',
    ],
    correct_index: 0,
    explanation:
      'Nuclear radius $R \\propto A^{1/3} \\Rightarrow \\dfrac{R_{\\text{Te}}}{R_{\\text{Al}}} = \\left(\\dfrac{125}{27}\\right)^{1/3} = \\dfrac{5}{3} \\Rightarrow R_{\\text{Te}} = \\dfrac{5}{3} \\times 3.6 = 6.0\\text{ fm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440558',
    chapter_id: PHY12_NUCLEI,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'If a nucleus $^{A}_Z X$ splits into two lighter nuclei $Y$ and $Z$ such that the binding energy per nucleon of $Y$ and $Z$ is **greater** than that of $X$, what happens during the reaction?',
    image_url: null,
    options: [
      'Energy is absorbed ($Q < 0$)',
      'Energy is released ($Q > 0$)',
      'No energy change occurs',
      'Mass increases during fission',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 13: $Q = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactant}}$. Since products are more tightly bound (higher BE/nucleon), total mass decreases and energy is **released** ($Q > 0$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440559',
    chapter_id: PHY12_NUCLEI,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'What is the energy equivalent of $1\\text{ g}$ of substance according to Einstein\'s mass–energy relation? ($c = 3 \\times 10^8\\text{ m/s}$)',
    image_url: null,
    options: [
      '$9 \\times 10^{13}\\text{ J}$',
      '$9 \\times 10^{16}\\text{ J}$',
      '$3 \\times 10^{13}\\text{ J}$',
      '$9 \\times 10^{10}\\text{ J}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 13 Example: $E = m c^2 = (10^{-3}\\text{ kg})(3 \\times 10^8\\text{ m/s})^2 = 9 \\times 10^{13}\\text{ J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440560',
    chapter_id: PHY12_NUCLEI,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'Which property of the **binding energy per nucleon** curve directly demonstrates that nuclear forces are **short-range and exhibit saturation**?',
    image_url: null,
    options: [
      'The peak at $^{56}\\text{Fe}$',
      'The steep drop for $A < 20$',
      'The nearly constant value (~$8\\text{ MeV}$) for mass numbers $30 < A < 170$',
      'The gradual decrease for heavy nuclei $A > 170$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 13: Each nucleon in middle-mass nuclei ($30 < A < 170$) interacts only with its immediate nearest neighbours, producing a nearly constant BE/nucleon (~$8\\text{ MeV}$) — the hallmark of short-range saturation.',
    difficulty: 'medium',
  },

  // ================= CH 14: SEMICONDUCTOR ELECTRONICS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440561',
    chapter_id: PHY12_SEMI,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'Which of the following statements are correct regarding an **extrinsic semiconductor**?\nA. A $p$-type semiconductor is formed by doping pure Si with trivalent boron.\nB. An $n$-type semiconductor carries an overall negative net electric charge.\nC. Under thermal equilibrium, $n_e n_h = n_i^2$.\nD. At $0\\text{ K}$, pure silicon behaves as an insulator.',
    image_url: null,
    options: [
      'A, C and D only',
      'A, B and C only',
      'B and D only',
      'A and B only',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 14: Statement B is **false** because both $n$-type and $p$-type semiconductors are **electrically neutral** overall! Statements A, C, and D are correct.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440562',
    chapter_id: PHY12_SEMI,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A **full-wave rectifier** circuit operates from $50\\text{ Hz}$ mains frequency. What is the fundamental frequency of the pulsating output ripple?',
    image_url: null,
    options: [
      '$25\\text{ Hz}$',
      '$50\\text{ Hz}$',
      '$100\\text{ Hz}$',
      '$200\\text{ Hz}$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 14: A full-wave rectifier rectifies both positive and negative half-cycles per AC period, doubling the fundamental output frequency to $2f_{\\text{in}} = 2 \\times 50 = 100\\text{ Hz}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440563',
    chapter_id: PHY12_SEMI,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'When a $p-n$ junction diode is **reverse biased**, what happens to the **width of the depletion layer** and the **barrier height**?',
    image_url: null,
    options: [
      'Both depletion width and barrier height decrease',
      'Depletion width increases and barrier height increases',
      'Depletion width increases and barrier height decreases',
      'Both remain unchanged',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 14: Under reverse bias ($p$ connected to negative terminal, $n$ to positive), majority carriers pull away from the junction, causing **both depletion width and effective barrier height ($V_0 + V$) to increase**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440564',
    chapter_id: PHY12_SEMI,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'In a $p-n$ junction photocell / logic gate combination: if both inputs of a **NOR** gate are tied together ($A = B$) and passed into another gate, or specifically, what single gate does tying both inputs of a **NAND** gate ($A = B$) behave as?',
    image_url: null,
    options: [
      'AND gate',
      'OR gate',
      'NOT gate',
      'NOR gate',
    ],
    correct_index: 2,
    explanation:
      'For a NAND gate with joined inputs ($B = A$), $Y = \\overline{A \\cdot A} = \\overline{A}$, which acts as a **NOT gate (inverter)**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440565',
    chapter_id: PHY12_SEMI,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Pure silicon ($Si$) at $300\\text{ K}$ has equal electron ($n_e$) and hole ($n_h$) concentration of $1.5 \\times 10^{16}\\text{ m}^{-3}$. Doping by Indium ($In$) increases $n_h$ to $4.5 \\times 10^{22}\\text{ m}^{-3}$. Calculate the electron concentration $n_e$ in the doped silicon:',
    image_url: null,
    options: [
      '$5 \\times 10^9\\text{ m}^{-3}$',
      '$5 \\times 10^{10}\\text{ m}^{-3}$',
      '$3 \\times 10^6\\text{ m}^{-3}$',
      '$1.5 \\times 10^{16}\\text{ m}^{-3}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 14 Solved Example: By mass-action law $n_e n_h = n_i^2$, $n_e = \\dfrac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\dfrac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5 \\times 10^9\\text{ m}^{-3}$.',
    difficulty: 'medium',
  },
];
