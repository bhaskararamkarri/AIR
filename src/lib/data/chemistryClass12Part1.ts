import type { Mindmap, Question, Synopsis } from '../../types/database';

const CHEM12_IDS = {
  solutions: '00000000-0000-4000-8002-000000120001',
  kinetics: '00000000-0000-4000-8002-000000120003',
  dfBlock: '00000000-0000-4000-8002-000000120004',
  coordination: '00000000-0000-4000-8002-000000120005',
} as const;

export const CHEMISTRY_12_PART1_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220219',
    chapter_id: CHEM12_IDS.solutions,
    markdown_content: `# Solutions

## 1. Solubility, Henry's Law & Raoult's Law
- **Henry's Law:** $p = K_H x$ (higher $K_H \\implies$ **lower solubility**; $K_H$ increases with temperature, so aquatic species prefer cold water). Scuba divers use **Helium-diluted air** ($11.7\\%\\,He, 56.2\\%\\,N_2, 32.1\\%\\,O_2$) to prevent **bends** (decompression sickness).
- **Raoult's Law (Volatile liquids):** $P_{\\text{total}} = P_1^\\circ x_1 + P_2^\\circ x_2 = P_1^\\circ + (P_2^\\circ - P_1^\\circ)x_2$.
- **Ideal vs Non-Ideal Solutions & Azeotropes:**

| Property | Ideal Solution | Positive Deviation | Negative Deviation |
|---|---|---|---|
| **Interactions** | $A-B \\approx A-A, B-B$ | $A-B < A-A, B-B$ | $A-B > A-A, B-B$ |
| **$\\Delta H_{\\text{mix}}, \\Delta V_{\\text{mix}}$** | $\\Delta H = 0, \\Delta V = 0$ | **$\\Delta H > 0, \\Delta V > 0$** | **$\\Delta H < 0, \\Delta V < 0$** |
| **Azeotrope** | None | **Minimum boiling** ($95\\%$ Ethanol + Water) | **Maximum boiling** ($68\\%\\,HNO_3$ + Water) |
| **Examples** | $n$-Hexane + $n$-Heptane; Benzene + Toluene | Ethanol + Acetone; $CS_2$ + Acetone | **Chloroform + Acetone** (H-bond); Phenol + Aniline |

---

## 2. Colligative Properties & van't Hoff Factor ($i$)
- **Relative Lowering of Vapour Pressure:** $\\dfrac{P_1^\\circ - P_1}{P_1^\\circ} = i\\,\\dfrac{n_2}{n_1 + n_2}$.
- **Elevation of Boiling Point:** $\\Delta T_b = i\\,K_b\\,m$ ($K_b = \\dfrac{R M_1 T_b^2}{1000\\,\\Delta_{\\text{vap}}H}$).
- **Depression of Freezing Point:** $\\Delta T_f = i\\,K_f\\,m$ ($K_f(H_2O) = 1.86\\text{ K kg mol}^{-1}$).
- **Osmotic Pressure ($\\Pi$):** **$\\Pi = i\\,C R T$** — preferred method for **molar mass of macromolecules (proteins/polymers)** because it gives large measurable values at room temperature and uses molarity!
- **van't Hoff Factor ($i$):**
  - Dissociation: $i = 1 + (n - 1)\\alpha$ (e.g., $K_4[Fe(CN)_6] \\to n = 5$).
  - Association: $i = 1 - \\left(1 - \\dfrac{1}{n}\\right)\\alpha$ (e.g., Acetic/Benzoic acid dimer in benzene $\\to i \\approx 0.5$).
- **Blood Cell Tonicity:** Normal saline $= 0.9\\%\\;(w/v)\\;NaCl$ (isotonic). Hypertonic shrinks cell; Hypotonic swells/bursts cell.
`,
    trap_lines: [
      'Higher the Henry law constant (KH) at a given pressure, LOWER is the solubility of the gas in that liquid.',
      'Positive deviation solutions (e.g., Ethanol + Acetone, Ethanol + Water) have HIGHER vapour pressure and therefore form MINIMUM BOILING azeotropes!',
      'Negative deviation solutions (e.g., Chloroform + Acetone, HNO3 + Water) have LOWER vapour pressure and form MAXIMUM BOILING azeotropes.',
      'Osmotic pressure (Π = CRT) is the BEST colligative property for determining molar masses of proteins and polymers (avoids heating/freezing degradation and has large magnitude even for dilute solutions).',
      'K4[Fe(CN)6] gives 5 ions in water (4 K+ and 1 [Fe(CN)6]4-), so for 100% dissociation i = 5 (NOT 11!).',
      'For a dimerizing solute like benzoic acid in benzene (2 C6H5COOH <-> (C6H5COOH)2), van Hoff factor i < 1 (approaches 0.5), making observed molar mass DOUBLE the normal value.',
      'Azeotropes are binary mixtures having the SAME composition in liquid and vapour phase and CANNOT be separated by fractional distillation.',
      'In Reverse Osmosis (desalination of sea water), pressure GREATER than osmotic pressure is applied on the SOLUTION (sea water) side.',
      'Colligative properties depend ONLY on the NUMBER of solute particles relative to solvent molecules, NOT on their chemical identity.',
      'Mixing Chloroform and Acetone is EXOTHERMIC (ΔHmix < 0) and decreases volume (ΔVmix < 0) due to new hydrogen bond formation.',
    ],
    revision_capsule: [
      'Henry Law: p = KH x (KH ↑ as T ↑ -> solubility ↓).',
      'Positive Dev: ΔH>0, ΔV>0 -> Min boiling azeotrope (Ethanol + Acetone).',
      'Negative Dev: ΔH<0, ΔV<0 -> Max boiling azeotrope (CHCl3 + Acetone).',
      'Colligative: ΔTb = i Kb m | ΔTf = i Kf m | Π = i CRT.',
      'Dissociation: i = 1 + (n-1)α | Association: i = 1 - (1 - 1/n)α.',
      '0.9% (w/v) NaCl is isotonic with human RBCs.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220220',
    chapter_id: CHEM12_IDS.kinetics,
    markdown_content: `# Chemical Kinetics

## 1. Rate Law, Order & Molecularity
- **Rate Constant ($k$) Units** for $n^{\\text{th}}$ order reaction: **$\\text{mol}^{1-n}\\text{ L}^{n-1}\\text{ s}^{-1}$**.
- **Order vs Molecularity:** Order is **experimental** (can be $0$, fractional, negative) and applies to elementary & complex reactions; Molecularity is **theoretical** (only positive integers $1, 2, 3$), defined **only for elementary reactions**.

| Order | Integrated Rate Law | Half-Life ($t_{1/2}$) | Linear Plot | NCERT Examples |
|---|---|---|---|---|
| **Zero ($n=0$)** | $k = \\dfrac{[R]_0 - [R]}{t}$ | **$t_{1/2} = \\dfrac{[R]_0}{2k}$** ($\\propto [R]_0$) | $[R]$ vs $t$ (slope $-k$) | $NH_3$ on hot **Pt**; $HI$ on **Au** surface |
| **First ($n=1$)** | $k = \\dfrac{2.303}{t}\\log_{10}\\dfrac{[R]_0}{[R]}$ | **$t_{1/2} = \\dfrac{0.693}{k}$** (**independent of $[R]_0$!**) | $\\ln[R]$ vs $t$ (slope $-k$) | Radioactive decay; $N_2O_5$, $H_2O_2$ decomp; **Pseudo-1st** (ester hydrolysis, sucrose inversion) |

- **First-Order Time Benchmarks:** $t_{75\\%} = 2\\,t_{50\\%}$; $t_{99.9\\%} \\approx 10\\,t_{50\\%}$.
- **Gaseous First Order ($A_{(g)} \\to B_{(g)} + C_{(g)}$):** $k = \\dfrac{2.303}{t}\\log_{10}\\dfrac{P_i}{2P_i - P_t}$.

---

## 2. Temperature Dependence (Arrhenius) & Collision Theory
- **Temperature Coefficient:** Rate roughly **doubles** for every **$10^\\circ$** rise in temperature.
- **Arrhenius Equation:** $k = A\\,e^{-E_a / RT}$ (where $e^{-E_a/RT}$ = fraction of molecules with kinetic energy $\ge E_a$; **slope of $\\ln k$ vs $1/T$ = $-E_a/R$**, slope of $\\log_{10} k$ vs $1/T$ = **$-E_a / 2.303 R$**).
$$
\\log_{10}\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303\\,R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)
$$
- **Catalyst:** Provides an alternate pathway with **lower activation energy ($E_a$)**; does **NOT** change $\\Delta G$, $\\Delta H$, or $K_{eq}$!
- **Collision Theory:** $\\text{Rate} = P\\,Z_{AB}\\,e^{-E_a/RT}$ ($P$ = steric/probability factor, $Z_{AB}$ = collision frequency).
`,
    trap_lines: [
      'Molecularity can NEVER be zero, negative, or fractional, and applies ONLY to elementary steps (for complex reactions, molecularity has no meaning; the slowest step is rate-determining).',
      'For a FIRST-ORDER reaction, half-life (t1/2 = 0.693/k) is completely INDEPENDENT of initial concentration [R]0; for ZERO-ORDER, t1/2 is directly proportional to [R]0.',
      'Time required for 99.9% completion of a first-order reaction is almost TEN TIMES its half-life (t99.9% = 10 × t50%), and t75% = 2 × t50%.',
      'Thermal decomposition of HI on gold surface and NH3 on hot platinum at high pressure are ZERO-ORDER reactions (not 1st order!).',
      'Acid-catalysed hydrolysis of ethyl acetate and inversion of cane sugar are PSEUDO-FIRST-ORDER reactions (water is in large excess).',
      'In a plot of log10 k vs 1/T, the slope is -Ea / (2.303 R)—watch out for the 2.303 factor vs ln k vs 1/T (slope = -Ea/R)!',
      'A catalyst lowers the activation energy barrier for BOTH forward and backward reactions equally, leaving ΔH, ΔG, and equilibrium constant K unchanged.',
      'For an exothermic reaction, Ea(forward) < Ea(backward); for an endothermic reaction, Ea(forward) > Ea(backward), and ΔH = Ea(f) - Ea(b).',
      'Units of rate constant k for a zero-order reaction are identical to the units of rate of reaction (mol L^-1 s^-1).',
      'In collision theory, proper ORIENTATION (steric factor P) along with threshold energy is essential for an effective collision.',
    ],
    revision_capsule: [
      'Rate constant unit: mol^(1-n) L^(n-1) s^-1.',
      'Zero-order: [R] = [R]0 - kt | t1/2 = [R]0 / 2k (NH3 on Pt, HI on Au).',
      'First-order: k = (2.303/t) log([R]0/[R]) | t1/2 = 0.693/k | t99.9% = 10 t50%.',
      'Arrhenius: k = A e^(-Ea/RT) | log(k2/k1) = (Ea/2.303R)[1/T1 - 1/T2].',
      'ΔH = Ea(forward) - Ea(backward).',
      'Catalyst lowers Ea, speeds both directions equally, K & ΔG unchanged.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220221',
    chapter_id: CHEM12_IDS.dfBlock,
    markdown_content: `# The d- and f-Block Elements

## 1. General Properties of Transition Elements ($d$-Block)
- **Transition Elements:** Incomplete $d$-subshell in ground state or any common oxidation state (**$Zn, Cd, Hg$** have $d^{10}$ in both $0$ and $+2$, so they are **NOT** true transition metals!).
- **Electronic Config Exceptions ($3d$):** $Cr\\;(3d^5 4s^1)$, $Cu\\;(3d^{10} 4s^1)$; $4d$ (*Pd = $[Kr]4d^{10}5s^0$*).
- **Atomic Size:** **Lanthanoid contraction** (poor shielding of $4f$ electrons) makes **$Zr$ ($160\\text{ pm}$) $\\approx Hf$ ($159\\text{ pm}$)** and $Nb \\approx Ta$.
- **Magnetic Moment:** $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ ($n$ = unpaired $e^-$; max in $3d$ = $Mn^{2+}, Fe^{3+}$ with $n=5 \\to 5.92\\text{ BM}$).
- **Electrode Potentials ($E^\\circ_{M^{2+}/M}$):** Only **$Cu$ has positive $+0.34\\text{ V}$** (does not liberate $H_2$ from dilute acids!). **$Cu^{2+}_{(aq)}$ is more stable than $Cu^+_{(aq)}$** ($2Cu^+ \\to Cu^{2+} + Cu$) due to high negative $\\Delta_{\\text{hyd}}H$ of $Cu^{2+}$.
- **$Cr^{2+}$ vs $Mn^{3+}$:** $Cr^{2+}$ ($d^4$) is **strongly reducing** (oxidizes to stable **$t_{2g}^3$ $Cr^{3+}$**); **$Mn^{3+}$** ($d^4$) is **strongly oxidizing** (reduces to stable **$d^5$ $Mn^{2+}$**).

---

## 2. $K_2Cr_2O_7$, $KMnO_4$ & Oxides
- **Chromate / Dichromate pH Switch:** $2CrO_4^{2-}$ (**Yellow**, tetrahedral) $+ 2H^+ \\rightleftharpoons Cr_2O_7^{2-}$ (**Orange**, two tetrahedra sharing $1\\,O$) $+ H_2O$.
- **$KMnO_4$ (Dark Purple, Diamagnetic — charge transfer!):**
  - Oxidizing reactions: **Acidic:** $MnO_4^- \\to Mn^{2+}$ ($5\\,e^-$); **Neutral/Faintly alkaline:** $MnO_4^- \\to MnO_2$ ($3\\,e^-$: oxidizes **$I^- \\to IO_3^-$** instead of $I_2$!).
  - Heating $KMnO_4$ ($513\\text{ K}$): $2KMnO_4 \\to K_2MnO_4 + MnO_2 + O_2$.

---

## 3. $f$-Block: Lanthanoids ($4f$) & Actinoids ($5f$)

| Feature | Lanthanoids ($Ce$–$Lu$) | Actinoids ($Th$–$Lr$) |
|---|---|---|
| **Common Oxidation State** | **$+3$**; notable exceptions: **$Ce^{4+}, Tb^{4+}$** (oxidizers), **$Eu^{2+}, Yb^{2+}$** (reducers) | **$+3$**, plus wide range **$+4, +5, +6, +7$** ($Np, Pu$) due to comparable $5f, 6d, 7s$ energies |
| **Shielding & Contraction** | $4f$ poor shielding $\\to$ **Lanthanoid contraction**; basicity drops $La(OH)_3 > Lu(OH)_3$ | $5f$ **even poorer shielding** $\\to$ greater **Actinoid contraction** |
| **Alloy** | **Mischmetall** ($95\\%$ lanthanoid + $5\\%$ Fe + traces $S, C, Ca, Al$) used in Mg-based bullets/flints | All actinoids are **radioactive** |
`,
    trap_lines: [
      'Zn, Cd, and Hg (Group 12) are d-block elements yet NOT regarded as transition metals because they have completely filled d10 configuration in both ground state and +2 oxidation state.',
      'Cr2+ (d4) is a REDUCING agent (goes to half-filled t2g3 Cr3+), whereas Mn3+ (d4) is an OXIDIZING agent (goes to half-filled d5 Mn2+ in acid).',
      'MnO4- (KMnO4) has d0 Mn(+7) with ZERO unpaired electrons (diamagnetic), yet it is intensely dark purple due to ligand-to-metal CHARGE TRANSFER (NOT d-d transition!).',
      'In ACIDIC medium, KMnO4 oxidizes I- to I2, whereas in NEUTRAL or FAINTLY ALKALINE medium it oxidizes I- to IO3- (iodate)!',
      'Cu+ ions are UNSTABLE in aqueous solution and undergo disproportionation (2Cu+ -> Cu2+ + Cu) because the very high hydration enthalpy of Cu2+ compensates for Cu second ionization enthalpy.',
      'Copper has a POSITIVE standard reduction potential (E° Cu2+/Cu = +0.34 V), so it does NOT displace H2 gas from dilute HCl or H2SO4.',
      'Highest oxidation state of Mn in oxides is +7 (Mn2O7), whereas with fluorine it is ONLY +4 (MnF4) because oxygen can form pπ-dπ MULTIPLE bonds.',
      'Basic strength of lanthanoid hydroxides DECREASES from La(OH)3 (most basic) to Lu(OH)3 (least basic) due to lanthanoid contraction (increased covalent character).',
      'Eu2+ (4f7) and Yb2+ (4f14) act as strong REDUCING agents, whereas Ce4+ (4f0) is a strong OXIDIZING agent.',
      'Actinoids show a much WIDER range of oxidation states than lanthanoids because 5f, 6d, and 7s levels are of comparable energies.',
    ],
    revision_capsule: [
      'Zn, Cd, Hg = Not true transition metals (d10 in 0 & +2).',
      'Lanthanoid contraction -> Zr ≈ Hf radii; Basicity: La(OH)3 > Lu(OH)3.',
      'Spin-only μ = √(n(n+2)) BM (max 5 unpaired e- = 5.92 BM in Mn2+/Fe3+).',
      'CrO4(2-) [Yellow, basic] <-> Cr2O7(2-) [Orange, acidic].',
      'KMnO4 is purple due to Charge Transfer (Mn is d0); oxidizes I- -> IO3- in neutral/alkali.',
      'Mischmetall = 95% Lanthanoid + 5% Fe.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220222',
    chapter_id: CHEM12_IDS.coordination,
    markdown_content: `# Coordination Compounds

## 1. Werner's Theory, Ligands & Isomerism
- **Werner's Valencies:** **Primary** (ionisable, equals oxidation number) & **Secondary** (non-ionisable, equals **Coordination Number**, directional).
- **Ambidentate Ligands:** Unidentate ligands binding via two different donor atoms: **$NO_2^- / ONO^-$**, **$CN^- / NC^-$**, **$SCN^- / NCS^-$** (cause **Linkage isomerism**).
- **Chelating & Polydentate:** $en$ (bidentate), $ox^{2-}$ (bidentate), **$EDTA^{4-}$ (hexadentate: $2\\,N + 4\\,O$ donors)** — chelate complexes are unusually stable (**chelate effect**).
- **Isomerism Highlights:**
  - **Geometrical:** Square planar **$[Ma_2b_2]$** (*cis/trans* — e.g., **Cisplatin** $[Pt(NH_3)_2Cl_2]$) & **$[Mabcd]$** ($3$ isomers); Octahedral **$[Ma_4b_2]$** (*cis/trans*) & **$[Ma_3b_3]$** (**facial / *fac* & meridional / *mer***). **Tetrahedral complexes do NOT show geometrical isomerism.**
  - **Optical:** Only chiral (non-superimposable mirror images): **$[Co(en)_3]^{3+}$** and ***cis*-$[Co(en)_2Cl_2]^+$** (*trans* has plane of symmetry $\\to$ optically inactive!).

---

## 2. Valence Bond Theory (VBT) & Crystal Field Theory (CFT)
- **Spectrochemical Series (Weak $\\to$ Strong Field):**
$$
I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < OH^- < C_2O_4^{2-} < H_2O < NCS^- < EDTA^{4-} < NH_3 < en < CN^- < CO
$$
- **Octahedral Splitting:** Lower $t_{2g}$ ($-0.4\\Delta_o$) vs Upper $e_g$ ($+0.6\\Delta_o$); Tetrahedral: **$\\Delta_t = \\dfrac{4}{9}\\Delta_o$** (nearly always **high spin**!).
- **High-Yield VBT / Magnetic Benchmarks:**

| Complex | Hybridization | Geometry | Unpaired $e^-$ & Magnetism |
|---|---|---|---|
| **$[Ni(CO)_4]$** | **$sp^3$** | Tetrahedral | $0$ (**Diamagnetic**) |
| **$[Ni(CN)_4]^{2-}$** | **$dsp^2$** | Square Planar | $0$ (**Diamagnetic**) |
| **$[NiCl_4]^{2-}$** | **$sp^3$** | Tetrahedral | $2$ (**Paramagnetic**, $\\approx 2.83\\text{ BM}$) |
| **$[Fe(CN)_6]^{4-}$** | **$d^2sp^3$** (inner) | Octahedral | $0$ (**Diamagnetic**) |
| **$[Fe(H_2O)_6]^{2+}$** | **$sp^3d^2$** (outer) | Octahedral | $4$ (**Paramagnetic**, $\\approx 4.90\\text{ BM}$) |
| **$[Co(NH_3)_6]^{3+}$** | **$d^2sp^3$** (inner) | Octahedral | $0$ (**Diamagnetic**) |
| **$[CoF_6]^{3-}$** | **$sp^3d^2$** (outer) | Octahedral | $4$ (**Paramagnetic**) |

- **Metal Carbonyls:** $M-C$ bond has **both $\\sigma$ and $\\pi$ character** (**synergic bonding** — metal back-donates into $\\pi^*$ of $CO$, **strengthening $M-C$** and **weakening $C-O$**).
- **Applications:** **Cisplatin** (tumour/cancer); **EDTA** (lead poisoning, water hardness $Ca^{2+}/Mg^{2+}$); **Wilkinson's catalyst** $[(Ph_3P)_3RhCl]$ (hydrogenation of alkenes).
`,
    trap_lines: [
      'Tetrahedral complexes NEVER show geometrical isomerism because all four ligand positions are equidistant and adjacent to one another.',
      'Trans-[Co(en)2Cl2]+ is OPTICALLY INACTIVE (has a plane of symmetry); ONLY cis-[Co(en)2Cl2]+ shows optical isomerism!',
      '[Ni(CO)4] is TETRAHEDRAL (sp3) and DIAMAGNETIC (all 10 electrons pair in 3d due to strong-field CO), whereas [Ni(CN)4]2- is SQUARE PLANAR (dsp2) and DIAMAGNETIC, and [NiCl4]2- is TETRAHEDRAL (sp3) and PARAMAGNETIC (2 unpaired e-).',
      'Crystal field splitting in tetrahedral complexes is much smaller than octahedral: Δt = (4/9) Δo, so pairing energy P > Δt and tetrahedral complexes rarely form low-spin states.',
      'In [Ti(H2O)6]3+ (d1), the violet colour is due to d-d transition; heating [Ti(H2O)6]Cl3 removes water ligands making anhydrous TiCl3 COLOURLESS!',
      'EDTA4- is a HEXADENTATE ligand binding through 2 Nitrogen atoms and 4 carboxylate Oxygen atoms.',
      'Octahedral [Ma3b3] exhibits FACIAL (fac) and MERIDIONAL (mer) geometrical isomerism.',
      'In metal carbonyls, π back-donation from filled metal d-orbitals into empty π* orbital of CO INCREASES M-C bond order and DECREASES C-O bond order.',
      'In [Co(NH3)5(NO2)]Cl2 vs [Co(NH3)5(ONO)]Cl2, the isomerism shown is LINKAGE isomerism (NOT ionisation isomerism).',
      'CFSE for d4 high-spin (Δo < P, t2g3 eg1) = -0.4(3) + 0.6(1) = -0.6 Δo, whereas for d4 low-spin (Δo > P, t2g4 eg0) = -1.6 Δo + 1 P.',
    ],
    revision_capsule: [
      'Ni complexes: [Ni(CO)4] (sp3, dia) | [Ni(CN)4]2- (dsp2, dia) | [NiCl4]2- (sp3, para 2e-).',
      'Δt = (4/9) Δo -> tetrahedral is always high-spin.',
      'Octahedral Ma3b3 -> fac / mer | cis-[M(AA)2b2] -> optically active.',
      'EDTA4- = Hexadentate (2 N + 4 O) | Cisplatin = cis-[Pt(NH3)2Cl2].',
      'Metal carbonyl synergic bonding: M-C ↑, C-O ↓.',
      'Strong field ligands (CO, CN-, en, NH3) force pairing (Δo > P -> low spin).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const CHEMISTRY_12_PART1_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330219',
    chapter_id: CHEM12_IDS.solutions,
    title: 'Raoult Law, Deviations & Colligative Properties',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Solutions"] --> B["Henry Law: p = KH x (KH ↑ -> Solubility ↓)"]
  A --> C["Raoult Law Deviations"]
  C --> C1["Positive (Ethanol + Acetone): ΔH>0 -> Min Boiling Azeotrope"]
  C --> C2["Negative (CHCl3 + Acetone): ΔH<0 -> Max Boiling Azeotrope"]
  A --> D["Colligative + van Hoff Factor (i)"]
  D --> D1["ΔTb = i Kb m | ΔTf = i Kf m | Π = i CRT (Best for Proteins)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330220',
    chapter_id: CHEM12_IDS.kinetics,
    title: 'Zero vs First Order Kinetics & Arrhenius Law',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Rate Constant Units: mol^(1-n) L^(n-1) s^-1"] --> B["Zero Order: [R]=[R]0-kt | t1/2=[R]0/2k"]
  A --> C["First Order: k=(2.303/t) log([R]0/[R]) | t1/2=0.693/k (Const)"]
  D["Temperature & Catalyst"] --> D1["Arrhenius: k = A e^(-Ea/RT) | Catalyst lowers Ea only"]
  D --> D2["Collision Theory: Rate = P Z_AB e^(-Ea/RT)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330221',
    chapter_id: CHEM12_IDS.dfBlock,
    title: 'd-Block Trends, KMnO4/K2Cr2O7 & f-Block',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["d-Block (Zn/Cd/Hg Excluded)"] --> A1["μ = sqrt(n(n+2)) BM | Cu E° = +0.34 V"]
  A --> A2["Cr2+ (Reducing) vs Mn3+ (Oxidizing)"]
  B["Oxo-Anions"] --> B1["CrO4(2-) Yellow <-> Cr2O7(2-) Orange (pH)"]
  B --> B2["KMnO4 Purple (Charge Transfer): Acidic 5e- (I2) | Neutral 3e- (IO3-)"]
  C["f-Block"] --> C1["Lanthanoid Contraction: Zr ≈ Hf | La(OH)3 > Lu(OH)3"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330222',
    chapter_id: CHEM12_IDS.coordination,
    title: 'Coordination Isomerism, VBT & CFT',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Coordination Compounds"] --> B["Isomerism: Linkage (NO2/ONO), fac/mer (Ma3b3), Optical (cis-M(en)2Cl2)"]
  A --> C["VBT & Magnetism"]
  C --> C1["[Ni(CO)4]: sp3 Tetrahedral Dia | [Ni(CN)4]2-: dsp2 Sq Planar Dia"]
  C --> C2["[NiCl4]2-: sp3 Tetrahedral Para (2 e-)"]
  A --> D["CFT: Δt = (4/9) Δo | Strong Field (Δo > P) Low Spin"]
  D --> D1["Metal Carbonyls: Synergic Bonding (M-C ↑, C-O ↓)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const CHEMISTRY_12_PART1_QUESTIONS: Question[] = [
  // Solutions (5)
  {
    id: '44444444-4444-4444-8444-444444440251',
    chapter_id: CHEM12_IDS.solutions,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which binary mixture exhibits a **negative deviation** from Raoult’s law and forms a **maximum boiling azeotrope**?',
    image_url: null,
    options: [
      'Chloroform and Acetone ($CHCl_3 + CH_3COCH_3$)',
      'Ethanol and Acetone',
      'Carbon disulphide and Acetone',
      '$n$-Hexane and $n$-Heptane',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Solutions): Chloroform forms hydrogen bonds with acetone, decreasing escaping tendency ($A-B > A-A, B-B$), giving **negative deviation** and a maximum boiling azeotrope.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440252',
    chapter_id: CHEM12_IDS.solutions,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which colligative property is **most suitable** for determining the molar mass of **proteins and polymers**?',
    image_url: null,
    options: [
      'Osmotic pressure ($\\Pi = CRT$)',
      'Elevation in boiling point ($\\Delta T_b$)',
      'Depression in freezing point ($\\Delta T_f$)',
      'Relative lowering of vapour pressure',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Osmotic pressure is measured at room temperature (avoiding biomolecule denaturation), uses molarity instead of molality, and produces large measurable magnitudes even in dilute solutions.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440253',
    chapter_id: CHEM12_IDS.solutions,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Arrange the following $0.1\\text{ M}$ aqueous solutions in **increasing order of freezing point** (assuming complete dissociation): $NaCl$, $BaCl_2$, $Al_2(SO_4)_3$, Urea.',
    image_url: null,
    options: [
      '$Al_2(SO_4)_3 < BaCl_2 < NaCl < \\text{Urea}$',
      '$\\text{Urea} < NaCl < BaCl_2 < Al_2(SO_4)_3$',
      '$BaCl_2 < NaCl < Al_2(SO_4)_3 < \\text{Urea}$',
      '$Al_2(SO_4)_3 < NaCl < BaCl_2 < \\text{Urea}$',
    ],
    correct_index: 0,
    explanation:
      'Higher van’t Hoff factor $i$ causes larger depression $\\Delta T_f$, hence **lower** freezing point ($T_f = T_f^\\circ - \\Delta T_f$). Since $i$: Urea ($1$) $< NaCl$ ($2$) $< BaCl_2$ ($3$) $< Al_2(SO_4)_3$ ($5$), freezing point order is $Al_2(SO_4)_3 < BaCl_2 < NaCl < \\text{Urea}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440254',
    chapter_id: CHEM12_IDS.solutions,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'According to **Henry’s Law** ($p = K_H x$), what is the relationship between $K_H$ and the solubility of a gas at constant pressure?',
    image_url: null,
    options: [
      'Higher the $K_H$ value, lower is the solubility of the gas',
      'Higher the $K_H$ value, higher is the solubility of the gas',
      '$K_H$ decreases as temperature increases',
      'Solubility is independent of $K_H$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Since $x = p / K_H$, higher $K_H$ means **lower** mole fraction (solubility) of the gas; $K_H$ increases with temperature, so gases are less soluble in warm water.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440255',
    chapter_id: CHEM12_IDS.solutions,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'If $1\\text{ mol}$ of benzoic acid ($C_6H_5COOH$) completely dimerizes in benzene, what is the value of the **van’t Hoff factor ($i$)**?',
    image_url: null,
    options: ['$0.5$', '$2.0$', '$1.0$', '$1.5$'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: For dimerization ($2A \\to A_2$), $n = 2$ and $\\alpha = 1$, so $i = 1 - (1 - 1/2)(1) = 0.5$.',
    difficulty: 'easy',
  },

  // Chemical Kinetics (5)
  {
    id: '44444444-4444-4444-8444-444444440256',
    chapter_id: CHEM12_IDS.kinetics,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'For a **first-order reaction**, the time required for **$99.9\\%$** completion is approximately how many times its half-life ($t_{1/2}$)?',
    image_url: null,
    options: ['$10$ times', '$3$ times', '$5$ times', '$2$ times'],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Chemical Kinetics): $t_{99.9\\%} = \\frac{2.303}{k}\\log_{10}(1000) = \\frac{3 \\times 2.303}{k} \\approx 10 \\times \\frac{0.693}{k} = 10\\,t_{1/2}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440257',
    chapter_id: CHEM12_IDS.kinetics,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'In an Arrhenius plot of **$\\ln k$ vs $\\dfrac{1}{T}$**, the slope is equal to:',
    image_url: null,
    options: [
      '$-\\dfrac{E_a}{R}$',
      '$-\\dfrac{E_a}{2.303\\,R}$',
      '$+\\dfrac{E_a}{R}$',
      '$-E_a \\cdot R$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Taking natural log of $k = A e^{-E_a/RT}$ gives $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$, so slope of $\\ln k$ vs $1/T$ is **$-E_a/R$** (only $\\log_{10} k$ has the $2.303$ factor).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440258',
    chapter_id: CHEM12_IDS.kinetics,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which statement accurately describes the role of a **catalyst** in a reversible chemical reaction?',
    image_url: null,
    options: [
      'It lowers the activation energy for both forward and backward reactions equally without altering $\\Delta G$ or $K_{eq}$',
      'It increases the equilibrium constant $K_{eq}$ in favour of products',
      'It lowers the enthalpy change $\\Delta H$ of the reaction',
      'It shifts the position of equilibrium toward the exothermic side',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: A catalyst lowers activation energy ($E_a$) by providing an alternate pathway, hastening attainment of equilibrium without changing $\\Delta G$, $\\Delta H$, or $K_{eq}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440259',
    chapter_id: CHEM12_IDS.kinetics,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'For a **zero-order reaction**, how does the half-life ($t_{1/2}$) depend on the initial concentration $[R]_0$?',
    image_url: null,
    options: [
      'Directly proportional to $[R]_0$ ($t_{1/2} = [R]_0 / 2k$)',
      'Independent of $[R]_0$',
      'Inversely proportional to $[R]_0$',
      'Directly proportional to $[R]_0^2$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: For a zero-order reaction, $t_{1/2} = \\dfrac{[R]_0}{2k}$, so $t_{1/2} \\propto [R]_0$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440260',
    chapter_id: CHEM12_IDS.kinetics,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'The decomposition of gaseous **$NH_3$ on a hot platinum surface** at high pressure is an example of:',
    image_url: null,
    options: [
      'Zero-order reaction',
      'First-order reaction',
      'Second-order reaction',
      'Pseudo-first-order reaction',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: At high pressure, the metal catalyst surface gets saturated with $NH_3$, making the decomposition rate independent of $[NH_3]$ (**zero-order**).',
    difficulty: 'easy',
  },

  // The d- and f-Block Elements (5)
  {
    id: '44444444-4444-4444-8444-444444440261',
    chapter_id: CHEM12_IDS.dfBlock,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Why is **$Cr^{2+}$** ($3d^4$) a strong **reducing agent**, whereas **$Mn^{3+}$** ($3d^4$) is a strong **oxidizing agent**?',
    image_url: null,
    options: [
      '$Cr^{2+} \\to Cr^{3+}$ achieves stable half-filled $t_{2g}^3$ level, whereas $Mn^{3+} \\to Mn^{2+}$ achieves stable half-filled $d^5$ configuration',
      '$Cr^{2+}$ has $d^5$ configuration while $Mn^{3+}$ has $d^6$',
      'Manganese has lower ionization energy than Chromium',
      '$Cr^{3+}$ precipitates as $CrO_4^{2-}$ in acid',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (d- and f-Block): $Cr^{2+}$ is reducing because its oxidation to $Cr^{3+}$ gives a stable half-filled $t_{2g}^3$ level; $Mn^{3+}$ is oxidizing because $Mn^{2+}$ has extra stability of half-filled $d^5$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440262',
    chapter_id: CHEM12_IDS.dfBlock,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'In **neutral or faintly alkaline** solution, $KMnO_4$ oxidizes iodide ($I^-$) into:',
    image_url: null,
    options: ['$IO_3^-$ (iodate)', '$I_2$', '$IO_4^-$', '$OI^-$'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: In **acidic** medium, $MnO_4^-$ oxidizes $I^-$ to $I_2$, whereas in **neutral or faintly alkaline** solution, $MnO_4^-$ oxidizes $I^-$ to **iodate ($IO_3^-$)** ($2MnO_4^- + H_2O + I^- \\to 2MnO_2 + 2OH^- + IO_3^-$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440263',
    chapter_id: CHEM12_IDS.dfBlock,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'What is the **spin-only magnetic moment** (in BM) of **$Fe^{2+}$** ($Z = 26$) in aqueous solution?',
    image_url: null,
    options: ['$4.90\\text{ BM}$', '$5.92\\text{ BM}$', '$3.87\\text{ BM}$', '$2.83\\text{ BM}$'],
    correct_index: 0,
    explanation:
      '$Fe^{2+}$ is $3d^6$, having $n = 4$ unpaired electrons. $\\mu = \\sqrt{n(n+2)} = \\sqrt{4(6)} = \\sqrt{24} \\approx 4.90\\text{ BM}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440264',
    chapter_id: CHEM12_IDS.dfBlock,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Why do **$Zr$ ($4d$)** and **$Hf$ ($5d$)** exhibit nearly identical atomic radii ($160\\text{ pm}$ and $159\\text{ pm}$)?',
    image_url: null,
    options: [
      'Lanthanoid contraction (poor shielding by intervening $4f$ electrons)',
      'Inert pair effect of $6s^2$ electrons',
      'Diagonal relationship across Group 4',
      'Equal number of core $d$-electrons',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Filling of $4f$ orbitals before $5d$ causes **lanthanoid contraction**, compensating the normal shell size increase from $4d$ ($Zr$) to $5d$ ($Hf$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440265',
    chapter_id: CHEM12_IDS.dfBlock,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Why does **$KMnO_4$** show an intense dark purple colour even though $Mn(+7)$ has a **$3d^0$** configuration?',
    image_url: null,
    options: [
      'Ligand-to-metal charge transfer from oxygen to $Mn(+7)$',
      '$d-d$ electronic transitions within $t_{2g}$ and $e_g$',
      'Presence of 5 unpaired $d$-electrons',
      'Crystal defects (F-centres)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Since $Mn(+7)$ has no $d$-electrons, $d-d$ transition is impossible; its intense purple colour arises from **ligand-to-metal charge transfer** ($O^{2-} \\to Mn^{7+}$).',
    difficulty: 'easy',
  },

  // Coordination Compounds (5)
  {
    id: '44444444-4444-4444-8444-444444440266',
    chapter_id: CHEM12_IDS.coordination,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'What are the hybridization, geometry, and number of unpaired electrons in **$[Ni(CO)_4]$** and **$[NiCl_4]^{2-}$** respectively? ($Ni = 28$)',
    image_url: null,
    options: [
      'Both $sp^3$ tetrahedral; $0$ unpaired $e^-$ (diamagnetic) in $[Ni(CO)_4]$ and $2$ unpaired $e^-$ (paramagnetic) in $[NiCl_4]^{2-}$',
      '$dsp^2$ square planar for both; $0$ unpaired $e^-$ in both',
      '$sp^3$ for $[Ni(CO)_4]$ and $dsp^2$ for $[NiCl_4]^{2-}$',
      '$dsp^2$ for $[Ni(CO)_4]$ and $sp^3$ for $[NiCl_4]^{2-}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Coordination Compounds): In $[Ni(CO)_4]$, $Ni(0)$ is $3d^8 4s^2$, strong-field $CO$ pairs all electrons into $3d^{10}$, giving **$sp^3$ tetrahedral (diamagnetic)**. In $[NiCl_4]^{2-}$, $Ni^{2+}$ is $3d^8$ with weak-field $Cl^-$, giving **$sp^3$ tetrahedral (2 unpaired $e^-$, paramagnetic)**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440267',
    chapter_id: CHEM12_IDS.coordination,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which of the following coordination entities exhibits **optical isomerism**?',
    image_url: null,
    options: [
      '*cis*-$[Co(en)_2Cl_2]^+$',
      '*trans*-$[Co(en)_2Cl_2]^+$',
      '$[Pt(NH_3)_2Cl_2]$ (square planar)',
      '$[Ni(CO)_4]$ (tetrahedral)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Optical isomerism is shown by chiral octahedral complexes such as ***cis*-$[Co(en)_2Cl_2]^+$** and $[Co(en)_3]^{3+}$ (*trans*-$[Co(en)_2Cl_2]^+$ is optically inactive due to a plane of symmetry).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440268',
    chapter_id: CHEM12_IDS.coordination,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'What is the denticity of the **$EDTA^{4-}$** ligand and how many nitrogen and oxygen donor atoms does it use?',
    image_url: null,
    options: [
      'Hexadentate ($2$ Nitrogen and $4$ Oxygen donor atoms)',
      'Tetradentate ($2$ Nitrogen and $2$ Oxygen donor atoms)',
      'Bidentate ($2$ Nitrogen donor atoms)',
      'Hexadentate ($4$ Nitrogen and $2$ Oxygen donor atoms)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Ethylenediaminetetraacetate ($EDTA^{4-}$) is an important **hexadentate** ligand binding through **two nitrogen** and **four oxygen** atoms.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440269',
    chapter_id: CHEM12_IDS.coordination,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which statement is **correct** regarding **synergic bonding** in metal carbonyls like $Fe(CO)_5$?',
    image_url: null,
    options: [
      'Metal-to-ligand $\\pi$ back-bonding strengthens the $M-C$ bond and weakens the $C-O$ bond',
      'Metal-to-ligand $\\pi$ back-bonding weakens both $M-C$ and $C-O$ bonds',
      'Carbonyls have purely ionic $M-C$ bonds',
      '$C-O$ bond order increases above $3$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Donation from filled metal $d$-orbitals into vacant $\\pi^*$ antibonding orbital of $CO$ creates a synergic effect that **strengthens $M-C$** and **weakens $C-O$**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440270',
    chapter_id: CHEM12_IDS.coordination,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'What is the relation between crystal field splitting energy in **tetrahedral ($\\Delta_t$)** vs **octahedral ($\\Delta_o$)** fields for the same metal and ligands?',
    image_url: null,
    options: [
      '$\\Delta_t = \\dfrac{4}{9}\\Delta_o$',
      '$\\Delta_t = \\dfrac{9}{4}\\Delta_o$',
      '$\\Delta_t = \\dfrac{1}{2}\\Delta_o$',
      '$\\Delta_t = 2\\Delta_o$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: For the same metal, ligands, and metal–ligand distances, **$\\Delta_t = \\dfrac{4}{9}\\Delta_o$**.',
    difficulty: 'easy',
  },
];
