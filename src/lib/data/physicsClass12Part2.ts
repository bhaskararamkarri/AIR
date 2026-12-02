import type { Mindmap, Question, Synopsis } from '../../types/database';

const PHY12_EMI = '00000000-0000-4000-8001-000000120006';
const PHY12_AC = '00000000-0000-4000-8001-000000120007';
const PHY12_EMW = '00000000-0000-4000-8001-000000120008';
const PHY12_RAY = '00000000-0000-4000-8001-000000120009';
const PHY12_WAVE = '00000000-0000-4000-8001-000000120010';

export const PHYSICS_12_PART2_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220120',
    chapter_id: PHY12_EMI,
    markdown_content: `## 1. Magnetic Flux, Faraday's Laws & Lenz's Law
- **Magnetic Flux:** $\\Phi_B = \\vec{B}\\cdot\\vec{A} = B A \\cos\\theta$ (SI: $\\text{weber, Wb} = \\text{T m}^2$, scalar; $\\theta$ is between $\\vec{B}$ and **area normal** $\\hat{n}$, NOT plane of loop!).
- **Faraday's Laws:** Induced EMF exists only while magnetic flux changes:
  $$e = -N\\frac{d\\Phi_B}{dt}, \\qquad I = \\frac{e}{R} = -\\frac{N}{R}\\frac{d\\Phi_B}{dt}$$
- **Induced Charge ($\\Delta q$):** Depends ONLY on net flux change and resistance — **completely independent of time taken $\\Delta t$**:
  $$|\\Delta q| = \\frac{N|\\Delta\\Phi_B|}{R}$$
- **Lenz's Law:** Polarity of induced EMF always **opposes the cause (flux change) that produces it** — a direct consequence of **Conservation of Energy**.

---

## 2. Motional EMF & Rotating Rod
- **Straight Conductor ($L$) Moving in Uniform $\\vec{B}$:** $e = B L v\\sin\\theta$ ($\\vec{v}, \\vec{B}, \\vec{L}$ mutually perpendicular $\\Rightarrow e = Blv$).
  - Mechanical power needed to pull rod at constant $v$ against magnetic damping $F = I L B$: $P = Fv = \\dfrac{B^2 L^2 v^2}{R} = I^2 R$ (exact energy conversion!).
- **Rod / Spoke Rotating About One End ($L, \\omega$ in $\\perp B$):**
  $$e = \\frac{1}{2} B \\omega L^2 = B A f$$
  *(Independent of the number of spokes in parallel! Only one spoke's EMF appears across rim and hub.)*

---

## 3. Self-Inductance ($L$), Mutual Inductance ($M$) & Energy
- **Self-Inductance ($L$):** $\\Phi = N\\Phi_B = L I$; Induced EMF $e = -L\\dfrac{dI}{dt}$ (SI unit: **Henry, $\\text{H}$**). Inductor opposes changes in current ("electrical inertia").
  - **Long Solenoid:** $L = \\mu_0 n^2 A l = \\dfrac{\\mu_0 N^2 A}{l}$ (with core $\\mu_r L_0$).
  - **Stored Magnetic Energy:** $U = \\dfrac{1}{2} L I^2$. **Magnetic Energy Density:** $u_B = \\dfrac{B^2}{2\\mu_0}$.
- **Series/Parallel Inductors (No mutual coupling):** Series $L_{\\text{eq}} = L_1 + L_2$; Parallel $\\dfrac{1}{L_{\\text{eq}}} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2}$.
- **Mutual Inductance ($M$):** $\\Phi_2 = M I_1$, $e_2 = -M\\dfrac{dI_1}{dt}$ ($M_{12} = M_{21} = M$).
  - **Coaxial Long Solenoids:** $M = \\mu_0 n_1 n_2 \\pi r_1^2 l$ ($r_1 =$ inner radius!).
  - **Coupling Factor ($k$):** $M = k\\sqrt{L_1 L_2}$ ($0 \\le k \\le 1$).
- **AC Generator:** $e = N B A \\omega \\sin(\\omega t) = e_0 \\sin(\\omega t)$ (peak EMF $e_0 = NBA\\omega$).`,
    trap_lines: [
      'Induced EMF occurs ONLY when magnetic flux changes—even a huge stationary magnet inside a closed stationary coil induces ZERO EMF.',
      'Induced charge Δq = N|ΔΦ|/R depends ONLY on net change in flux and circuit resistance, completely INDEPENDENT of how fast or slowly the flux changes!',
      'Lenz’s Law is fundamentally the Law of Conservation of Energy (NOT conservation of momentum or charge).',
      'Angle θ in Φ = BA cosθ is measured between B and the NORMAL to the coil surface—NOT the plane of the coil!',
      'A metal wheel with 100 spokes rotating in a perpendicular magnetic field generates the EXACT SAME EMF (1/2 BωL^2) between axle and rim as a single spoke (spokes are in parallel).',
      'Self-inductance L of an air-core solenoid (μ0 N^2 A / l) depends ONLY on geometry and core permeability—never on the current flowing through it.',
      'An open circular loop moving across uniform magnetic field develops an induced EMF (potential difference) between its ends, even though zero current flows.',
      'In mutual inductance of two coaxial solenoids of unequal radii, ALWAYS use the cross-sectional area of the INNER (smaller) solenoid!',
      'In electromagnetic braking, a magnet falling through a vertical metallic pipe with a vertical slit falls with full acceleration g (the open loop prevents induced current), whereas an intact closed copper ring slows it down.',
      'Work done against back EMF when establishing steady current I in an inductor stores potential energy U = 1/2 L I^2 inside the magnetic field volume (energy density B^2 / 2μ0).',
    ],
    revision_capsule: [
      'Faraday: e = -N dΦ/dt; Induced charge |Δq| = N|ΔΦ|/R (independent of time).',
      'Lenz law = Energy conservation.',
      'Motional EMF: e = B l v; Rotating spoke: e = (1/2) B ω L^2 = B A f.',
      'Solenoid self-inductance: L = μ0 n^2 A l; Energy U = 1/2 L I^2, Density B^2/(2μ0).',
      'Mutual inductance: M = k√(L1 L2) (k <= 1); Coaxial uses inner radius r1^2.',
      'AC Generator peak EMF e0 = N B A ω.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220121',
    chapter_id: PHY12_AC,
    markdown_content: `## 1. Alternating Current Fundamentals & Pure Elements
- **RMS & Mean Values ($I = I_0\\sin\\omega t$):**
  $$I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707\\,I_0, \\qquad I_{\\text{avg (half cycle)}} = \\frac{2I_0}{\\pi} \\approx 0.637\\,I_0, \\qquad I_{\\text{avg (full cycle)}} = 0$$
  *(AC voltmeters/ammeters read **RMS** values based on $I^2Rt$ heating! $220\\text{ V}$ mains has peak $V_0 = 220\\sqrt{2} \\approx 311\\text{ V}$.)*
- **Pure Resistor ($R$):** $V$ & $I$ **in phase** ($\\phi = 0$); $P_{\\text{avg}} = V_{\\text{rms}}I_{\\text{rms}}$.
- **Pure Inductor ($L$):** Voltage **leads** current by **$\\pi/2$** ($90^\\circ$); Inductive reactance **$X_L = \\omega L = 2\\pi f L$** ($X_L = 0$ for DC $\\Rightarrow$ inductor passes DC easily, blocks high-frequency AC); $P_{\\text{avg}} = 0$ (**wattless current**).
- **Pure Capacitor ($C$):** Current **leads** voltage by **$\\pi/2$** ($90^\\circ$); Capacitive reactance **$X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}$** ($X_C = \\infty$ for DC $\\Rightarrow$ capacitor blocks DC, passes AC); $P_{\\text{avg}} = 0$.

---

## 2. Series LCR Circuit & Resonance
- **Impedance ($Z$) & Phase ($\\phi$):**
  $$Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\tan\\phi = \\frac{X_L - X_C}{R}$$
  - Instantaneous voltages satisfy $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$ (**phasor sum**, NOT algebraic sum $V_R + V_L + V_C$!).
- **Series Resonance Condition ($X_L = X_C$):**
  $$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$$
  - At resonance: **$Z_{\\min} = R$** (purely resistive!), **Current is MAXIMUM** ($I_{\\max} = V/R$), **$\\phi = 0$**, **Power factor $\\cos\\phi = 1$**, and **$V_L = V_C$** (they cancel in loop sum, though each individually can exceed source voltage $V$!).
- **Power in AC Circuit:**
  $$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi, \\qquad \\cos\\phi = \\frac{R}{Z} \\text{ (Power Factor)}$$
  - Wattless current component $= I_{\\text{rms}}\\sin\\phi$.

---

## 3. Transformers & Losses
Works on **mutual induction** for **AC ONLY** (never works on steady DC!).
- **Ideal Transformer:** $\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} = \\dfrac{I_p}{I_s}$ ($P_{\\text{out}} = P_{\\text{in}}$).
  - Step-up ($N_s > N_p$): $V_s > V_p$ and $I_s < I_p$; Step-down ($N_s < N_p$): $V_s < V_p$ and $I_s > I_p$.
- **Four Real Transformer Energy Losses & Remedies:**
  1. **Flux Leakage:** Wind primary & secondary closely over same soft-iron core.
  2. **Copper ($I^2R$) Loss:** Use thick copper wires for high-current low-voltage winding.
  3. **Eddy Current Loss:** Use **laminated** soft-iron core sheets insulated by varnish.
  4. **Hysteresis Loss:** Choose **soft iron** core with narrow hysteresis loop (low retentivity & coercivity).`,
    trap_lines: [
      'A 220 V AC household supply denotes the RMS voltage—its peak voltage is 220√2 ≈ 311 V (why DC at 220 V is less dangerous to insulation!).',
      'In a series LCR circuit, source voltage V does NOT equal V_R + V_L + V_C algebraically; instead V = √(V_R^2 + (V_L - V_C)^2) by phasor addition!',
      'At series resonance, V_L equals V_C and cancels out, yet individual V_L or V_C can easily be MUCH LARGER than the applied source voltage!',
      'Removing an inductor OR removing a capacitor from a circuit that stays at the SAME current magnitude or phase shift shows symmetry: power factor cosφ = R/Z.',
      'A step-up transformer increases voltage ONLY at the expense of proportionally reducing output current (Is < Ip)—it NEVER amplifies power or energy!',
      'Transformers CANNOT work with steady DC voltage because constant magnetic flux induces zero secondary EMF (connecting primary to high DC can burn the coil due to absence of inductive reactance!).',
      'Laminating the soft-iron core of a transformer reduces EDDY CURRENT losses, whereas choosing soft iron itself minimizes HYSTERESIS losses.',
      'Resonant angular frequency ω0 = 1/√(LC) is completely INDEPENDENT of series resistance R.',
      'In a purely inductive or purely capacitive AC circuit (or choke coil), average power consumed over a full cycle is strictly ZERO (cos 90° = 0)—called wattless current.',
      'AC current frequency doubles power frequency: voltage at 50 Hz reverses direction 100 times per second and power pulses at 100 Hz!',
    ],
    revision_capsule: [
      'Irms = I0 / √2; I_avg(half) = 2 I0 / π; I_avg(full) = 0.',
      'Pure L: V leads I by 90° (XL = ωL); Pure C: I leads V by 90° (XC = 1/ωC); Pavg = 0.',
      'LCR: Z = √[R^2 + (XL - XC)^2]; tan φ = (XL - XC)/R; Pavg = Vrms Irms cosφ.',
      'Resonance (XL = XC): ω0 = 1/√(LC), Z_min = R, I_max = V/R, cosφ = 1.',
      'Transformer: Vs/Vp = Ns/Np = Ip/Is (AC ONLY; laminates cut eddy loss, soft iron cuts hysteresis).',
      'LCR voltage phasor: V = √[VR^2 + (VL - VC)^2].',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220122',
    chapter_id: PHY12_EMW,
    markdown_content: `## 1. Displacement Current & Maxwell's Equations
- **Displacement Current ($I_d$):** Arises from a **time-varying electric flux** $\\Phi_E$:
  $$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$$
  In a charging parallel-plate capacitor, conduction current $I_c$ flows in the wires while equal **displacement current $I_d = I_c$** flows across the gap, ensuring **Ampere–Maxwell Law** ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + \\varepsilon_0\\frac{d\\Phi_E}{dt})$) remains continuous!
- **Maxwell's Four Equations Summary:** Gauss (Electricity $\\oint \\vec{E}\\cdot d\\vec{A} = q/\\varepsilon_0$), Gauss (Magnetism $\\oint \\vec{B}\\cdot d\\vec{A} = 0$), Faraday ($\\oint \\vec{E}\\cdot d\\vec{l} = -d\\Phi_B/dt$), and Ampere–Maxwell.

---

## 2. Nature & Properties of Electromagnetic Waves
- Produced by **accelerated (oscillating) electric charges** (stationary charges make static $\\vec{E}$; constant-velocity charges make steady $\\vec{E}, \\vec{B}$ without radiation).
- **Transverse Nature:** $\\vec{E} \\perp \\vec{B} \\perp \\vec{c}$; direction of propagation is strictly along **$\\vec{E} \\times \\vec{B}$**!
- **Phase & Magnitude Ratio:** $\\vec{E}$ and $\\vec{B}$ oscillate **in the same phase** ($\Delta\phi = 0$, reaching maxima and zeros together!), with amplitudes linked by:
  $$\\frac{E_0}{B_0} = c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8\\text{ m/s}; \\qquad v_{\\text{med}} = \\frac{1}{\\sqrt{\\mu\\varepsilon}} = \\frac{c}{\\sqrt{\\mu_r \\varepsilon_r}}$$
- **Equal Energy Sharing:** Total average energy density $u = u_E + u_B = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2 + \\dfrac{B_{\\text{rms}}^2}{2\\mu_0} = \\varepsilon_0 E_{\\text{rms}}^2 = \\dfrac{B_{\\text{rms}}^2}{\\mu_0}$ (**$u_E = u_B$ always!**).
- **Intensity, Momentum & Pressure:** $I = u\\,c = \\frac{1}{2}\\varepsilon_0 c E_0^2$; Momentum $p = \\dfrac{U}{c}$ (absorbed) vs $\\dfrac{2U}{c}$ (perfectly reflected); Radiation pressure $P_r = I/c$ (absorbing) vs $2I/c$ (reflecting).

---

## 3. Electromagnetic Spectrum (NCERT Table)
Ordered by **decreasing wavelength $\\lambda$ / increasing frequency $\\nu$ & photon energy**:

| Band | Typical $\\lambda$ Range | Production | Main Applications |
|---|---|---|---|
| **Radio Waves** | $> 0.1\\text{ m}$ | Rapid acceleration/oscillating $LC$ circuits | Radio/TV broadcasting ($530\\text{ kHz}$ AM, $88-108\\text{ MHz}$ FM) |
| **Microwaves** | $0.1\\text{ m} - 1\\text{ mm}$ | **Klystron, Magnetron, Gunn diodes** | **Radar** (aircraft nav), microwave ovens (water resonance), speed guns |
| **Infrared (IR)** | $1\\text{ mm} - 700\\text{ nm}$ | Hot bodies & molecular vibrations | **Greenhouse effect** (earth warmth), physical therapy, TV remotes |
| **Visible** | $700\\text{ nm} - 400\\text{ nm}$ | Atomic outer $e^-$ transitions | Vision, photography |
| **Ultraviolet (UV)** | $400\\text{ nm} - 1\\text{ nm}$ | Special lamps & very hot bodies (Sun) | **LASIK eye surgery**, water purifiers (kills germs), absorbed by ozone |
| **X-rays** | $1\\text{ nm} - 10^{-3}\\text{ nm}$ | Fast $e^-$ bombarding high-$Z$ metal target | Medical imaging, crystal structure, detecting bone fractures |
| **Gamma Rays** | $< 10^{-3}\\text{ nm}$ | **Nuclear transitions / Radioactive decay** | Radiotherapy to destroy **cancer cells** |`,
    trap_lines: [
      'Direction of propagation of an EM wave is ALWAYS parallel to E × B (vector cross product E first, B second)—never B × E!',
      'Electric field E and magnetic field B in an electromagnetic wave oscillate strictly IN PHASE (Δφ = 0), NOT 90° out of phase!',
      'Inside a charging parallel-plate capacitor, conduction current in the connecting wires equals displacement current ε0 dΦE/dt in the dielectric/vacuum gap.',
      'Average electric energy density uE and average magnetic energy density uB in an EM wave are EXACTLY EQUAL (each carries 50% of total wave energy!).',
      'Only ACCELERATED electric charges radiate electromagnetic waves; charges moving with constant velocity produce steady fields without radiating energy.',
      'Infrared (heat) waves play the key role in keeping Earth warm via the Greenhouse effect, whereas Ultraviolet waves are blocked by the stratospheric ozone layer.',
      'Microwaves (generated by klystron/magnetron valves) match the resonant rotational frequency of water molecules in ovens and are preferred for RADAR due to short wavelengths.',
      'Momentum transferred to a completely reflecting mirror by EM energy U is 2U/c, which is TWICE that for complete absorption (U/c).',
      'Refractive index of a non-magnetic transparent medium is n = √(εr) (generally n = √(μr εr)).',
      'Gamma rays originate from atomic NUCLEI, whereas X-rays originate from inner-shell atomic electrons or decelerating fast electrons (Bremsstrahlung).',
    ],
    revision_capsule: [
      'Displacement current Id = ε0 (dΦE/dt) = Ic in charging capacitor.',
      'Direction = E × B; E and B are in same phase; E0 / B0 = c = 1/√(μ0 ε0).',
      'Equal energy density: uE = uB = (1/2) u_total = (1/4) ε0 E0^2.',
      'Momentum absorbed p = U/c; Momentum reflected p = 2U/c.',
      'Spectrum (λ↓ / ν↑): Radio -> Micro -> IR -> Visible -> UV -> X-ray -> Gamma.',
      'Microwaves (Radar/Klystron), IR (Greenhouse), UV (LASIK/Water purifier), Gamma (Nuclear/Cancer).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220123',
    chapter_id: PHY12_RAY,
    markdown_content: `## 1. Spherical Mirrors & Refraction / Total Internal Reflection
- **Mirror Formula (New Cartesian Sign Convention):**
  $$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} = \\frac{2}{R}, \\qquad m = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}$$
  *(Concave mirror $f < 0$; Convex mirror $f > 0$. Focal length of mirror depends ONLY on $R$ — **independent of surrounding medium**!)*
- **Refraction & Apparent Depth:** $n_1\\sin i = n_2\\sin r$ (Snell's law); normal shift $\\Delta d = d\\left(1 - \\dfrac{1}{n}\\right)$ ($d_{\\text{app}} = \\dfrac{d_{\\text{real}}}{n_{\\text{rel}}}$). Frequency stays constant across boundary; $\\lambda, v$ change by $1/n$.
- **Total Internal Reflection (TIR):** Requires light going from **denser to rarer** medium at angle $i > i_c$, where **$\\sin i_c = \\dfrac{n_{\\text{rarer}}}{n_{\\text{denser}}} = \\dfrac{1}{n_{12}}$**. Used in **optical fibres**, brilliance of **diamond** ($i_c \\approx 24.4^\\circ$), totally reflecting prisms, and **mirage**.

---

## 2. Lenses, Lens Maker's Formula & Combinations
- **Spherical Surface Refraction:** $\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}$.
- **Lens Maker's Formula & Thin Lens Equation:**
  $$\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\qquad m = +\\frac{v}{u} = \\frac{f}{f+u}$$
  - **Medium Immersion Trap:** Immersing a glass lens ($n_g = 1.5$) in water ($n_w = 1.33$) makes focal length ~$4\\times$ larger; immersing in liquid with **$n_L > n_g$ flips the sign of $f$** (converging lens turns **diverging**!). If $n_L = n_g$, lens vanishes ($f = \\infty, P = 0$).
  - **Cutting a Lens:** Cutting an equiconvex lens ($f$) vertically into two symmetric plano-convex halves **doubles focal length to $2f$**; cutting horizontally along principal axis leaves **$f$ unchanged** (only brightness drops!).
  - **Silvered Equiconvex Lens / Thin Lens Combo:** $\\dfrac{1}{f_{\\text{eq}}} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}$ ($P = P_1 + P_2$); if separated by distance $d$: $\\dfrac{1}{f} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2} - \\dfrac{d}{f_1 f_2}$.

---

## 3. Refraction Through Prism
- **Angle Relations:** $r_1 + r_2 = A$, Deviation **$\\delta = i + e - A$**.
- **Minimum Deviation ($\\delta_m$):** Occurs when light passes **symmetrically** ($i = e$ and $r_1 = r_2 = A/2$):
  $$n = \\frac{\\sin\\left(\\dfrac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}$$
  - **Thin (Small-Angle) Prism:** $\\delta = (n - 1)A$ (independent of small $i$). **Max angle condition for no emergence:** $A > 2i_c$.

---

## 4. Optical Instruments (Microscopes & Telescopes)
| Instrument | Magnifying Power (Normal / Relaxed Eye, $\\infty$) | Magnifying Power (Near Point $D = 25\\text{ cm}$) | Tube Length $L$ |
|---|---|---|---|
| **Simple Microscope** | $m = \\dfrac{D}{f}$ | $m = 1 + \\dfrac{D}{f}$ | — |
| **Compound Microscope** | $m = \\dfrac{L}{f_o}\\dfrac{D}{f_e}$ (approx) or $\\dfrac{v_o}{u_o}\\dfrac{D}{f_e}$ | $m = \\dfrac{v_o}{u_o}\\left(1 + \\dfrac{D}{f_e}\\right)$ | $v_o + f_e$ (or $v_o + u_e$) |
| **Astronomical Telescope** | **$m = -\\dfrac{f_o}{f_e}$** | $m = -\\dfrac{f_o}{f_e}\\left(1 + \\dfrac{f_e}{D}\\right)$ | **$L = f_o + f_e$** (relaxed) |

- **Compound Microscope vs Telescope:** Microscope uses **short $f_o < f_e$** (small aperture objective); Telescope uses **long $f_o \\gg f_e$** (large aperture objective for high light-gathering & resolving power!). **Reflecting Telescopes (Cassegrain)** eliminate **chromatic aberration** and reduce spherical aberration using parabolic mirrors.`,
    trap_lines: [
      'Immersing a glass lens (n = 1.5) in a medium of HIGHER refractive index (e.g., CS2, n = 1.65) reverses its behaviour—a convex lens starts acting as a DIVERGING lens!',
      'Focal length of a spherical mirror (f = R/2) is completely INDEPENDENT of the surrounding medium’s refractive index, unlike a lens!',
      'Cutting a symmetric convex lens transversely along the principal axis keeps focal length UNCHANGED (half intensity), whereas slicing vertically into plano-convex halves DOUBLES focal length (2f).',
      'Total Internal Reflection occurs ONLY when light travels from DENSER to RARER medium at incidence i > ic (sin ic = 1/n).',
      'At minimum deviation through a prism, light ray inside is parallel to the base ONLY for an isosceles/equilateral prism, with i = e and r1 = r2 = A/2.',
      'For a given angle of deviation δ < δm, TWO different angles of incidence (i and e) yield the exact same deviation—except at δ = δm where i = e.',
      'In a compound microscope, both objective and eyepiece have small focal lengths (fo < fe), whereas in an astronomical telescope, objective has MUCH LARGER focal length and aperture (fo >> fe).',
      'Reflecting (Cassegrain) telescopes are superior to refracting telescopes primarily because mirrors suffer ZERO chromatic aberration and are lighter to support at large diameters.',
      'Mirror magnification m = -v/u whereas Lens magnification m = +v/u; real inverted images have negative m, virtual erect images have positive m in BOTH!',
      'Displacement method for convex lens: real image forms at two positions separated by d on screen (D > 4f), giving focal length f = (D^2 - d^2) / (4D).',
    ],
    revision_capsule: [
      'Mirror: 1/v + 1/u = 1/f (indep of medium); Lens: 1/v - 1/u = 1/f.',
      'TIR: Denser -> Rarer, sin ic = n_rarer / n_denser.',
      'Lens Maker: 1/f = (n_rel - 1)(1/R1 - 1/R2); n_med > n_lens flips converging <-> diverging.',
      'Prism: δ = i + e - A; Minimum dev n = sin[(A+δm)/2] / sin(A/2); Thin δ = (n-1)A.',
      'Microscope (small fo < fe): m ≈ (L/fo)(D/fe); Telescope (fo >> fe): |m| = fo/fe, L = fo + fe.',
      'Cassegrain reflecting telescope: free of chromatic aberration.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220124',
    chapter_id: PHY12_WAVE,
    markdown_content: `## 1. Huygens Principle & Refraction
- Every point on a primary **wavefront** (locus of constant phase, always **$\\perp$ to rays**) acts as a source of secondary wavelets travelling at wave speed $v$.
- **Wavefronts by Source:** Point source $\\to$ **Spherical**; Line/slit source $\\to$ **Cylindrical**; Distant source ($\\infty$) $\\to$ **Plane** wavefront.
- **Refraction Proof:** Frequency $\\nu$ remains **constant** across media; wavelength and speed drop in denser medium ($n_2/n_1 = v_1/v_2 = \\lambda_1/\\lambda_2 = \\sin i / \\sin r$).

---

## 2. Interference & Young's Double Slit Experiment (YDSE)
- **Coherent Sources:** Emit waves with identical frequency and **constant (or zero) phase difference** (e.g., two slits illuminated by one parent source — two independent bulbs are incoherent!).
- **Superposition Intensity:**
  $$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$$
  For equal intensities ($I_1 = I_2 = I_0$): $I = 4I_0\\cos^2(\\phi/2)$, $I_{\\max} = 4I_0$, $I_{\\min} = 0$, average intensity $= 2I_0$ (**energy is conserved**, merely redistributed!).
  - **Maxima (Bright):** $\\Delta x = n\\lambda$ ($\\phi = 2n\\pi$); **Minima (Dark):** $\\Delta x = (n - \\frac{1}{2})\\lambda$ ($\\phi = (2n-1)\\pi$).
- **YDSE Fringe Formulas:**
  $$y_n^{\\text{bright}} = \\frac{n\\lambda D}{d}, \\qquad \\beta = \\frac{\\lambda D}{d}, \\qquad \\theta_{\\text{fringe}} = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$$
  - **All bright and dark fringes have EQUAL width $\\beta$ and EQUAL maximum intensity!**
  - **Liquid Immersion ($n$):** $\\lambda' = \\lambda/n \\Rightarrow \\beta' = \\dfrac{\\beta}{n}$ (fringes shrink closer!).
  - **Thin Glass Slab ($t, n$) in One Path:** Fringe width $\\beta$ remains **unchanged**, while entire pattern shifts toward that slit by $\\Delta y = \\dfrac{(n - 1)t D}{d} = \\dfrac{(n-1)t}{\\lambda}\\beta$.
  - **White Light in YDSE:** Central fringe is **white** (all $\\lambda$ have $\\Delta x = 0$), flanked by a few coloured fringes (violet closest to centre).

---

## 3. Single-Slit Diffraction & Polarisation
- **Single-Slit Diffraction (Slit width $a$) — Opposite Condition to YDSE!**
  - **Minima (Dark):** **$a\\sin\\theta = n\\lambda$** ($n = 1, 2, 3\\dots$) — **NOT** $n\\lambda$ maxima!
  - **Secondary Maxima:** $a\\sin\\theta \\approx \\left(n + \\dfrac{1}{2}\\right)\\lambda$ (intensity falls rapidly: $1 : \\frac{1}{21} : \\frac{1}{61}\\dots$).
  - **Central Maximum:** Lies between first minima on either side $\\Rightarrow$ **Linear Width $= \\dfrac{2\\lambda D}{a}$**, **Angular Width $= \\dfrac{2\\lambda}{a}$** (**TWICE** the width of each secondary fringe $\\lambda D/a$!).
- **Polarisation (Proves Transverse Nature of Light!):** Longitudinal waves (sound) **cannot** be polarised.
  - **Unpolarised Light ($I_0$) through First Polariser:** Always reduces intensity to **$I_1 = \\dfrac{I_0}{2}$** (independent of polaroid angle!).
  - **Malus's Law (Through Second Analyser at angle $\\theta$ to Polariser):** **$I_2 = I_1\\cos^2\\theta$** ($= \\frac{1}{2}I_0\\cos^2\\theta$ if incident was unpolarised $I_0$).`,
    trap_lines: [
      'In YDSE, path difference nλ produces BRIGHT maxima, whereas in single-slit DIFFRACTION, a sinθ = nλ produces DARK minima! Never swap these opposite formulas!',
      'In YDSE, ALL bright fringes have equal intensity (4I0) and ALL fringes have equal width β; in single-slit diffraction, central maximum is TWICE as wide (2λD/a) and intensities fall rapidly.',
      'Energy is strictly CONSERVED during interference—energy missing at dark minima reappears at bright maxima (average intensity across screen = I1 + I2).',
      'When unpolarised light of intensity I0 passes through one polaroid sheet, the emerging intensity becomes I0/2 regardless of the orientation of the sheet.',
      'Immersing the entire YDSE apparatus in a liquid of refractive index n shrinks fringe width β to β/n because wavelength shrinks to λ/n while frequency stays unchanged.',
      'Introducing a transparent thin plate of thickness t and index n in front of one YDSE slit shifts the fringe pattern without changing fringe width β.',
      'When white light is used in YDSE, the central zero-order maximum is WHITE (zero path difference for all wavelengths), surrounded by violet inner fringes and red outer fringes.',
      'Angular fringe width θ = λ/d in YDSE is completely INDEPENDENT of screen distance D, whereas linear fringe width β = λD/d scales linearly with D.',
      'Only TRANSVERSE waves can be polarised—sound waves in air (longitudinal) NEVER exhibit polarisation.',
      'When a thin YDSE source slit widens beyond ratio s/S >= λ/d, overlapping fringe patterns wash out into uniform illumination.',
    ],
    revision_capsule: [
      'Huygens: frequency constant across media; λ_med = λ_air / n, v = c / n.',
      'Interference: I = I1 + I2 + 2√(I1 I2) cosφ; I_avg = I1 + I2 (energy conserved).',
      'YDSE: β = λD/d; angular θ = λ/d; water immersion -> β/n; glass plate shifts pattern only.',
      'Single slit diffraction: Minima a sinθ = nλ; Central max width = 2λD/a (2× secondary).',
      'Polarisation proves transverse nature of EM waves.',
      'Malus law: I = I_polarised cos^2 θ (first polaroid always halves unpolarised I0 -> I0/2).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_12_PART2_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330120',
    chapter_id: PHY12_EMI,
    title: 'Electromagnetic Induction: Faraday, Lenz & Inductance',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Electromagnetic Induction"] --> B["Faraday & Lenz Laws"]
  A --> C["Motional EMF"]
  A --> D["Self & Mutual Inductance"]

  B --> B1["e = -N dΦ/dt | |Δq| = N|ΔΦ|/R (indep of t)"]
  B --> B2["Lenz Law = Conservation of Energy"]

  C --> C1["Moving Rod: e = B l v"]
  C --> C2["Rotating Rod/Wheel: e = 1/2 B ω L²"]

  D --> D1["Solenoid L = μ0 n² A l | U = 1/2 L I²"]
  D --> D2["Energy Density u = B² / (2μ0) | M = k√(L1 L2)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330121',
    chapter_id: PHY12_AC,
    title: 'Alternating Current, Series LCR & Transformers',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Alternating Current"] --> B["Pure R, L, C Elements"]
  A --> C["Series LCR & Resonance"]
  A --> D["Transformers"]

  B --> B1["Irms = I0/√2 | Pure L: XL = ωL (V leads 90°)"]
  B --> B2["Pure C: XC = 1/ωC (I leads 90°) | Avg P = 0"]

  C --> C1["Z = √[R² + (XL - XC)²] | V = √[VR² + (VL - VC)²]"]
  C --> C2["Resonance (XL=XC): ω0 = 1/√(LC), Z_min=R, cosφ=1"]

  D --> D1["AC ONLY: Vs/Vp = Ns/Np = Ip/Is"]
  D --> D2["Laminated core -> cuts Eddy | Soft iron -> cuts Hysteresis"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330122',
    chapter_id: PHY12_EMW,
    title: 'Displacement Current, EM Wave Properties & Spectrum',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Electromagnetic Waves"] --> B["Displacement Current & Source"]
  A --> C["Wave Properties"]
  A --> D["EM Spectrum (λ ↓, ν ↑)"]

  B --> B1["Id = ε0 dΦE/dt = Ic inside charging capacitor"]
  B --> B2["Emitted ONLY by accelerated charges"]

  C --> C1["Propagation along E × B | E and B IN PHASE"]
  C --> C2["E0/B0 = c = 1/√(μ0ε0) | uE = uB (50% each)"]

  D --> D1["Radio -> Micro (Radar) -> IR (Greenhouse) -> Vis"]
  D --> D2["UV (Ozone/LASIK) -> X-rays -> Gamma (Nuclear/Cancer)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330123',
    chapter_id: PHY12_RAY,
    title: 'Ray Optics: Mirrors, Lenses, Prism & Instruments',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Ray Optics"] --> B["Reflection & TIR"]
  A --> C["Lenses & Prism"]
  A --> D["Optical Instruments"]

  B --> B1["Mirror: 1/v + 1/u = 1/f (indep of medium)"]
  B --> B2["TIR: Denser -> Rarer, sin ic = 1/n"]

  C --> C1["Lens Maker: 1/f = (n_rel - 1)(1/R1 - 1/R2)"]
  C --> C2["Prism: δ = i + e - A | Thin δ = (n-1)A"]

  D --> D1["Microscope (small fo < fe): m ≈ (L/fo)(D/fe)"]
  D --> D2["Telescope (fo >> fe): |m| = fo/fe | Cassegrain no chrom ab"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330124',
    chapter_id: PHY12_WAVE,
    title: 'Wave Optics: YDSE, Single-Slit Diffraction & Malus Law',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Wave Optics"] --> B["Interference & YDSE"]
  A --> C["Single-Slit Diffraction"]
  A --> D["Polarisation"]

  B --> B1["Bright Δx = nλ | β = λD/d (Water: β/n)"]
  B --> B2["Slab in one slit shifts fringes without changing β"]

  C --> C1["DARK Minima at a sinθ = nλ (Reversed!)"]
  C --> C2["Central Max Width = 2λD/a (2× Secondary)"]

  D --> D1["Proves Transverse Nature (Sound cannot polarise)"]
  D --> D2["First Polaroid I0 -> I0/2 | Malus I = I1 cos²θ"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_12_PART2_QUESTIONS: Question[] = [
  // ================= CH 6: ELECTROMAGNETIC INDUCTION (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440521',
    chapter_id: PHY12_EMI,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A wheel with $20$ metallic spokes each $1\\text{ m}$ long is rotated with a speed of $120\\text{ rpm}$ in a plane perpendicular to a magnetic field of $0.4\\text{ G}$ ($0.4 \\times 10^{-4}\\text{ T}$). What is the induced EMF between the axle and the rim of the wheel?',
    image_url: null,
    options: [
      '$2.51 \\times 10^{-4}\\text{ V}$',
      '$2.51 \\times 10^{-3}\\text{ V}$',
      '$5.02 \\times 10^{-4}\\text{ V}$',
      '$2.51 \\times 10^{-5}\\text{ V}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 6 Solved Example: Frequency $f = 120/60 = 2\\text{ rev/s}$, $\\omega = 2\\pi f = 4\\pi\\text{ rad/s}$. All 20 spokes are in parallel, so $e = \\dfrac{1}{2} B \\omega L^2 = \\dfrac{1}{2}(0.4 \\times 10^{-4})(4\\pi)(1)^2 \\approx 2.51 \\times 10^{-4}\\text{ V}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440522',
    chapter_id: PHY12_EMI,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The magnetic energy stored in an inductor of inductance $4\\,\\mu\\text{H}$ carrying a current of $2\\text{ A}$ is:',
    image_url: null,
    options: [
      '$4\\,\\mu\\text{J}$',
      '$8\\,\\mu\\text{J}$',
      '$4\\text{ mJ}$',
      '$8\\text{ mJ}$',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 6: Stored magnetic energy $U = \\dfrac{1}{2} L I^2 = \\dfrac{1}{2}(4 \\times 10^{-6})(2)^2 = 8 \\times 10^{-6}\\text{ J} = 8\\,\\mu\\text{J}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440523',
    chapter_id: PHY12_EMI,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A big circular coil of $1000$ turns and average radius $10\\text{ m}$ is rotating about its horizontal diameter at $2\\text{ rad/s}$. If the vertical component of Earth\'s magnetic field at that place is $2 \\times 10^{-5}\\text{ T}$ and electrical resistance of the coil is $12.56\\,\\Omega$, then the maximum induced current in the coil will be:',
    image_url: null,
    options: [
      '$0.25\\text{ A}$',
      '$1.5\\text{ A}$',
      '$1\\text{ A}$',
      '$2\\text{ A}$',
    ],
    correct_index: 2,
    explanation:
      'Maximum EMF $e_0 = N B A \\omega = 1000 \\times (2 \\times 10^{-5}) \\times (\\pi \\times 10^2) \\times 2 = 4\\pi \\approx 12.56\\text{ V}$. Maximum current $I_0 = e_0 / R = 12.56 / 12.56 = 1\\text{ A}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440524',
    chapter_id: PHY12_EMI,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Lenz\'s law is a direct consequence of the law of conservation of:',
    image_url: null,
    options: [
      'Charge',
      'Momentum',
      'Angular momentum',
      'Energy',
    ],
    correct_index: 3,
    explanation:
      'NCERT Class 12 Ch. 6: Because the induced current opposes the motion causing flux change, mechanical work must be done against this opposing force, which converts into electrical energy—upholding **conservation of energy**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440525',
    chapter_id: PHY12_EMI,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'In which of the following devices is the magnetic flux linked through a closed coil used to determine induced charge $\\Delta q$, knowing that a $100$-turn coil of resistance $10\\,\\Omega$ experiences a magnetic flux drop from $5\\text{ mWb}$ to $1\\text{ mWb}$?',
    image_url: null,
    options: [
      '$0.04\\text{ C}$',
      '$0.4\\text{ C}$',
      '$4\\text{ C}$',
      'Cannot be determined without knowing the time $\\Delta t$',
    ],
    correct_index: 0,
    explanation:
      'Induced charge $|\\Delta q| = \\dfrac{N|\\Delta\\Phi|}{R} = \\dfrac{100 \\times (5 - 1) \\times 10^{-3}}{10} = 0.04\\text{ C}$, completely independent of time $\\Delta t$.',
    difficulty: 'easy',
  },

  // ================= CH 7: ALTERNATING CURRENT (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440526',
    chapter_id: PHY12_AC,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'In a series $LCR$ circuit with $L = 10\\text{ H}$, $C = 10\\,\\mu\\text{F}$, and $R = 50\\,\\Omega$ connected across an AC source, what is the resonant angular frequency $\\omega_0$ and impedance $Z$ at resonance?',
    image_url: null,
    options: [
      '$100\\text{ rad/s},\\ 50\\,\\Omega$',
      '$100\\text{ rad/s},\\ 0\\,\\Omega$',
      '$50\\text{ rad/s},\\ 50\\,\\Omega$',
      '$1000\\text{ rad/s},\\ 100\\,\\Omega$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 7: At resonance ($X_L = X_C$), $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{10 \\times 10^{-5}}} = 100\\text{ rad/s}$, and impedance reduces to minimum $Z = R = 50\\,\\Omega$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440527',
    chapter_id: PHY12_AC,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'An AC source of voltage $V = V_0\\sin\\omega t$ is connected across an ideal pure **capacitor** of capacitance $C$. Which statement accurately describes the current and average power?',
    image_url: null,
    options: [
      'Current lags voltage by $\\pi/2$ and average power is $\\frac{1}{2}V_0 I_0$',
      'Current leads voltage by $\\pi/2$ and average power over a complete cycle is zero',
      'Current and voltage are in phase and average power is zero',
      'Current leads voltage by $\\pi$ and average power is zero',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 7: In a purely capacitive AC circuit, current **leads** voltage by $\\pi/2$ ($90^\\circ$), so power factor $\\cos 90^\\circ = 0$ and $P_{\\text{avg}} = 0$ (wattless current).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440528',
    chapter_id: PHY12_AC,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A step-down transformer connected to an AC mains supply of $220\\text{ V}$ is made to operate a $11\\text{ V},\\ 44\\text{ W}$ lamp. Ignoring power losses in the transformer, what is the current in the primary circuit?',
    image_url: null,
    options: [
      '$0.2\\text{ A}$',
      '$0.4\\text{ A}$',
      '$2\\text{ A}$',
      '$4\\text{ A}$',
    ],
    correct_index: 0,
    explanation:
      'For an ideal transformer, $P_{\\text{in}} = P_{\\text{out}} \\Rightarrow V_p I_p = 44\\text{ W} \\Rightarrow I_p = \\dfrac{44}{220} = 0.2\\text{ A}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440529',
    chapter_id: PHY12_AC,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'In a series $LCR$ circuit, the inductance $L$ is $10\\text{ mH}$, capacitance $C$ is $1\\,\\mu\\text{F}$, and resistance $R$ is $100\\,\\Omega$. What is the resonant frequency ($f_0$)?',
    image_url: null,
    options: [
      '$\\dfrac{10^4}{2\\pi}\\text{ Hz}$',
      '$\\dfrac{10^4}{\\pi}\\text{ Hz}$',
      '$\\dfrac{10^3}{2\\pi}\\text{ Hz}$',
      '$\\dfrac{10^5}{2\\pi}\\text{ Hz}$',
    ],
    correct_index: 0,
    explanation:
      '$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = \\dfrac{1}{2\\pi\\sqrt{10 \\times 10^{-3} \\times 10^{-6}}} = \\dfrac{1}{2\\pi \\times 10^{-4}} = \\dfrac{10^4}{2\\pi}\\text{ Hz}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440530',
    chapter_id: PHY12_AC,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A $40\\,\\mu\\text{F}$ capacitor is connected to a $200\\text{ V},\\ 50\\text{ Hz}$ AC supply. What is the RMS value of the current in the circuit?',
    image_url: null,
    options: [
      '$2.51\\text{ A}$',
      '$1.25\\text{ A}$',
      '$5.02\\text{ A}$',
      '$0.63\\text{ A}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 7 Exercise: $X_C = \\dfrac{1}{2\\pi f C} = \\dfrac{1}{2\\pi(50)(40 \\times 10^{-6})} = \\dfrac{1}{4\\pi \\times 10^{-3}} \\approx 79.6\\,\\Omega$. Thus $I_{\\text{rms}} = \\dfrac{V_{\\text{rms}}}{X_C} = 200 \\times 4\\pi \\times 10^{-3} \\approx 2.51\\text{ A}$.',
    difficulty: 'medium',
  },

  // ================= CH 8: ELECTROMAGNETIC WAVES (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440531',
    chapter_id: PHY12_EMW,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A parallel-plate capacitor with circular plates of radius $R$ is being charged by a steady current $I = 2\\text{ A}$. What is the **displacement current** passing through the air gap between the capacitor plates?',
    image_url: null,
    options: [
      '$0\\text{ A}$',
      '$1\\text{ A}$',
      '$2\\text{ A}$',
      '$4\\text{ A}$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 8: By Ampere–Maxwell law and charge conservation, displacement current $I_d = \\varepsilon_0 \\dfrac{d\\Phi_E}{dt}$ between the plates equals conduction current $I_c = 2\\text{ A}$ in the wires.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440532',
    chapter_id: PHY12_EMW,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'In a plane electromagnetic wave travelling in free space, the electric field component oscillates sinusoidally at a frequency of $2.0 \\times 10^{10}\\text{ Hz}$ and amplitude $48\\text{ V/m}$. What is the amplitude of the oscillating **magnetic field**? ($c = 3 \\times 10^8\\text{ m/s}$)',
    image_url: null,
    options: [
      '$1.6 \\times 10^{-7}\\text{ T}$',
      '$1.6 \\times 10^{-8}\\text{ T}$',
      '$4.8 \\times 10^{-8}\\text{ T}$',
      '$1.44 \\times 10^{10}\\text{ T}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 Ch. 8: In an EM wave in vacuum, $B_0 = \\dfrac{E_0}{c} = \\dfrac{48}{3 \\times 10^8} = 1.6 \\times 10^{-7}\\text{ T}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440533',
    chapter_id: PHY12_EMW,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Match List I (EM Waves) with List II (Wavelength / Application):\n(a) Radio waves — (i) LASIK eye surgery / Water purifier\n(b) Microwaves — (ii) Longest wavelength (> $0.1\\text{ m}$)\n(c) Infrared rays — (iii) Radar systems in aircraft navigation\n(d) Ultraviolet rays — (iv) Maintains Earth\'s warmth (Greenhouse effect)',
    image_url: null,
    options: [
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)',
      '(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)',
      '(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT Class 12 Ch. 8 EM Spectrum table: Radio ($>0.1\\text{ m}$), Microwaves (Radar), Infrared (Greenhouse warmth), UV (LASIK/germicidal water purifiers).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440534',
    chapter_id: PHY12_EMW,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'If $\\vec{E}$ and $\\vec{B}$ denote electric and magnetic field vectors of a plane electromagnetic wave, the direction of wave propagation is along:',
    image_url: null,
    options: [
      '$\\vec{B} \\times \\vec{E}$',
      '$\\vec{E} \\times \\vec{B}$',
      '$\\vec{E} + \\vec{B}$',
      'Parallel to $\\vec{E}$',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 8: The Poynting / propagation direction of an electromagnetic wave is strictly along $\\vec{E} \\times \\vec{B}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440535',
    chapter_id: PHY12_EMW,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'The ratio of contributions made by the **electric field** and **magnetic field** components to the average intensity (energy density) of an electromagnetic wave is:',
    image_url: null,
    options: [
      '$c : 1$',
      '$1 : 1$',
      '$1 : c$',
      '$1 : c^2$',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 8: Since $E = cB$ and $c^2 = 1/(\\mu_0\\varepsilon_0)$, $u_E = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2 = \\frac{B_{\\text{rms}}^2}{2\\mu_0} = u_B$, so the ratio is strictly **$1 : 1$**.',
    difficulty: 'easy',
  },

  // ================= CH 9: RAY OPTICS & OPTICAL INSTRUMENTS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440536',
    chapter_id: PHY12_RAY,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A light ray falls on a glass surface of refractive index $\\sqrt{3}$, at an angle $60^\\circ$ with the normal. What is the angle between the **reflected** and **refracted** rays?',
    image_url: null,
    options: [
      '$30^\\circ$',
      '$60^\\circ$',
      '$90^\\circ$',
      '$120^\\circ$',
    ],
    correct_index: 2,
    explanation:
      'Angle of reflection $= 60^\\circ$. By Snell\'s law, $1\\cdot\\sin 60^\\circ = \\sqrt{3}\\sin r \\Rightarrow \\sin r = \\dfrac{\\sqrt{3}/2}{\\sqrt{3}} = \\dfrac{1}{2} \\Rightarrow r = 30^\\circ$. Angle between reflected & refracted rays $= 180^\\circ - (60^\\circ + 30^\\circ) = 90^\\circ$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440537',
    chapter_id: PHY12_RAY,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'Two thin lenses are of the same focal length ($f$), but one is convex and the other one is concave. When they are placed in contact with each other, the equivalent focal length of the combination will be:',
    image_url: null,
    options: [
      '$f/4$',
      '$f/2$',
      'Infinite',
      'Zero',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 9: $f_1 = +f$ and $f_2 = -f$. Combined power $\\dfrac{1}{F} = \\dfrac{1}{+f} + \\dfrac{1}{-f} = 0 \\Rightarrow F = \\infty$ (behaves like a plane glass plate).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440538',
    chapter_id: PHY12_RAY,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A biconvex lens has radii of curvature $20\\text{ cm}$ each. If the refractive index of the material of the lens is $1.5$, the **power** of the lens is:',
    image_url: null,
    options: [
      '$+2\\text{ D}$',
      '$+20\\text{ D}$',
      '$+5\\text{ D}$',
      'Infinity',
    ],
    correct_index: 2,
    explanation:
      'By Lens Maker\'s formula ($R_1 = +0.2\\text{ m},\\ R_2 = -0.2\\text{ m}$): $P = \\dfrac{1}{f} = (1.5 - 1)\\left(\\dfrac{1}{0.2} - \\dfrac{1}{-0.2}\\right) = 0.5 \\times 10 = +5\\text{ D}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440539',
    chapter_id: PHY12_RAY,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'A convex lens $A$ of focal length $20\\text{ cm}$ and a concave lens $B$ of focal length $5\\text{ cm}$ are kept along the same axis with a distance $d$ between them. If a parallel beam of light falling on $A$ leaves $B$ as a **parallel beam**, then the distance $d$ (in $\\text{cm}$) will be:',
    image_url: null,
    options: [
      '$15$',
      '$50$',
      '$30$',
      '$25$',
    ],
    correct_index: 0,
    explanation:
      'Parallel incoming and parallel outgoing beam means equivalent focal length is $\\infty$: $\\dfrac{1}{f_1} + \\dfrac{1}{f_2} - \\dfrac{d}{f_1 f_2} = 0 \\Rightarrow d = f_1 + f_2 = 20 + (-5) = 15\\text{ cm}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440540',
    chapter_id: PHY12_RAY,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A ray is incident at an angle of incidence $i$ on one surface of a small-angle prism (with angle of prism $A$) and emerges normally from the opposite surface. If the refractive index of the material of the prism is $\\mu$, then the angle of incidence is nearly equal to:',
    image_url: null,
    options: [
      '$\\dfrac{A}{2\\mu}$',
      '$\\dfrac{2A}{\\mu}$',
      '$\\mu A$',
      '$\\dfrac{\\mu A}{2}$',
    ],
    correct_index: 2,
    explanation:
      'Emerging normally means $e = 0 \\Rightarrow r_2 = 0$, so $r_1 = A - r_2 = A$. For small angles, Snell\'s law gives $1\\cdot\\sin i = \\mu\\sin r_1 \\Rightarrow i \\approx \\mu A$.',
    difficulty: 'medium',
  },

  // ================= CH 10: WAVE OPTICS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440541',
    chapter_id: PHY12_WAVE,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'If unpolarised light of intensity $I_0$ passes through two polaroid sheets placed such that the pass-axis of the second makes an angle of $60^\\circ$ with that of the first, what is the final transmitted intensity?',
    image_url: null,
    options: [
      '$\\dfrac{I_0}{2}$',
      '$\\dfrac{I_0}{4}$',
      '$\\dfrac{I_0}{8}$',
      '$\\dfrac{3I_0}{8}$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 12 Ch. 10 (Malus\'s Law): First polariser halves unpolarised light to $I_1 = \\dfrac{I_0}{2}$. Second analyser gives $I_2 = I_1 \\cos^2 60^\\circ = \\dfrac{I_0}{2} \\times \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{I_0}{8}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440542',
    chapter_id: PHY12_WAVE,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'In a Young\'s double-slit experiment, the separation between the slits is halved and the distance between the slits and screen is doubled. What happens to the **fringe width** ($\\beta$)?',
    image_url: null,
    options: [
      'Remains unchanged',
      'Halved',
      'Doubled',
      'Quadrupled (4 times)',
    ],
    correct_index: 3,
    explanation:
      'Fringe width $\\beta = \\dfrac{\\lambda D}{d}$. With $d\' = d/2$ and $D\' = 2D$, $\\beta\' = \\dfrac{\\lambda (2D)}{d/2} = 4\\beta$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440543',
    chapter_id: PHY12_WAVE,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'In a **single-slit diffraction** experiment, the width of the slit is $a$. What is the angular width of the **central bright maximum** for light of wavelength $\\lambda$?',
    image_url: null,
    options: [
      '$\\dfrac{\\lambda}{a}$',
      '$\\dfrac{2\\lambda}{a}$',
      '$\\dfrac{\\lambda}{2a}$',
      '$\\dfrac{4\\lambda}{a}$',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 12 Ch. 10: First dark minima occur on both sides of centre at $\\theta = \\pm \\dfrac{\\lambda}{a}$, so full angular width of the central maximum is $2\\theta = \\dfrac{2\\lambda}{a}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440544',
    chapter_id: PHY12_WAVE,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Assume that light of wavelength $600\\text{ nm}$ is coming from a star. What is the distance between first-order YDSE bright fringe and central bright fringe if slit separation $d = 1\\text{ mm}$ and screen is $1\\text{ m}$ away?',
    image_url: null,
    options: [
      '$0.6\\text{ mm}$',
      '$0.3\\text{ mm}$',
      '$1.2\\text{ mm}$',
      '$6.0\\text{ mm}$',
    ],
    correct_index: 0,
    explanation:
      'Fringe width $\\beta = \\dfrac{\\lambda D}{d} = \\dfrac{(600 \\times 10^{-9}\\text{ m})(1\\text{ m})}{1 \\times 10^{-3}\\text{ m}} = 6 \\times 10^{-4}\\text{ m} = 0.6\\text{ mm}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440545',
    chapter_id: PHY12_WAVE,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'In a double-slit experiment, when light of wavelength $400\\text{ nm}$ was used, the angular width of the first minimum formed on a screen placed $1\\text{ m}$ away was found to be $0.2^\\circ$. What will be the angular width if the entire experimental apparatus is immersed in **water** ($n = 4/3$)?',
    image_url: null,
    options: [
      '$0.1^\\circ$',
      '$0.266^\\circ$',
      '$0.15^\\circ$',
      '$0.2^\\circ$',
    ],
    correct_index: 2,
    explanation:
      'In water of refractive index $n = 4/3$, wavelength decreases to $\\lambda\' = \\lambda / n$, so angular width becomes $\\theta\' = \\dfrac{\\theta}{n} = \\dfrac{0.2^\\circ}{4/3} = 0.15^\\circ$.',
    difficulty: 'medium',
  },
];
