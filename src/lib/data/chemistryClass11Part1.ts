import type { Mindmap, Question, Synopsis } from '../../types/database';

const CHEM11_IDS = {
  basicConcepts: '00000000-0000-4000-8002-000000110001',
  structureAtom: '00000000-0000-4000-8002-000000110002',
  periodicity: '00000000-0000-4000-8002-000000110003',
  thermodynamics: '00000000-0000-4000-8002-000000110005',
} as const;

export const CHEMISTRY_11_PART1_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220211',
    chapter_id: CHEM11_IDS.basicConcepts,
    markdown_content: `# Some Basic Concepts of Chemistry

## 1. Laws of Chemical Combination & Mole Concept
- **Law of Conservation of Mass (Lavoisier)**, **Definite Proportions (Proust)**, **Multiple Proportions (Dalton)**, **Gay Lussac's Law of Gaseous Volumes**, and **Avogadro's Law** ($V \\propto n$ at constant $T, P$).
- **Mole ($n$):** $1\\text{ mol} = 6.022 \\times 10^{23}\\text{ entities}$ ($N_A$).
$$
n = \\dfrac{\\text{Mass (g)}}{\\text{Molar Mass}} = \\dfrac{N}{N_A} = \\dfrac{V_{\\text{STP (1 bar, 273.15 K)}}}{22.7\\text{ L}}
$$
- **Empirical vs Molecular Formula:** $\\text{Molecular Formula} = n \\times \\text{Empirical Formula}$, where $n = \\dfrac{\\text{Molar Mass}}{\\text{Empirical Formula Mass}}$.

---

## 2. Concentration Terms & Limiting Reagent

| Term | Formula | Temp. Dependence |
|---|---|---|
| **Mass Percent** | $\\dfrac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 100$ | **Independent** |
| **Mole Fraction ($\\chi_A$)** | $\\dfrac{n_A}{n_A + n_B}$ ($\\sum \\chi_i = 1$) | **Independent** |
| **Molarity ($M$)** | $\\dfrac{\\text{Moles of solute}}{\\text{Volume of solution (L)}}$ | **Dependent** (volume expands with $T$) |
| **Molality ($m$)** | $\\dfrac{\\text{Moles of solute}}{\\text{Mass of solvent (kg)}}$ | **Independent** (purely mass-based) |

- **Molarity–Molality Relation:** $m = \\dfrac{1000\\,M}{1000\\,d - M\\,M_2}$ (where $d$ = density in $\\text{g/mL}$, $M_2$ = solute molar mass).
- **Dilution Equation:** $M_1 V_1 = M_2 V_2$; **Mixing two non-reacting solutions:** $M_{\\text{mix}} = \\dfrac{M_1V_1 + M_2V_2}{V_1 + V_2}$.
- **Limiting Reagent:** Reactant present in smaller stoichiometric proportion ($\\text{moles} / \\text{coeff}$) that gets completely consumed and dictates product yield.
`,
    trap_lines: [
      'Molality (m), Mole fraction (χ), and Mass % are TEMPERATURE INDEPENDENT, whereas Molarity (M) decreases as temperature increases (due to volume expansion).',
      'At latest IUPAC STP (273.15 K and 1 bar pressure), 1 mole of an ideal gas occupies 22.7 L (whereas at 1 atm & 273.15 K it occupies 22.4 L).',
      '1 amu (u) = 1/12th mass of ONE C-12 atom = 1.66056 × 10^-24 g (NOT 1/12th of 12 g).',
      'Exact numbers obtained by counting (e.g., 2 balls or 20 eggs) have INFINITE significant figures.',
      'In limiting reagent problems, NEVER compare raw masses or raw moles directly—always compare (moles / stoichiometric coefficient).',
      'Percent composition by mass of an element is independent of sample size, whereas empirical formula gives only the simplest whole-number ratio of atoms.',
      'Density of solution (g/mL) is required to convert Molarity (M) into Molality (m) or Mole fraction.',
      'Law of Multiple Proportions applies ONLY when two elements combine to form two or more different compounds (e.g., H2O and H2O2; CO and CO2).',
      'For an ideal solution of 1 M vs 1 m aqueous solution of the same solute, 1 M solution is MORE concentrated than 1 m (since 1 L aqueous solution has <1 kg water).',
      'Mass of 1 mole of electrons ≈ 0.548 mg (9.11×10^-31 kg × 6.022×10^23).',
    ],
    revision_capsule: [
      '1 mol = 6.022×10^23 | 1 u = 1.66×10^-24 g | STP (1 bar) Vm = 22.7 L.',
      'Molarity M (volumetric, T-dependent) vs Molality m (kg solvent, T-independent).',
      'Dilution: M1V1 = M2V2 | Mole fraction sum = 1.',
      'Limiting Reagent = Minimum (moles / stoichiometric coeff).',
      'm = 1000 M / (1000 d - M·M2).',
      'Significant figures: Addition -> least decimals | Multiplication -> least SF.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220212',
    chapter_id: CHEM11_IDS.structureAtom,
    markdown_content: `# Structure of Atom

## 1. Dual Nature, Bohr Model & Hydrogen Spectrum
- **Photoelectric Effect:** $h\\nu = h\\nu_0 + \\dfrac{1}{2}m_e v^2 = W_0 + KE_{\\max}$ (KE depends on **frequency $\\nu$**, photocurrent depends on **intensity**).
- **Bohr's Model (1-$e^-$ species: $H, He^+, Li^{2+}$):**
  - Angular momentum quantized: $mvr = \\dfrac{nh}{2\\pi}$.
  - Radius: $r_n = 0.529 \\dfrac{n^2}{Z}\\text{ Å}$ ($a_0 = 52.9\\text{ pm}$).
  - Energy: $E_n = -13.6 \\dfrac{Z^2}{n^2}\\text{ eV/atom} = -2.18 \\times 10^{-18} \\dfrac{Z^2}{n^2}\\text{ J/atom}$.
- **Hydrogen Line Spectrum:** $\\bar{\\nu} = \\dfrac{1}{\\lambda} = R_H Z^2 \\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)$ ($R_H = 109,677\\text{ cm}^{-1}$):
  - **Lyman** ($n_1=1$, UV), **Balmer** ($n_1=2$, Visible), **Paschen** ($n_1=3$, IR), **Brackett** ($n_1=4$, IR), **Pfund** ($n_1=5$, IR).
  - Max spectral lines from level $n \\to 1$: $\\dfrac{n(n-1)}{2}$.

---

## 2. Quantum Mechanical Model, Nodes & Quantum Numbers
- **de Broglie Wavelength:** $\\lambda = \\dfrac{h}{mv} = \\dfrac{h}{p}$; **Heisenberg Uncertainty:** $\\Delta x \\cdot \\Delta p_x \\ge \\dfrac{h}{4\\pi}$.
- **Nodes Formulae:**
  - **Radial (spherical) nodes:** $n - l - 1$
  - **Angular (nodal planes) nodes:** $l$
  - **Total nodes:** $n - 1$
- **Quantum Numbers:** $n$ (size/energy), $l = 0..n-1$ (shape), $m_l = -l..+l$ (orientation), $m_s = \\pm 1/2$ (spin).
- **Rules & Exceptions:** **Aufbau** ($n+l$ rule), **Pauli Exclusion** (no two $e^-$ share all 4 QNs; max 2 $e^-$/orbital), **Hund's Rule** (max multiplicity).
  - **Half/Full-filled stability:** **$Cr\\;(Z=24): [Ar]3d^5 4s^1$** and **$Cu\\;(Z=29): [Ar]3d^{10} 4s^1$**.

| Subshell ($l$) | $0\\;(s)$ | $1\\;(p)$ | $2\\;(d)$ | $3\\;(f)$ |
|---|---|---|---|---|
| **Orbital Count ($2l+1$)** | $1$ | $3$ | $5$ | $7$ |
| **Max Electrons ($2(2l+1)$)** | $2$ | $6$ | $10$ | $14$ |
| **Angular Nodes ($l$)** | $0$ | $1$ | $2$ | $3$ |
`,
    trap_lines: [
      'Kinetic energy of photoelectrons depends ONLY on frequency (above threshold ν0) and NOT on light intensity; intensity only increases NUMBER of photoelectrons (photocurrent).',
      'Bohr model fails completely for multi-electron atoms—in H-atom, energy depends ONLY on n (e.g., 2s = 2p), whereas in multi-electron atoms it depends on BOTH n and l.',
      'Radial nodes = n - l - 1, Angular nodes = l, and Total nodes = n - 1 (note: a 1s orbital has ZERO radial and ZERO angular nodes).',
      'dz^2 orbital has NO nodal planes—instead it has two CONICAL nodal surfaces (still counts as l = 2 angular nodes!).',
      'Chromium (Z = 24) is [Ar] 3d5 4s1 (6 unpaired e-) and Copper (Z = 29) is [Ar] 3d10 4s1 (1 unpaired e-).',
      'Heisenberg uncertainty principle is Δx · Δv ≥ h / (4πm), NOT h / (2πm).',
      'Probability density of finding an electron is proportional to ψ^2 (always positive), whereas ψ has no physical meaning on its own.',
      'For Hydrogen-like ions, velocity of electron in nth orbit is proportional to Z/n (independent of mass except reduced mass) and radius is proportional to n^2/Z.',
      'Total number of orbitals in a shell n is n^2, and maximum electrons is 2n^2.',
      'Maximum number of emission lines when an electron jumps from level n to ground state (n1=1) is n(n-1)/2 (e.g., from n=4 -> 6 lines).',
    ],
    revision_capsule: [
      'Bohr: rn = 0.529 (n^2/Z) Å | En = -13.6 (Z^2/n^2) eV.',
      'Spectrum: Lyman (n1=1, UV) | Balmer (n1=2, Visible) | Paschen/Brackett/Pfund (IR).',
      'de Broglie λ = h/mv | Heisenberg Δx·Δp ≥ h/4π.',
      'Nodes: Radial = n - l - 1 | Angular = l | Total = n - 1.',
      'Cr (24) = [Ar] 3d5 4s1 | Cu (29) = [Ar] 3d10 4s1.',
      'Aufbau order follows (n + l); if equal, lower n fills first.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220213',
    chapter_id: CHEM11_IDS.periodicity,
    markdown_content: `# Classification of Elements and Periodicity in Properties

## 1. Modern Periodic Law & IUPAC Nomenclature ($Z > 100$)
- **Moseley (1913):** $\\sqrt{\\nu} = a(Z - b)$ $\\to$ **Atomic number ($Z$)** is more fundamental than atomic mass.
- **IUPAC Roots ($0-9$):** $0=\\text{nil}, 1=\\text{un}, 2=\\text{bi}, 3=\\text{tri}, 4=\\text{quad}, 5=\\text{pent}, 6=\\text{hex}, 7=\\text{sept}, 8=\\text{oct}, 9=\\text{enn}$ + **-ium** (e.g., $Z=119$: *Ununennium*, $Uue$).

---

## 2. Periodic Trends & Classic NEET Exceptions

| Property | Period Trend (L $\\to$ R) | Group Trend (Top $\\to$ Bottom) | Key NCERT Exceptions |
|---|---|---|---|
| **Atomic Radius** | Decreases | Increases | Noble gases have **largest** radius in period (**van der Waals radius**); $Al \\approx Ga$ (**d-block contraction**) |
| **Isoelectronic Size** | Decreases as $Z$ increases | — | **$N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}$** |
| **Ionization Enthalpy ($\\Delta_i H$)** | Increases | Decreases | **$Be > B$** (penetration of $2s > 2p$) & **$N > O$** (half-filled $2p^3$ stability!) |
| **Electron Gain Enthalpy ($\\Delta_{eg} H$)** | Becomes more negative | Less negative | **$Cl > F$** (more negative) & **$S > O$** ($2p$ compact inter-electronic repulsion!); Noble gases have **positive** $\\Delta_{eg}H$ |
| **Electronegativity** | Increases | Decreases | **$F = 4.0$** (highest, Pauling scale) $> O\\;(3.5) > N \\approx Cl\\;(3.0)$ |

---

## 3. Valency, Diagonal Relationship & Oxides
- **Diagonal Relationship:** $Li \\leftrightarrow Mg$, $Be \\leftrightarrow Al$, $B \\leftrightarrow Si$ (similar charge/radius ratio).
- **Nature of Oxides:**
  - **Basic:** Group 1 & 2 ($Na_2O, CaO, BaO$).
  - **Acidic:** Non-metal oxides ($Cl_2O_7, SO_3, N_2O_5, CO_2$).
  - **Amphoteric:** **$Al_2O_3, ZnO, As_2O_3, SnO, PbO, Ga_2O_3$**.
  - **Neutral:** **$CO, NO, N_2O$**.
`,
    trap_lines: [
      'Chlorine (Cl) has a MORE NEGATIVE electron gain enthalpy (-349 kJ/mol) than Fluorine (-328 kJ/mol) due to compact 2p inter-electronic repulsion in F!',
      'Similarly, Sulphur (S) has a more negative electron gain enthalpy than Oxygen (O)—in fact O has the LEAST negative electron gain enthalpy in Group 16 (even less than Po)!',
      'First ionization enthalpy order in Period 2: Li < B < Be < C < O < N < F < Ne (note Be > B AND N > O)!',
      'For SECOND ionization enthalpy (IE2), Oxygen > Nitrogen (because O+ has stable half-filled 2p3 configuration!).',
      'Across a period, Noble gases show the LARGEST atomic radius because only van der Waals radius is measured for them.',
      'Neutral oxides are ONLY CO, NO, and N2O—do NOT confuse NO2 or N2O5 (acidic) or Al2O3/ZnO/As2O3 (amphoteric) with neutral oxides!',
      'In IUPAC naming of Z > 100, drop the second i if -bi or -tri precedes -ium (e.g., 102 = Unnilbium, NOT Unnilbiium) and drop trailing n if -enn precedes -nil (190 = Unennilium).',
      'Cation is always SMALLER than its parent atom, while Anion is always LARGER than its parent atom.',
      'Pauling electronegativity of Fluorine is 4.0 (highest), followed by Oxygen (3.5), Nitrogen (3.0) ≈ Chlorine (3.0).',
      'Anomalous second-period behaviour (Li, Be, B..F) is due to small size, high charge/radius ratio, high electronegativity, and ABSENCE of vacant d-orbitals (max covalency = 4).',
    ],
    revision_capsule: [
      'Isoelectronic radius: N3- > O2- > F- > Na+ > Mg2+ > Al3+.',
      'Period 2 IE1: Li < B < Be < C < O < N < F < Ne.',
      'Negative ΔegH order: Cl > F | S > O | Halogens > Chalcogens.',
      'Diagonal pairs: Li-Mg | Be-Al | B-Si.',
      'Oxides: Neutral = CO, NO, N2O | Amphoteric = Al2O3, ZnO, As2O3, SnO, PbO.',
      '2nd period elements have max covalency = 4 (no d-orbitals).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220214',
    chapter_id: CHEM11_IDS.thermodynamics,
    markdown_content: `# Thermodynamics (Chemistry)

## 1. First Law, Work, Enthalpy & Heat Capacity
- **IUPAC Sign Convention:** Heat absorbed ($q > 0$); Work done **on** the system ($w > 0$); Work done **by** the system ($w < 0$).
- **First Law:** $\\Delta U = q + w$.
- **Reversible Isothermal Ideal Gas Work:**
$$
w_{\\text{rev}} = -2.303\\,nRT\\log_{10}\\dfrac{V_2}{V_1} = -2.303\\,nRT\\log_{10}\\dfrac{P_1}{P_2}
$$
- **Free Expansion (Vacuum, $P_{\\text{ext}} = 0$):** $w = 0$; for ideal gas isothermal ($\\Delta U = 0$) $\\to q = 0$.
- **Enthalpy ($H = U + PV$):** $\\Delta H = \\Delta U + \\Delta n_g RT$ (where $\\Delta n_g = n_p(\\text{gas}) - n_r(\\text{gas})$).
- **Heat Capacity:** $C_p - C_v = R$ (for 1 mol ideal gas).
- **Intensive Properties (mass-independent):** $T, P, \\text{Density}, E^\\circ, pH, \\text{Molar heat capacity}$; **Extensive (mass-dependent):** $m, V, U, H, S, G, C$.

---

## 2. Thermochemistry & Hess's Law
- **Standard Enthalpy of Formation ($\\Delta_f H^\\circ$):** $1\\text{ mol}$ compound from elements in their **reference states** ($C_{\\text{graphite}}, H_2(g), O_2(g), S_{\\text{rhombic}}, Br_2(l), I_2(s)$ $\\to \\Delta_f H^\\circ = 0$).
- **Bond Enthalpies:** $\\Delta_r H^\\circ = \\sum \\Delta_{\\text{bond}} H^\\circ(\\text{Reactants}) - \\sum \\Delta_{\\text{bond}} H^\\circ(\\text{Products})$.
- **Enthalpy of Neutralization:** Strong acid + Strong base $\\approx -57.1\\text{ kJ mol}^{-1}$ (less negative if weak acid/base due to ionization enthalpy).

---

## 3. Entropy, Second Law & Gibbs Energy Spontaneity
- **Second Law:** For spontaneous process, $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$.
- **Gibbs Equation:** $\\Delta G = \\Delta H - T\\Delta S$ (At constant $T, P$, spontaneous if **$\\Delta G < 0$**; equilibrium if **$\\Delta G = 0$**).
- **Equilibrium Link:** $\\Delta_r G^\\circ = -2.303\\,RT\\log_{10} K$.

| $\\Delta H$ | $\\Delta S$ | Spontaneity ($\\Delta G = \\Delta H - T\\Delta S$) |
|---|---|---|
| $-$ | $+$ | Spontaneous at **all temperatures** |
| $+$ | $-$ | **Non-spontaneous** at all temperatures |
| $-$ | $-$ | Spontaneous at **low temperatures** ($T < \\Delta H/\\Delta S$) |
| $+$ | $+$ | Spontaneous at **high temperatures** ($T > \\Delta H/\\Delta S$) |
`,
    trap_lines: [
      'In Chemistry IUPAC convention, w = -Pext ΔV, so compression (work done ON system) is POSITIVE and expansion (work done BY system) is NEGATIVE.',
      'Reversible isothermal expansion does MAXIMUM magnitude of work compared to irreversible expansion between the same two states.',
      'During FREE EXPANSION of an ideal gas into vacuum (Pext = 0), BOTH irreversible and adiabatic/isothermal work w = 0.',
      'Ratio of TWO extensive properties (e.g. mass/volume = density, or heat capacity/moles = molar heat capacity) is ALWAYS an INTENSIVE property!',
      'ΔfH° of C(diamond) is NOT zero (reference state of Carbon is GRAPHITE, and for Sulphur it is RHOMBIC sulphur).',
      'Watch the order in Bond Enthalpy calculations: ΔHrxn = ΣBE(Reactants) - ΣBE(Products) (opposite of ΔfH°, which is Products - Reactants!).',
      'For ΔH > 0 and ΔS > 0 (endothermic + disorder increases), the reaction becomes spontaneous ONLY at HIGH temperatures (T > ΔH/ΔS).',
      'At phase transition (e.g., melting or boiling at normal MP/BP), ΔG = 0 and ΔS = ΔH_trans / T.',
      'Adiabatic reversible process has q = 0 and ΔS_sys = 0 (isentropic), whereas irreversible adiabatic expansion has q = 0 but ΔS_sys > 0!',
      'ΔH and ΔU are equal whenever Δng = 0 (e.g., H2(g) + I2(g) -> 2HI(g)) or when only solids/liquids are involved.',
    ],
    revision_capsule: [
      'ΔU = q + w | w_rev = -2.303 nRT log(V2/V1) | Free expansion: w = 0.',
      'ΔH = ΔU + Δng RT | Cp - Cv = R.',
      'ΔHrxn = ΣΔfH°(P) - ΣΔfH°(R) = ΣBE(R) - ΣBE(P).',
      'Spontaneous: ΔS_total > 0 and ΔG < 0 (at const T, P).',
      'ΔG = ΔH - TΔS | ΔG° = -2.303 RT log K.',
      'Intensive: T, P, density, E°, pH | Extensive: U, H, S, G, V, C.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const CHEMISTRY_11_PART1_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330211',
    chapter_id: CHEM11_IDS.basicConcepts,
    title: 'Mole Concept & Concentration Relationships',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["1 Mole = 6.022 x 10^23 entities"] --> B["Mass / Molar Mass"]
  A --> C["STP Gas Vol / 22.7 L (1 bar)"]
  D["Concentrations"] --> D1["T-Dependent: Molarity (M = mol / L solution)"]
  D --> D2["T-Independent: Molality (m = mol / kg solvent) & Mole Fraction"]
  E["Stoichiometry"] --> E1["Limiting Reagent = min(moles / coeff)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330212',
    chapter_id: CHEM11_IDS.structureAtom,
    title: 'Bohr Model, Quantum Numbers & Nodes',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Bohr Model (1-e-)"] --> A1["rn = 0.529 n^2/Z A | En = -13.6 Z^2/n^2 eV"]
  A --> A2["H-Spectrum: Lyman (UV), Balmer (Vis), Paschen/Brackett/Pfund (IR)"]
  B["Quantum Mechanics"] --> B1["de Broglie λ = h/mv | Heisenberg Δx·Δp >= h/4π"]
  B --> B2["Nodes: Radial (n-l-1), Angular (l), Total (n-1)"]
  C["Configs"] --> C1["Cr (24): 3d5 4s1 | Cu (29): 3d10 4s1"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330213',
    chapter_id: CHEM11_IDS.periodicity,
    title: 'Periodic Trends & Exceptions Map',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Periodic Trends"] --> B["Isoelectronic Size: N3- > O2- > F- > Na+ > Mg2+ > Al3+"]
  A --> C["IE1 Exceptions: Be > B and N > O"]
  A --> D["Negative ΔegH Exceptions: Cl > F and S > O"]
  A --> E["Electronegativity: F (4.0) > O (3.5) > N/Cl (3.0)"]
  F["Oxides"] --> F1["Neutral: CO, NO, N2O | Amphoteric: Al2O3, ZnO, SnO, PbO"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330214',
    chapter_id: CHEM11_IDS.thermodynamics,
    title: 'Thermodynamics Laws, Enthalpy & Gibbs Spontaneity',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["1st Law: ΔU = q + w"] --> A1["w_rev = -2.303 nRT log(V2/V1) | Free Exp w = 0"]
  A --> A2["ΔH = ΔU + Δng RT | Cp - Cv = R"]
  B["Thermochemistry"] --> B1["ΔHrxn = ΣBE(R) - ΣBE(P)"]
  C["2nd Law & Gibbs"] --> C1["ΔG = ΔH - TΔS = -2.303 RT log K"]
  C1 --> C2["Spontaneous at const T,P when ΔG < 0 & ΔS_total > 0"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const CHEMISTRY_11_PART1_QUESTIONS: Question[] = [
  // Some Basic Concepts of Chemistry (5)
  {
    id: '44444444-4444-4444-8444-444444440211',
    chapter_id: CHEM11_IDS.basicConcepts,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      '$1\\text{ g}$ of $Mg$ is burnt with $0.56\\text{ g}$ of $O_2$ in a closed vessel according to $2Mg + O_2 \\to 2MgO$. Which reactant is left in excess and how much? ($Mg = 24, O = 16$)',
    image_url: null,
    options: [
      '$Mg$, $0.16\\text{ g}$',
      '$O_2$, $0.16\\text{ g}$',
      '$Mg$, $0.44\\text{ g}$',
      '$O_2$, $0.28\\text{ g}$',
    ],
    correct_index: 0,
    explanation:
      'Moles of $Mg = 1/24 = 0.0417$; Moles of $O_2 = 0.56/32 = 0.0175$. $O_2$ is limiting reagent: $0.0175\\text{ mol } O_2$ reacts with $2 \\times 0.0175 = 0.035\\text{ mol } Mg$ ($0.84\\text{ g}$). Excess $Mg = 1.00 - 0.84 = 0.16\\text{ g}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440212',
    chapter_id: CHEM11_IDS.basicConcepts,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which concentration term is **independent of temperature**?',
    image_url: null,
    options: ['Molality', 'Molarity', 'Normality', 'Formality'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Some Basic Concepts of Chemistry): **Molality** (moles of solute per kg of solvent) involves only mass, so it does not change with temperature (unlike volumetric terms like molarity).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440213',
    chapter_id: CHEM11_IDS.basicConcepts,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'What is the **density** ($\\text{g mL}^{-1}$) of a $3\\text{ M}$ aqueous $NaCl$ solution whose **molality** is $3.33\\text{ m}$? ($M_{\\text{NaCl}} = 58.5\\text{ g mol}^{-1}$)',
    image_url: null,
    options: ['$1.076$', '$1.25$', '$0.95$', '$1.50$'],
    correct_index: 0,
    explanation:
      'In $1\\text{ L}$ solution, solute mass $= 3 \\times 58.5 = 175.5\\text{ g}$. Solvent mass $= 3/3.33 \\approx 0.9009\\text{ kg} = 900.9\\text{ g}$. Total mass $= 1076.4\\text{ g}$, so density $d = 1.076\\text{ g mL}^{-1}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440214',
    chapter_id: CHEM11_IDS.basicConcepts,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'An organic compound contains $78\\%$ carbon and remaining percentage hydrogen. What is the **empirical formula** of the compound? ($C=12, H=1$)',
    image_url: null,
    options: ['$CH_3$', '$CH$', '$CH_2$', '$CH_4$'],
    correct_index: 0,
    explanation:
      'In $100\\text{ g}$: moles of $C = 78/12 = 6.5$; moles of $H = 22/1 = 22$. Simplest ratio $C:H = 6.5:22 \\approx 1:3.38 \\approx 1:3$ among the integer choices, giving **$CH_3$** (NEET 2021).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440215',
    chapter_id: CHEM11_IDS.basicConcepts,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Which sample contains the **maximum number of atoms**?',
    image_url: null,
    options: [
      '$1\\text{ g}$ of $Li_{(s)}$ (Atomic mass $= 7$)',
      '$1\\text{ g}$ of $Ag_{(s)}$ (Atomic mass $= 108$)',
      '$1\\text{ g}$ of $Mg_{(s)}$ (Atomic mass $= 24$)',
      '$1\\text{ g}$ of $O_{2(g)}$ (Atomic mass $= 16$)',
    ],
    correct_index: 0,
    explanation:
      'Number of atoms $= \\frac{1}{\\text{atomic mass}} \\times N_A$ (for $O_2$: $\\frac{1}{32} \\times 2 N_A = \\frac{1}{16} N_A$). Lowest atomic mass ($Li = 7$) gives the largest number of atoms ($\\frac{1}{7} N_A$).',
    difficulty: 'easy',
  },

  // Structure of Atom (5)
  {
    id: '44444444-4444-4444-8444-444444440216',
    chapter_id: CHEM11_IDS.structureAtom,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'How many **radial nodes** and **angular nodes** are present in a **$3p$** orbital respectively?',
    image_url: null,
    options: [
      '$1$ radial node and $1$ angular node',
      '$2$ radial nodes and $1$ angular node',
      '$1$ radial node and $2$ angular nodes',
      '$0$ radial nodes and $2$ angular nodes',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Structure of Atom): For $3p$, $n = 3, l = 1$. Radial nodes $= n - l - 1 = 3 - 1 - 1 = 1$; Angular nodes $= l = 1$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440217',
    chapter_id: CHEM11_IDS.structureAtom,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Identify the **incorrect** set of quantum numbers $(n, l, m_l, m_s)$ for an electron:',
    image_url: null,
    options: [
      '$n=3, l=3, m_l=-2, m_s=+1/2$',
      '$n=3, l=2, m_l=-2, m_s=-1/2$',
      '$n=4, l=0, m_l=0, m_s=+1/2$',
      '$n=2, l=1, m_l=+1, m_s=-1/2$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: For a given $n$, $l$ can only take values from $0$ to $n-1$. When $n = 3$, $l$ cannot be $3$ (max $l = 2$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440218',
    chapter_id: CHEM11_IDS.structureAtom,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'If the radius of the first Bohr orbit of Hydrogen atom is $x$, what is the radius of the **third orbit** of **$Li^{2+}$** ion?',
    image_url: null,
    options: ['$3x$', '$9x$', '$x/3$', '$x$'],
    correct_index: 0,
    explanation:
      'Using $r_n = r_1 \\dfrac{n^2}{Z}$: for $Li^{2+}$ ($Z = 3, n = 3$), $r_3 = x \\times \\dfrac{3^2}{3} = 3x$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440219',
    chapter_id: CHEM11_IDS.structureAtom,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which series of the hydrogen atomic emission spectrum lies in the **visible region**?',
    image_url: null,
    options: [
      'Balmer series ($n_1 = 2$)',
      'Lyman series ($n_1 = 1$)',
      'Paschen series ($n_1 = 3$)',
      'Brackett series ($n_1 = 4$)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Only the **Balmer series** ($n_1 = 2$) lies in the visible region ($400-750\\text{ nm}$); Lyman is UV and Paschen/Brackett/Pfund are IR.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440220',
    chapter_id: CHEM11_IDS.structureAtom,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'The correct ground-state outer electronic configuration of **Chromium ($Z = 24$)** and **Copper ($Z = 29$)** are respectively:',
    image_url: null,
    options: [
      '$3d^5 4s^1$ and $3d^{10} 4s^1$',
      '$3d^4 4s^2$ and $3d^9 4s^2$',
      '$3d^6 4s^0$ and $3d^{10} 4s^1$',
      '$3d^5 4s^1$ and $3d^9 4s^2$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Extra stability of exactly half-filled ($3d^5$) and completely filled ($3d^{10}$) subshells yields $[Ar]3d^5 4s^1$ for $Cr$ and $[Ar]3d^{10} 4s^1$ for $Cu$.',
    difficulty: 'easy',
  },

  // Classification of Elements and Periodicity in Properties (5)
  {
    id: '44444444-4444-4444-8444-444444440221',
    chapter_id: CHEM11_IDS.periodicity,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Arrange the following elements in **correct increasing order of first ionization enthalpy ($\\Delta_i H_1$)**: $B, C, N, O, F$.',
    image_url: null,
    options: [
      '$B < C < O < N < F$',
      '$B < C < N < O < F$',
      '$C < B < O < N < F$',
      '$B < O < C < N < F$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Periodicity): Across Period 2, ionization enthalpy increases generally, except **$N > O$** because $N$ has stable half-filled $2p^3$ configuration. Hence $B < C < O < N < F$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440222',
    chapter_id: CHEM11_IDS.periodicity,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which group of oxides represents **neutral oxides**?',
    image_url: null,
    options: [
      '$CO, NO, N_2O$',
      '$Al_2O_3, ZnO, As_2O_3$',
      '$CO_2, NO_2, SO_2$',
      '$Na_2O, CaO, BaO$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **$CO, NO, N_2O$** are neutral oxides; $Al_2O_3, ZnO, As_2O_3$ are amphoteric; $Na_2O, CaO$ are basic.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440223',
    chapter_id: CHEM11_IDS.periodicity,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which element has the **most negative electron gain enthalpy** in the periodic table?',
    image_url: null,
    options: ['Chlorine ($Cl$)', 'Fluorine ($F$)', 'Oxygen ($O$)', 'Sulphur ($S$)'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Chlorine** has a more negative electron gain enthalpy ($-349\\text{ kJ/mol}$) than Fluorine ($-328\\text{ kJ/mol}$) because adding an electron to compact $2p$ of $F$ causes strong inter-electronic repulsion.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440224',
    chapter_id: CHEM11_IDS.periodicity,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'What is the **IUPAC official name** of the element with atomic number **$Z = 119$**?',
    image_url: null,
    options: [
      'Ununennium',
      'Ununoctium',
      'Unnilennium',
      'Unbiunium',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: $1 = \\text{un}, 1 = \\text{un}, 9 = \\text{enn} \\to$ **Ununennium** ($Uue$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440225',
    chapter_id: CHEM11_IDS.periodicity,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'For the isoelectronic species $N^{3-}, O^{2-}, F^-, Na^+, Mg^{2+}, Al^{3+}$, the **ionic radius** follows the order:',
    image_url: null,
    options: [
      '$N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}$',
      '$Al^{3+} > Mg^{2+} > Na^+ > F^- > O^{2-} > N^{3-}$',
      '$O^{2-} > N^{3-} > F^- > Na^+ > Mg^{2+} > Al^{3+}$',
      '$N^{3-} > F^- > O^{2-} > Al^{3+} > Mg^{2+} > Na^+$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Among isoelectronic species ($10\\,e^-$), higher nuclear charge ($Z$) pulls electrons closer, so radius decreases monotonically as $Z$ increases from $N^{3-}$ ($Z=7$) to $Al^{3+}$ ($Z=13$).',
    difficulty: 'easy',
  },

  // Thermodynamics (5)
  {
    id: '44444444-4444-4444-8444-444444440226',
    chapter_id: CHEM11_IDS.thermodynamics,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'For an **isothermal free expansion** of an ideal gas into vacuum ($P_{\\text{ext}} = 0$), which set of values is **correct**?',
    image_url: null,
    options: [
      '$q = 0, \\Delta U = 0, w = 0$',
      '$q > 0, \\Delta U = 0, w < 0$',
      '$q = 0, \\Delta U > 0, w = 0$',
      '$q < 0, \\Delta U = 0, w > 0$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Thermodynamics): In vacuum $P_{\\text{ext}} = 0 \\implies w = 0$. For an ideal gas at constant temperature, $\\Delta U = 0$, hence $q = \\Delta U - w = 0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440227',
    chapter_id: CHEM11_IDS.thermodynamics,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'For the reaction $2Cl_{(g)} \\to Cl_{2(g)}$, what are the correct signs of **$\\Delta H$** and **$\\Delta S$**?',
    image_url: null,
    options: [
      '$\\Delta H < 0$ and $\\Delta S < 0$',
      '$\\Delta H > 0$ and $\\Delta S > 0$',
      '$\\Delta H < 0$ and $\\Delta S > 0$',
      '$\\Delta H > 0$ and $\\Delta S < 0$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Bond formation releases energy ($\\Delta H < 0$) and $2\\text{ mol}$ of gas atoms combine into $1\\text{ mol}$ of gas molecules (randomness decreases, $\\Delta S < 0$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440228',
    chapter_id: CHEM11_IDS.thermodynamics,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'For which reaction is **$\\Delta H = \\Delta U$**?',
    image_url: null,
    options: [
      '$H_{2(g)} + I_{2(g)} \\to 2HI_{(g)}$',
      '$N_{2(g)} + 3H_{2(g)} \\to 2NH_{3(g)}$',
      '$PCl_{5(g)} \\to PCl_{3(g)} + Cl_{2(g)}$',
      '$CaCO_{3(s)} \\to CaO_{(s)} + CO_{2(g)}$',
    ],
    correct_index: 0,
    explanation:
      'Since $\\Delta H = \\Delta U + \\Delta n_g RT$, $\\Delta H = \\Delta U$ when $\\Delta n_g = 0$. For $H_2 + I_2 \\to 2HI$, $\\Delta n_g = 2 - 2 = 0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440229',
    chapter_id: CHEM11_IDS.thermodynamics,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which one among the following is an **intensive** property?',
    image_url: null,
    options: ['Molar heat capacity ($C_m$)', 'Enthalpy ($H$)', 'Entropy ($S$)', 'Volume ($V$)'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: $H, S, V$ are extensive (depend on matter amount), whereas **molar heat capacity** ($C/n$) is the ratio of two extensive properties and is **intensive**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440230',
    chapter_id: CHEM11_IDS.thermodynamics,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Calculate the work done when $1\\text{ mol}$ of an ideal gas expands isothermally and reversibly from $1\\text{ L}$ to $10\\text{ L}$ at $300\\text{ K}$ ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$):',
    image_url: null,
    options: [
      '$-5.74\\text{ kJ}$',
      '$+5.74\\text{ kJ}$',
      '$-2.49\\text{ kJ}$',
      '$-11.48\\text{ kJ}$',
    ],
    correct_index: 0,
    explanation:
      '$w = -2.303\\,nRT\\log_{10}(V_2/V_1) = -2.303 \\times 1 \\times 8.314 \\times 300 \\times \\log_{10}(10/1) = -5744\\text{ J} \\approx -5.74\\text{ kJ}$.',
    difficulty: 'medium',
  },
];
