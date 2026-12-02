import type { Mindmap, Question, Synopsis } from '../../types/database';

const BOT11_IDS = {
  biomolecules: '00000000-0000-4000-8003-000000110007',
  cellCycle: '00000000-0000-4000-8003-000000110008',
  photosynthesis: '00000000-0000-4000-8003-000000110009',
  respiration: '00000000-0000-4000-8003-000000110010',
  plantGrowth: '00000000-0000-4000-8003-000000110011',
} as const;

export const BOTANY_11_PART2_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220317',
    chapter_id: BOT11_IDS.biomolecules,
    markdown_content: `# Biomolecules

## 1. Chemical Analysis, Amino Acids, Lipids & Metabolites
- **Acid-soluble pool** ($18-800\\text{ Da}$, cytoplasm): Biomacromolecules are absent; **Acid-insoluble fraction** ($\\ge 10,000\\text{ Da}$): Proteins, Nucleic acids, Polysaccharides + **Lipids** (though $MW < 800\\text{ Da}$, vesicles don't dissolve in acid!).
- **Zwitterion:** Amino acid carries both $+NH_3$ and $-COO^-$ at isoelectric pH. **Aromatic AAs:** Tyrosine, Phenylalanine, Tryptophan. **Basic:** Lysine, Arginine; **Acidic:** Glutamic acid; **Neutral:** Valine.
- **Fatty Acids:** **Palmitic acid** ($16\\text{ C}$ incl. $-COOH$); **Arachidonic acid** ($20\\text{ C}$ incl. $-COOH$). **Lecithin** is a **phospholipid** in cell membranes.
- **Secondary Metabolites:** Pigments (*Carotenoids, Anthocyanins*), Alkaloids (*Morphine, Codeine*), Terpenoids (*Monoterpenes, Diterpenes*), Essential oils (*Lemon grass oil*), Toxins (*Abrin, Ricin*), Lectins (**Concanavalin A**), Drugs (*Vinblastin, Curcumin*), Polymeric (*Rubber, Gums, Cellulose*).

---

## 2. Proteins, Polysaccharides & Nucleic Acids
- **Protein Structures:** **Primary** (peptide bonds; N-terminal left, C-terminal right), **Secondary** ($\\alpha$-helix right-handed, $\\beta$-pleated sheet), **Tertiary** (3D hollow woollen ball — **essential for biological activity/enzymes**), **Quaternary** (Haemoglobin: $2\\alpha + 2\\beta$ subunits).
- **Most abundant protein in animal world:** **Collagen**; in **whole biosphere:** **RuBisCO**!
- **Polysaccharides:** **Starch** (helical, holds $I_2$ blue), **Cellulose** (unbranched $\\beta$-glucose, no complex helices so **no $I_2$ colour**), **Glycogen** (right end **reducing**, left end **non-reducing**), **Inulin** (polymer of **fructose**), **Chitin** (homopolymer of **N-acetyl glucosamine**).

---

## 3. Enzymes & Inhibition
- **Ribozymes:** Nucleic acids acting as enzymes (**not** all enzymes are proteins!).
- **Competitive Inhibition:** Inhibitor closely resembles **substrate** (e.g., **Malonate** inhibits **Succinate dehydrogenase**); **$K_m$ increases**, **$V_{\\max}$ remains unchanged**!
- **6 Enzyme Classes (EC):** **1. Oxidoreductases/Dehydrogenases, 2. Transferases, 3. Hydrolases, 4. Lyases** (remove groups leaving **double bonds** without hydrolysis), **5. Isomerases, 6. Ligases**.
- **Cofactors:** **Prosthetic group** (tightly bound organic — *Haem* in peroxidase/catalase), **Co-enzyme** (transient organic — *NAD, NADP* contain **niacin**), **Metal ions** (*$Zn^{2+}$* for **carboxypeptidase**).
`,
    trap_lines: [
      'Lipids have molecular weight under 800 Da yet appear in the ACID-INSOLUBLE macromolecular fraction because cell membrane vesicles do not dissolve in acid.',
      'Most abundant protein in the ANIMAL world is COLLAGEN, whereas the most abundant protein in the WHOLE BIOSPHERE is RuBisCO.',
      'Inulin is a polymer of FRUCTOSE (unlike starch, glycogen, and cellulose, which are polymers of glucose; note spelling Inulin, not Insulin!).',
      'Cellulose does NOT contain complex helices and therefore CANNOT hold I2 (iodine) molecules to give blue colour.',
      'Chitin is a HOMOPOLYMER of N-acetyl glucosamine (not a heteropolymer!).',
      'In a polysaccharide chain (e.g., glycogen), the RIGHT end is REDUCING and the LEFT end is NON-REDUCING.',
      'In Competitive Inhibition (e.g. Malonate vs Succinate dehydrogenase), Km INCREASES while Vmax stays UNCHANGED.',
      'Tertiary structure of protein is absolutely necessary for most biological activities (such as enzyme catalysis).',
      'Prosthetic groups are TIGHTLY bound to apoenzyme (e.g., Haem in peroxidase & catalase), whereas co-enzymes bind transiently during catalysis.',
      'Enzymes speed up reactions by LOWERING ACTIVATION ENERGY without changing the equilibrium or ΔG of the reaction.',
    ],
    revision_capsule: [
      'Collagen = Most abundant animal protein | RuBisCO = Most abundant biosphere protein.',
      'Palmitic acid = 16 C | Arachidonic acid = 20 C | Lecithin = Phospholipid.',
      'Inulin = Fructose polymer | Chitin = N-acetyl glucosamine homopolymer.',
      'GLUT-4 enables glucose transport into cells; Concanavalin A is a Lectin.',
      'Competitive inhibition: Km ↑, Vmax unchanged (Malonate inhibits SDH).',
      'Cofactors: Haem (prosthetic) | NAD/NADP (niacin coenzyme) | Zn2+ (carboxypeptidase).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220318',
    chapter_id: BOT11_IDS.cellCycle,
    markdown_content: `# Cell Cycle and Cell Division

## 1. Interphase & M-Phase (Mitosis)
- **Interphase ($>95\\%$ of duration):** **$G_1$** (metabolically active, grows) $\\to$ **$S$ (Synthesis)** (**DNA doubles** $2C \\to 4C$, **centriole duplicates in cytoplasm**, **chromosome number stays $2n$!**) $\\to$ **$G_2$** (proteins synthesized for mitosis).
- **$G_0$ (Quiescent Stage):** Cells remain **metabolically active** but do not proliferate unless called on (e.g., heart cells).
- **Mitosis (Equational Division):**
  - **Prophase:** Chromosomal material condenses; centrosomes move to poles; Golgi, ER, nucleolus, nuclear envelope disappear.
  - **Metaphase:** **Best stage to study chromosome morphology**; spindle fibres attach to **kinetochores**; chromosomes align at metaphase plate.
  - **Anaphase:** **Centromeres split**; sister chromatids separate and move to opposite poles.
  - **Telophase:** Chromosomes decondense at poles; nuclear envelope & nucleolus reform.
  - **Cytokinesis:** Animal = **furrow** (centripetal); Plant = **cell plate** (centrifugal $\\to$ middle lamella).

---

## 2. Meiosis I (Reductional) & Prophase I Substages

| Prophase I Substage | Key Cytological Event |
|---|---|
| **Leptotene** | Compaction/condensation of chromosomes becomes visible |
| **Zygotene** | Homologous chromosomes pair (**Synapsis**) forming **Synaptonemal complex** (**Bivalent / Tetrad**) |
| **Pachytene** | **Crossing over** between **non-sister chromatids** of homologous chromosomes via **Recombinase** (recombination nodules) |
| **Diplotene** | Dissolution of synaptonemal complex; **X-shaped Chiasmata** visible (can last months/years in vertebrate oocytes) |
| **Diakinesis** | **Terminalisation of chiasmata**; nucleolus & nuclear envelope break down |

- **Anaphase I:** **Homologous chromosomes separate**, while sister chromatids remain associated at their **centromeres** (centromeres do **NOT** split in Anaphase I!).
- **Interkinesis:** Short gap between Meiosis I & II — **NO DNA replication**!
- **Meiosis II:** Similar to mitosis; **centromeres split** in **Anaphase II**.
`,
    trap_lines: [
      'During S-phase, DNA content doubles (2C -> 4C) and centriole duplicates in cytoplasm, but CHROMOSOME NUMBER (2n) DOES NOT CHANGE!',
      'In Anaphase I of Meiosis, centromeres DO NOT split—entire homologous chromosomes separate (sister chromatids stay together).',
      'Centromeres split ONLY during Mitotic Anaphase and Meiotic Anaphase II.',
      'Cells in G0 (quiescent stage) are NOT dead or inactive—they remain METABOLICALLY ACTIVE.',
      'Recombinase-mediated crossing over happens in PACHYTENE, synapsis/bivalent formation in ZYGOTENE, chiasmata visibility in DIPLOTENE, and terminalisation in DIAKINESIS.',
      'Bivalent/tetrad is formed in Zygotene, though the four chromatids become clearly distinct as tetrads during Pachytene.',
      'During Interkinesis (between Meiosis I and Meiosis II), there is NO replication of DNA.',
      'Failure of cytokinesis after telophase/karyokinesis leads to a multinucleate condition called SYNCYTIUM (e.g., liquid endosperm in coconut).',
      'Best stage to study MORPHOLOGY of chromosomes is METAPHASE; best stage to study SHAPE of chromosomes is ANAPHASE.',
      'In plants, mitosis occurs in BOTH haploid and diploid cells (whereas in animals, mitotic division is generally restricted to diploid somatic cells except male honey bees).',
    ],
    revision_capsule: [
      'S-phase: DNA 2C -> 4C | Chromosome number 2n unchanged | Centriole duplicates.',
      'Prophase I (L-Z-P-D-D): Leptotene (condense) -> Zygotene (synapsis) -> Pachytene (crossing over) -> Diplotene (chiasmata) -> Diakinesis (terminalisation).',
      'Anaphase I = Homologs separate (centromeres intact); Anaphase II = Centromeres split.',
      'Plant cytokinesis = Cell plate (centrifugal) | Animal = Cleavage furrow (centripetal).',
      'Interkinesis = No DNA replication.',
      'Metaphase = Best for chromosome morphology & count.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220319',
    chapter_id: BOT11_IDS.photosynthesis,
    markdown_content: `# Photosynthesis in Higher Plants

## 1. Historical Experiments & Pigments
- **Priestley (1770):** Bell jar + mint plant restores air; **Ingenhouz:** Sunlight & green parts needed ($O_2$ bubbles); **Sachs:** Glucose/starch in chlorophyll; **Engelmann:** *Cladophora* + aerobic bacteria $\\to$ **action spectrum** peaks in **blue & red**; **van Niel:** $O_2$ comes from **$H_2O$** (not $CO_2$).
- **Pigments:** **Chl $a$** (bright/blue-green, chief pigment), **Chl $b$** (yellow-green), **Xanthophylls** (yellow), **Carotenoids** (yellow to yellow-orange; shield Chl $a$ from photo-oxidation).

---

## 2. Light Reaction & Chemiosmotic Hypothesis
- **PS II ($P_{680}$)** + **PS I ($P_{700}$)**: Non-cyclic photophosphorylation (Z-scheme) produces **ATP + $NADPH + H^+$ + $O_2$** (water splitting complex on **inner/lumen side** of thylakoid membrane).
- **Cyclic Photophosphorylation:** Occurs in **stroma lamellae** (lacks PS II and NADP reductase) $\\to$ **ATP ONLY** (no NADPH, no $O_2$).
- **Chemiosmosis (Peter Mitchell):** Proton gradient across thylakoid membrane builds **high $H^+$ inside thylakoid lumen** via (1) water splitting in lumen, (2) PQ pumping $H^+$ from stroma to lumen, (3) NADP reductase consuming stroma $H^+$. Protons flow back to stroma through **$CF_0-CF_1$ ATP synthase**.

---

## 3. $C_3$ (Calvin) Cycle vs. $C_4$ (Hatch–Slack) Pathway

| Feature | $C_3$ Plants (Wheat, Rice, Tomato) | $C_4$ Plants (Maize, Sorghum, Sugarcane) |
|---|---|---|
| **Primary $CO_2$ Acceptor** | **RuBP** ($5\\text{ C}$) in mesophyll | **PEP** ($3\\text{ C}$) in mesophyll (via **PEPcase**) |
| **First Stable Product** | **3-PGA** ($3\\text{ C}$) | **OAA** ($4\\text{ C}$) $\\to$ Malic/Aspartic acid |
| **RuBisCO Location** | Mesophyll cells | **Bundle sheath cells** (**Kranz anatomy**, no grana) |
| **Photorespiration ($C_2$)** | Present (wasteful; **no ATP/sugar**, releases $CO_2$) | **Absent** (high $CO_2$ pumped into bundle sheath) |
| **Energy per $1\\,CO_2$ fixed** | **$3\\text{ ATP} + 2\\text{ NADPH}$** ($18\\text{ ATP} + 12\\text{ NADPH}$ per glucose) | **$5\\text{ ATP} + 2\\text{ NADPH}$** ($30\\text{ ATP} + 12\\text{ NADPH}$ per glucose) |

- **Blackman's Law of Limiting Factors (1905):** Rate is determined by the factor nearest its minimal value. **$CO_2$** is the major limiting factor under natural field conditions ($C_3$ saturates $>450\\,\\mu\\text{L L}^{-1}$; $C_4$ saturates around $360\\,\\mu\\text{L L}^{-1}$).
`,
    trap_lines: [
      'Stroma lamellae membranes LACK both PS II and NADP reductase enzyme—hence ONLY cyclic photophosphorylation occurs there (yielding ATP only, NO NADPH or O2).',
      'Water-splitting complex (OEC) is located on the INNER (LUMEN) side of the thylakoid membrane.',
      'In chloroplasts, protons accumulate in the THYLAKOID LUMEN (whereas in mitochondria, protons accumulate in the INTERMEMBRANE SPACE).',
      'Bundle sheath cells in C4 plants have thick walls impervious to gaseous exchange, NO intercellular spaces, and large chloroplasts WITHOUT grana (or agranal).',
      'RuBisCO is ABSENT in mesophyll cells of C4 plants (it is exclusively in bundle sheath cells); PEPcase is in MESOPHYLL cells and lacks oxygenase activity.',
      'Photorespiration (C2 cycle) involves THREE organelles in sequence: Chloroplast -> Peroxisome -> Mitochondria, and synthesizes NEITHER ATP NOR NADPH.',
      'C4 plants require 30 ATP + 12 NADPH per glucose (5 ATP per CO2), compared to 18 ATP + 12 NADPH in C3 plants (3 ATP per CO2).',
      'Light saturation occurs at just 10% of full sunlight—hence light is rarely a limiting factor except for shade plants.',
      'In C3 plants, CO2 is a major limiting factor; C3 plants respond to higher CO2 (greenhouse tomatoes & bell peppers) while C4 plants already saturate at ~360 µL/L.',
      'van Niel proved with purple & green sulfur bacteria (H2S donor -> S released) that O2 evolved by green plants comes from H2O, NOT CO2.',
    ],
    revision_capsule: [
      'Z-scheme (PS II -> PQ -> Cyt b6f -> PC -> PS I -> Fd -> NADP+): ATP + NADPH + O2.',
      'Cyclic (PS I in stroma lamellae): ATP ONLY.',
      'Calvin cycle (6 turns = 1 Glucose): 18 ATP + 12 NADPH | C4: 30 ATP + 12 NADPH.',
      'C3 first product = 3-PGA (RuBP acceptor) | C4 first product = OAA (PEP acceptor).',
      'Kranz anatomy = Bundle sheath (RuBisCO) + Mesophyll (PEPcase) -> Zero photorespiration.',
      'Photorespiration path: Chloroplast -> Peroxisome -> Mitochondria.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220320',
    chapter_id: BOT11_IDS.respiration,
    markdown_content: `# Respiration in Plants

## 1. Glycolysis (EMP Pathway — Cytoplasm)
- **Universal pathway** (occurs in cytoplasm of ALL living organisms, oxygen not required).
- Glucose ($6\\text{ C}$) $\\to$ **2 Pyruvic acid ($3\\text{ C}$)**: consumes $2\\text{ ATP}$ (Hexokinase & PFK steps), generates $4\\text{ ATP}$ + $2\\,NADH + H^+$.
- **Net Glycolysis Gain:** **$2\\text{ ATP}$ (substrate-level)** + **$2\\,NADH + H^+$**.

---

## 2. Fermentation vs. Link Reaction & Krebs (TCA) Cycle
- **Fermentation:** Incomplete oxidation; **Net only $2\\text{ ATP}$** per glucose ($NADH$ oxidized back to $NAD^+$). Yeast (**alcoholic** $\\to$ ethanol + $CO_2$, dies above **$13\\%$ alcohol**); Muscle/LAB (**lactic acid**, **no $CO_2$**).
- **Link Reaction (Mitochondrial Matrix):** $2\\text{ Pyruvate} + 2\\,CoA + 2\\,NAD^+ \\xrightarrow{\\text{Pyruvate dehydrogenase, }Mg^{2+}} 2\\text{ Acetyl-CoA} + 2\\,NADH + 2\\,CO_2$.
- **Krebs Cycle (Matrix — per 1 Glucose = 2 turns):** Yields **$6\\,NADH + H^+$**, **$2\\,FADH_2$**, **$2\\text{ GTP/ATP}$** (at Succinyl-CoA $\\to$ Succinic acid), and **$4\\,CO_2$**.

---

## 3. Electron Transport System (ETS) & Updated ATP Synthase ($4H^+$)

| ETS Complex | Name & Role |
|---|---|
| **Complex I** | **NADH dehydrogenase** (oxidizes $NADH$ from matrix) |
| **Complex II** | **Succinate dehydrogenase** (embedded in inner membrane; oxidizes $FADH_2$) |
| **Complex III** | **Cytochrome $bc_1$** complex (receives $e^-$ from **Ubiquinone**) |
| **Complex IV** | **Cytochrome $c$ oxidase** (contains Cyt $a, a_3$ & **2 Cu centres**; reduces $O_2 \\to H_2O$) |
| **Complex V (Updated NCERT)** | **ATP synthase ($F_0-F_1$):** For each ATP produced, **$4H^+$ passes through $F_0$** from intermembrane space to matrix down electrochemical gradient! |

- **Updated Net ATP Balance:** Total **$38\\text{ ATP}$** (theoretical NCERT aerobic accounting: $1\\,NADH = 3\\text{ ATP}$, $1\\,FADH_2 = 2\\text{ ATP}$), with **$4H^+$ per ATP** through $F_0$!
- **Amphibolic Pathway:** Both catabolic & anabolic (Acetyl-CoA, $\\alpha$-ketoglutarate, OAA are intermediates for fatty acids & amino acids).
- **Respiratory Quotient ($RQ = \\dfrac{CO_2\\text{ evolved}}{O_2\\text{ consumed}}$):** Carbohydrates = **$1.0$**; Fats (*Tripalmitin*) = **$0.7$**; Proteins = **$0.9$**; Organic acids = **$> 1$**.
`,
    trap_lines: [
      'UPDATED NCERT: For each ATP produced in mitochondrial Complex V (ATP synthase), 4H+ passes through F0 from the intermembrane space to the matrix (updated from 2H+ in older NCERT!).',
      'Succinate dehydrogenase (Complex II) is the ONLY Krebs cycle enzyme located in the INNER MITOCHONDRIAL MEMBRANE (all other TCA enzymes are in the matrix).',
      'Cytochrome c is a small MOBILE protein attached to the OUTER surface of the inner mitochondrial membrane (transfers e- between Complex III and Complex IV).',
      'Oxygen acts ONLY as the FINAL hydrogen/electron acceptor at Complex IV (driving the whole ETS).',
      'Yeast poison themselves to death when alcohol concentration reaches about 13% during fermentation.',
      'Lactic acid fermentation does NOT evolve any CO2 (unlike alcoholic fermentation, which evolves CO2).',
      'Net ATP yield in fermentation (both alcoholic and lactic acid) is ONLY 2 ATP per glucose molecule.',
      'Complex IV (Cytochrome c oxidase) contains Cytochromes a, a3 and TWO COPPER (Cu) centres.',
      'RQ of Tripalmitin (fat) = 102 CO2 / 145 O2 = 0.7; RQ of Carbohydrates = 1.0; RQ of Proteins = 0.9.',
      'Respiratory pathway is AMPHIBOLIC (both catabolic AND anabolic), NOT purely catabolic.',
    ],
    revision_capsule: [
      'Glycolysis (Cytoplasm, universal): Net 2 ATP + 2 NADH.',
      'Link Reaction + Krebs (2 turns/glucose): 8 NADH + 2 FADH2 + 2 GTP + 6 CO2.',
      'ETS: Complex I (NADH) | II (SDH) | III (Cyt bc1) | IV (Cyt a,a3 + 2Cu -> O2).',
      'Updated NCERT Complex V: 4H+ through F0 per 1 ATP synthesized.',
      'Fermentation = 2 ATP net; Yeast dies at 13% alcohol.',
      'RQ: Carb = 1.0 | Protein = 0.9 | Fat (Tripalmitin) = 0.7.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220321',
    chapter_id: BOT11_IDS.plantGrowth,
    markdown_content: `# Plant Growth and Development

## 1. Growth Curves, Differentiation & Plasticity
- **Arithmetic Growth:** $L_t = L_0 + r t$ (linear curve — root elongating at constant rate).
- **Geometric Growth:** $W_1 = W_0 e^{rt}$ (**Sigmoid / S-curve**: Lag $\\to$ Log/Exponential $\\to$ Stationary).
- **Differentiation $\\to$ Dedifferentiation** (*interfascicular cambium, cork cambium*) $\\to$ **Redifferentiation** (*secondary xylem/phloem, cork*).
- **Plasticity (Heterophylly):** Environmental (**Buttercup / *Ranunculus***) vs Developmental (**Cotton, Coriander, Larkspur**).

---

## 2. Plant Growth Regulators (5 PGRs — Updated 2026–2027 NCERT)

| PGR | Discovery & Scientist (Updated Years!) | Key Physiological Effects |
|---|---|---|
| **Auxin** (*IAA, IBA; synthetic: NAA, 2,4-D*) | **Charles & Francis Darwin** (canary grass); isolated by **F.W. Went** (oat coleoptile) | **Apical dominance**, **rooting** in stem cuttings, **parthenocarpy** in tomatoes, **2,4-D** kills **dicot weeds** (doesn't affect mature monocots), xylem differentiation |
| **Gibberellins** (*$GA_3$*) | **E. Kurosawa (1926)** (*Bakanae* foolish seedling in rice by *Gibberella fujikuroi*) | **Bolting** (internode elongation in rosette plants: beet, cabbage), **increases sugarcane yield** ($+20\\text{ tonnes/acre}$), delays senescence, speeds malting |
| **Cytokinins** (*Kinetin, Zeatin*) | **Skoog & Miller (1955 — Updated!)** crystallized **Kinetin** from **autoclaved herring sperm DNA** | Promotes **cytokinesis**, **overcomes apical dominance**, **nutrient mobilisation** (delays leaf senescence), adventitious shoot formation |
| **Ethylene** (*Gaseous*) | **H.H. Cousins (1910 — Updated!)** confirmed volatile substance from ripened oranges hastened **banana ripening** | **Triple response** (horizontal growth, axis swelling, apical hook), **fruit ripening & respiratory climactic**, **breaks seed/bud dormancy** (peanut, potato), **feminizing** in cucumber (*Ethephon*) |
| **Abscisic Acid (ABA)** | Stress hormone (Inhibitor-B, Abscission II, Dormin) | **Stomatal closure**, **antagonist to GAs**, induces **seed dormancy** & abscission |

- *(Note: Photoperiodism and Vernalisation sections were rationalized out of latest NCERT Class 11 Ch. 13).*
`,
    trap_lines: [
      'UPDATED NCERT YEARS: Miller et al. (1955) identified and crystallized Kinetin; H.H. Cousins (1910) confirmed release of a volatile substance (Ethylene) from ripened oranges.',
      'Kinetin (N6-furfurylamino purine) does NOT occur naturally in plants—it was isolated from autoclaved HERRING SPERM DNA (natural cytokinin is Zeatin from corn kernels).',
      '2,4-D (synthetic auxin) selectively kills DICOTYLEDONOUS weeds and does NOT affect mature MONOCOTYLEDONOUS plants (used for weed-free lawns).',
      'Auxin PROMOTES apical dominance, whereas Cytokinin HELPS OVERCOME apical dominance (promotes lateral shoot growth).',
      'Ethylene BREAKS seed and bud dormancy (initiates germination in peanut seeds and sprouting of potato tubers), whereas ABA INDUCES seed dormancy.',
      'Ethylene promotes FEMALENESS (female flowers) in cucumbers, thereby increasing yield.',
      'Spraying sugarcane with Gibberellins increases stem length and boosts sugar yield by as much as 20 TONNES PER ACRE.',
      'ABA acts as an ANTAGONIST to Gibberellic Acid (GAs) in most situations.',
      'Buttercup shows ENVIRONMENTAL heterophylly (aquatic vs terrestrial), whereas Cotton, Coriander, and Larkspur show DEVELOPMENTAL heterophylly (juvenile vs mature).',
      'In Geometric growth (W1 = W0 e^rt), r is the RELATIVE growth rate and also the measure of the ability of the plant to produce new plant material (efficiency index).',
    ],
    revision_capsule: [
      'Arithmetic: Lt = L0 + rt | Geometric: W1 = W0 e^rt (Sigmoid).',
      'Auxin (Went) = Apical dominance + Rooting + Parthenocarpy (tomato) + 2,4-D (dicot weedicide).',
      'GA3 (Kurosawa 1926) = Bolting (beet/cabbage) + Sugarcane +20 t/acre + Malting.',
      'Cytokinin (Miller 1955, Kinetin) = Overcomes apical dominance + Delays senescence.',
      'Ethylene (Cousins 1910) = Climacteric ripening + Breaks dormancy + Female flowers (cucumber).',
      'ABA = Stress hormone + Stomatal closure + GA antagonist.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const BOTANY_11_PART2_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330317',
    chapter_id: BOT11_IDS.biomolecules,
    title: 'Biomolecules, Proteins & Enzyme Kinetics',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Biomolecules"] --> B["Acid-Soluble (<800 Da): Amino Acids, Sugars, Nucleotides"]
  A --> C["Acid-Insoluble: Proteins, Polysaccharides, Nucleic Acids, Lipids"]
  C --> C1["Proteins: Primary -> Secondary -> Tertiary (Active Enzymes) -> Quaternary"]
  C --> C2["Polysaccharides: Starch (Helical), Cellulose (No I2), Inulin (Fructose), Chitin"]
  D["Enzymes (6 Classes)"] --> D1["Competitive Inhibition: Km increases, Vmax unchanged"]
  D --> D2["Cofactors: Prosthetic (Haem) | Coenzyme (NAD) | Metal (Zn2+)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330318',
    chapter_id: BOT11_IDS.cellCycle,
    title: 'Cell Cycle, Mitosis & Meiosis I Substages',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Interphase (>95%)"] --> A1["G1 (Growth) -> S (DNA 2C to 4C, 2n unchanged) -> G2"]
  A --> A2["G0 Quiescent (Metabolically Active)"]
  B["Mitosis (Equational)"] --> B1["Prophase -> Metaphase (Kinetochores) -> Anaphase (Centromeres Split) -> Telophase"]
  C["Meiosis I (Reductional)"] --> C1["Leptotene -> Zygotene (Synapsis) -> Pachytene (Crossing Over) -> Diplotene (Chiasmata) -> Diakinesis"]
  C1 --> C2["Anaphase I: Homologs Separate (Centromeres Intact) -> Meiosis II (Centromeres Split)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330319',
    chapter_id: BOT11_IDS.photosynthesis,
    title: 'Light Reactions, Chemiosmosis & C3 vs C4',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Light Reaction"] --> A1["Non-Cyclic (Z-Scheme): PS II + PS I -> ATP + NADPH + O2"]
  A --> A2["Cyclic (Stroma Lamellae): PS I only -> ATP only"]
  A1 --> B["Chemiosmosis: High H+ in Thylakoid Lumen -> CF0-CF1 ATP Synthase"]
  C["Dark Reaction"] --> C1["C3 (Calvin): RuBP -> 3-PGA (18 ATP + 12 NADPH/glucose, Photorespiration)"]
  C --> C2["C4 (Hatch-Slack): Mesophyll PEP (PEPcase) -> Bundle Sheath RuBisCO (30 ATP, Kranz Anatomy)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330320',
    chapter_id: BOT11_IDS.respiration,
    title: 'Glycolysis, Krebs Cycle & ETS (4H+ per ATP)',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Glucose (6C) -> Glycolysis in Cytoplasm"] --> B["2 Pyruvate + Net 2 ATP + 2 NADH"]
  B --> C["Anaerobic Fermentation: Ethanol + CO2 or Lactic Acid (2 ATP net)"]
  B --> D["Aerobic Link + Krebs (Matrix): 8 NADH + 2 FADH2 + 2 GTP + 6 CO2"]
  D --> E["ETS (Inner Membrane): Complex I, II (SDH), III, IV (Cyt a,a3 + 2Cu -> O2)"]
  E --> F["Complex V ATP Synthase: 4H+ through F0 per 1 ATP"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330321',
    chapter_id: BOT11_IDS.plantGrowth,
    title: 'Plant Growth Curves & 5 PGRs',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Growth"] --> A1["Arithmetic (Lt = L0 + rt) | Geometric (W1 = W0 e^rt Sigmoid)"]
  B["5 Plant Growth Regulators"] --> B1["Auxin (Went): Apical Dominance, Rooting, 2,4-D"]
  B --> B2["Gibberellin (Kurosawa 1926): Bolting, Sugarcane +20 t/acre"]
  B --> B3["Cytokinin (Miller 1955): Kinetin, Breaks Apical Dominance"]
  B --> B4["Ethylene (Cousins 1910): Climacteric Ripening, Breaks Dormancy"]
  B --> B5["ABA: Stress Hormone, Stomatal Closure, GA Antagonist"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const BOTANY_11_PART2_QUESTIONS: Question[] = [
  // Biomolecules (5)
  {
    id: '44444444-4444-4444-8444-444444440341',
    chapter_id: BOT11_IDS.biomolecules,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'In **competitive inhibition** of an enzyme (such as inhibition of succinic dehydrogenase by malonate), what happens to $K_m$ and $V_{\\max}$?',
    image_url: null,
    options: [
      '$K_m$ increases while $V_{\\max}$ remains unchanged',
      'Both $K_m$ and $V_{\\max}$ decrease',
      '$K_m$ remains unchanged while $V_{\\max}$ decreases',
      'Both $K_m$ and $V_{\\max}$ increase',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Biomolecules): A competitive inhibitor resembles the substrate and competes for the active site, raising apparent **$K_m$** while **$V_{\\max}$** can still be reached at high substrate concentration.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440342',
    chapter_id: BOT11_IDS.biomolecules,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which is the most abundant protein in the **animal world** and the most abundant protein in the **whole biosphere** respectively?',
    image_url: null,
    options: [
      'Collagen and RuBisCO',
      'RuBisCO and Collagen',
      'Haemoglobin and Insulin',
      'Keratin and RuBisCO',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Collagen** is the most abundant protein in the animal world, and **RuBisCO** (Ribulose bisphosphate carboxylase-oxygenase) is the most abundant protein in the whole of the biosphere.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440343',
    chapter_id: BOT11_IDS.biomolecules,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'Which polysaccharide is a polymer of **fructose**, and why does **cellulose** not give a blue colour with iodine ($I_2$)?',
    image_url: null,
    options: [
      'Inulin; cellulose lacks complex helices so it cannot hold $I_2$ molecules',
      'Glycogen; cellulose is a lipid-linked polymer',
      'Chitin; cellulose is digested by iodine',
      'Starch; cellulose has only $\\alpha$-1,6 branches',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Inulin** is a polymer of fructose. Unlike starch, cellulose does not contain complex helices and hence cannot hold $I_2$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440344',
    chapter_id: BOT11_IDS.biomolecules,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'How many carbon atoms (including the carboxyl carbon) are present in **palmitic acid** and **arachidonic acid** respectively?',
    image_url: null,
    options: [
      '$16$ and $20$',
      '$18$ and $22$',
      '$14$ and $16$',
      '$20$ and $16$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Palmitic acid has **$16$ carbons** and arachidonic acid has **$20$ carbons** including the carboxyl carbon.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440345',
    chapter_id: BOT11_IDS.biomolecules,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which type of cofactor is **haem** in peroxidase and catalase, and which metal ion is a cofactor for **carboxypeptidase**?',
    image_url: null,
    options: [
      'Prosthetic group (tightly bound); $Zn^{2+}$',
      'Co-enzyme (loosely bound); $Mg^{2+}$',
      'Apoenzyme; $Fe^{2+}$',
      'Competitive inhibitor; $Cu^{2+}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Haem** is the prosthetic group (tightly bound organic cofactor) in peroxidase and catalase; **$Zn^{2+}$** (zinc) is a cofactor for the proteolytic enzyme carboxypeptidase.',
    difficulty: 'easy',
  },

  // Cell Cycle and Cell Division (5)
  {
    id: '44444444-4444-4444-8444-444444440346',
    chapter_id: BOT11_IDS.cellCycle,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'If a diploid cell has $2n = 16$ chromosomes and $2C$ DNA content at $G_1$ phase, what will be the **chromosome number** and **DNA content** after **S-phase**?',
    image_url: null,
    options: [
      '$2n = 16$ chromosomes and $4C$ DNA',
      '$4n = 32$ chromosomes and $4C$ DNA',
      '$2n = 16$ chromosomes and $2C$ DNA',
      '$n = 8$ chromosomes and $4C$ DNA',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Cell Cycle and Cell Division): During S-phase, DNA amount doubles ($2C \\to 4C$), but there is **no increase in chromosome number** (it remains $2n = 16$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440347',
    chapter_id: BOT11_IDS.cellCycle,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'During Meiosis I, in which substages of **Prophase I** do (i) **synapsis**, (ii) **crossing over by recombinase**, and (iii) **dissolution of synaptonemal complex / chiasmata visibility** occur?',
    image_url: null,
    options: [
      '(i) Zygotene, (ii) Pachytene, (iii) Diplotene',
      '(i) Leptotene, (ii) Zygotene, (iii) Diakinesis',
      '(i) Pachytene, (ii) Diplotene, (iii) Diakinesis',
      '(i) Zygotene, (ii) Diplotene, (iii) Pachytene',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Synapsis = **Zygotene**; Crossing over (recombinase) = **Pachytene**; Dissolution of synaptonemal complex & X-shaped chiasmata = **Diplotene**; Terminalisation = Diakinesis.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440348',
    chapter_id: BOT11_IDS.cellCycle,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'How does **Anaphase I** of meiosis differ from **Mitotic Anaphase**?',
    image_url: null,
    options: [
      'In Anaphase I, homologous chromosomes separate while sister chromatids remain associated at their centromeres',
      'In Anaphase I, centromeres split and sister chromatids move to opposite poles',
      'In Mitotic Anaphase, homologous chromosomes pair before separating',
      'DNA replication occurs immediately before Anaphase I',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In Anaphase I, **homologous chromosomes separate**, while sister chromatids remain associated at their centromeres (centromeres split in Anaphase II and mitotic Anaphase).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440349',
    chapter_id: BOT11_IDS.cellCycle,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Which statement accurately describes cells in the **$G_0$ (quiescent) stage** of the cell cycle?',
    image_url: null,
    options: [
      'Cells remain metabolically active but no longer proliferate unless called on to do so',
      'Cells undergo rapid DNA replication without cytokinesis',
      'Cells are metabolically dead and undergo apoptosis',
      'Cells remain permanently arrested in Metaphase',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Cells in $G_0$ exit $G_1$ into an inactive proliferative stage but **remain metabolically active** and only divide if signalled (depending on organismal requirement).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440350',
    chapter_id: BOT11_IDS.cellCycle,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which stage is best suited to study the **morphology of chromosomes** when spindle fibres attach to kinetochores?',
    image_url: null,
    options: ['Metaphase', 'Prophase', 'Telophase', 'Interkinesis'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: At **Metaphase**, condensation is complete and chromosomes align at the equatorial plate, making it the stage where chromosome morphology is most easily studied.',
    difficulty: 'easy',
  },

  // Photosynthesis in Higher Plants (5)
  {
    id: '44444444-4444-4444-8444-444444440351',
    chapter_id: BOT11_IDS.photosynthesis,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Why does **only cyclic photophosphorylation** occur in the **stroma lamellae** membranes of chloroplasts?',
    image_url: null,
    options: [
      'Stroma lamellae membranes lack both PS II and NADP reductase enzyme',
      'Stroma lamellae lack PS I and ATP synthase',
      'Stroma lamellae contain only chlorophyll b and carotenoids',
      'Stroma lamellae are located outside the outer chloroplast envelope',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Photosynthesis in Higher Plants): While grana lamellae have both PS I and PS II, the **stroma lamellae** lack **PS II** as well as **NADP reductase**, yielding ATP only via cyclic flow.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440352',
    chapter_id: BOT11_IDS.photosynthesis,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'How many molecules of **ATP** and **$NADPH$** are required to synthesize **1 molecule of glucose** via the **$C_3$ (Calvin) cycle** vs the **$C_4$ pathway**?',
    image_url: null,
    options: [
      '$18\\text{ ATP} + 12\\text{ NADPH}$ in $C_3$; $30\\text{ ATP} + 12\\text{ NADPH}$ in $C_4$',
      '$12\\text{ ATP} + 18\\text{ NADPH}$ in $C_3$; $18\\text{ ATP} + 12\\text{ NADPH}$ in $C_4$',
      '$30\\text{ ATP} + 12\\text{ NADPH}$ in $C_3$; $18\\text{ ATP} + 12\\text{ NADPH}$ in $C_4$',
      '$6\\text{ ATP} + 6\\text{ NADPH}$ in $C_3$; $12\\text{ ATP} + 6\\text{ NADPH}$ in $C_4$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Fixing $6\\,CO_2$ into 1 glucose needs $3\\text{ ATP} + 2\\text{ NADPH}$ per $CO_2$ in $C_3$ ($18\\text{ ATP} + 12\\text{ NADPH}$), whereas $C_4$ plants spend 2 extra ATP per $CO_2$ to regenerate PEP ($30\\text{ ATP} + 12\\text{ NADPH}$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440353',
    chapter_id: BOT11_IDS.photosynthesis,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'In $C_4$ plants (e.g., Maize, Sorghum), where are **PEPcase** and **RuBisCO** enzymes located respectively?',
    image_url: null,
    options: [
      'PEPcase in mesophyll cells; RuBisCO in bundle sheath cells',
      'RuBisCO in mesophyll cells; PEPcase in bundle sheath cells',
      'Both PEPcase and RuBisCO in mesophyll cells',
      'Both PEPcase and RuBisCO in bundle sheath cells',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Mesophyll cells of $C_4$ plants possess **PEPcase** (and lack RuBisCO), whereas **bundle sheath cells** are rich in **RuBisCO** (and lack PEPcase).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440354',
    chapter_id: BOT11_IDS.photosynthesis,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'In the chemiosmotic hypothesis of photosynthesis, protons ($H^+$) accumulate inside the:',
    image_url: null,
    options: [
      'Thylakoid lumen',
      'Intermembrane space between outer and inner chloroplast membranes',
      'Chloroplast stroma',
      'Cytosol',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In chloroplasts, proton accumulation occurs inside the **thylakoid lumen** (whereas in mitochondria, protons accumulate in the intermembrane space).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440355',
    chapter_id: BOT11_IDS.photosynthesis,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which sequence of organelles participates in the wasteful **photorespiration ($C_2$) pathway** in $C_3$ plants?',
    image_url: null,
    options: [
      'Chloroplast -> Peroxisome -> Mitochondria (no ATP or NADPH synthesized)',
      'Chloroplast -> Golgi -> Lysosome (synthesizes 2 ATP)',
      'Mitochondria -> Chloroplast -> Vacuole (synthesizes NADPH)',
      'Peroxisome -> Cytoplasm -> Nucleus',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Photorespiration involves chloroplast, peroxisome, and mitochondria, releases $CO_2$ using ATP, and **neither synthesizes sugars nor ATP/NADPH**.',
    difficulty: 'medium',
  },

  // Respiration in Plants (5)
  {
    id: '44444444-4444-4444-8444-444444440356',
    chapter_id: BOT11_IDS.respiration,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'According to the updated NCERT textbook, during oxidative phosphorylation in Complex V (ATP synthase), **how many protons ($H^+$)** pass through the $F_0$ channel from the intermembrane space to the mitochondrial matrix **for each ATP produced**?',
    image_url: null,
    options: ['$4H^+$', '$2H^+$', '$1H^+$', '$6H^+$'],
    correct_index: 0,
    explanation:
      'Updated NCERT Class 11 (Respiration in Plants): For each ATP produced, **$4H^+$** passes through $F_0$ from the intermembrane space to the matrix down the electrochemical proton gradient (updated from $2H^+$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440357',
    chapter_id: BOT11_IDS.respiration,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which enzyme of the Krebs (TCA) cycle is located in the **inner mitochondrial membrane** (also acting as ETS Complex II) rather than free in the matrix?',
    image_url: null,
    options: [
      'Succinate dehydrogenase',
      'Citrate synthase',
      'Malate dehydrogenase',
      'Isocitrate dehydrogenase',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Succinate dehydrogenase** is embedded in the inner mitochondrial membrane as Complex II of ETS, whereas all other TCA cycle enzymes are in the matrix.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440358',
    chapter_id: BOT11_IDS.respiration,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'What is the **Respiratory Quotient ($RQ$)** when **tripalmitin (a fat)** is used as the respiratory substrate?',
    image_url: null,
    options: ['$0.7$', '$1.0$', '$0.9$', '$1.33$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: For tripalmitin ($2C_{51}H_{98}O_6 + 145O_2 \\to 102CO_2 + 98H_2O$), $RQ = 102 / 145 = 0.7$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440359',
    chapter_id: BOT11_IDS.respiration,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'What is the **net ATP gain** per glucose molecule during **fermentation** (either alcoholic or lactic acid), and at what alcohol percentage do yeasts poison themselves to death?',
    image_url: null,
    options: [
      'Net $2\\text{ ATP}$; yeasts die around $13\\%$ alcohol',
      'Net $4\\text{ ATP}$; yeasts die around $5\\%$ alcohol',
      'Net $38\\text{ ATP}$; yeasts die around $50\\%$ alcohol',
      'Net $0\\text{ ATP}$; yeasts die around $25\\%$ alcohol',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In fermentation, there is a net gain of **only $2$ molecules of ATP** for each molecule of glucose degraded to pyruvic acid, and yeasts poison themselves to death at about **$13\\%$** alcohol.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440360',
    chapter_id: BOT11_IDS.respiration,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which mobile electron carrier located on the **outer surface** of the inner mitochondrial membrane transfers electrons between **Complex III and Complex IV**?',
    image_url: null,
    options: [
      'Cytochrome $c$',
      'Ubiquinone (CoQ)',
      'Plastocyanin',
      'Ferredoxin',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Cytochrome $c$** is a small protein attached to the outer surface of the inner membrane and acts as a mobile carrier transferring electrons between Complex III and Complex IV.',
    difficulty: 'easy',
  },

  // Plant Growth and Development (5)
  {
    id: '44444444-4444-4444-8444-444444440361',
    chapter_id: BOT11_IDS.plantGrowth,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'According to the updated NCERT timeline of Plant Growth Regulators, in which years did **Miller et al.** identify/crystallize **Kinetin** and **H.H. Cousins** confirm **Ethylene** release from ripened oranges respectively?',
    image_url: null,
    options: [
      'Kinetin in $1955$; Ethylene in $1910$',
      'Kinetin in $1926$; Ethylene in $1955$',
      'Kinetin in $1965$; Ethylene in $1935$',
      'Kinetin in $1910$; Ethylene in $1926$',
    ],
    correct_index: 0,
    explanation:
      'Updated NCERT Class 11 (Plant Growth and Development): **Miller et al. (1955)** identified and crystallized cytokinesis-promoting **kinetin**; **H.H. Cousins (1910)** confirmed a volatile substance (ethylene) released from ripened oranges hastened banana ripening.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440362',
    chapter_id: BOT11_IDS.plantGrowth,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which PGR is used by gardeners to prepare **weed-free lawns** because it kills **dicotyledonous weeds** without affecting mature monocotyledonous grass?',
    image_url: null,
    options: [
      '$2,4$-D (synthetic auxin)',
      'Abscisic acid (ABA)',
      'Gibberellic acid ($GA_3$)',
      'Kinetin',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **$2,4$-D** is widely used to kill dicotyledonous weeds and does not affect mature monocotyledonous plants, making it ideal for weed-free lawns.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440363',
    chapter_id: BOT11_IDS.plantGrowth,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'Spraying **sugarcane** crop with which hormone increases stem length and boosts sugar yield by as much as **$20\\text{ tonnes per acre}$**?',
    image_url: null,
    options: [
      'Gibberellins ($GA_3$)',
      'Auxin (IAA)',
      'Abscisic acid (ABA)',
      'Cytokinin',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Sugarcane stores carbohydrate as sugar in stems; spraying **gibberellins** increases stem length and increases yield by up to $20\\text{ tonnes per acre}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440364',
    chapter_id: BOT11_IDS.plantGrowth,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Which PGR **breaks seed and bud dormancy**, initiates germination in **peanut seeds**, promotes sprouting of **potato tubers**, and promotes **female flowers in cucumbers**?',
    image_url: null,
    options: ['Ethylene', 'Abscisic acid', 'Auxin', 'Gibberellin'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Ethylene** breaks seed/bud dormancy (peanut germination, potato sprouting) and promotes female flowers in cucumbers (increasing yield).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440365',
    chapter_id: BOT11_IDS.plantGrowth,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which plant exhibits **environmental heterophylly** (difference in leaf shapes in air vs water) as an example of **plasticity**?',
    image_url: null,
    options: [
      'Buttercup (*Ranunculus*)',
      'Cotton',
      'Coriander',
      'Larkspur',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Cotton, coriander, and larkspur show developmental heterophylly (juvenile vs mature phases), whereas **buttercup** shows **environmental heterophylly**.',
    difficulty: 'easy',
  },
];
