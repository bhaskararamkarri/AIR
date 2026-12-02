import type { Mindmap, Question, Synopsis } from '../../types/database';

const CHEM11_IDS = {
  equilibrium: '00000000-0000-4000-8002-000000110006',
  redox: '00000000-0000-4000-8002-000000110007',
  goc: '00000000-0000-4000-8002-000000110008',
  hydrocarbons: '00000000-0000-4000-8002-000000110009',
} as const;

export const CHEMISTRY_11_PART2_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220215',
    chapter_id: CHEM11_IDS.equilibrium,
    markdown_content: `# Equilibrium

## 1. Chemical Equilibrium, $K_p$–$K_c$ & Le Chatelier's Principle
- **Law of Mass Action:** $K_p = K_c(RT)^{\\Delta n_g}$ (only **gaseous** moles enter $\\Delta n_g$).
- **Reaction Quotient ($Q_c$):** $Q_c < K_c \\to$ **Forward**; $Q_c > K_c \\to$ **Backward**; $Q_c = K_c \\to$ **Equilibrium**.
- **Le Chatelier's Principle:**
  - **Inert gas at constant volume:** **NO effect** on equilibrium.
  - **Inert gas at constant pressure:** Volume increases $\\to$ shifts toward **more gaseous moles**.
  - **Catalyst:** Speeds up forward & backward **equally** — does **NOT** alter $K$ or equilibrium composition.

---

## 2. Acids, Bases, pH, Buffers & Salt Hydrolysis
- **Brønsted–Lowry:** Acid donates $H^+$; Base accepts $H^+$. Conjugate pair differs by **one $H^+$** (e.g., $NH_4^+ / NH_3$, $H_2O / OH^-$). **Stronger acid $\\to$ weaker conjugate base**.
- **Lewis Acids** ($e^-$ pair acceptors): $BF_3, AlCl_3, FeCl_3, Mg^{2+}, H^+$; **Lewis Bases** ($e^-$ pair donors): $NH_3, H_2O, OH^-, CN^-$.
- **Ionic Product of Water ($K_w$):** $1.0 \\times 10^{-14}$ at $298\\text{ K}$ ($pH + pOH = pK_w = 14$; $K_w$ **increases with temperature**).
- **Ostwald Dilution Law:** $\\alpha = \\sqrt{K_a / c}$ (for weak acid); $[H^+] = \\sqrt{K_a \\cdot c}$.
- **Henderson–Hasselbalch Buffer Equations:**
$$
\\text{Acidic Buffer: } pH = pK_a + \\log_{10}\\dfrac{[\\text{Salt}]}{[\\text{Acid}]} \\qquad \\text{Basic Buffer: } pOH = pK_b + \\log_{10}\\dfrac{[\\text{Salt}]}{[\\text{Base}]}
$$

---

## 3. Solubility Product ($K_{sp}$) & Common Ion Effect

| Salt Type | Dissociation | $K_{sp}$ in terms of Solubility ($S$) |
|---|---|---|
| **$AB$** ($AgCl, BaSO_4$) | $A^+ + B^-$ | $K_{sp} = S^2$ |
| **$AB_2$ / $A_2B$** ($PbCl_2, Ag_2CrO_4$) | $A^{2+} + 2B^-$ | $K_{sp} = 4S^3$ |
| **$AB_3$** ($Fe(OH)_3, Al(OH)_3$) | $A^{3+} + 3B^-$ | $K_{sp} = 27S^4$ |
| **$A_3B_2$** ($Ca_3(PO_4)_2$) | $3A^{2+} + 2B^{3-}$ | $K_{sp} = 108S^5$ |

- **Precipitation Condition:** Ionic product **$Q_{sp} > K_{sp}$**!
`,
    trap_lines: [
      'Equilibrium constant K depends ONLY on TEMPERATURE (and reaction stoichiometry)—adding a catalyst, changing pressure, or changing concentration NEVER changes K.',
      'Adding an inert gas at CONSTANT VOLUME causes ZERO shift in equilibrium.',
      'Pure neutral water at 60°C has pH < 7 (because Kw increases with temperature), yet it remains completely neutral ([H+] = [OH-]).',
      'For 10^-8 M HCl in water, pH is not 8; accounting for H+ from water (10^-7 M), the pH is 6.98 (slightly acidic, just under 7).',
      'Ksp of a sparingly soluble salt decreases in the presence of a common ion ONLY in terms of SOLUBILITY (S), whereas Ksp itself stays constant at fixed T.',
      'Stronger the Brønsted acid, WEAKER is its conjugate base (e.g., HClO4 is strongest acid -> ClO4- is weakest base).',
      'BF3 and AlCl3 act as LEWIS ACIDS despite having no H+ ions (incomplete octet).',
      'Salts of Weak Acid + Weak Base (e.g. CH3COONH4) have pH = 7 + 1/2(pKa - pKb), completely INDEPENDENT of concentration!',
      'Maximum buffer capacity occurs when [Salt] = [Acid], i.e. pH = pKa.',
      'For A3B2 type salt like Ca3(PO4)2, Ksp = 108 S^5 (NOT 27 S^4!).',
    ],
    revision_capsule: [
      'Kp = Kc (RT)^Δng | Catalyst changes rate, NOT K.',
      'Inert gas at const V -> no shift | const P -> shifts toward more gas moles.',
      'Kw increases with T -> neutral pH < 7 above 25°C.',
      'Buffer: pH = pKa + log([Salt]/[Acid]) | Max buffer at pH = pKa.',
      'Hydrolysis (WA + WB): pH = 7 + 1/2(pKa - pKb).',
      'Ksp: AB (S^2) | AB2 (4S^3) | AB3 (27S^4) | A3B2 (108S^5).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220216',
    chapter_id: CHEM11_IDS.redox,
    markdown_content: `# Redox Reactions

## 1. Oxidation Number Rules & Classic Exceptions
- **Basic Rules:** Free elements $= 0$; $F$ in ALL compounds $= -1$; Alkali metals $= +1$, Alkaline earth $= +2$; $H = +1$ (except **metal hydrides $NaH, CaH_2 \\to -1$**); $O = -2$ (except **peroxides $H_2O_2, Na_2O_2 \\to -1$**, **superoxides $KO_2 \\to -1/2$**, **$OF_2 \\to +2$**, **$O_2F_2 \\to +1$**).

| Paradoxical Species | Structure / Reason | Exact Oxidation States |
|---|---|---|
| **$CrO_5$** (Chromium pentoxide) | **Butterfly structure** ($1$ oxo $+ 2$ peroxo $-O-O-$ bonds) | **$Cr = +6$** (NOT $+10$!) |
| **$H_2SO_5$** (Caro's acid) | Contains **one $-O-O-$ peroxide linkage** | **$S = +6$** |
| **$H_2S_2O_8$** (Marshall's acid) | Contains **one $-O-O-$ peroxide bridge** | **$S = +6$** |
| **$Na_2S_4O_6$** (Tetrathionate) | $O_3S-S-S-SO_3$ | Average $+2.5$ (two terminal **$+5$**, two central **$0$**) |
| **$C_3O_2$** (Carbon suboxide) | $O=C=C=C=O$ | Central **$0$**, two terminal **$+2$** (avg $+4/3$) |
| **$Br_3O_8$** (Tribromooctaoxide) | Terminal $Br(+6)$–Central $Br(+4)$–Terminal $Br(+6)$ | Two **$+6$**, one **$+4$** (avg $+16/3$) |
| **$Fe_3O_4$** | Mixed oxide ($FeO \\cdot Fe_2O_3$) | One **$+2$**, two **$+3$** (avg $+8/3$) |

---

## 2. Types of Redox & Disproportionation
- **Combination, Decomposition, Displacement** (Metal & Non-metal), and **Disproportionation** (same element in **intermediate** oxidation state undergoes BOTH oxidation and reduction!).
- **Key Disproportionation Reactions (NCERT):**
  - $2H_2O_2 \\to 2H_2O + O_2$ ($O: -1 \\to -2\\;\\&\\;0$)
  - $P_4 + 3OH^- + 3H_2O \\to PH_3 + 3H_2PO_2^-$ ($P: 0 \\to -3\\;\\&\\;+1$)
  - $S_8 + 12OH^- \\to 4S^{2-} + 2S_2O_3^{2-} + 6H_2O$
  - **Halogens in Alkali:**
    - Cold dilute $NaOH$: $Cl_2 + 2OH^- \\to Cl^- + ClO^- + H_2O$
    - Hot conc. $NaOH$: $3Cl_2 + 6OH^- \\to 5Cl^- + ClO_3^- + 3H_2O$
- **Why $F_2$ NEVER disproportionates:** Fluorine is the **most electronegative** element and cannot exhibit any positive oxidation state ($2F_2 + 2H_2O \\to 4HF + O_2$).

---

## 3. Balancing & Redox Titrations
- **Half-Reaction (Ion-Electron) Method:** Balance atoms other than $O, H$ $\\to$ balance $O$ with **$H_2O$** $\\to$ balance $H$ with **$H^+$** (in acidic) or add **$OH^-$** to neutralize $H^+$ (in basic) $\\to$ balance charge with $e^-$.
- **Important Equivalent Weights ($M / n_{\\text{factor}}$):**
  - $KMnO_4$ in **Acidic** medium ($MnO_4^- \\to Mn^{2+}$): **$n = 5$** ($M/5$).
  - $KMnO_4$ in **Neutral/Faintly alkaline** medium ($MnO_4^- \\to MnO_2$): **$n = 3$** ($M/3$).
  - $K_2Cr_2O_7$ in **Acidic** medium ($Cr_2O_7^{2-} \\to 2Cr^{3+}$): **$n = 6$** ($M/6$).
`,
    trap_lines: [
      'Fluorine (F2) NEVER undergoes disproportionation because F is the most electronegative element and cannot show a positive oxidation state.',
      'For an element to disproportionate, it MUST exist in at least THREE oxidation states and be present in an INTERMEDIATE state (so ClO4- with Cl = +7 CANNOT disproportionate).',
      'In CrO5, Oxidation State of Cr is +6 (NOT +10) due to two peroxo (-O-O-) linkages in a butterfly shape.',
      'In Caro acid (H2SO5) and Marshall acid (H2S2O8), Sulphur is in +6 state (NOT +8 or +7) because of one peroxide linkage.',
      'In Bleaching powder Ca(OCl)Cl, the two Chlorine atoms have DIFFERENT oxidation states: +1 (in OCl-) and -1 (in Cl-).',
      'In KO2 (potassium superoxide), Oxygen has oxidation number -1/2 (NOT -1 or -2).',
      'In OF2, Oxygen is +2, whereas in O2F2, Oxygen is +1 (F is always -1).',
      'In Hydrazoic acid (HN3), average oxidation state of Nitrogen is -1/3.',
      'Not all decomposition reactions are redox: CaCO3 -> CaO + CO2 is a decomposition reaction with NO change in oxidation numbers (non-redox).',
      'In neutral/faintly alkaline medium, MnO4- oxidizes I- to IO3- (iodate, n=6), whereas in acidic medium MnO4- oxidizes I- to I2!',
    ],
    revision_capsule: [
      'CrO5 = +6 (butterfly) | H2SO5 & H2S2O8 = +6 (1 peroxide link).',
      'S4O6(2-): two S = +5, two S = 0 | Ca(OCl)Cl: +1 and -1.',
      'F2 NEVER disproportionates (only 0 and -1 states).',
      'Cl2 + cold dil NaOH -> Cl- + ClO- | hot conc NaOH -> Cl- + ClO3-.',
      'KMnO4 n-factor: Acidic = 5 (Mn2+) | Neutral = 3 (MnO2) | Strongly basic = 1 (MnO4 2-).',
      'K2Cr2O7 (acidic) n-factor = 6 (two Cr6+ -> two Cr3+).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220217',
    chapter_id: CHEM11_IDS.goc,
    markdown_content: `# Organic Chemistry – Some Basic Principles and Techniques

## 1. IUPAC Nomenclature & Isomerism
- **Functional Group Priority Order:** $-COOH > -SO_3H > -COOR > -COCl > -CONH_2 > -CN > -CHO > >C=O > -OH > -NH_2 > C=C > C\\equiv C > -X, -NO_2, -OR$.
- **Structural Isomerism:** Chain, Position, Functional group, **Metamerism** (unequal alkyl chains around polyvalent functional group like $-O-, -CO-, -NH-$).
- **Stereoisomerism:** Geometrical (*cis/trans*) & Optical.

---

## 2. Reaction Mechanisms & Electronic Effects
- **Carbocation ($sp^2$, trigonal planar) Stability:** **$3^\\circ > 2^\\circ > 1^\\circ > CH_3^+$** (stabilized by **$+I$, $+R$, and Hyperconjugation** — **no-bond resonance** proportional to **$\\alpha$-hydrogens**).
- **Carbanion ($sp^3$, pyramidal) Stability:** **$CH_3^- > 1^\\circ > 2^\\circ > 3^\\circ$** (stabilized by **$-I, -R$**).
- **Resonance ($\\pm R$) vs Inductive ($\\pm I$):**
  - **$+R$ (activating, $o,p$-directing):** $-OH, -OR, -NH_2, -NHR, -NHCOCH_3, -X$ (halogens have $+R$ yet strong $-I$ overall deactivating!).
  - **$-R$ (deactivating, $m$-directing):** $-NO_2, -CN, -CHO, -COR, -COOH, -COOR, -SO_3H$.
- **Electromeric Effect ($E$):** Purely **temporary** effect occurring only in presence of an attacking reagent.

---

## 3. Purification, Qualitative & Quantitative Analysis

| Technique / Test | Purpose & Key NCERT Reagents / Observations |
|---|---|
| **Sublimation / Steam Distillation** | Sublimation: Camphor, Naphthalene; **Steam distillation**: *o*-Nitrophenol (steam volatile) from *p*-Nitrophenol; **Reduced pressure**: **Glycerol** from spent-lye |
| **Chromatography** | **Adsorption** (Column, TLC — $R_f = \\frac{\\text{Distance by substance}}{\\text{Distance by solvent}}$) vs **Partition** (Paper chromatography) |
| **Lassaigne's Test ($Na$ fusion)** | **$N$:** **Prussian blue** $Fe_4[Fe(CN)_6]_3$; **$S$:** Violet with **sodium nitroprusside** ($[Fe(CN)_5NOS]^{4-}$); **$N+S$:** **Blood red** $[Fe(SCN)]^{2+}$; **$X$:** $AgCl$ (white, sol in $NH_4OH$), $AgBr$ (pale yellow, sparingly sol), $AgI$ (yellow, insoluble) |
| **Kjeldahl's Method ($N\\%$)** | Converts N $\\to (NH_4)_2SO_4 \\to NH_3$. **FAILS for Nitro ($-NO_2$), Azo ($-N=N-$), and ring Nitrogen (Pyridine)!** |
| **Dumas & Carius Methods** | **Dumas:** Works for **ALL** nitrogenous compounds ($N_2$ gas measured); **Carius:** Halogens ($AgX$) & Sulphur ($BaSO_4$) |
`,
    trap_lines: [
      'Kjeldahl method for Nitrogen estimation FAILS for compounds containing nitrogen in NITRO (-NO2) groups, AZO (-N=N-) groups, and nitrogen present inside a RING (e.g., Pyridine).',
      'Dumas method works for ALL nitrogen-containing organic compounds (unlike Kjeldahl).',
      'In Lassaigne test for Nitrogen, the Prussian blue colour is due to Ferriferrocyanide: Fe4[Fe(CN)6]3 (oxidation state of Fe outside is +3 and inside is +2).',
      'When BOTH Nitrogen and Sulphur are present in an organic compound, Na fusion produces NaSCN, giving BLOOD RED colour with Fe3+ ([Fe(SCN)]2+); using excess Na breaks NaSCN into NaCN + Na2S.',
      'Glycerol boils at high temperature with decomposition, so it is separated from spent-lye in soap industry by DISTILLATION UNDER REDUCED PRESSURE.',
      'Aniline (immiscible with water, high BP) and o-Nitrophenol (intramolecular H-bond) are purified by STEAM DISTILLATION.',
      'Electromeric effect is a TEMPORARY effect that vanishes immediately when the attacking reagent is removed; Inductive, Resonance, and Hyperconjugation are PERMANENT.',
      'Hyperconjugation stability of alkenes and carbocations depends on the number of ALPHA-HYDROGENS attached to sp3 carbons adjacent to the C=C or C+.',
      'In Paper Chromatography, the principle involved is PARTITION (stationary phase is water trapped in paper cellulose), whereas Column/TLC use ADSORPTION.',
      'Boiling with conc. HNO3 before adding AgNO3 in Lassaigne halogen test is mandatory when N or S is present, to decompose NaCN and Na2S into volatile HCN and H2S.',
    ],
    revision_capsule: [
      'Carbocation stability: 3° > 2° > 1° > CH3+ (more α-H = more hyperconjugation).',
      'Carbanion stability: CH3- > 1° > 2° > 3°.',
      'Lassaigne: N = Prussian blue | S = Violet nitroprusside | N+S = Blood red [Fe(SCN)]2+.',
      'Kjeldahl fails for: Nitro, Azo, Pyridine (ring N) -> use Dumas instead.',
      'Reduced pressure distillation = Glycerol | Steam distillation = Aniline / o-Nitrophenol.',
      'TLC = Adsorption (Rf <= 1) | Paper chromatography = Partition.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220218',
    chapter_id: CHEM11_IDS.hydrocarbons,
    markdown_content: `# Hydrocarbons

## 1. Alkanes: Preparation, Conformations & Reactions
- **Wurtz Reaction:** $2R-X + 2Na \\xrightarrow{\\text{dry ether}} R-R + 2NaX$ (best for **even-carbon symmetrical alkanes**; fails to give single pure unsymmetrical alkane).
- **Decarboxylation:** $RCOONa + NaOH \\xrightarrow{CaO, \\Delta} R-H + Na_2CO_3$ (**1 carbon less**!).
- **Kolbe's Electrolysis:** $2RCOONa + 2H_2O \\to R-R + 2CO_2$ (at **anode**) $+ H_2 + 2NaOH$ (at **cathode**).
- **Conformations of Ethane:** Infinite conformers — **Staggered** (minimum torsional strain, most stable) vs **Eclipsed** (maximum torsional strain, least stable; energy barrier = **$12.5\\text{ kJ/mol}$**).
- **Aromatisation (Reforming):** $n$-Hexane $\\xrightarrow{Cr_2O_3/V_2O_5/Mo_2O_3,\\;773\\text{ K},\\;10-20\\text{ atm}}$ **Benzene** ($C_6H_6$).

---

## 2. Alkenes & Alkynes: Key Named & Stereoselective Reactions

| Reaction / Reagent | Product & Stereochemistry / Rule |
|---|---|
| **Alkyne + $H_2$ / Lindlar's catalyst ($Pd/CaCO_3$ + quinoline)** | ***cis*-Alkene** |
| **Alkyne + $Na$ / liquid $NH_3$ (Birch)** | ***trans*-Alkene** |
| **Dehydrohalogenation ($alc.\\,KOH$)** | **Saytzeff (Zaitsev) rule**: **more substituted alkene** is major product |
| **Alkene + $HX$** | **Markovnikov rule** (carbocation intermediate — **rearrangements possible!**) |
| **Alkene + $HBr$ + Peroxide (Kharasch)** | **Anti-Markovnikov** (free radical) — works **ONLY with $HBr$**, NOT $HCl$ or $HI$! |
| **Ozonolysis ($O_3$, then $Zn + H_2O$)** | Cleaves $C=C$ into aldehydes/ketones (double bond replaced by $=O$) |
| **Alkyne Hydration ($HgSO_4 / H_2SO_4, 333\\text{ K}$)** | Ethyne $\\to$ **Ethanal** ($CH_3CHO$); Propyne $\\to$ **Propanone** (ketone via enol tautomerism) |
| **Cyclic Polymerisation of Ethyne** | Red hot iron tube at **$873\\text{ K}$** $\\to$ **Benzene** |

---

## 3. Benzene & Aromaticity (Hückel Rule)
- **Aromaticity Criteria:** Cyclic, planar, complete delocalisation of $\\pi$ electrons, and **$(4n + 2)\\pi$ electrons** ($n = 0, 1, 2... \\to 2, 6, 10, 14\\pi\\;e^-$). E.g., Cyclopropenyl cation ($2\\pi$), Cyclopentadienyl anion ($6\\pi$), Benzene ($6\\pi$), Naphthalene ($10\\pi$).
- **Electrophilic Aromatic Substitution:**
  - Nitration ($conc.\\,HNO_3 + conc.\\,H_2SO_4 \\to NO_2^+$ electrophile).
  - Friedel–Crafts Alkylation/Acylation (carbocation/acylium with $anhyd.\\,AlCl_3$ — **fails with strongly deactivating $-NO_2$** or **$-NH_2$**, which complexes with $AlCl_3$).
  - **Halogens ($-Cl, -Br$):** **Deactivating** ($-I > +R$) yet **ortho/para-directing**!
  - **Gammexane / BHC ($C_6H_6Cl_6$):** Benzene + $3Cl_2 \\xrightarrow{h\\nu,\\;500\\text{ K}}$.
`,
    trap_lines: [
      'Peroxide effect (Anti-Markovnikov addition / Kharasch effect) is observed ONLY with HBr—NEVER with HCl or HI (because one propagation step is endothermic for HCl and HI).',
      'Terminal alkynes (HC≡CH, CH3C≡CH) are ACIDIC (react with Na or NaNH2 liberating H2 gas) because sp-hybridized carbon has 50% s-character (highest electronegativity).',
      'Lindlar catalyst (Pd/C poisoned with quinoline/S) reduces internal alkynes to CIS-alkenes, whereas Na in liquid NH3 reduces them to TRANS-alkenes.',
      'Reaction of unsymmetrical alkene with HX proceeds via CARBOCATION intermediate, so 1,2-hydride or methyl SHIFT (rearrangement) MUST be checked before picking the product!',
      'Hydration of Ethyne (Hg2+/H+) gives ETHANAL (acetaldehyde), whereas all higher alkynes (like Propyne) give KETONES (Propanone).',
      'Wurtz reaction is NOT suitable for preparing Methane (minimum 2 carbons needed) or pure unsymmetrical alkanes (gives mixture of 3 alkanes).',
      'Halogens (-F, -Cl, -Br, -I) on benzene ring are OVERALL DEACTIVATING (via strong -I effect) yet ORTHO/PARA-DIRECTING (via +R stabilization of arenium ion).',
      'Aniline and Nitrobenzene DO NOT undergo Friedel-Crafts reaction (aniline forms salt with AlCl3; nitrobenzene is too strongly deactivated).',
      'Energy barrier between staggered and eclipsed conformations of ethane is ~12.5 kJ/mol (free rotation is NOT completely restricted at room temperature).',
      'Cyclopentadienyl anion (6π e-) and Tropylium cation (6π e-) are AROMATIC, whereas Cyclobutadiene (4π e-) and Cyclooctatetraene (non-planar tub, 8π) are NOT aromatic.',
    ],
    revision_capsule: [
      'Lindlar (Pd/CaCO3) -> cis-alkene | Na / liq NH3 -> trans-alkene.',
      'Kharasch Peroxide Anti-Markovnikov works ONLY with HBr.',
      'Terminal alkyne sp-CH is acidic (reacts with NaNH2 & ammoniacal AgNO3).',
      'Ethyne + red hot Fe (873 K) -> Benzene | Ethyne + Hg2+/H+ -> Ethanal.',
      'Hückel Aromaticity: Cyclic + Planar + Conjugated + (4n+2)π electrons.',
      'Halogens on benzene = Deactivating (-I) yet ortho/para directing (+R).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const CHEMISTRY_11_PART2_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330215',
    chapter_id: CHEM11_IDS.equilibrium,
    title: 'Chemical & Ionic Equilibrium Summary',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Chemical Equilibrium"] --> A1["Kp = Kc (RT)^Δng"]
  A --> A2["Le Chatelier: K changes ONLY with Temperature"]
  B["Ionic Equilibrium"] --> B1["Kw = 10^-14 at 298K (increases with T)"]
  B --> B2["Buffers: pH = pKa + log(Salt/Acid)"]
  B --> B3["Salt Hydrolysis (WA+WB): pH = 7 + 1/2 (pKa - pKb)"]
  C["Solubility"] --> C1["Precipitate if Qsp > Ksp | Common Ion lowers S"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330216',
    chapter_id: CHEM11_IDS.redox,
    title: 'Oxidation States, Paradoxes & Disproportionation',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Oxidation State Exceptions"] --> A1["CrO5: Cr = +6 (Butterfly) | H2SO5/H2S2O8: S = +6"]
  A --> A2["KO2: O = -1/2 | OF2: O = +2 | NaH: H = -1"]
  B["Disproportionation"] --> B1["Requires >=3 Ox States (Intermediate state)"]
  B --> B2["Cl2 + NaOH: Cold (Cl- + ClO-) | Hot (Cl- + ClO3-)"]
  B --> B3["F2 NEVER Disproportionates"]
  C["n-Factors"] --> C1["KMnO4: Acidic 5, Neutral 3 | K2Cr2O7: Acidic 6"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330217',
    chapter_id: CHEM11_IDS.goc,
    title: 'GOC Electronic Effects & Qualitative/Quantitative Tests',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Electronic Effects"] --> A1["Permanent: Inductive (±I), Resonance (±R), Hyperconjugation (α-H)"]
  A --> A2["Temporary: Electromeric Effect"]
  B["Carbocation Stability"] --> B1["3° > 2° > 1° > CH3+"]
  C["Analysis"] --> C1["Lassaigne: N (Prussian Blue), S (Violet), N+S (Blood Red)"]
  C --> C2["Nitrogen %: Dumas (All) vs Kjeldahl (Fails Nitro, Azo, Pyridine)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330218',
    chapter_id: CHEM11_IDS.hydrocarbons,
    title: 'Alkanes, Alkenes, Alkynes & Aromatic Reactions',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Alkanes"] --> A1["Wurtz (Symmetrical) | Kolbe Electrolysis | Decarboxylation"]
  B["Alkenes"] --> B1["HX: Markovnikov (Carbocation) | HBr + Peroxide: Anti-Markovnikov"]
  B --> B2["Ozonolysis (O3 / Zn-H2O) -> Aldehydes & Ketones"]
  C["Alkynes"] --> C1["Lindlar -> cis-Alkene | Na/NH3 -> trans-Alkene"]
  C --> C2["Ethyne + Red Hot Fe (873K) -> Benzene"]
  D["Aromatic (4n+2)π"] --> D1["Halogens: Deactivating (-I) yet o,p-directing (+R)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const CHEMISTRY_11_PART2_QUESTIONS: Question[] = [
  // Equilibrium (5)
  {
    id: '44444444-4444-4444-8444-444444440231',
    chapter_id: CHEM11_IDS.equilibrium,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'What is the **$pH$** of a solution obtained by mixing equal volumes of $0.1\\text{ M } CH_3COOH$ ($pK_a = 4.76$) and $0.1\\text{ M } CH_3COONa$?',
    image_url: null,
    options: ['$4.76$', '$7.00$', '$5.76$', '$3.76$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Equilibrium): By Henderson–Hasselbalch equation, $pH = pK_a + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Acid}]} = 4.76 + \\log_{10}(1) = 4.76$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440232',
    chapter_id: CHEM11_IDS.equilibrium,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Find the solubility of $Ni(OH)_2$ in $0.1\\text{ M } NaOH$ given that the ionic product ($K_{sp}$) of $Ni(OH)_2$ is $2 \\times 10^{-15}$:',
    image_url: null,
    options: [
      '$2 \\times 10^{-13}\\text{ M}$',
      '$2 \\times 10^{-14}\\text{ M}$',
      '$1 \\times 10^{-13}\\text{ M}$',
      '$2 \\times 10^{-8}\\text{ M}$',
    ],
    correct_index: 0,
    explanation:
      'Due to common ion from $0.1\\text{ M } NaOH$, $[OH^-] \\approx 0.1\\text{ M}$. Thus $K_{sp} = S \\cdot (0.1)^2 = 2 \\times 10^{-15} \\implies S = 2 \\times 10^{-13}\\text{ M}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440233',
    chapter_id: CHEM11_IDS.equilibrium,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'What happens when an **inert gas (e.g., Argon)** is added at **constant volume** to the equilibrium $PCl_{5(g)} \\rightleftharpoons PCl_{3(g)} + Cl_{2(g)}$?',
    image_url: null,
    options: [
      'Equilibrium remains undisturbed',
      'Equilibrium shifts in the forward direction',
      'Equilibrium shifts in the backward direction',
      'Equilibrium constant $K_p$ increases',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Addition of an inert gas at **constant volume** does not change partial pressures or molar concentrations of the reacting gases, so equilibrium remains undisturbed.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440234',
    chapter_id: CHEM11_IDS.equilibrium,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which among the following species acts as a **Lewis acid**?',
    image_url: null,
    options: ['$BF_3$', '$NH_3$', '$H_2O$', '$OH^-$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: $BF_3$ has an electron-deficient boron atom (incomplete octet) and accepts an electron pair, acting as a **Lewis acid** ($NH_3, H_2O, OH^-$ are Lewis bases).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440235',
    chapter_id: CHEM11_IDS.equilibrium,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Which is the **conjugate base** of $NH_3$ and the **conjugate acid** of $NH_3$ respectively?',
    image_url: null,
    options: [
      '$NH_2^-$ and $NH_4^+$',
      '$NH_4^+$ and $NH_2^-$',
      '$N_2$ and $NH_4^+$',
      '$NH_2^-$ and $N_2H_4$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Removing one $H^+$ from $NH_3$ gives its conjugate base **$NH_2^-$**; adding one $H^+$ gives its conjugate acid **$NH_4^+$**.',
    difficulty: 'easy',
  },

  // Redox Reactions (5)
  {
    id: '44444444-4444-4444-8444-444444440236',
    chapter_id: CHEM11_IDS.redox,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which reaction represents a **disproportionation** reaction?',
    image_url: null,
    options: [
      '$P_4 + 3OH^- + 3H_2O \\to PH_3 + 3H_2PO_2^-$',
      '$2F_2 + 2H_2O \\to 4HF + O_2$',
      '$CaCO_3 \\xrightarrow{\\Delta} CaO + CO_2$',
      '$2KClO_3 \\xrightarrow{\\Delta} 2KCl + 3O_2$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Redox Reactions): In $P_4 + 3OH^- + 3H_2O \\to PH_3 + 3H_2PO_2^-$, Phosphorus ($0$) is simultaneously reduced to $-3$ ($PH_3$) and oxidized to $+1$ ($H_2PO_2^-$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440237',
    chapter_id: CHEM11_IDS.redox,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'What is the true oxidation state of **Chromium** in **$CrO_5$** (chromium pentoxide) and **Sulphur** in **$H_2SO_5$** (Caro’s acid) respectively?',
    image_url: null,
    options: [
      '$+6$ and $+6$',
      '$+10$ and $+8$',
      '$+6$ and $+4$',
      '$+5$ and $+6$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: $CrO_5$ has two peroxo ($-O-O-$) bonds (4 oxygens at $-1$ and 1 oxo oxygen at $-2$), giving $Cr = +6$. Similarly, $H_2SO_5$ has one peroxo linkage, giving $S = +6$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440238',
    chapter_id: CHEM11_IDS.redox,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Why does **Fluorine ($F_2$)** NOT show a disproportionation reaction in alkaline medium?',
    image_url: null,
    options: [
      'Fluorine is the most electronegative element and cannot exhibit any positive oxidation state',
      'Fluorine has vacant $d$-orbitals that prevent $+1$ oxidation state',
      'Fluorine is a liquid at room temperature',
      'Fluorine forms only ionic peroxides with water',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Being the most electronegative element, $F$ cannot exhibit positive oxidation states, so $F_2$ never undergoes disproportionation.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440239',
    chapter_id: CHEM11_IDS.redox,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'In the tetrathionate ion **$S_4O_6^{2-}$**, what are the individual oxidation numbers of the four sulphur atoms?',
    image_url: null,
    options: [
      'Two terminal sulphurs are $+5$ and two central sulphurs are $0$',
      'All four sulphurs are $+2.5$',
      'Two sulphurs are $+6$ and two are $-1$',
      'Two sulphurs are $+4$ and two are $+1$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In $[O_3S-S-S-SO_3]^{2-}$, the two central S atoms bonded only to S have oxidation number **$0$**, and each terminal S bonded to three O atoms has **$+5$** (average $= +2.5$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440240',
    chapter_id: CHEM11_IDS.redox,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'What are the oxidation numbers of the two **Chlorine** atoms in bleaching powder, **$Ca(OCl)Cl$**?',
    image_url: null,
    options: [
      '$+1$ and $-1$',
      '$0$ and $0$',
      '$+3$ and $-1$',
      '$+5$ and $-1$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: $Ca(OCl)Cl$ consists of $Ca^{2+}$, hypochlorite $OCl^-$ ($Cl = +1$), and chloride $Cl^-$ ($Cl = -1$).',
    difficulty: 'easy',
  },

  // Organic Chemistry – Some Basic Principles and Techniques (5)
  {
    id: '44444444-4444-4444-8444-444444440241',
    chapter_id: CHEM11_IDS.goc,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      '**Kjeldahl’s method** for estimation of nitrogen is **NOT applicable** to compounds containing nitrogen in:',
    image_url: null,
    options: [
      'Nitro group ($-NO_2$), Azo group ($-N=N-$), and nitrogen inside a ring (e.g., Pyridine)',
      'Primary aliphatic amines ($R-NH_2$)',
      'Amides ($R-CONH_2$)',
      'Aniline ($C_6H_5NH_2$)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (GOC): Kjeldahl’s method is not applicable to compounds containing nitrogen in **nitro** and **azo** groups and nitrogen present in the **ring** (e.g. pyridine) as their nitrogen does not convert to ammonium sulphate.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440242',
    chapter_id: CHEM11_IDS.goc,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which carbocation among the following is the **most stable**?',
    image_url: null,
    options: [
      '$(CH_3)_3C^+$ ($9\\,\\alpha$-H)',
      '$(CH_3)_2CH^+$ ($6\\,\\alpha$-H)',
      '$CH_3CH_2^+$ ($3\\,\\alpha$-H)',
      '$CH_3^+$ ($0\\,\\alpha$-H)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Tertiary butyl carbocation $(CH_3)_3C^+$ has **$9\\,\\alpha$-hydrogens** for hyperconjugation plus three $+I$ methyl groups, making it the most stable among alkyl carbocations.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440243',
    chapter_id: CHEM11_IDS.goc,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'During **Lassaigne’s test**, if an organic compound contains **both Nitrogen and Sulphur**, sodium fusion extract reacts with $Fe^{3+}$ to produce a **blood-red colour** due to formation of:',
    image_url: null,
    options: [
      '$[Fe(SCN)]^{2+}$',
      '$Fe_4[Fe(CN)_6]_3$',
      '$[Fe(CN)_5NOS]^{4-}$',
      '$Na_2S$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: When both N and S are present, sodium thiocyanate ($NaSCN$) is formed, which reacts with $Fe^{3+}$ to give blood-red **$[Fe(SCN)]^{2+}$** (no Prussian blue unless excess Na breaks it down).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440244',
    chapter_id: CHEM11_IDS.goc,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      '**Glycerol** is separated from spent-lye in the soap industry by which purification technique?',
    image_url: null,
    options: [
      'Distillation under reduced pressure',
      'Steam distillation',
      'Simple fractional distillation at atmospheric pressure',
      'Sublimation',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Glycerol** has a very high boiling point ($563\\text{ K}$) where it decomposes at atmospheric pressure; hence it is purified by **distillation under reduced pressure**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440245',
    chapter_id: CHEM11_IDS.goc,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      '**Paper chromatography** is an example of which type of chromatography?',
    image_url: null,
    options: [
      'Partition chromatography',
      'Adsorption column chromatography',
      'Thin layer adsorption chromatography',
      'Ion-exchange chromatography',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Paper chromatography** is a type of **partition chromatography** (water trapped in cellulose of chromatography paper acts as stationary phase).',
    difficulty: 'easy',
  },

  // Hydrocarbons (5)
  {
    id: '44444444-4444-4444-8444-444444440246',
    chapter_id: CHEM11_IDS.hydrocarbons,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'The **peroxide effect (Anti-Markovnikov addition)** on unsymmetrical alkenes like propene is observed **ONLY** with:',
    image_url: null,
    options: ['$HBr$', '$HCl$', '$HI$', 'All of $HCl, HBr, HI$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Hydrocarbons): Peroxide effect (Kharasch effect) occurs **only with $HBr$**, not with $HCl$ or $HI$, because radical addition chain steps are both exothermic only for $HBr$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440247',
    chapter_id: CHEM11_IDS.hydrocarbons,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Reduction of an internal alkyne ($R-C\\equiv C-R\'$) using **palladised charcoal deactivated with quinoline (Lindlar’s catalyst)** vs **$Na$ in liquid $NH_3$** yields respectively:',
    image_url: null,
    options: [
      '*cis*-alkene and *trans*-alkene',
      '*trans*-alkene and *cis*-alkene',
      'Alkane in both cases',
      'Geminal dihalide and vicinal dihalide',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Lindlar’s catalyst produces ***cis*-alkene** via *syn*-addition, whereas $Na/$liquid $NH_3$ produces ***trans*-alkene**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440248',
    chapter_id: CHEM11_IDS.hydrocarbons,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which statement is **correct** regarding halogen substituents ($-Cl, -Br$) attached to a benzene ring during electrophilic aromatic substitution?',
    image_url: null,
    options: [
      'They are deactivating due to strong $-I$ effect, yet *ortho*/*para*-directing due to $+R$ resonance',
      'They are strongly activating and *meta*-directing',
      'They are deactivating and strictly *meta*-directing',
      'They prevent all electrophilic substitutions including nitration',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Halogens are **moderately deactivating** (strong $-I$ lowers electron density on ring) yet ***ortho/para*-directing** (lone pair $+R$ stabilizes the *o,p*-arenium intermediate).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440249',
    chapter_id: CHEM11_IDS.hydrocarbons,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'An alkene on **reductive ozonolysis** ($O_3$, then $Zn/H_2O$) yields one mole of **propanone** ($CH_3COCH_3$) and one mole of **ethanal** ($CH_3CHO$). Identify the alkene:',
    image_url: null,
    options: [
      '2-Methylbut-2-ene',
      '2-Methylpropene',
      'Pent-2-ene',
      'But-2-ene',
    ],
    correct_index: 0,
    explanation:
      'Removing $=O$ and joining $(CH_3)_2C=$ with $=CHCH_3$ yields $(CH_3)_2C=CH-CH_3$, which is **2-methylbut-2-ene**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440250',
    chapter_id: CHEM11_IDS.hydrocarbons,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Passing **ethyne ($HC\\equiv CH$)** through a red-hot iron tube at **$873\\text{ K}$** produces:',
    image_url: null,
    options: ['Benzene', 'Ethene', 'But-1-yne', 'Methane'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Cyclic polymerisation of ethyne at $873\\text{ K}$ in a red-hot iron tube yields **benzene** ($3\\,C_2H_2 \\to C_6H_6$).',
    difficulty: 'easy',
  },
];
