import type { Mindmap, Question, Synopsis } from '../../types/database';

const CH_HALOALKANES = '00000000-0000-4000-8002-000000120006';
const CH_ALCOHOLS = '00000000-0000-4000-8002-000000120007';
const CH_ALDEHYDES = '00000000-0000-4000-8002-000000120008';
const CH_AMINES = '00000000-0000-4000-8002-000000120009';
const CH_BIOMOLECULES = '00000000-0000-4000-8002-000000120010';

export const CHEMISTRY_12_PART2_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220223',
    chapter_id: CH_HALOALKANES,
    markdown_content: `## 1. Classification & Nature of $C-X$ Bond
- **$sp^3$ $C-X$ Bond:** Alkyl halides ($R-X$), **Allylic halides** ($X$ on $sp^3$ carbon adjacent to $C=C$), **Benzylic halides** ($X$ on $sp^3$ carbon attached to aromatic ring).
- **$sp^2$ $C-X$ Bond:** **Vinylic halides** ($CH_2=CH-X$), **Aryl halides** ($C_6H_5-X$).
- **Dihalides:** **Geminal** (alkylidene, both halogens on same C, e.g., $CH_3CHCl_2$) vs **Vicinal** (alkylene, on adjacent carbons, e.g., $ClCH_2-CH_2Cl$).
- **Polarity:** Electronegativity order $F > Cl > Br > I$, whereas bond length increases $C-F < C-Cl < C-Br < C-I$ and bond enthalpy decreases $C-F > C-Cl > C-Br > C-I$. Dipole moment order of methyl halides is $CH_3Cl > CH_3F > CH_3Br > CH_3I$ (due to small $C-F$ bond distance).

---

## 2. Preparation of Haloalkanes & Haloarenes
1. **From Alcohols:**
   - $R-OH + HCl \\xrightarrow{\\text{anhy. } ZnCl_2} R-Cl + H_2O$ (Groves' / Lucas method; $3^\\circ$ reacts without $ZnCl_2$ at room temp).
   - **Darzen's Method (Best):** $R-OH + SOCl_2 \\rightarrow R-Cl + SO_2\\uparrow + HCl\\uparrow$ (pure product as both byproducts are gases).
   - $3R-OH + PCl_3 \\rightarrow 3R-Cl + H_3PO_3$; $R-OH + PCl_5 \\rightarrow R-Cl + POCl_3 + HCl$.
   - *Note:* Phenol does **not** give aryl halide with $HX/SOCl_2/PCl_5$ due to partial double-bond character of $C-O$ bond.
2. **From Hydrocarbons:**
   - Free radical halogenation ($Cl_2 / h\\nu$) yields isomeric mixtures (poor synthetic method).
   - Electrophilic substitution of toluene with $X_2 / Fe$ (dark) gives $o$- and $p$-halotoluenes ($X = Cl, Br$; $I_2$ needs oxidising agent like $HNO_3/HIO_4$ to destroy $HI$; $F_2$ too violent).
3. **Sandmeyer & Diazonium Route:**
   - $ArNH_2 \\xrightarrow{NaNO_2 + HX,\\ 273-278\\text{ K}} ArN_2^+X^- \\xrightarrow{Cu_2Cl_2\\text{ or }Cu_2Br_2} Ar-Cl/Br + N_2\\uparrow$.
   - For $Ar-I$: simply warm $ArN_2^+Cl^-$ with aqueous **$KI$** (no Cu catalyst needed).
4. **Halogen Exchange:**
   - **Finkelstein Reaction:** $R-Cl/Br + NaI \\xrightarrow{\\text{dry acetone}} R-I + NaX\\downarrow$ ($NaCl/NaBr$ precipitates in dry acetone, shifting equilibrium forward).
   - **Swarts Reaction:** $CH_3-Br + AgF \\rightarrow CH_3-F + AgBr$ (also uses $Hg_2F_2$, $CoF_2$, or $SbF_3$ for alkyl fluorides).

---

## 3. Physical Properties & Key Trends
- **Boiling Point:** For same alkyl group, $RI > RBr > RCl > RF$ (higher molar mass $\\Rightarrow$ stronger van der Waals forces). Isomeric halides: branching decreases surface area and boiling point ($1^\\circ > 2^\\circ > 3^\\circ$).
- **Melting Point Anomaly:** *$p$-Dichlorobenzene* has a much higher M.P. ($323\\text{ K}$) and lower solubility than *o*- and *m*-isomers due to **symmetrical packing** in the crystal lattice (even though $\\mu_{\\text{para}} = 0$).
- **Density:** $RI > RBr > RCl$; $RCl$ is lighter than water, whereas $RBr, RI$, and polychloro derivatives ($CHCl_3, CCl_4$) are heavier than water.

---

## 4. Nucleophilic Substitution: $S_N1$ vs $S_N2$ & Ambident Nucleophiles
| Feature | $S_N2$ (Bimolecular) | $S_N1$ (Unimolecular) |
| :--- | :--- | :--- |
| **Kinetics** | $\\text{Rate} = k[RX][Nu^-]$ (Order 2) | $\\text{Rate} = k[RX]$ (Order 1) |
| **Mechanism** | Concerted 1-step (pentacoordinate TS) | 2-step via planar $sp^2$ **carbocation** |
| **Reactivity Order** | $CH_3X > 1^\\circ > 2^\\circ > 3^\\circ$ (steric) | $3^\\circ > 2^\\circ > 1^\\circ > CH_3X$ (stability) |
| **Allylic & Benzylic** | Fast | **Very fast** (resonance-stabilized $R^+$) |
| **Stereochemistry** | **100% Walden inversion** | **Racemisation** |
| **Favoured Solvent** | Polar aprotic (acetone, DMSO) | Polar protic ($H_2O, ROH, CH_3COOH$) |

- **Leaving Group Order (both $S_N1$ and $S_N2$):** $R-I > R-Br > R-Cl \\gg R-F$.
- **Ambident Nucleophiles:**
  - $KCN$ (ionic) $\\xrightarrow{\\text{C-attack}} R-CN$ (alkyl cyanide/nitrile).
  - $AgCN$ (covalent) $\\xrightarrow{\\text{N-attack}} R-NC$ (alkyl isocyanide/carbylamine).
  - $KNO_2$ (ionic) $\\xrightarrow{\\text{O-attack}} R-O-N=O$ (alkyl nitrite).
  - $AgNO_2$ (covalent) $\\xrightarrow{\\text{N-attack}} R-NO_2$ (nitroalkane).

---

## 5. Elimination, Organometallics & Haloarenes
- **Dehydrohalogenation ($\\beta$-Elimination):** $RCH_2CH_2X + \\text{alc. } KOH \\xrightarrow{\\Delta}$ Alkene. **Zaitsev (Saytzeff) rule:** more highly alkylated (substituted) alkene is the major product.
- **Grignard Reagent ($R-Mg-X$):** Prepared in **dry ether**; reacts vigorously with any proton donor ($H_2O, ROH, RNH_2, RC\\equiv CH$) to give alkane $R-H$ (strictly anhydrous conditions required).
- **Wurtz Reaction:** $2R-X + 2Na \\xrightarrow{\\text{dry ether}} R-R + 2NaX$ (best for symmetrical alkanes with even number of carbons).
- **Why Haloarenes Are Unreactive Towards $S_N$:**
  1. **Resonance:** $C-X$ acquires partial double-bond character ($C-Cl = 169\\text{ pm}$ in $C_6H_5Cl$ vs $177\\text{ pm}$ in $CH_3Cl$).
  2. **$sp^2$ Hybridisation:** $sp^2$ carbon is more electronegative, holding $C-X$ electron pair more tightly.
  3. **Instability of phenyl cation** (rules out $S_N1$).
  4. **Electronic repulsion** between nucleophile and electron-rich $\\pi$-cloud.
- **Dow's Process & $-NO_2$ Activation:** $C_6H_5Cl + NaOH \\xrightarrow{623\\text{ K},\\ 300\\text{ atm}} \\text{Phenol}$. Presence of $-NO_2$ at **$o$- and/or $p$-positions** dramatically increases reactivity (2,4,6-trinitrochlorobenzene hydrolyses in warm water alone); $-NO_2$ at ***m*-position** has virtually no resonance effect.
- **EAS of Haloarenes:** Halogen ($-X$) is **$o,p$-directing** (orientation controlled by $+M$ resonance) yet **ring-deactivating** (reactivity controlled by stronger $-I$ inductive withdrawal).
- **Wurtz–Fittig & Fittig:** $Ar-X + R-X + 2Na \\rightarrow Ar-R$ (Wurtz–Fittig); $2Ar-X + 2Na \\rightarrow$ Diphenyl (Fittig).

---

## 6. Stereochemistry & Polyhalogen Compounds
- **Enantiomers:** Non-superimposable mirror images with equal magnitude and opposite direction of optical rotation; **Racemic mixture ($dl$ or $\\pm$):** equimolar mixture, optically inactive by external compensation.
- **Chloroform ($CHCl_3$):** Slowly oxidised by air in light to toxic **phosgene** ($COCl_2$): $2CHCl_3 + O_2 \\xrightarrow{h\\nu} 2COCl_2 + 2HCl$; stored in closed **dark-coloured bottles completely filled** to exclude air.
- **Iodoform ($CHI_3$):** Antiseptic action is due to **liberation of free $I_2$**, not iodoform itself.
- **Freon-12 ($CCl_2F_2$):** Manufactured from $CCl_4$ by Swarts reaction; destroys stratospheric ozone.
- **DDT ($p,p'$-dichlorodiphenyltrichloroethane):** First chlorinated organic insecticide (1873, Paul Muller 1939); lipophilic, non-biodegradable, bioaccumulates in fatty tissues.`,
    trap_lines: [
      'Dipole moment order of methyl halides is CH3Cl > CH3F > CH3Br > CH3I (CH3Cl beats CH3F because C-F bond distance is much shorter).',
      'p-Dichlorobenzene has higher melting point than o- and m-isomers despite zero dipole moment, owing to close crystal lattice packing.',
      'Reaction of RX with KCN yields alkyl cyanide (R-CN), whereas covalent AgCN yields alkyl isocyanide (R-NC); similarly KNO2 gives R-ONO while AgNO2 gives R-NO2.',
      'Allylic and benzylic halides show unusually high reactivity in BOTH SN1 (stabilized carbocation) and SN2 (transition state overlap) pathways.',
      'Grignard reagents must be prepared in strictly anhydrous ether because even traces of moisture convert R-Mg-X quantitatively into alkane R-H.',
      'Halogens on a benzene ring are ring-deactivating (-I > +M) yet ortho/para-directing (+M stabilizes o/p carbocation intermediates).',
      'An -NO2 group activates chlorobenzene towards nucleophilic substitution ONLY at ortho and para positions, not at the meta position.',
      'Vinyl chloride and chlorobenzene are inert to aq. KOH/AgNO3 because sp2 hybridization and resonance give partial double-bond character to C-Cl.',
      'Chloroform is stored in dark, completely filled bottles to prevent light-induced air oxidation into poisonous phosgene gas (COCl2).',
      'The antiseptic property of iodoform (CHI3) is due to liberation of free iodine (I2) rather than the iodoform molecule itself.',
    ],
    revision_capsule: [
      'Darzen process (ROH + SOCl2) gives purest R-Cl because SO2 and HCl escape as gases.',
      'Finkelstein (NaI / dry acetone) prepares R-I; Swarts (AgF or SbF3) prepares R-F.',
      'SN2 = 1-step inversion (CH3X > 1° > 2° > 3°); SN1 = 2-step racemisation (3° > 2° > 1°).',
      'Zaitsev rule in alc. KOH dehydrohalogenation favours the more substituted alkene.',
      'Dow process needs 623 K/300 atm for chlorobenzene, but warm H2O suffices for 2,4,6-trinitrochlorobenzene.',
      'Chiral carbon + non-superimposable mirror image = enantiomers; equimolar mix = racemic (±).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220224',
    chapter_id: CH_ALCOHOLS,
    markdown_content: `## 1. Structure & Classification
- **Bond Angles & Lengths:**
  - Methanol ($CH_3OH$): $\\angle C-O-H = 108.9^\\circ$ (slightly $< 109.5^\\circ$ due to lone-pair–lone-pair repulsion on $sp^3$ oxygen); $C-O = 142\\text{ pm}$.
  - Phenol ($C_6H_5OH$): $\\angle C-O-H = 109^\\circ$; $C-O = 136\\text{ pm}$ (shorter due to $sp^2$ carbon & partial double-bond character via $+M$ resonance).
  - Methoxymethane ($CH_3OCH_3$): $\\angle C-O-C = 111.7^\\circ$ (larger than tetrahedral due to steric repulsion between the two bulky alkyl groups); $C-O = 141\\text{ pm}$.

---

## 2. Preparation of Alcohols & Phenols
### A. Alcohols
1. **Acid-Catalysed Hydration of Alkenes:** Markovnikov addition via carbocation intermediate (hydride/methyl shifts possible).
2. **Hydroboration–Oxidation (HBO):** $3RCH=CH_2 + \\frac{1}{2}(BH_3)_2 \\rightarrow (RCH_2CH_2)_3B \\xrightarrow{H_2O_2,\\ OH^-} 3RCH_2CH_2OH$. Overall **anti-Markovnikov *syn*-addition** of $H_2O$; **no carbocation rearrangement**.
3. **Reduction of Carbonyls & Acids:**
   - $NaBH_4$: reduces aldehydes $\\rightarrow 1^\\circ$ alcohol, ketones $\\rightarrow 2^\\circ$ alcohol; does **not** reduce esters or carboxylic acids.
   - $LiAlH_4$: strong reducing agent; reduces aldehydes, ketones, carboxylic acids ($RCOOH \\rightarrow RCH_2OH$), and esters. (Commercially, acids are first esterified then reduced by $H_2$/catalyst).
4. **Grignard Reagent ($R-Mg-X$) + Carbonyls (followed by $H_3O^+$):**
   - Formaldehyde ($HCHO$) $\\rightarrow$ **$1^\\circ$ alcohol**
   - Other aldehydes ($R'CHO$) $\\rightarrow$ **$2^\\circ$ alcohol**
   - Ketones ($R'_2C=O$) $\\rightarrow$ **$3^\\circ$ alcohol**

### B. Phenols
1. **Dow's Process:** $C_6H_5Cl + NaOH \\xrightarrow{623\\text{ K},\\ 300\\text{ atm}} C_6H_5ONa \\xrightarrow{H^+} C_6H_5OH$.
2. **Benzenesulphonic Acid:** Benzene $\\xrightarrow{\\text{oleum}} C_6H_5SO_3H \\xrightarrow{\\text{molten } NaOH,\\ H^+}$ Phenol.
3. **Diazonium Salt:** $C_6H_5N_2^+Cl^- + H_2O \\xrightarrow{283\\text{ K}} C_6H_5OH + N_2\\uparrow + HCl$.
4. **Cumene Process (Industrial):** Benzene + Propene $\\xrightarrow{H_3PO_4}$ Cumene (isopropylbenzene) $\\xrightarrow{O_2}$ Cumene hydroperoxide $\\xrightarrow{H^+/H_2O}$ **Phenol + Acetone** (valuable byproduct).

---

## 3. Physical Properties & Acidity
- **Boiling Point:** Alcohols & phenols > ethers, haloalkanes, hydrocarbons of comparable molar mass due to **intermolecular H-bonding**. Within isomeric alcohols: $1^\\circ > 2^\\circ > 3^\\circ$ (branching decreases surface area).
- **Acidity of Alcohols:** Polar $O-H$ bond; electron-releasing alkyl groups ($+I$) destabilize $RO^-$, giving order $CH_3OH > 1^\\circ > 2^\\circ > 3^\\circ$. **Water is a stronger acid than alcohols** (alkoxide ion $RO^-$ readily abstracts $H^+$ from $H_2O$ forming $OH^-$; exception: $CH_3OH$, $pK_a \\approx 15.5$, is slightly more acidic than water).
- **Acidity of Phenols ($pK_a \\approx 10$):** Much stronger acids than alcohols because phenoxide ion ($C_6H_5O^-$) is resonance-stabilized, while phenol has charge separation in its resonance contributors. Still weaker than $RCOOH$ and $H_2CO_3$ (phenol dissolves in $NaOH$ but **not** in $NaHCO_3$, whereas picric acid does).
  - *Substituent Effect:* EWG ($-NO_2$) increases acidity; EDG ($-CH_3, -OCH_3$) decreases it.
  - **Nitrophenol Acidity Order:** *$p$-Nitrophenol ($pK_a = 7.1$) > *$o$-Nitrophenol ($7.2$) > *$m$-Nitrophenol ($8.3$) > Phenol ($10.0$)* (*o*-nitrophenol shows intramolecular H-bonding holding $H^+$ slightly).
  - **Steam Distillation Separation:** *$o$-Nitrophenol* is **steam volatile** (intramolecular H-bonding), whereas *$p$-nitrophenol* is less volatile (intermolecular H-bonding causes molecular association).

---

## 4. Chemical Reactions of Alcohols & Phenols
### A. Alcohols
- **Lucas Test ($conc.\ HCl + \\text{anhy. } ZnCl_2$):** Based on carbocation rate ($3^\\circ > 2^\\circ > 1^\\circ$). $3^\\circ$ gives **immediate turbidity**; $2^\\circ$ gives turbidity in **~5 min**; $1^\\circ$ gives **no turbidity at room temperature**.
- **Dehydration ($H_2SO_4$ / Temperature Control):** Reactivity $3^\\circ > 2^\\circ > 1^\\circ$. Ethanol $+ conc.\\ H_2SO_4$ at **$443\\text{ K}$** gives **ethene**; at **$413\\text{ K}$** (excess ethanol) gives **diethyl ether** ($C_2H_5OC_2H_5$).
- **Oxidation:**
  - $PCC$ (pyridinium chlorochromate in $CH_2Cl_2$) or $CrO_3$: oxidises $1^\\circ$ alcohol cleanly to **aldehyde** without over-oxidation.
  - Acidified $KMnO_4$: oxidises $1^\\circ$ alcohol directly to **carboxylic acid**.
  - **Hot Copper ($Cu / 573\\text{ K}$):** $1^\\circ \\rightarrow$ Aldehyde (dehydrogenation); $2^\\circ \\rightarrow$ Ketone (dehydrogenation); **$3^\\circ \\rightarrow$ Alkene (dehydration, NOT oxidation!)**.
- **Esterification:** $RCOOH + R'OH \\rightleftharpoons RCOOR' + H_2O$ ($H^+$); reactivity of alcohols $CH_3OH > 1^\\circ > 2^\\circ > 3^\\circ$. **Salicylic acid + Acetic anhydride ($H^+$) $\\rightarrow$ Aspirin** (acetylsalicylic acid).

### B. Phenols
- **Bromination:** Phenol $+ Br_2/H_2O$ $\\rightarrow$ **2,4,6-tribromophenol** (white ppt, phenoxide ionization activates ring strongly). Phenol $+ Br_2$ in **$CS_2$ ($273\\text{ K}$)** $\\rightarrow$ *$p$-bromophenol* (major) + *$o$-bromophenol*.
- **Nitration:** Dilute $HNO_3 (298\\text{ K})$ $\\rightarrow$ *$o$- + $p$-nitrophenol*; Conc. $HNO_3$ $\\rightarrow$ **Picric acid** (2,4,6-trinitrophenol, poor yield due to oxidation; better synthesized via phenol-2,4-disulphonic acid).
- **Kolbe's Reaction:** Sodium phenoxide $+ CO_2 (400\\text{ K},\\ 4-7\\text{ atm}) \\xrightarrow{H^+}$ **Salicylic acid** (2-hydroxybenzoic acid).
- **Reimer–Tiemann Reaction:** Phenol $+ CHCl_3 + aq.\\ NaOH \\xrightarrow{340\\text{ K}} \\xrightarrow{H^+}$ **Salicylaldehyde** (2-hydroxybenzaldehyde; attacking electrophile is **dichlorocarbene** $:CCl_2$). With $CCl_4 + NaOH$, major product is salicylic acid.
- **Zinc Dust & Oxidation:** Phenol $+ Zn \\xrightarrow{\\Delta}$ Benzene $+ ZnO$; Phenol $+ Na_2Cr_2O_7 / H_2SO_4$ $\\rightarrow$ **Benzoquinone**.

---

## 5. Ethers ($R-O-R'$)
1. **Williamson Ether Synthesis ($S_N2$):** $R-ONa + R'-X \\rightarrow R-O-R' + NaX$.
   - **Rule:** $R'-X$ **must be primary ($1^\\circ$)** or methyl! If $R'-X$ is $3^\\circ$, alkoxide acts as a base giving **elimination (alkene)** instead of ether.
   - Example: To prepare *tert*-butyl methyl ether, react **$(CH_3)_3C-ONa + CH_3Br$** (NOT $CH_3ONa + (CH_3)_3C-Br$).
2. **Cleavage of Ethers with $HX$ ($HI > HBr > HCl$):**
   - Two $1^\\circ/2^\\circ$ groups: follows **$S_N2$** — $I^-$ attacks the **smaller (less hindered)** alkyl group, giving smaller $R-I$ + larger $R'-OH$.
   - One **$3^\\circ$** (e.g., $(CH_3)_3C-O-CH_3$) or **benzylic** group: follows **$S_N1$** via stable $3^\\circ$/benzylic carbocation — gives **$3^\\circ$-alkyl iodide** $(CH_3)_3C-I + CH_3OH$.
   - **Alkyl Aryl Ethers (Anisole $+ HI$):** Always yields **Phenol $+ CH_3I$** (never iodobenzene, as $C_{aryl}-O$ bond has partial double-bond character).
3. **EAS in Anisole:** $-OCH_3$ is $o,p$-directing and activating ($p$-isomer major in $Br_2/CH_3COOH$, Friedel–Crafts, and nitration).

> **Industrial Alcohols:** **Methanol (wood spirit)** is made by catalytic hydrogenation of $CO + 2H_2$ over $ZnO-Cr_2O_3$ ($573-673\\text{ K}, 200-300\\text{ atm}$). **Ethanol** is fermented from molasses via **invertase** (sucrose $\\rightarrow$ glucose + fructose) and **zymase** (glucose/fructose $\\rightarrow$ ethanol + $CO_2$), and denatured using **$CuSO_4$** and **pyridine**.`,
    trap_lines: [
      'Hydroboration-oxidation gives overall anti-Markovnikov syn-hydration of alkenes without any carbocation rearrangement.',
      'NaBH4 reduces aldehydes and ketones cleanly, but CANNOT reduce carboxylic acids or esters (LiAlH4 is required).',
      'Passing a 3° alcohol over hot copper at 573 K causes DEHYDRATION to an alkene, whereas 1° and 2° alcohols undergo dehydrogenation to aldehyde and ketone.',
      'Ethanol with conc. H2SO4 gives ethene at 443 K, but gives diethyl ether when heated at 413 K with excess ethanol.',
      'o-Nitrophenol is steam volatile due to intramolecular H-bonding, whereas p-nitrophenol shows higher boiling point and intermolecular H-bonding.',
      'Acidity order of nitrophenols is p-nitrophenol > o-nitrophenol > m-nitrophenol > phenol; phenol is insoluble in NaHCO3 (unlike picric acid or RCOOH).',
      'In Reimer-Tiemann reaction (phenol + CHCl3 + NaOH), the attacking neutral electrophile on the phenoxide ring is dichlorocarbene (:CCl2).',
      'To synthesize tert-butyl methyl ether via Williamson synthesis, you MUST use sodium tert-butoxide + methyl bromide; CH3ONa + t-BuBr yields isobutene exclusively.',
      'Cleavage of tert-butyl methyl ether with anhydrous HI follows SN1 and forms tert-butyl iodide + methanol (opposite to primary unsymmetrical ethers).',
      'Cleavage of anisole (C6H5OCH3) with HI always yields phenol and CH3I—never iodobenzene—because the O-aryl bond has partial double-bond character.',
    ],
    revision_capsule: [
      'Grignard + HCHO -> 1° alcohol; + RCHO -> 2° alcohol; + RCOR -> 3° alcohol.',
      'Cumene + O2 -> Cumene hydroperoxide -> Phenol + Acetone (commercial route).',
      'Lucas test (conc. HCl + anhy. ZnCl2): 3° immediate turbidity, 2° ~5 min, 1° no turbidity at RT.',
      'Phenol + Br2/H2O -> 2,4,6-tribromophenol; + Br2/CS2 -> monobromophenols; + CHCl3/NaOH -> Salicylaldehyde.',
      'Phenol + CO2/NaOH (Kolbe) -> Salicylic acid -> (+ acetic anhydride) Aspirin.',
      'PCC oxidises 1° alcohols selectively to aldehydes without over-oxidation to carboxylic acids.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220225',
    chapter_id: CH_ALDEHYDES,
    markdown_content: `## 1. Preparation of Aldehydes & Ketones
### A. Both Aldehydes & Ketones
- **Oxidation / Dehydrogenation ($Cu/573\\text{ K}$) / Ozonolysis ($O_3,\\ Zn-H_2O$).**
- **Hydration of Alkynes ($HgSO_4 / H_2SO_4,\\ 333\\text{ K}$):** Ethyne $\\rightarrow$ Ethanal ($CH_3CHO$); higher terminal/internal alkynes $\\rightarrow$ Ketones.

### B. Exclusively Aldehydes
1. **Rosenmund Reduction:** $RCOCl + H_2 \\xrightarrow{Pd-BaSO_4} RCHO + HCl$ ($BaSO_4$/S/quinoline poisons catalyst to stop at aldehyde).
2. **Stephen Reaction:** $RCN + SnCl_2 + HCl \\rightarrow RCH=NH \\xrightarrow{H_3O^+} RCHO$.
3. **DIBAL-H ($AlH(i-Bu)_2$):** Selectively reduces nitriles and esters at low temperature ($195\\text{ K}$) to aldehydes ($RCN \\xrightarrow{\\text{1. DIBAL-H, 2. }H_2O} RCHO$).
4. **Etard Reaction:** Toluene $+ CrO_2Cl_2$ (chromyl chloride in $CS_2$) $\\rightarrow$ Brown chromium complex $\\xrightarrow{H_3O^+}$ **Benzaldehyde**.
   - Alternatively: Toluene $+ CrO_3 + (CH_3CO)_2O \\rightarrow$ benzylidene diacetate $\\xrightarrow{H_3O^+}$ Benzaldehyde (prevents over-oxidation to benzoic acid).
5. **Side-Chain Chlorination:** Toluene $+ 2Cl_2/h\\nu \\rightarrow$ Benzal chloride $\\xrightarrow{H_2O,\\ 373\\text{ K}}$ Benzaldehyde.
6. **Gatterman–Koch Reaction:** Benzene $+ CO + HCl \\xrightarrow{\\text{anhy. } AlCl_3 / CuCl}$ Benzaldehyde.

### C. Exclusively Ketones
- **Acyl Chlorides + Dialkylcadmium:** $2RCOCl + R'_2Cd \\rightarrow 2RCOR' + CdCl_2$ ($R'_2Cd$ from $2R'MgX + CdCl_2$).
- **Nitriles + Grignard:** $RCN + R'MgX \\xrightarrow{\\text{ether}} \\text{imine salt} \\xrightarrow{H_3O^+} RCOR'$.
- **Friedel–Crafts Acylation:** $ArH + RCOCl \\xrightarrow{\\text{anhy. } AlCl_3} ArCOR$.

---

## 2. Nucleophilic Addition Reactions
- **Reactivity Order:** **Aldehydes > Ketones** (due to steric crowding of 2 alkyl groups AND $+I$ effect reducing carbonyl carbon electrophilicity in ketones):
  $$HCHO > CH_3CHO > RCHO > CH_3COCH_3 > ArCHO > ArCOCH_3$$
  *Benzaldehyde is less reactive than propanal because $+M$ resonance of benzene reduces electrophilicity of $-CHO$.*
- **Key Addition Reactions:**
  - $+ HCN$ (base-catalysed) $\\rightarrow$ Cyanohydrin.
  - $+ NaHSO_3$ $\\rightarrow$ Crystalline white bisulphite adduct (used for separation/purification; bulky ketones like acetophenone fail).
  - $+ NH_2-Z$ derivatives at **optimum $pH \\approx 3.5$** (excess acid protonates $NH_2-Z$ stopping attack; too high pH prevents acid-catalysed dehydration of carbinolamine):
    - $NH_2OH \\rightarrow$ Oxime; $NH_2NH_2 \\rightarrow$ Hydrazone; **2,4-DNP (Brady's reagent)** $\\rightarrow$ Yellow/orange/red crystalline ppt; **Semicarbazide** ($H_2N-NH-CO-NH_2$: only the free $-NH_2$ away from $C=O$ attacks!).
- **Reduction to Alkane ($>C=O \\rightarrow >CH_2$):**
  - **Clemmensen:** $Zn-Hg / conc.\\ HCl$ (acidic medium; avoid if acid-sensitive groups like $-OH$ are present).
  - **Wolff–Kishner:** $NH_2NH_2$ followed by $KOH$ in ethylene glycol at $453-473\\text{ K}$ (basic medium; avoid if base-sensitive ester/halide groups are present).

---

## 3. Distinguishing Tests & $\\alpha$-Hydrogen Chemistry
| Test | Reagent | Aldehydes (Aliphatic) | Benzaldehyde (Aromatic) | Methyl Ketones |
| :--- | :--- | :--- | :--- | :--- |
| **Tollens' Test** | Ammoniacal $AgNO_3$ | Silver mirror ($+$) | Silver mirror ($+$) | No reaction ($-$) |
| **Fehling's Test** | $CuSO_4$ + Rochelle salt | Red ppt $Cu_2O$ ($+$) | **No reaction ($-$)** | No reaction ($-$) |
| **Iodoform Test** | $I_2 + NaOH$ ($NaOI$) | Only $CH_3CHO$ ($+$) | No reaction ($-$) | Yellow ppt $CHI_3$ ($+$) |

- **Iodoform ($CHI_3$) Group Requirement:** Requires **$CH_3-C(=O)-$** or **$CH_3-CH(OH)-$** (given by ethanal, ethanol, propanone, pentan-2-one, acetophenone, propan-2-ol; **NOT** pentan-3-one, benzaldehyde, methanol, propan-1-ol).
- **Aldol Condensation (Dilute $NaOH$):** Requires at least **one $\\alpha$-hydrogen** $\\rightarrow$ $\\beta$-hydroxy aldehyde (aldol) or ketone (ketol) $\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-unsaturated carbonyl. Cross-aldol between two carbonyls both bearing $\\alpha$-H yields up to 4 products.
- **Cannizzaro Reaction (Conc. $NaOH, \\Delta$):** Shown by aldehydes lacking **any $\\alpha$-hydrogen** ($HCHO, C_6H_5CHO, (CH_3)_3C-CHO$) $\\rightarrow$ self oxidation–reduction (disproportionation) into alcohol + carboxylate salt. In cross-Cannizzaro with $HCHO$, $HCHO$ is selectively oxidised to formate ($HCOO^-$).
- **EAS in Benzaldehyde:** $-CHO$ is strongly deactivating and ***meta*-directing**.

---

## 4. Carboxylic Acids ($RCOOH$)
- **Preparation:**
  - Oxidation of $1^\\circ$ alcohols/aldehydes using $KMnO_4$ or Jones reagent ($CrO_3-H_2SO_4$).
  - **Alkylbenzenes + $KMnO_4/KOH, \\Delta$ then $H_3O^+$:** Entire side chain oxidised to **$-COOH$** irrespective of chain length, provided at least **one benzylic H** is present ($C_6H_5C(CH_3)_3$ does not oxidise!).
  - Nitriles/Amides ($H^+$ or $OH^-$ hydrolysis); Grignard reagent $+ CO_2$ (dry ice) $\\xrightarrow{H_3O^+} RCOOH$.
- **Physical Properties:** Exist as **cyclic dimers** via strong intermolecular H-bonding even in the vapour phase and aprotic solvents (higher boiling point than alcohols of comparable mass).
- **Acidity:** Stronger than phenols & alcohols because carboxylate ion ($RCOO^-$) has **two equivalent** resonance structures (unlike non-equivalent structures in phenoxide). Decompose $NaHCO_3$ with effervescence of $CO_2$.
  - **Acidity Order:** $CF_3COOH > CCl_3COOH > CHCl_2COOH > NO_2CH_2COOH > NCCH_2COOH > FCH_2COOH > ClCH_2COOH > BrCH_2COOH > HCOOH > C_6H_5COOH > CH_3COOH$.
  - *Note:* **Formic acid ($pK_a = 3.75$) > Benzoic acid ($4.19$) > Acetic acid ($4.76$)**; *ortho*-substituted benzoic acids are stronger than benzoic acid regardless of substituent nature (*ortho*-effect).
- **Key Reactions:**
  - **Soda-lime Decarboxylation:** $RCOONa + NaOH \\xrightarrow{CaO,\\ \\Delta} R-H + Na_2CO_3$ (1 carbon less).
  - **Kolbe Electrolysis:** $2RCOO^-Na^+ + 2H_2O \\xrightarrow{\\text{electrolysis}} R-R + 2CO_2\\uparrow$ (anode) $+ H_2\\uparrow + 2OH^-$ (cathode).
  - **Hell–Volhard–Zelinsky (HVZ) Reaction:** $RCH_2COOH \\xrightarrow{\\text{1. } X_2 / \\text{Red } P,\\ \\text{2. } H_2O} RCH(X)COOH$ ($X = Cl, Br$; requires **$\alpha$-hydrogen** — $HCOOH$ and $C_6H_5COOH$ do not undergo HVZ).
  - **Ring Substitution:** $-COOH$ is *meta*-directing and deactivating; **benzoic acid does NOT undergo Friedel–Crafts reaction** because $-COOH$ strongly deactivates the ring and coordinates with Lewis acid $AlCl_3$.`,
    trap_lines: [
      'Benzaldehyde gives a positive Tollens test (silver mirror) just like aliphatic aldehydes, but does NOT respond to Fehling solution.',
      'DIBAL-H reduces both nitriles and esters selectively to aldehydes at low temperature (without over-reduction to alcohols).',
      'In semicarbazide (H2N-NH-CO-NH2), only the -NH2 group farthest from the C=O reacts with aldehydes/ketones because the other -NH2 lone pair is resonance-delocalized into C=O.',
      'Hydrazone formation with NH2-Z requires optimum pH ~ 3.5; excess H+ protonates the nucleophile, while high pH prevents dehydration.',
      'Oxidation of ANY alkylbenzene (toluene, ethylbenzene, cumene) with KMnO4/KOH yields benzoic acid, EXCEPT tert-butylbenzene which has no benzylic hydrogen.',
      'Formic acid (pKa 3.75) is stronger than benzoic acid (pKa 4.19), which in turn is stronger than acetic acid (pKa 4.76).',
      'Formic acid gives positive Tollens and Fehling tests because its structure contains an aldehyde-like -CHO moiety.',
      'Cross-Cannizzaro reaction between formaldehyde and benzaldehyde always oxidises HCHO to formate (HCOO-) and reduces benzaldehyde to benzyl alcohol.',
      'Pentan-2-one gives a yellow precipitate of CHI3 in the iodoform test, whereas its isomer pentan-3-one gives a negative test.',
      'Benzoic acid does not undergo Friedel-Crafts alkylation or acylation because the -COOH group is strongly deactivating and bonds to AlCl3.',
    ],
    revision_capsule: [
      'Rosenmund (H2/Pd-BaSO4), Stephen (SnCl2/HCl), Etard (CrO2Cl2), Gatterman-Koch (CO+HCl/AlCl3) all make aldehydes.',
      'Nucleophilic addition order: HCHO > CH3CHO > RCHO > CH3COCH3 > ArCHO > ArCOCH3.',
      'Clemmensen (Zn-Hg/HCl) = acidic reduction; Wolff-Kishner (NH2NH2/KOH) = basic reduction.',
      'Aldol needs α-H (dil. NaOH); Cannizzaro needs NO α-H (conc. NaOH disproportionation).',
      'HVZ (X2 / Red P) introduces Cl/Br specifically at the α-carbon of carboxylic acids having α-H.',
      'Carboxylic acids form cyclic dimers even in vapour phase and liberate CO2 from NaHCO3.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220226',
    chapter_id: CH_AMINES,
    markdown_content: `## 1. Structure & Preparation of Amines
- **Structure:** Nitrogen is **$sp^3$ hybridised** and **pyramidal** ($\\angle C-N-C = 108^\\circ$ in $(CH_3)_3N$, slightly $< 109.5^\\circ$ due to lone-pair repulsion). Rapid pyramidal (umbrella) inversion prevents separation of enantiomers in simple chiral $3^\\circ$ amines.
- **Preparation Routes:**
  1. **Reduction of Nitro Compounds:** $R/Ar-NO_2 + H_2/Pd$ or $Sn/HCl$ or **$Fe/HCl$**. **$Fe$ scrap + $HCl$ is preferred industrially** because $FeCl_2$ formed hydrolyses to regenerate $HCl$, needing only catalytic $HCl$ initially.
  2. **Ammonolysis of $R-X$:** $R-X + NH_3 \\rightarrow 1^\\circ \\rightarrow 2^\\circ \\rightarrow 3^\\circ \\rightarrow R_4N^+X^-$ (gives mixture; reactivity $RI > RBr > RCl$; excess $NH_3$ gives $1^\\circ$ major).
  3. **Reduction of Nitriles & Amides:** $R-CN \\xrightarrow{LiAlH_4\\text{ or }H_2/Ni\\text{ or }Na(Hg)/EtOH} R-CH_2NH_2$ (**step-up**, +1 C); $RCONH_2 \\xrightarrow{LiAlH_4} RCH_2NH_2$.
  4. **Gabriel Phthalimide Synthesis:** Phthalimide $\\xrightarrow{KOH}$ Potassium phthalimide $\\xrightarrow{R-X} N\\text{-Alkylphthalimide} \\xrightarrow{aq.\\ NaOH} R-NH_2$ (**pure $1^\\circ$ aliphatic amine** free from $2^\\circ/3^\\circ$ impurities). **Cannot prepare arylamines (aniline)** because $Ar-X$ does not undergo $S_N2$ with phthalimide anion!
  5. **Hoffmann Bromamide Degradation:** $RCONH_2 + Br_2 + 4NaOH \\rightarrow R-NH_2 + Na_2CO_3 + 2NaBr + 2H_2O$. Migration of $R$ retains configuration; **step-down** reaction (amine has **1 carbon less** than parent amide).

---

## 2. Physical Properties & Basicity (High-Yield NEET Traps)
- **Boiling Point (Isomeric Amines):** **$1^\\circ > 2^\\circ > 3^\\circ$** (tertiary amines lack $N-H$ bonds, hence no intermolecular H-bonding). All amines have lower B.P. than alcohols/acids of comparable mass ($O$ more electronegative than $N$).
- **Basic Strength of Amines:**
  - **Gas Phase (Pure $+I$ Inductive Effect):** **$3^\\circ > 2^\\circ > 1^\\circ > NH_3$**.
  - **Aqueous Phase (Combined $+I$ + Solvation via H-bonding + Steric Hindrance):**
    - **Methylamines ($R = CH_3$):** **$(CH_3)_2NH > CH_3NH_2 > (CH_3)_3N > NH_3$** ($2^\\circ > 1^\\circ > 3^\\circ > NH_3$).
    - **Ethylamines ($R = C_2H_5$):** **$(C_2H_5)_2NH > (C_2H_5)_3N > C_2H_5NH_2 > NH_3$** ($2^\\circ > 3^\\circ > 1^\\circ > NH_3$).
  - **Aliphatic vs Aromatic Amines:** Arylamines (aniline, $pK_b = 9.38$) are much weaker bases than $NH_3$ ($pK_b = 4.75$) and aliphatic amines ($pK_b \\approx 3-4$) because N's lone pair is delocalized into the benzene ring and the anilinium ion has fewer resonance structures than aniline.
  - *pK_b trap:* Lower $pK_b$ (higher $K_b$) = stronger base. Benzylamine ($C_6H_5CH_2NH_2$, lone pair NOT conjugated) is much stronger than aniline!

---

## 3. Chemical Reactions & Identification Tests
1. **Carbylamine Reaction (Isocyanide Test):** **ONLY $1^\\circ$ amines** (both aliphatic & aromatic) react with $CHCl_3 + 3KOH\\text{ (alc.)},\\ \\Delta$ to form foul-smelling **isocyanides ($R-NC$)**. $2^\\circ$ and $3^\\circ$ amines do **not** react.
2. **Hinsberg Test (Benzenesulphonyl Chloride, $C_6H_5SO_2Cl$):**
   - **$1^\\circ$ Amine:** Gives $N$-alkylbenzenesulphonamide $\\rightarrow$ **soluble in alkali ($KOH$)** due to acidic $N-H$ proton.
   - **$2^\\circ$ Amine:** Gives $N,N$-dialkylbenzenesulphonamide $\\rightarrow$ **insoluble in alkali** (no $N-H$ hydrogen).
   - **$3^\\circ$ Amine:** **Does not react** with Hinsberg's reagent.
3. **Reaction with Nitrous Acid ($NaNO_2 + HCl$):**
   - Aliphatic $1^\\circ$ amine $\\rightarrow$ unstable $RN_2^+Cl^-$ $\\rightarrow$ quantitatively yields **alcohol + $N_2\\uparrow$** (plus minor alkenes/halides).
   - Aromatic $1^\\circ$ amine ($273-278\\text{ K}$) $\\rightarrow$ **arenediazonium chloride ($ArN_2^+Cl^-$)**.

---

## 4. Electrophilic Aromatic Substitution in Aniline
$-NH_2$ is strongly activating and $o,p$-directing, creating special NCERT exceptions:
- **Bromination:** Aniline $+ 3Br_2/H_2O \\rightarrow$ **2,4,6-tribromoaniline** (white ppt). For monobromination ($p$-bromoaniline), protect $-NH_2$ by acetylation ($CH_3COCl$ or $(CH_3CO)_2O$/pyridine) to acetanilide, brominate ($Br_2/CH_3COOH$), then hydrolyse.
- **Nitration ($conc.\\ HNO_3 + conc.\\ H_2SO_4,\\ 288\\text{ K}$):** Yields **51% *para*, 47% *meta*, and 2% *ortho*** nitroaniline!
  - *Why **47% meta**?* In strongly acidic medium, aniline protonates to the **anilinium ion ($-NH_3^+$)**, which is strongly ***meta*-directing**! Controlled nitration via acetanilide avoids tarry oxidation and gives $p$-nitroaniline cleanly.
- **Sulphonation:** Aniline $+ conc.\\ H_2SO_4 \\rightarrow$ anilinium hydrogensulphate $\\xrightarrow{453-473\\text{ K}}$ **Sulphanilic acid** ($p$-aminobenzenesulphonic acid), which exists predominantly as a **zwitterion**.
- **No Friedel–Crafts:** Aniline does **not** undergo Friedel–Crafts alkylation or acylation because $-NH_2$ forms a salt with Lewis acid $AlCl_3$ ($-NH_2^+AlCl_3^-$), making N positively charged and strongly deactivating the ring.

---

## 5. Arenediazonium Salts ($C_6H_5N_2^+X^-$)
- Stable in cold ($273-278\\text{ K}$) due to resonance; $N_2^+$ is an exceptional leaving group.
- **Reactions Involving Displacement of $N_2$:**
  - **Sandmeyer:** $CuCl/HCl \\rightarrow ArCl$; $CuBr/HBr \\rightarrow ArBr$; $CuCN/KCN \\rightarrow ArCN$.
  - **Gatterman:** $Cu\\text{ powder}/HX \\rightarrow ArX$ (slightly lower yield than Sandmeyer).
  - **Iodobenzene:** Warm with aq. **$KI$**.
  - **Balz–Schiemann:** $HBF_4$ $\\rightarrow ArN_2^+BF_4^- \\xrightarrow{\\Delta} ArF + BF_3 + N_2$.
  - **Reduction to Benzene:** Mild reducing agents **$H_3PO_2 + H_2O$** (hypophosphorous acid) or **$CH_3CH_2OH$** convert $ArN_2^+Cl^-$ directly to **benzene** ($C_6H_6$).
  - **Phenol:** Warm with $H_2O$ ($283\\text{ K}$).
- **Coupling Reactions (Retention of Diazo Group, EAS on Activated Rings):**
  - $C_6H_5N_2^+Cl^- + \\text{Phenol}$ (**mildly alkaline, $pH\\ 9-10$**) $\\rightarrow$ ***p*-Hydroxyazobenzene (orange dye)**.
  - $C_6H_5N_2^+Cl^- + \\text{Aniline}$ (**mildly acidic, $pH\\ 4-5$**) $\\rightarrow$ ***p*-Aminoazobenzene (yellow dye)**.`,
    trap_lines: [
      'Basicity in aqueous solution for methylamines is 2° > 1° > 3° > NH3, whereas for ethylamines it is 2° > 3° > 1° > NH3 (both differ from gas-phase order 3° > 2° > 1°).',
      'Gabriel phthalimide synthesis produces pure 1° aliphatic amines, but CANNOT prepare aromatic 1° amines (aniline) because aryl halides fail to undergo SN2.',
      'Hoffmann bromamide degradation (RCONH2 + Br2 + 4NaOH) yields a 1° amine with ONE carbon fewer than the starting amide.',
      'Direct nitration of aniline with conc. HNO3/H2SO4 yields an unexpected 47% meta-nitroaniline alongside 51% para due to protonation into the meta-directing anilinium ion (-NH3+).',
      'Aniline does NOT undergo Friedel-Crafts alkylation or acylation because it forms a salt with Lewis acid AlCl3, strongly deactivating the ring.',
      'Carbylamine test (CHCl3 + alc. KOH) is given exclusively by 1° amines (both aliphatic and aromatic); 2° and 3° amines do not respond.',
      'In the Hinsberg test (C6H5SO2Cl), 1° amine product dissolves in KOH, 2° amine product is insoluble in KOH, and 3° amine does not react.',
      'Benzylamine (C6H5CH2NH2) is far more basic than aniline because its nitrogen lone pair is NOT delocalized into the benzene ring.',
      'Arenediazonium chloride is reduced directly to benzene using hypophosphorous acid (H3PO2 + H2O) or ethanol.',
      'Diazo coupling occurs at pH 9-10 with phenol (orange dye, p-hydroxyazobenzene) and at pH 4-5 with aniline (yellow dye, p-aminoazobenzene).',
    ],
    revision_capsule: [
      'Aqueous basicity: Me2NH > MeNH2 > Me3N > NH3; Et2NH > Et3N > EtNH2 > NH3.',
      'Fe/HCl is preferred for industrial nitro reduction because FeCl2 hydrolyses to regenerate HCl.',
      'Gabriel phthalimide -> pure 1° aliphatic amine; Hoffmann bromamide -> step-down 1° amine (-1 C).',
      '1° amine + CHCl3/KOH -> foul-smelling isocyanide (R-NC); 2° & 3° fail Carbylamine.',
      'Sulphanilic acid (from aniline + H2SO4 at 453-473 K) exists as a zwitterion.',
      'H3PO2 + H2O reduces PhN2+Cl- cleanly to benzene; KI gives iodobenzene; HBF4/Δ gives fluorobenzene.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220227',
    chapter_id: CH_BIOMOLECULES,
    markdown_content: `## 1. Carbohydrates & Glucose Structure
- **Classification:**
  - **Monosaccharides:** (~20 known) cannot be hydrolysed further (glucose, fructose, galactose, ribose).
  - **Oligosaccharides (2–10 units):** Sucrose, maltose, lactose (disaccharides).
  - **Polysaccharides:** Starch, cellulose, glycogen.
  - **Reducing vs Non-reducing Sugars:** Sugars that reduce Fehling's solution and Tollens' reagent are **reducing sugars** (all monosaccharides + maltose + lactose). **Sucrose is a non-reducing sugar** because both anomeric carbons are bonded.
- **D-(+)-Glucose (Aldohexose, Dextrose) Evidences:**
  1. $+ HI,\\ \\Delta \\rightarrow$ **$n$-Hexane** (6 carbons linked in a straight chain).
  2. $+ NH_2OH$ / $HCN$ $\\rightarrow$ Oxime / Cyanohydrin (carbonyl group present).
  3. $+ Br_2$ water $\\rightarrow$ **Gluconic acid** (carbonyl is specifically an **aldehyde** $-CHO$).
  4. $+ (CH_3CO)_2O \\rightarrow$ **Glucose pentaacetate** (5 $-OH$ groups on different carbons).
  5. $+ HNO_3$ $\\rightarrow$ **Saccharic acid** (presence of a $1^\\circ$ alcoholic group along with $-CHO$).
- **Cyclic Hemiacetal Structure (Pyranose, 6-membered ring $C1-O-C5$):**
  - Explains why glucose fails **Schiff's test**, fails to form $NaHSO_3$ bisulphite adduct, and why **glucose pentaacetate does NOT react with $NH_2OH$** (absence of free $-CHO$ group!).
  - Exists as two **anomers** differing in $C1$ configuration: $\\alpha$-D-(+)-glucose ($[\\alpha] = +111^\\circ$) and $\\beta$-D-(+)-glucose ($[\\alpha] = +19.2^\\circ$), showing **mutarotation** to equilibrium value $+52.5^\\circ$.
- **Fructose:** Ketohexose, naturally **laevorotatory** (**D-(-)-fructose**), forms a 5-membered **furanose** ($C2-O-C5$) hemiketal ring. *(Note: D/L denotes spatial configuration relative to glyceraldehyde, NOT optical sign $+/-$!)*

---

## 2. Disaccharides & Polysaccharides
| Carbohydrate | Monomer Units | Linkage | Reducing? |
| :--- | :--- | :--- | :--- |
| **Sucrose** (cane sugar) | $\\alpha$-D-Glucose + $\\beta$-D-Fructose | $C1(\\alpha\\text{-Glc}) - C2(\\beta\\text{-Fru})$ | **No (Non-reducing)** |
| **Maltose** (malt sugar) | $\\alpha$-D-Glucose + $\\alpha$-D-Glucose | $C1 - C4$ ($\\alpha$) | **Yes** |
| **Lactose** (milk sugar) | $\\beta$-D-Galactose + $\\beta$-D-Glucose | $C1(\\text{Gal}) - C4(\\text{Glc})$ ($\\beta$) | **Yes** |
| **Starch — Amylose** (15–20%) | $\\alpha$-D-Glucose (unbranched, soluble) | $\\alpha(1 \\rightarrow 4)$ | No |
| **Starch — Amylopectin** (80–85%) | $\\alpha$-D-Glucose (branched, insoluble) | $\\alpha(1 \\rightarrow 4)$ & $\\alpha(1 \\rightarrow 6)$ | No |
| **Cellulose** (plant cell wall) | $\\beta$-D-Glucose (linear chains) | $\\beta(1 \\rightarrow 4)$ | No |
| **Glycogen** (animal starch) | $\\alpha$-D-Glucose (more branched than amylopectin) | $\\alpha(1 \\rightarrow 4)$ & $\\alpha(1 \\rightarrow 6)$ | No |

- **Invert Sugar:** Sucrose ($[\\alpha] = +66.5^\\circ$) upon hydrolysis gives equimolar D-(+)-glucose ($+52.5^\\circ$) and D-(-)-fructose ($-92.4^\\circ$). Since laevorotation of fructose exceeds dextrorotation of glucose, the mixture is laevorotatory — hence hydrolysis causes inversion of optical sign!

---

## 3. Amino Acids & Proteins
- **$\\alpha$-Amino Acids:** Naturally occurring amino acids belong to the **L-configuration**; all are optically active **except Glycine** (achiral). Exist as dipolar **zwitterions** ($H_3N^+-CHR-COO^-$) in aqueous solution.
- **10 Essential Amino Acids (not synthesized in body):** Valine, Leucine, Isoleucine, Arginine, Histidine, Lysine, Threonine, Methionine, Phenylalanine, Tryptophan (*non-essential*: Gly, Ala, Glu, Asp, Gln, Asn, Ser, Cys, Tyr, Pro).
- **Peptide Linkage ($-CO-NH-$):** Amide bond linking $\\alpha$-amino acids; **Insulin** is a 51-amino-acid polypeptide hormone.
- **Fibrous vs Globular Proteins:**
  - **Fibrous:** Linear polypeptide chains side-by-side held by H and disulphide bonds; **water-insoluble** (e.g., **keratin** in hair/wool/silk, **myosin** in muscles).
  - **Globular:** Folded into spherical shape; usually **water-soluble** (e.g., **insulin, albumins**).
- **Structure & Denaturation:**
  - **$1^\\circ$:** Amino acid sequence; **$2^\\circ$:** $\\alpha$-helix & $\\beta$-pleated sheet (H-bonding); **$3^\\circ$:** 3D folding (H-bonds, disulphide bridges, van der Waals, electrostatic); **$4^\\circ$:** Arrangement of subunits.
  - **Denaturation (heat or pH change):** Disrupts H-bonds and uncoils the protein, destroying **$2^\\circ$ and $3^\\circ$ structures** (loss of biological activity), whereas the **$1^\\circ$ structure remains intact** (e.g., coagulation of egg white on boiling, curdling of milk via lactic acid produced by bacteria).

---

## 4. Vitamins & Deficiency Diseases
- **Fat-Soluble Vitamins:** **A, D, E, K** — stored in **liver and adipose (fat-storing) tissues**.
- **Water-Soluble Vitamins:** **B-group and C** — **cannot be stored** in the body (readily excreted in urine) **EXCEPT Vitamin $B_{12}$**.
- **High-Yield NCERT Deficiency Table:**
  - **Vitamin A:** Xerophthalmia (hardening of cornea), night blindness.
  - **Vitamin $B_1$ (Thiamine):** Beri-beri (loss of appetite, retarded growth).
  - **Vitamin $B_2$ (Riboflavin):** Cheilosis (fissuring at corners of mouth & lips), digestive disorders, burning sensation of skin.
  - **Vitamin $B_6$ (Pyridoxine):** Convulsions.
  - **Vitamin $B_{12}$:** **Pernicious anaemia** (RBC deficient in haemoglobin; contains **Cobalt**).
  - **Vitamin C (Ascorbic acid):** **Scurvy** (bleeding gums).
  - **Vitamin D:** **Rickets** (children), **Osteomalacia** (adults).
  - **Vitamin E:** Increased fragility of RBCs and muscular weakness.
  - **Vitamin K:** **Increased blood clotting time**.

---

## 5. Nucleic Acids & Hormones
- **Nucleoside:** Pentose sugar + Nitrogenous base (linked at $C1'$).
- **Nucleotide:** Sugar + Base + Phosphate group (nucleotides join via **$3' \\rightarrow 5'$ phosphodiester linkage**).
- **DNA vs RNA:**
  - **DNA:** $\\beta$-D-2-deoxyribose; bases **A, G, C, T**; double-stranded $\\alpha$-helix ($A=T$ with 2 H-bonds, $G\\equiv C$ with 3 H-bonds).
  - **RNA:** $\\beta$-D-ribose; bases **A, G, C, U**; mostly single-stranded (mRNA, rRNA, tRNA — protein synthesis).
- **Hormones (Chemical Types):** Steroids (estrogen, androgen, progesterone, glucocorticoids); Polypeptides (insulin, endorphins); Amino acid derivatives (epinephrine, norepinephrine, thyroxine).`,
    trap_lines: [
      'Sucrose is a NON-REDUCING sugar because the glycosidic bond locks both C1 of α-D-glucose and C2 of β-D-fructose, whereas maltose and lactose ARE reducing sugars.',
      'Glucose pentaacetate does NOT react with hydroxylamine (NH2OH), proving the absence of a free -CHO group and confirming the cyclic hemiacetal structure.',
      'D and L prefixes (as in D-(-)-fructose) denote stereochemical configuration relative to glyceraldehyde, NOT the sign of optical rotation (+/-).',
      'Invert sugar arises from hydrolysis of dextrorotatory sucrose (+66.5°) into glucose (+52.5°) and fructose (-92.4°), yielding a net laevorotatory mixture.',
      'All naturally occurring α-amino acids are optically active and L-configured EXCEPT glycine, which is optically inactive.',
      'Amylose (15-20% of starch) is water-soluble and unbranched with α(1->4) links, whereas amylopectin (80-85%) is water-insoluble and branched with α(1->6) junctions.',
      'Cellulose is a linear polymer of β-D-glucose joined by β(1->4) glycosidic linkages, unlike starch and glycogen which use α-D-glucose.',
      'During protein denaturation (coagulation of egg white, curdling of milk), 2° and 3° structures are destroyed while the 1° amino acid sequence remains intact.',
      'Water-soluble vitamins (B-group and C) must be supplied regularly because they are NOT stored in our body—with the sole exception of Vitamin B12.',
      'Adenine pairs with Thymine via 2 hydrogen bonds (A=T), whereas Guanine pairs with Cytosine via 3 hydrogen bonds (G≡C); RNA uses Uracil instead of Thymine.',
    ],
    revision_capsule: [
      'Glucose + HI -> n-hexane; + Br2/H2O -> gluconic acid; + HNO3 -> saccharic acid; + Ac2O -> pentaacetate.',
      'α- and β-D-glucose are C1 anomers showing mutarotation (+111° and +19.2° -> +52.5°).',
      'Lactose = β-D-galactose + β-D-glucose (reducing); Maltose = two α-D-glucose (reducing).',
      'Fibrous proteins (keratin, myosin) = insoluble; Globular proteins (insulin, albumin) = soluble.',
      'Deficiencies: B1 Beri-beri, B2 Cheilosis, B6 Convulsions, B12 Pernicious anaemia, C Scurvy, D Rickets, K Clotting.',
      'Nucleotides link via 3\'-5\' phosphodiester bonds; DNA uses 2-deoxyribose + T, RNA uses ribose + U.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
];

export const CHEMISTRY_12_PART2_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330223',
    chapter_id: CH_HALOALKANES,
    title: 'Haloalkanes & Haloarenes: Prep, SN1/SN2 & Ambident Nucleophiles',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Haloalkanes and Haloarenes"] --> B["Synthesis Routes"]
  A --> C["Nucleophilic Substitution"]
  A --> D["Ambident Nucleophiles"]
  A --> E["Haloarene Unreactivity"]

  B --> B1["Alcohol + SOCl2 -> Pure R-Cl (Darzen)"]
  B --> B2["Finkelstein: NaI / acetone -> R-I"]
  B --> B3["Swarts: AgF or SbF3 -> R-F"]
  B --> B4["Sandmeyer: ArN2+ + Cu2X2 -> Ar-X"]

  C --> C1["SN2: 1-step Inversion (CH3 > 1° > 2° > 3°)"]
  C --> C2["SN1: 2-step Racemisation (3° > 2° > 1°)"]
  C --> C3["Benzylic & Allylic: Very fast in SN1 & SN2"]

  D --> D1["KCN -> R-CN vs AgCN -> R-NC"]
  D --> D2["KNO2 -> R-ONO vs AgNO2 -> R-NO2"]

  E --> E1["Resonance partial double bond + sp2 C"]
  E --> E2["o/p -NO2 stabilizes carbanion in Dow route"]
  E --> E3["Halogen is o/p directing (+M) & deactivating (-I)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330224',
    chapter_id: CH_ALCOHOLS,
    title: 'Alcohols, Phenols & Ethers: Reactions & Reagent Map',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Alcohols, Phenols and Ethers"] --> B["Alcohols"]
  A --> C["Phenols"]
  A --> D["Ethers"]

  B --> B1["HBO: Anti-Markovnikov syn-hydration"]
  B --> B2["Lucas Test: 3° immediate, 2° 5 min, 1° none"]
  B --> B3["Cu / 573 K: 1°->Ald, 2°->Ket, 3°->Alkene"]
  B --> B4["H2SO4: 443 K -> Alkene vs 413 K -> Ether"]

  C --> C1["Cumene + O2 -> Phenol + Acetone"]
  C --> C2["Kolbe (CO2/NaOH) -> Salicylic Acid -> Aspirin"]
  C --> C3["Reimer-Tiemann (:CCl2) -> Salicylaldehyde"]
  C --> C4["o-Nitrophenol steam volatile vs p-isomer"]

  D --> D1["Williamson SN2: MUST use 1°/Me halide"]
  D --> D2["+ HI (1°/2°): I- attacks smaller alkyl group"]
  D --> D3["+ HI (3° alkyl or aryl): 3°-I or Phenol + R-I"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330225',
    chapter_id: CH_ALDEHYDES,
    title: 'Carbonyls & Carboxylic Acids: Name Reactions & Tests',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Aldehydes, Ketones & Carboxylic Acids"] --> B["Aldehyde Syntheses"]
  A --> C["Tests & Reductions"]
  A --> D["α-H & Carboxylic Acids"]

  B --> B1["Rosenmund: RCOCl + H2/Pd-BaSO4"]
  B --> B2["Stephen: RCN + SnCl2/HCl | DIBAL-H at low T"]
  B --> B3["Etard: Toluene + CrO2Cl2 -> PhCHO"]

  C --> C1["Tollens (+): Aliphatic & Aromatic Aldehydes"]
  C --> C2["Fehling (+): Aliphatic ONLY (PhCHO fails)"]
  C --> C3["Iodoform (+): CH3CO- or CH3CH(OH)- groups"]
  C --> C4["Clemmensen (Zn-Hg/HCl) vs Wolff-Kishner (KOH)"]

  D --> D1["Aldol (dil. NaOH): Needs α-H"]
  D --> D2["Cannizzaro (conc. NaOH): No α-H (HCHO, PhCHO)"]
  D --> D3["Acid Strength: HCOOH > PhCOOH > CH3COOH"]
  D --> D4["HVZ (X2/Red P -> α-halo acid); PhCOOH fails FC"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330226',
    chapter_id: CH_AMINES,
    title: 'Amines & Diazonium Salts: Basicity, Tests & Aniline Traps',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Amines and Diazonium Salts"] --> B["Pure 1° Syntheses"]
  A --> C["Aqueous Basicity & Tests"]
  A --> D["Aniline & Diazonium"]

  B --> B1["Gabriel Phthalimide -> Aliphatic 1° ONLY"]
  B --> B2["Hoffmann Bromamide (Br2/NaOH) -> -1 Carbon"]

  C --> C1["Methyl in H2O: 2° > 1° > 3° > NH3"]
  C --> C2["Ethyl in H2O: 2° > 3° > 1° > NH3"]
  C --> C3["Carbylamine (CHCl3/KOH): 1° amines ONLY"]
  C --> C4["Hinsberg: 1° KOH-sol, 2° KOH-insol, 3° NR"]

  D --> D1["Nitration -> 47% meta via anilinium (-NH3+)"]
  D --> D2["No Friedel-Crafts (salt with AlCl3)"]
  D --> D3["ArN2+Cl- + H3PO2 -> Benzene | + KI -> ArI"]
  D --> D4["Coupling: Phenol pH 9-10 Orange; Aniline pH 4-5 Yellow"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330227',
    chapter_id: CH_BIOMOLECULES,
    title: 'Biomolecules: Carbohydrates, Proteins, Vitamins & Nucleic Acids',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Biomolecules"] --> B["Carbohydrates"]
  A --> C["Proteins & Amino Acids"]
  A --> D["Vitamins & Nucleic Acids"]

  B --> B1["Glucose: Pyranose anomers + mutarotation (+52.5°)"]
  B --> B2["Non-reducing: Sucrose | Reducing: Maltose, Lactose"]
  B --> B3["Starch: Amylose α(1->4) & Amylopectin α(1->6)"]
  B --> B4["Cellulose: Linear β-D-Glucose β(1->4)"]

  C --> C1["Glycine: Only optically inactive α-amino acid"]
  C --> C2["Denaturation: Breaks 2° & 3°, keeps 1° intact"]

  D --> D1["Fat-soluble: A, D, E, K | Water-soluble: B, C"]
  D --> D2["Vitamin B12: Stored water-soluble (Pernicious anaemia)"]
  D --> D3["DNA (Deoxyribose, A=T, G≡C) vs RNA (Ribose, U)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
];

export const CHEMISTRY_12_PART2_QUESTIONS: Question[] = [
  // ================= HALOALKANES & HALOARENES (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440271',
    chapter_id: CH_HALOALKANES,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which one of the following reactions is the best method for the preparation of alkyl chlorides from alcohols because the byproducts are escapable gases?',
    image_url: null,
    options: [
      'Reaction of alcohol with $PCl_5$',
      'Reaction of alcohol with $PCl_3$',
      'Reaction of alcohol with thionyl chloride ($SOCl_2$)',
      'Reaction of alcohol with $HCl$ in presence of anhydrous $ZnCl_2$',
    ],
    correct_index: 2,
    explanation:
      'In **Darzen\'s process**, $R-OH + SOCl_2 \\rightarrow R-Cl + SO_2\\uparrow + HCl\\uparrow$. Both byproducts ($SO_2$ and $HCl$) are gases that escape, leaving pure alkyl chloride behind.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440272',
    chapter_id: CH_HALOALKANES,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which compound among the following will undergo $S_N1$ reaction fastest with aqueous $KOH$?',
    image_url: null,
    options: [
      'Chlorobenzene ($C_6H_5Cl$)',
      'Vinyl chloride ($CH_2=CH-Cl$)',
      'Benzyl chloride ($C_6H_5CH_2Cl$)',
      '1-Chlorobutane ($CH_3CH_2CH_2CH_2Cl$)',
    ],
    correct_index: 2,
    explanation:
      'Benzyl chloride reacts fastest by $S_N1$ because heterolytic cleavage of $C-Cl$ produces a highly stable, resonance-stabilized benzyl carbocation ($C_6H_5CH_2^+$). Chlorobenzene and vinyl chloride have partial double-bond $C-Cl$ character.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440273',
    chapter_id: CH_HALOALKANES,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Statement I: Reaction of bromoethane with ethanolic $AgCN$ gives ethyl isocyanide as the major product.\nStatement II: $AgCN$ is predominantly covalent in nature and nitrogen is free to donate an electron pair.',
    image_url: null,
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correct_index: 0,
    explanation:
      'Cyanide is an ambident nucleophile. Covalent $AgCN$ keeps the carbon end bound to silver, so nucleophilic attack occurs through the nitrogen lone pair, yielding ethyl isocyanide ($CH_3CH_2NC$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440274',
    chapter_id: CH_HALOALKANES,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Elimination reaction of 2-bromopentane to form pent-2-ene as the major product with alcoholic $KOH$ is an example of:\n(a) $\\beta$-elimination reaction\n(b) Follows Zaitsev rule\n(c) Dehydrohalogenation reaction\n(d) Dehydration reaction',
    image_url: null,
    options: [
      '(a), (b) and (c)',
      '(a), (c) and (d)',
      '(b), (c) and (d)',
      '(a), (b) and (d)',
    ],
    correct_index: 0,
    explanation:
      '2-Bromopentane with alcoholic $KOH$ loses $H$ and $Br$ ($\\beta$-elimination / dehydrohalogenation), and **Zaitsev\'s rule** favours the more substituted internal alkene, pent-2-ene (81%). It is not a dehydration reaction.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440275',
    chapter_id: CH_HALOALKANES,
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Identify the compound that is formed when chloroform ($CHCl_3$) is exposed to air in the presence of sunlight:',
    image_url: null,
    options: [
      'Carbon tetrachloride ($CCl_4$)',
      'Phosgene ($COCl_2$)',
      'Dichloromethane ($CH_2Cl_2$)',
      'Formic acid ($HCOOH$)',
    ],
    correct_index: 1,
    explanation:
      '$2CHCl_3 + O_2 \\xrightarrow{h\\nu} 2COCl_2 + 2HCl$. Because phosgene ($COCl_2$) is highly poisonous, chloroform is stored in closed, dark-coloured bottles completely filled to exclude air.',
    difficulty: 'easy',
  },

  // ================= ALCOHOLS, PHENOLS & ETHERS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440276',
    chapter_id: CH_ALCOHOLS,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'In the Lucas test ($conc.\\ HCl + \\text{anhy. } ZnCl_2$), an alcohol reacts immediately to produce turbidity at room temperature. Which of the following alcohols was tested?',
    image_url: null,
    options: [
      'Propan-1-ol',
      'Propan-2-ol',
      '2-Methylpropan-2-ol',
      'Butan-1-ol',
    ],
    correct_index: 2,
    explanation:
      'Tertiary alcohols (like **2-methylpropan-2-ol**) form a stable $3^\\circ$ carbocation immediately with Lucas reagent, producing instant oily turbidity of the alkyl chloride ($2^\\circ$ takes ~5 min; $1^\\circ$ shows no turbidity at room temp).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440277',
    chapter_id: CH_ALCOHOLS,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'What happens when 2-methylpropan-2-ol vapours are passed over heated copper at $573\\text{ K}$?',
    image_url: null,
    options: [
      'It is dehydrogenated to propanone',
      'It is oxidised to 2-methylpropanal',
      'It undergoes dehydration to give 2-methylpropene',
      'It remains unchanged',
    ],
    correct_index: 2,
    explanation:
      'At $573\\text{ K}$ over hot copper, $1^\\circ$ and $2^\\circ$ alcohols undergo dehydrogenation to aldehydes and ketones respectively, whereas **$3^\\circ$ alcohols undergo dehydration** to form alkenes (2-methylpropene).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440278',
    chapter_id: CH_ALCOHOLS,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Reaction of *tert*-butyl methyl ether with one equivalent of anhydrous $HI$ produces:',
    image_url: null,
    options: [
      '$CH_3I + (CH_3)_3COH$',
      '$(CH_3)_3CI + CH_3OH$',
      '$(CH_3)_2C=CH_2 + CH_3OH$',
      '$CH_3I + (CH_3)_3CI$',
    ],
    correct_index: 1,
    explanation:
      'When one alkyl group of an ether is tertiary, cleavage with $HI$ follows the **$S_N1$** pathway controlled by the stability of the $(CH_3)_3C^+$ carbocation, yielding ***tert*-butyl iodide and methanol**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440279',
    chapter_id: CH_ALCOHOLS,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'In the Reimer–Tiemann reaction of phenol with chloroform in aqueous $NaOH$, the attacking electrophile is:',
    image_url: null,
    options: [
      'Trichloromethyl cation ($^+CCl_3$)',
      'Dichlorocarbene ($:CCl_2$)',
      'Formyl cation ($^+CHO$)',
      'Chloronium ion ($Cl^+$)',
    ],
    correct_index: 1,
    explanation:
      '$CHCl_3 + OH^- \\rightleftharpoons CCl_3^- + H_2O \\rightarrow :CCl_2 + Cl^-$. The neutral, electron-deficient **dichlorocarbene** ($:CCl_2$) attacks the *ortho*-position of the phenoxide ion to eventually form salicylaldehyde.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440280',
    chapter_id: CH_ALCOHOLS,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Anisole ($C_6H_5OCH_3$) on cleavage with concentrated $HI$ at $373\\text{ K}$ gives:',
    image_url: null,
    options: [
      'Iodobenzene and methanol',
      'Phenol and iodomethane',
      'Phenol and methanol',
      'Iodobenzene and iodomethane',
    ],
    correct_index: 1,
    explanation:
      'In alkyl aryl ethers, the $O-C_{\\text{aryl}}$ bond is stronger due to $sp^2$ carbon and partial double-bond character from resonance. Hence $I^-$ attacks the $CH_3$ group via $S_N2$, producing **phenol and $CH_3I$**.',
    difficulty: 'easy',
  },

  // ================= ALDEHYDES, KETONES & CARBOXYLIC ACIDS (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440281',
    chapter_id: CH_ALDEHYDES,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which of the following compounds will give a positive **Tollens\' test** but a negative **Fehling\'s test**?',
    image_url: null,
    options: [
      'Ethanal ($CH_3CHO$)',
      'Propanone ($CH_3COCH_3$)',
      'Benzaldehyde ($C_6H_5CHO$)',
      'Methanal ($HCHO$)',
    ],
    correct_index: 2,
    explanation:
      'Aromatic aldehydes such as **benzaldehyde** reduce Tollens\' reagent ($[Ag(NH_3)_2]^+$) to give a silver mirror, but they **do not react with Fehling\'s solution** (which responds only to aliphatic aldehydes).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440282',
    chapter_id: CH_ALDEHYDES,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Which reagent converts toluene directly into benzaldehyde via a brown chromium complex in the **Etard reaction**?',
    image_url: null,
    options: [
      '$KMnO_4 / KOH$, followed by $H_3O^+$',
      '$CrO_2Cl_2$ in $CS_2$, followed by hydrolysis',
      '$Cl_2 / h\\nu$, followed by $H_2O$ at $373\\text{ K}$',
      '$CO + HCl$ in presence of anhydrous $AlCl_3$',
    ],
    correct_index: 1,
    explanation:
      'In the **Etard reaction**, toluene reacts with chromyl chloride ($CrO_2Cl_2$) in $CS_2$ to form a brown chromium complex, which on hydrolysis yields benzaldehyde without over-oxidation to benzoic acid.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440283',
    chapter_id: CH_ALDEHYDES,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which of the following aldehydes undergoes the **Cannizzaro reaction** when heated with concentrated $NaOH$?',
    image_url: null,
    options: [
      'Acetaldehyde ($CH_3CHO$)',
      'Propanal ($CH_3CH_2CHO$)',
      '2,2-Dimethylpropanal ($(CH_3)_3C-CHO$)',
      '2-Methylpropanal ($(CH_3)_2CH-CHO$)',
    ],
    correct_index: 2,
    explanation:
      'The Cannizzaro reaction (disproportionation in conc. alkali) occurs only with aldehydes having **no $\\alpha$-hydrogen**. $(CH_3)_3C-CHO$ lacks $\\alpha$-H, whereas the others have $\\alpha$-H and undergo aldol reaction.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440284',
    chapter_id: CH_ALDEHYDES,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Which one of the following pairs of isomers can be distinguished by the **iodoform test** ($I_2 + NaOH$)?',
    image_url: null,
    options: [
      'Propan-2-ol and Ethanol',
      'Pentan-2-one and Pentan-3-one',
      'Acetaldehyde and Acetone',
      'Acetophenone and Butan-2-one',
    ],
    correct_index: 1,
    explanation:
      'Pentan-2-one ($CH_3COCH_2CH_2CH_3$) contains the $CH_3-C(=O)-$ group and gives a yellow precipitate of $CHI_3$ with $I_2/NaOH$, whereas pentan-3-one ($CH_3CH_2COCH_2CH_3$) does not.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440285',
    chapter_id: CH_ALDEHYDES,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Arrange the following carboxylic acids in increasing order of their acid strength:\nI. Acetic acid\nII. Benzoic acid\nIII. Formic acid\nIV. Chloroacetic acid',
    image_url: null,
    options: [
      '$\\text{I} < \\text{II} < \\text{III} < \\text{IV}$',
      '$\\text{II} < \\text{I} < \\text{III} < \\text{IV}$',
      '$\\text{I} < \\text{III} < \\text{II} < \\text{IV}$',
      '$\\text{I} < \\text{II} < \\text{IV} < \\text{III}$',
    ],
    correct_index: 0,
    explanation:
      'Comparing NCERT $pK_a$ values: Acetic acid ($4.76$) $<$ Benzoic acid ($4.19$) $<$ Formic acid ($3.75$) $<$ Chloroacetic acid ($2.86$). Hence increasing acid strength is $\\text{I} < \\text{II} < \\text{III} < \\text{IV}$.',
    difficulty: 'hard',
  },

  // ================= AMINES (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440286',
    chapter_id: CH_AMINES,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'The correct decreasing order of basic strength of methyl-substituted amines in **aqueous solution** is:',
    image_url: null,
    options: [
      '$(CH_3)_3N > (CH_3)_2NH > CH_3NH_2 > NH_3$',
      '$(CH_3)_2NH > CH_3NH_2 > (CH_3)_3N > NH_3$',
      '$(CH_3)_2NH > (CH_3)_3N > CH_3NH_2 > NH_3$',
      '$CH_3NH_2 > (CH_3)_2NH > (CH_3)_3N > NH_3$',
    ],
    correct_index: 1,
    explanation:
      'In aqueous solution, basicity depends on $+I$ effect, H-bonding solvation of the conjugate ammonium ion, and steric hindrance. For methylamines, the net order is **$(CH_3)_2NH > CH_3NH_2 > (CH_3)_3N > NH_3$** ($2^\\circ > 1^\\circ > 3^\\circ > NH_3$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440287',
    chapter_id: CH_AMINES,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Why does direct nitration of aniline with concentrated $HNO_3$ and $H_2SO_4$ at $288\\text{ K}$ produce a substantial (47%) amount of *meta*-nitroaniline?',
    image_url: null,
    options: [
      'The $-NH_2$ group is inherently *meta*-directing in all solvents',
      'Nitric acid oxidises aniline first into nitrobenzene',
      'In strongly acidic medium, aniline is protonated to the *meta*-directing anilinium ion ($-NH_3^+$)',
      '*meta*-Nitroaniline is thermodynamically more stable than the *para*-isomer',
    ],
    correct_index: 2,
    explanation:
      'In strongly acidic nitrating mixture, a large fraction of aniline gets protonated to the anilinium ion ($C_6H_5NH_3^+$), where $-NH_3^+$ is strongly electron-withdrawing and ***meta*-directing**, yielding 47% *meta*-nitroaniline.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440288',
    chapter_id: CH_AMINES,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'Which of the following amines **cannot** be prepared by **Gabriel phthalimide synthesis**?',
    image_url: null,
    options: [
      'Propan-1-amine',
      'Ethanamine',
      'Benzylamine ($C_6H_5CH_2NH_2$)',
      'Aniline ($C_6H_5NH_2$)',
    ],
    correct_index: 3,
    explanation:
      '**Aniline** cannot be prepared by Gabriel phthalimide synthesis because aryl halides ($C_6H_5-X$) do not undergo nucleophilic substitution ($S_N2$) with the potassium salt of phthalimide. (Benzylamine works because $C_6H_5CH_2Cl$ reacts via $S_N2$.)',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440289',
    chapter_id: CH_AMINES,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'An organic compound reacts with benzenesulphonyl chloride (**Hinsberg\'s reagent**) to give a solid that is **insoluble in alkali ($KOH$)**. The amine is:',
    image_url: null,
    options: [
      'Primary aliphatic amine',
      'Primary aromatic amine',
      'Secondary amine',
      'Tertiary amine',
    ],
    correct_index: 2,
    explanation:
      'A **secondary amine ($R_2NH$)** reacts with $C_6H_5SO_2Cl$ to form $N,N$-dialkylbenzenesulphonamide ($C_6H_5SO_2NR_2$), which has no hydrogen attached to nitrogen, hence is **not acidic and insoluble in $KOH$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440290',
    chapter_id: CH_AMINES,
    subject: 'chemistry',
    pyq_year: 2019,
    question_text:
      'Which reagent reduces benzenediazonium chloride ($C_6H_5N_2^+Cl^-$) directly into benzene?',
    image_url: null,
    options: [
      'Aqueous $KI$',
      'Hypophosphorous acid ($H_3PO_2$) + $H_2O$',
      'Fluoroboric acid ($HBF_4$), followed by heating',
      '$Cu_2Cl_2 / HCl$',
    ],
    correct_index: 1,
    explanation:
      'Mild reducing agents such as **hypophosphorous acid ($H_3PO_2 + H_2O$)** or ethanol reduce arenediazonium salts to **arenes (benzene)**: $ArN_2^+Cl^- + H_3PO_2 + H_2O \\rightarrow ArH + N_2 + H_3PO_3 + HCl$.',
    difficulty: 'medium',
  },

  // ================= BIOMOLECULES (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440291',
    chapter_id: CH_BIOMOLECULES,
    subject: 'chemistry',
    pyq_year: 2024,
    question_text:
      'Which statement accurately explains why **sucrose is a non-reducing sugar**?',
    image_url: null,
    options: [
      'It is composed of two ketose units',
      'Both reducing groups ($C1$ of $\\alpha$-D-glucose and $C2$ of $\\beta$-D-fructose) are involved in the glycosidic bond',
      'It does not hydrolyse in dilute acid or invertase',
      'It is laevorotatory in aqueous solution',
    ],
    correct_index: 1,
    explanation:
      'In sucrose, the glycosidic linkage connects the anomeric $C1$ of $\\alpha$-D-glucose directly to the anomeric $C2$ of $\\beta$-D-fructose, leaving **no free hemiacetal/hemiketal group** to open into an aldehyde or ketone.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440292',
    chapter_id: CH_BIOMOLECULES,
    subject: 'chemistry',
    pyq_year: 2023,
    question_text:
      'Glucose pentaacetate does NOT react with hydroxylamine ($NH_2OH$). What does this observation prove?',
    image_url: null,
    options: [
      'Glucose contains a ketonic group instead of an aldehyde',
      'The six carbons in glucose form a branched chain',
      'Glucose exists in a cyclic hemiacetal form without a free $-CHO$ group',
      'Hydroxylamine cannot react in neutral aqueous medium',
    ],
    correct_index: 2,
    explanation:
      'The failure of glucose pentaacetate to react with $NH_2OH$ demonstrates the **absence of a free $-CHO$ group**, proving that glucose adopts a cyclic hemiacetal (pyranose) ring structure.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440293',
    chapter_id: CH_BIOMOLECULES,
    subject: 'chemistry',
    pyq_year: 2022,
    question_text:
      'During the **denaturation** of a globular protein (such as boiling an egg white):',
    image_url: null,
    options: [
      'Primary, secondary, and tertiary structures are all destroyed',
      'Only the primary structure is broken into free amino acids',
      'Secondary and tertiary structures are destroyed, but the primary structure remains intact',
      'Disulphide bonds are converted into peptide linkages',
    ],
    correct_index: 2,
    explanation:
      'Denaturation by heat or $pH$ change disrupts hydrogen bonds and unfolds the globule, destroying **$2^\\circ$ and $3^\\circ$ structures** and biological activity, while leaving the covalent **$1^\\circ$ amino acid sequence** intact.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440294',
    chapter_id: CH_BIOMOLECULES,
    subject: 'chemistry',
    pyq_year: 2021,
    question_text:
      'Match List I (Vitamin) with List II (Deficiency Disease):\n(a) Vitamin $B_1$ — (i) Scurvy\n(b) Vitamin $B_{12}$ — (ii) Beri-beri\n(c) Vitamin C — (iii) Rickets\n(d) Vitamin D — (iv) Pernicious anaemia',
    image_url: null,
    options: [
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)',
      '(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)',
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(i), (b)-(iv), (c)-(ii), (d)-(iii)',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT Biomolecules Table: Vitamin $B_1$ (Thiamine) deficiency causes **Beri-beri**; Vitamin $B_{12}$ causes **Pernicious anaemia** (and is the only water-soluble vitamin stored in our body); Vitamin C causes **Scurvy**; Vitamin D causes **Rickets**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440295',
    chapter_id: CH_BIOMOLECULES,
    subject: 'chemistry',
    pyq_year: 2020,
    question_text:
      'Which statement is **incorrect** regarding starch and cellulose?',
    image_url: null,
    options: [
      'Amylose is a water-soluble component of starch containing $\\alpha(1 \\rightarrow 4)$ glycosidic bonds',
      'Amylopectin constitutes 80–85% of starch and has branching via $\\alpha(1 \\rightarrow 6)$ linkages',
      'Cellulose is a linear polymer of $\\alpha$-D-glucose units linked by $\\alpha(1 \\rightarrow 4)$ bonds',
      'Glycogen is structurally similar to amylopectin but is more highly branched',
    ],
    correct_index: 2,
    explanation:
      'Cellulose is an unbranched, linear polymer of **$\\beta$-D-glucose** units joined exclusively by **$\\beta(1 \\rightarrow 4)$** glycosidic linkages (not $\\alpha$-D-glucose).',
    difficulty: 'medium',
  },
];
