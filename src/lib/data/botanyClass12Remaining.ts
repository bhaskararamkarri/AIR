import type { Mindmap, Question, Synopsis } from '../../types/database';

const BOT12_IDS = {
  sexualRepro: '00000000-0000-4000-8003-000000120001',
  inheritance: '00000000-0000-4000-8003-000000120002',
  microbes: '00000000-0000-4000-8003-000000120004',
  biotechApps: '00000000-0000-4000-8003-000000120006',
  organismsPop: '00000000-0000-4000-8003-000000120007',
  ecosystem: '00000000-0000-4000-8003-000000120008',
  biodiversity: '00000000-0000-4000-8003-000000120009',
} as const;

export const BOTANY_12_REM_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220322',
    chapter_id: BOT12_IDS.sexualRepro,
    markdown_content: `# Sexual Reproduction in Flowering Plants

## 1. Microsporogenesis & Pollen Grain
- **Anther Wall Layers (outside $\\to$ inside):** **Epidermis $\\to$ Endothecium $\\to$ Middle layers $\\to$ Tapetum** (innermost, **polyploid/multinucleate**, nourishes developing pollen grains).
- **Pollen Wall:** **Exine** made of **sporopollenin** (most resistant organic material known, no enzyme degrades it; absent at **germ pores**); **Intine** made of **cellulose and pectin**.
- **Shedding Stage:** **$>60\\%$** angiosperms shed pollen at **2-celled stage** (vegetative + generative cell); remaining shed at **3-celled stage** (generative cell divides mitotically into 2 male gametes).

---

## 2. Megasporogenesis & Embryo Sac (Polygonum Type)
- **Monosporic Development:** 1 functional megaspore ($n$) $\\to$ **3 sequential mitotic divisions** $\\to$ **7-celled, 8-nucleate** mature embryo sac:
  - **Egg apparatus** (micropylar end): 1 Egg cell + 2 Synergids (with **filiform apparatus** guiding pollen tube).
  - **Antipodals** (chalazal end): 3 cells.
  - **Central cell:** 1 large cell with **2 polar nuclei**.

---

## 3. Pollination, Outbreeding Devices & Double Fertilization

| Concept | Key NCERT Facts & Examples |
|---|---|
| **Autogamy vs Geitonogamy vs Xenogamy** | **Cleistogamous** flowers (*Viola, Oxalis, Commelina*) = **100% seed set, invariably autogamous**; **Geitonogamy** = functionally cross-pollination (pollinator needed) but genetically **autogamy**; **Xenogamy** = genetically different pollen |
| **Wind (Anemophily)** | Light, non-sticky pollen, well-exposed stamens, **feathery stigma**, single ovule/ovary (**Corn cob** tassels, grasses) |
| **Water (Hydrophily)** | Rare (**~30 genera**, mostly monocots): *Vallisneria* (epihydrophily), *Zostera* (hypohydrophily, ribbon pollen); *Water hyacinth & Water lily* = **insect/wind**, NOT water! |
| **Double Fertilization** | **Syngamy:** Male gamete ($n$) + Egg ($n$) $\\to$ **Zygote ($2n$)**; **Triple Fusion:** Male gamete ($n$) + 2 Polar nuclei ($n+n$) $\\to$ **PEN ($3n$)** |

- **Post-Fertilization:** **Perisperm** = persistent **nucellus** (*Black pepper, Beet*); **False fruits** (*Apple, Strawberry, Cashew* — **thalamus** contributes); **Parthenocarpic fruit** (*Banana* — seedless); **Apomixis** (asexual mimicking sexual — *Asteraceae, grasses*); **Polyembryony** (*Citrus, Mango*).
`,
    trap_lines: [
      'Water hyacinth (Eichhornia) and Water lily are aquatic plants yet are pollinated by INSECTS or WIND—NOT by water!',
      'Geitonogamy is functionally cross-pollination involving a pollinating agent, but GENETICALLY it is similar to autogamy (same plant).',
      'Mature angiosperm embryo sac (Polygonum type) is 7-CELLED and 8-NUCLEATE (central cell has 2 polar nuclei).',
      'Filiform apparatus in SYNERGIDS (at micropylar end) guides the entry of the pollen tube.',
      'Pollen grains are shed at the 2-CELLED stage in over 60% of angiosperms (3-celled in the rest).',
      'In grasses (monocots), the single cotyledon is called SCUTELLUM and lies lateral to the embryonal axis.',
      'Perisperm is residual persistent NUCELLUS (diploid, 2n), seen in Black pepper and Beet.',
      'Apple, Strawberry, and Cashew are FALSE FRUITS because the thalamus also contributes to fruit formation.',
      'Oldest viable seed recorded is Lupinus arcticus (10,000 years excavated from Arctic Tundra), followed by date palm Phoenix dactylifera (2,000 years at King Herod palace).',
      'In Dioecious plants (e.g., Papaya), BOTH autogamy and geitonogamy are completely prevented (only xenogamy is possible).',
    ],
    revision_capsule: [
      'Anther layers: Epidermis -> Endothecium -> Middle layers -> Tapetum (polyploid, nutritive).',
      'Exine = Sporopollenin (absent at germ pores) | Intine = Cellulose + Pectin.',
      'Embryo sac = 7-celled, 8-nucleate (monosporic, 3 mitotic divisions).',
      'Double Fertilization = Syngamy (2n Zygote) + Triple Fusion (3n PEN).',
      'Cleistogamy = Viola, Oxalis, Commelina (assured seed set).',
      'False fruit = Apple, Strawberry, Cashew | Perisperm = Black pepper, Beet.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220323',
    chapter_id: BOT12_IDS.inheritance,
    markdown_content: `# Principles of Inheritance and Variation

## 1. Mendelian Deviations & Polygenic/Pleiotropy
- **Incomplete Dominance:** *Antirrhinum majus* (Snapdragon) — $F_2$ **phenotypic AND genotypic ratio = $1:2:1$** (Red : Pink : White).
- **Co-dominance & Multiple Alleles:** Human **$ABO$ blood group** ($I^A, I^B, i$ — $I^A$ & $I^B$ co-dominant; **$4$ phenotypes, $6$ genotypes**).
- **Pleiotropy:** Single gene exhibits multiple phenotypic expressions — **Phenylketonuria (PKU)** (single mutation in phenylalanine hydroxylase $\\to$ mental retardation + reduced hair & skin pigmentation) and **Starch synthesis** in pea ($B/b$ — complete dominance for grain number/shape, incomplete dominance for starch grain size!).
- **Polygenic Inheritance:** Human skin colour ($A, B, C$ genes), height — environmental influence also adds up.

---

## 2. Linkage, Recombination & Sex Determination
- **Chromosomal Theory of Inheritance:** **Sutton and Boveri (1902)**; experimental verification by **T.H. Morgan** on ***Drosophila melanogaster***.
- **Linkage & Crossing Over:** Tightly linked genes (*white & yellow* in *Drosophila*) showed **$1.3\\%$** recombination; loosely linked (*white & miniature wing*) showed **$37.2\\%$** recombination. **Alfred Sturtevant** mapped genes using recombination frequencies ($1\\%$ = $1\\text{ cM}$).
- **Sex Determination:**
  - **$XX-XY$:** Humans, *Drosophila* (Male heterogamety).
  - **$XX-XO$:** Grasshopper (Male has $XO$ — $50\\%$ sperms lack X).
  - **$ZZ-ZW$:** Birds (**Female heterogamety** — $ZW$ female, $ZZ$ male).
  - **Haplodiploidy (Honey Bee):** Females ($2n = 32$) from fertilized eggs; **Males / Drones ($n = 16$) via parthenogenesis** from unfertilized eggs (have **no father and cannot have sons**, but have grandfather & grandsons!).

---

## 3. Mendelian vs. Chromosomal Disorders

| Disorder | Genetic Cause & Key Features |
|---|---|
| **Haemophilia** | **X-linked recessive**; clotting protein cascade defect; females rarely affected (mother carrier, father haemophilic) |
| **Colour Blindness** | **X-linked recessive** ($8\\%$ males, $0.4\\%$ females); red/green cone defect |
| **Sickle-Cell Anaemia** | **Autosomal recessive**; point mutation on **$\beta$-globin chain** at **6th position**: **$GAG \\to GUG$** (**Glutamic acid $\\to$ Valine**) |
| **Thalassemia** | **Autosomal recessive** **quantitative** problem (too few globin chains: $\\alpha$ on **Chr 16** [$HBA1, HBA2$]; $\\beta$ on **Chr 11** [$HBB$]) |
| **Down's Syndrome** | **Trisomy of 21** ($47$ chr); short stature, furrowed tongue, palm crease, congenital heart disease |
| **Klinefelter's Syndrome** | **$47, XXY$**; sterile male with overall masculine development + **gynaecomastia** |
| **Turner's Syndrome** | **$45, XO$**; sterile female with **rudimentary ovaries** & lack of secondary sexual characters |
`,
    trap_lines: [
      'Sickle-cell anaemia is a QUALITATIVE problem (incorrectly functioning globin: Glu -> Val at 6th position), whereas Thalassemia is a QUANTITATIVE problem (too few globin molecules synthesized).',
      'In Starch synthesis (pea B/b gene), seed SHAPE shows complete dominance (BB & Bb are round), whereas STARCH GRAIN SIZE shows INCOMPLETE DOMINANCE (Bb is intermediate)!',
      'In Birds, it is FEMALE heterogamety (ZZ male, ZW female), opposite to humans/Drosophila (XX female, XY male).',
      'Male honey bees (drones, n = 16) are haploid, produce sperms by MITOSIS, and do NOT have fathers or sons (they have grandfathers and grandsons!).',
      'Alfred Sturtevant (Morgan student), NOT T.H. Morgan himself, constructed the first genetic linkage map.',
      'Thalassemia α-globin is controlled by TWO closely linked genes (HBA1, HBA2) on Chromosome 16, whereas β-globin is controlled by ONE gene (HBB) on Chromosome 11.',
      'Phenylketonuria (PKU) is an AUTOSOMAL RECESSIVE inborn error of metabolism (lack of enzyme converting phenylalanine into tyrosine) and is a classic example of PLEIOTROPY.',
      'In Incomplete Dominance (Snapdragon), BOTH phenotypic and genotypic ratios in F2 are 1:2:1.',
      'Grasshopper shows XX-XO sex determination where males produce two types of sperms (with X and without X).',
      'Down syndrome (Trisomy 21) was first described by Langdon Down (1866); it is NOT a Mendelian disorder (it is a chromosomal aneuploidy).',
    ],
    revision_capsule: [
      'Incomplete dominance (Snapdragon): F2 Phenotypic = Genotypic = 1:2:1.',
      'ABO blood groups: 3 alleles (IA, IB, i) -> 6 genotypes, 4 phenotypes.',
      'Starch grain size (Bb) = Incomplete dominance | Seed shape (Bb) = Complete dominance.',
      'Sickle cell (Chr 11): GAG -> GUG (Glu -> Val at 6th) = Qualitative.',
      'Thalassemia: α on Chr 16 (HBA1/HBA2), β on Chr 11 (HBB) = Quantitative.',
      'Down = 47 (+21) | Klinefelter = 47, XXY | Turner = 45, XO.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220324',
    chapter_id: BOT12_IDS.microbes,
    markdown_content: `# Microbes in Human Welfare

## 1. Household & Industrial Microbes

| Product / Molecule | Microbe | Key Function / Role |
|---|---|---|
| **Curd / Vitamin $B_{12}$** | *Lactobacillus* (LAB) | Coagulates milk proteins; **increases Vitamin $B_{12}$**; checks gut pathogens |
| **Swiss Cheese (large holes)** | ***Propionibacterium sharmanii*** | Large $CO_2$ production |
| **Roquefort Cheese** | Specific fungi | Distinct flavour ripened by fungi |
| **Citric Acid** | *Aspergillus niger* (Fungus) | Organic acid production |
| **Acetic / Butyric / Lactic Acid** | *Acetobacter aceti* / *Clostridium butylicum* / *Lactobacillus* | Industrial organic acids |
| **Streptokinase ("Clot buster")** | ***Streptococcus*** (genetically modified) | Removes clots from blood vessels of **myocardial infarction** patients |
| **Cyclosporin A** | ***Trichoderma polysporum*** (Fungus) | **Immunosuppressive agent** in organ-transplant patients |
| **Statins** | ***Monascus purpureus*** (Yeast) | **Blood-cholesterol lowering agent** (competitively inhibits HMG-CoA reductase) |

---

## 2. Sewage Treatment, Biogas & Biocontrol
- **Primary Treatment (Physical):** Filtration & sedimentation $\\to$ removes floating debris & grit (primary sludge); **effluent** goes to aeration tank.
- **Secondary Treatment (Biological):** Aeration tank grows **Flocs** (bacteria + fungal filaments in mesh) $\\to$ **reduces BOD** (Biochemical Oxygen Demand). Settled flocs = **Activated sludge** $\\to$ pumped into **Anaerobic sludge digesters** (produces **Biogas: $CH_4, H_2S, CO_2$**).
- **Biogas Plant:** **Methanogens** (*Methanobacterium*) grow anaerobically on cellulosic material (found in **rumen of cattle** & anaerobic sludge).
- **Biocontrol Agents:**
  - **Ladybird** (aphids) & **Dragonflies** (mosquitoes).
  - ***Bacillus thuringiensis (Bt)***: Dried spores sprayed on brassicas/fruit trees against **butterfly caterpillars**.
  - ***Trichoderma***: Free-living root fungus effective against several plant pathogens.
  - **Baculoviruses (*Nucleopolyhedrovirus*):** **Species-specific, narrow-spectrum** insecticidal applications (safe for non-target insects/mammals — ideal for **IPM**).
- **Biofertilizers:** *Rhizobium* (symbiotic in legumes), *Azospirillum* & *Azotobacter* (free-living $N_2$-fixers), **Mycorrhiza (*Glomus*)** (absorbs **phosphorus**), **Cyanobacteria** (*Anabaena, Nostoc, Oscillatoria* in paddy fields).
`,
    trap_lines: [
      'Statins (Monascus purpureus) act by COMPETITIVELY INHIBITING the enzyme responsible for cholesterol synthesis (HMG-CoA reductase), whereas Streptokinase (Streptococcus) is a CLOT BUSTER.',
      'Cyclosporin A (immunosuppressant) is produced by fungus Trichoderma POLYSPIORUM (Trichoderma polysporum), while Trichoderma species in root ecosystems act as biocontrol against plant pathogens.',
      'Secondary sewage treatment is purely BIOLOGICAL (using aerobic flocs), whereas Primary treatment is purely PHYSICAL (filtration & sedimentation).',
      'Greater the BOD of waste water, MORE is its polluting potential (BOD measures O2 needed to oxidize organic matter in 1 litre of water).',
      'Flocs are masses of BACTERIA associated with FUNGAL FILAMENTS forming mesh-like structures in aeration tanks.',
      'Anaerobic sludge digester generates a mixture of gases: METHANE (CH4), HYDROGEN SULPHIDE (H2S), and CARBON DIOXIDE (CO2).',
      'Baculoviruses (genus Nucleopolyhedrovirus) are SPECIES-SPECIFIC, narrow-spectrum insecticides with NO negative impacts on plants, mammals, birds, fish, or non-target insects.',
      'Mycorrhiza (genus Glomus) primarily absorbs PHOSPHORUS from soil and passes it to the plant (plus root-borne pathogen resistance & salinity/drought tolerance).',
      'Penicillin was discovered by Alexander Fleming (1929) on Staphylococcus, and its full potential as an effective antibiotic was established later by Ernest Chain and Howard Florey.',
      'Lipases are used in detergent formulations to remove OILY STAINS from laundry, whereas Pectinases & Proteases clarify bottled fruit juices.',
    ],
    revision_capsule: [
      'LAB = Vitamin B12 ↑ | Swiss cheese = Propionibacterium sharmanii.',
      'Streptokinase (Streptococcus) = Clot buster | Cyclosporin A (Trichoderma polysporum) = Immunosuppressant | Statin (Monascus purpureus) = Cholesterol ↓.',
      'Sewage: Primary (Physical) -> Secondary (Aerobic Flocs, BOD ↓) -> Anaerobic Digester (Biogas).',
      'Biogas = CH4 + H2S + CO2 (Methanobacterium in cattle rumen).',
      'Baculovirus (Nucleopolyhedrovirus) = Narrow-spectrum IPM biocontrol.',
      'Biofertilizers: Glomus (Mycorrhiza -> P uptake) | Cyanobacteria (Paddy fields).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220325',
    chapter_id: BOT12_IDS.biotechApps,
    markdown_content: `# Biotechnology and its Applications

## 1. Agriculture: Bt Cotton & RNA Interference (RNAi)
- **Bt Toxin (*Bacillus thuringiensis*):** Inactive **protoxin** crystals become **active toxin** in the **alkaline pH of the insect gut**, creating pores in **midgut epithelial cells** $\\to$ swelling, lysis & death.
  - ***cryIAc* & *cryIIAb*** $\\to$ control **Cotton bollworms**.
  - ***cryIAb*** $\\to$ controls **Corn borer**.
- **RNA Interference (RNAi):** Protects tobacco roots from nematode ***Meloidogyne incognita***. Using ***Agrobacterium* vectors**, nematode-specific genes are introduced into host plant producing **both sense & anti-sense RNA** $\\to$ form **dsRNA** $\\to$ silences specific mRNA of nematode.

---

## 2. Medicine: Recombinant Insulin, Gene Therapy & Molecular Diagnostics

| Application | Key NCERT Mechanism & Facts |
|---|---|
| **Humulin (Eli Lilly, 1983)** | Human pro-insulin has **A, B, and C chains**; mature insulin has **only A and B chains** linked by **disulphide bridges** (C-peptide removed). Eli Lilly prepared separate DNA sequences for **A and B chains** in *E. coli* plasmids and joined them |
| **Gene Therapy (1990)** | **4-year-old girl** with **ADA (Adenosine Deaminase) deficiency**. Lymphocytes cultured $\\to$ functional **ADA cDNA** via **retroviral vector** $\\to$ periodic infusions (permanent cure requires bone marrow gene insertion at **early embryonic stage**) |
| **Molecular Diagnostics** | **PCR** (detects HIV/mutations at very low concentration), **ELISA** (antigen-antibody interaction), **Autoradiography** (radioactive probe fails to hybridize with **mutated** gene $\\to$ **no photographic film image**!) |

---

## 3. Transgenic Animals & Ethical Issues (GEAC, Biopiracy)
- **$95\\%$** of all existing transgenic animals are **mice**.
- **Rosie (1997):** First transgenic cow; milk enriched with **human alpha-lactalbumin** ($2.4\\text{ g/L}$).
- **$alpha$-1-antitrypsin:** Used to treat **emphysema**.
- **GEAC (Genetic Engineering Approval Committee):** Evaluates validity of GM research and safety of introducing GMOs for public services.
- **Biopiracy:** Unauthorized use of bio-resources without compensatory payment (e.g., **Basmati rice** patent granted to US company in **1997** — India has **27 documented varieties** of Basmati; Turmeric & Neem).
`,
    trap_lines: [
      'cryIAb controls CORN BORER, whereas cryIAc and cryIIAb control COTTON BOLLWORMS (never swap these gene names!).',
      'Bt protoxin does NOT kill Bacillus itself because it exists as an INACTIVE protoxin; it converts to active toxin ONLY in the ALKALINE pH of the insect midgut.',
      'Mature human insulin consists of ONLY A and B polypeptide chains linked by disulphide bridges—the C-peptide is NOT present in mature insulin.',
      'In Eli Lilly 1983 synthesis, chains A and B were produced SEPARATELY in E. coli, extracted, and combined via disulphide bonds (NOT synthesized as a single pro-insulin chain).',
      'In ADA gene therapy using cultured lymphocytes, periodic infusion is needed because lymphocytes are NOT immortal (permanent cure needs gene transfer at EARLY EMBRYONIC stage).',
      'In Autoradiography molecular diagnostics, a MUTATED gene will NOT appear on the photographic film because the complementary probe cannot bind to it!',
      '95% of all existing transgenic animals are MICE (used for vaccine safety testing, chemical toxicity, and disease models).',
      'Transgenic cow Rosie (1997) produced milk containing human ALPHA-LACTALBUMIN (2.4 g/L), NOT human insulin.',
      'α-1-antitrypsin produced via transgenic animals is used to treat EMPHYSEMA.',
      'In RNAi against Meloidogyne incognita, BOTH sense AND anti-sense RNAs are produced in the host plant to form complementary dsRNA.',
    ],
    revision_capsule: [
      'Bt toxin activates in ALKALINE insect midgut pH -> pores -> lysis.',
      'cryIAc + cryIIAb = Cotton bollworm | cryIAb = Corn borer.',
      'RNAi (Agrobacterium vector): dsRNA silences Meloidogyne incognita mRNA in tobacco.',
      'Eli Lilly (1983): Separate A & B chains in E. coli -> joined by S-S bonds (no C-peptide).',
      'ADA Gene Therapy (1990, 4-yr girl): Retroviral vector -> permanent only in early embryo.',
      'Rosie (1997) = α-lactalbumin (2.4 g/L) | α-1-antitrypsin = Emphysema | Basmati patent = 1997.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220326',
    chapter_id: BOT12_IDS.organismsPop,
    markdown_content: `# Organisms and Populations (Updated Rationalized NCERT)

## 1. Population Attributes & Age Pyramids
- **Birth & Death Rates:** Expressed as per-capita change (e.g., $8$ new lotus in $20 = 0.4\\text{ offspring/lotus/year}$).
- **Age Pyramids:**
  - **Expanding:** Broad pre-reproductive base $>$ reproductive $>$ post-reproductive.
  - **Stable:** Pre-reproductive $\\approx$ reproductive (bell-shaped).
  - **Declining:** Pre-reproductive $<$ reproductive (urn-shaped).
- **Population Density ($N$) Equation:**
$$
N_{t+1} = N_t + [(B + I) - (D + E)]
$$
  Where $B$ = Natality, $I$ = Immigration (**increase $N$**); $D$ = Mortality, $E$ = Emigration (**decrease $N$**).

---

## 2. Population Growth Models
- **Exponential Growth (Unlimited resources):** $\\dfrac{dN}{dt} = rN$ or **$N_t = N_0 e^{rt}$** (**J-shaped curve**; $r$ = intrinsic rate of natural increase).
- **Logistic Growth (Verhulst–Pearl — Limited resources, realistic):**
$$
\\dfrac{dN}{dt} = rN\\left(\\dfrac{K - N}{K}\\right)
$$
  **Sigmoid (S-shaped) curve**: Lag $\\to$ Acceleration $\\to$ Deceleration $\\to$ Asymptote ($N = K$, carrying capacity).

---

## 3. Population Interactions Matrix

| Interaction | Species A | Species B | Classic NCERT Examples |
|---|---|---|---|
| **Mutualism** | $+$ | $+$ | **Lichens**, **Mycorrhiza**, **Fig–Wasp**, ***Ophrys* (Mediterranean orchid) & Bee** (**sexual deceit**) |
| **Competition** | $-$ | $-$ | **Abingdon tortoise vs Goats** (Galapagos); **Connell's barnacles** (*Balanus* excludes *Chathamalus*); **Gause's Competitive Exclusion** |
| **Predation** | $+$ | $-$ | *Pisaster* starfish (removing it led to extinction of $>10$ invertebrates); **Prickly pear cactus & *Cactoblastis* moth**; **Monarch butterfly** & **Calotropis** (cardiac glycosides) |
| **Parasitism** | $+$ | $-$ | Human liver fluke (2 intermediate hosts: **snail & fish**); ***Cuscuta*** on hedge plants (no chlorophyll/leaves); **Brood parasitism** (**Cuckoo/Koel & Crow**) |
| **Commensalism** | $+$ | $0$ | **Orchid on mango branch**, **Barnacles on whale**, **Cattle egret & grazing cattle**, **Sea anemone & Clown fish** |
| **Amensalism** | $-$ | $0$ | *Penicillium* secreting penicillin inhibiting bacteria |
`,
    trap_lines: [
      'Under normal conditions, BIRTHS and DEATHS are the most important factors influencing population density (Immigration & Emigration matter especially when a new habitat is colonised).',
      'Verhulst-Pearl Logistic Growth curve is SIGMOID (S-shaped), whereas Exponential Growth is J-shaped.',
      'In Logistic Growth, dN/dt = rN[(K-N)/K] reaches MAXIMUM rate when N = K/2 and becomes ZERO when N = K.',
      'Gause Competitive Exclusion Principle holds true ONLY when resources are LIMITING (closely related species can co-exist via RESOURCE PARTITIONING, e.g., MacArthur 5 warbler species).',
      'Competition does NOT always require closely related species: totally unrelated visiting flamingoes and resident fishes compete for zooplankton in South American lakes!',
      'In Brood parasitism (Cuckoo laying eggs in Crow nest), the parasitic bird eggs evolve to RESEMBLE the host eggs in size and colour.',
      'Mediterranean orchid Ophrys employs SEXUAL DECEIT (one petal resembles female bee in size, colour & markings -> pseudocopulation).',
      'Calotropis produces highly poisonous CARDIAC GLYCOSIDES so cattle/goats never browse on it.',
      'Epiphytic orchid on a mango branch and Clown fish among sea anemone tentacles are examples of COMMENSALISM (+, 0), NOT mutualism!',
      'Human liver fluke depends on TWO intermediate hosts (a snail and a fish) to complete its life cycle.',
    ],
    revision_capsule: [
      'Density equation: Nt+1 = Nt + [(B + I) - (D + E)].',
      'Exponential: dN/dt = rN (J-curve) | Logistic: dN/dt = rN[(K-N)/K] (S-curve).',
      'Mutualism (+,+): Fig-Wasp | Ophrys-Bee (sexual deceit) | Lichens | Mycorrhiza.',
      'Commensalism (+,0): Orchid on mango | Barnacles on whale | Egret & cattle | Clownfish & anemone.',
      'Competition (-,-): Gause Exclusion (limiting resources) vs MacArthur Resource Partitioning.',
      'Amensalism (-,0): Antibiotics inhibiting microbes.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220327',
    chapter_id: BOT12_IDS.ecosystem,
    markdown_content: `# Ecosystem (Updated Rationalized NCERT)

## 1. Structure & Productivity
- **Stratification:** Vertical distribution of different species occupying different levels (Trees top $\\to$ Shrubs second $\\to$ Herbs/Grasses bottom).
- **Productivity:**
  - **GPP (Gross Primary Productivity):** Total organic matter produced during photosynthesis.
  - **NPP (Net Primary Productivity):** **$NPP = GPP - R$** (available biomass for consumption by heterotrophs).
  - **Annual Global NPP:** **$\approx 170\\text{ billion tons}$** (dry weight); Oceans cover $70\\%$ of surface yet contribute only **$55\\text{ billion tons}$** (rest $115\\text{ billion tons}$ on land!).

---

## 2. Decomposition (5 Steps)
1. **Fragmentation:** Detritivores (earthworm) break detritus into smaller particles.
2. **Leaching:** Water-soluble inorganic nutrients go down into soil horizon & precipitate as unavailable salts.
3. **Catabolism:** Bacterial & fungal enzymes degrade detritus into simpler inorganic substances.
4. **Humification:** Dark, amorphous **humus** accumulates (colloidal, reservoir of nutrients, highly resistant to microbial action, decomposes **extremely slowly**).
5. **Mineralisation:** Further degradation of humus by microbes releasing inorganic nutrients.
- **Rate Factors:** Faster when detritus is rich in **nitrogen & water-soluble sugars**, warm & moist; **slower** when rich in **lignin and chitin**, low temp, or **anaerobiosis**.

---

## 3. Energy Flow & Ecological Pyramids
- **PAR (Photosynthetically Active Radiation):** **$< 50\\%$** of incident solar radiation; plants capture only **$2-10\\%$ of PAR** (or $1-5\\%$ of total incident solar)!
- **Food Chains:** **GFC** (major conduit in **aquatic** ecosystem) vs **DFC** (major conduit in **terrestrial** ecosystem).
- **10% Law (Lindeman):** Only **$10\\%$** of energy is transferred to each successive trophic level (**unidirectional flow**).

| Ecological Pyramid | Upright / Inverted Exception |
|---|---|
| **Pyramid of Number** | Mostly upright; **Inverted / Spindle** for a **single big tree** supporting insects & birds |
| **Pyramid of Biomass** | Upright on land; **INVERTED in sea** (fish biomass far exceeds phytoplankton biomass!) |
| **Pyramid of Energy** | **ALWAYS UPRIGHT** (can never be inverted because energy is lost as heat at every step) |
`,
    trap_lines: [
      'Of total incident solar radiation, LESS than 50% is PAR, and plants capture ONLY 2-10% of PAR (NOT 2-10% of total sunlight!).',
      'Oceans occupy ~70% of Earth surface yet contribute ONLY 55 billion tons out of 170 billion tons annual global NPP (land contributes 115 billion tons).',
      'In an AQUATIC ecosystem, Grazing Food Chain (GFC) is the major conduit for energy flow, whereas in a TERRESTRIAL ecosystem, Detritus Food Chain (DFC) carries much larger fraction of energy.',
      'Pyramid of ENERGY is ALWAYS UPRIGHT and can NEVER be inverted.',
      'Pyramid of BIOMASS in the SEA is generally INVERTED because standing crop of phytoplankton (rapid turnover) is smaller than fish biomass.',
      'All three steps of decomposition — Fragmentation, Leaching, and Catabolism — operate SIMULTANEOUSLY on the detritus (not strictly one after another).',
      'Decomposition rate is INHIBITED by low temperature, ANAEROBIOSIS (lack of oxygen), and high LIGNIN/CHITIN content in detritus.',
      'Standing CROP is the mass of living material at a trophic level at a particular time, whereas Standing STATE is the amount of inorganic nutrients (C, N, P, Ca) in soil at any given time.',
      'One species can occupy MORE than one trophic level in the same ecosystem at the same time (e.g., Sparrow: T2 when eating seeds, T3 when eating insects/worms).',
      'Saprophytes are NOT given any place in ecological pyramids even though they play a vital role in the ecosystem.',
    ],
    revision_capsule: [
      'NPP = GPP - R | Global NPP = 170 billion tons (Oceans = 55 billion tons).',
      'Decomposition steps: Fragmentation -> Leaching -> Catabolism -> Humification -> Mineralisation.',
      'Fast decomposition: High N & sugars + Warm/Moist | Slow: Lignin/Chitin + Cold + Anaerobiosis.',
      'PAR < 50% of solar radiation; Plants capture 2-10% of PAR.',
      '10% Energy Law -> Pyramid of Energy is ALWAYS upright.',
      'Sea Biomass Pyramid = INVERTED | Standing Crop = Living mass | Standing State = Inorganic nutrients.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220328',
    chapter_id: BOT12_IDS.biodiversity,
    markdown_content: `# Biodiversity and Conservation

## 1. Levels & Global Patterns of Biodiversity
- **3 Levels (Edward Wilson):** **Genetic diversity** (*Rauwolfia vomitoria* — **reserpine** potency/concentration across Himalayan ranges; $>50,000$ rice strains, $1000$ mango varieties in India), **Species diversity** (Western Ghats amphibians $>$ Eastern Ghats), **Ecological diversity**.
- **Global Estimates:** **Robert May** places global species diversity at **$\approx 7$ million** ($>70\\%$ animals; **$70\\%$ of animals are insects**!). India has **$2.4\\%$** of world land area yet **$8.1\\%$** of global species diversity (1 of 12 mega-diversity countries).
- **Latitudinal Gradient:** Diversity decreases from equator toward poles (**Amazonian rainforest**: $40,000$ plants, $3000$ fishes, $1300$ birds, $427$ mammals, $427$ amphibians, $378$ reptiles).
- **Species–Area Relationship (Alexander von Humboldt):**
$$
S = C A^Z \\qquad \\text{or} \\qquad \\log S = \\log C + Z\\log A
$$
  - Normal $Z = 0.1 - 0.2$ (across taxonomic groups/regions); **Large continents:** $Z = 0.6 - 1.2$ (**frugivorous birds & mammals in tropical forests: $Z = 1.15$**).
- **Rivet Popper Hypothesis (Paul Ehrlich):** Ecosystem = airplane, species = rivets, **key species = rivets on wings**.

---

## 2. Loss of Biodiversity & Conservation
- **The Evil Quartet (4 Major Causes):**
  1. **Habitat loss and fragmentation** (most important cause — tropical rainforests shrank from $14\\%$ to **$6\\%$**; Amazon = "Lungs of the planet").
  2. **Over-exploitation** (*Steller's sea cow*, *Passenger pigeon*).
  3. **Alien species invasions** (*Nile perch* in Lake Victoria wiped out $>200$ **cichlid fish**; *Carrot grass/Parthenium*, *Lantana*, *Water hyacinth*, *Clarias gariepinus* African catfish).
  4. **Co-extinctions** (obligate host–parasite or plant–pollinator mutualism).

| Conservation Mode | Strategy & Key Examples |
|---|---|
| ***In situ* (On-site)** | **Biodiversity Hotspots** ($34$ worldwide; $3$ in India: **Western Ghats & Sri Lanka, Indo-Burma, Himalaya** — $<2\\%$ land area, reduces ongoing mass extinctions by $\\sim 30\\%$!), **14 Biosphere Reserves, 90 National Parks, 448 Wildlife Sanctuaries**, **Sacred Groves** (*Khasi & Jaintia Hills* Meghalaya, *Aravalli* Rajasthan, *Western Ghats* Karnataka/Maharashtra, *Sarguja, Chanda & Bastar* MP) |
| ***Ex situ* (Off-site)** | Zoological parks, Botanical gardens, Wildlife safari parks, **Cryopreservation ($-196^\\circ\\text{C}$ liquid $N_2$)**, Seed banks, Tissue culture |

- **International Summits:** **Earth Summit (Rio de Janeiro, 1992)**; **World Summit on Sustainable Development (Johannesburg, 2002 — 190 countries pledged by 2010)**.
`,
    trap_lines: [
      'In the Species-Area equation log S = log C + Z log A, Z typically ranges from 0.1 to 0.2 for small regions, but for ENTIRE CONTINENTS Z jumps to 0.6 to 1.2 (and 1.15 for frugivorous birds/mammals in tropical forests).',
      'Fungi have MORE species than the combined total of fishes, amphibians, reptiles, and mammals!',
      'David Tilman long-term ecosystem experiments showed plots with MORE species had LESS year-to-year variation in total biomass (higher productivity stability).',
      'Amazon rainforests have 427 mammals and 427 amphibians, 378 reptiles, 1300 birds, 3000 fishes, and 40,000 plant species.',
      'India has only 2.4% of the world land area, yet contributes an impressive 8.1% of global species diversity.',
      'All Biodiversity Hotspots put together cover LESS THAN 2% of Earth land area, yet their strict protection could reduce ongoing mass extinctions by almost 30%.',
      'Cryopreservation preserves gametes of threatened species at -196°C in liquid nitrogen (EX SITU conservation, NOT in situ).',
      'Nile perch introduced into Lake Victoria (East Africa) led to the extinction of more than 200 species of native CICHLID FISH.',
      'In the Rivet Popper hypothesis (Paul Ehrlich), removing rivets from the WINGS (representing KEY SPECIES) poses a far more serious threat to flight safety than removing rivets from seats.',
      'Earth Summit was held in Rio de Janeiro in 1992; World Summit on Sustainable Development was in Johannesburg (South Africa) in 2002.',
    ],
    revision_capsule: [
      'Robert May global estimate = 7 million | >70% animals (70% of animals = insects).',
      'India: 2.4% land area -> 8.1% global biodiversity; 3 hotspots (W. Ghats, Indo-Burma, Himalaya).',
      'Species-Area: log S = log C + Z log A (Z = 0.1-0.2 normally; 0.6-1.2 continents; 1.15 frugivores).',
      'Evil Quartet: Habitat loss (most important) | Over-exploitation | Alien species | Co-extinctions.',
      'In situ = Hotspots (34 total, <2% area), Sacred groves, National parks | Ex situ = Cryopreservation (-196°C), Zoos, Seed banks.',
      'Rio Earth Summit = 1992 | Johannesburg World Summit = 2002.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const BOTANY_12_REM_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330322',
    chapter_id: BOT12_IDS.sexualRepro,
    title: 'Angiosperm Gametogenesis & Double Fertilization',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Anther (Tapetum) -> Microspore -> Pollen (2-celled >60%)"] --> B["Pollination: Autogamy / Geitonogamy / Xenogamy"]
  C["Ovule -> Monosporic Megaspore -> 7-Celled 8-Nucleate Embryo Sac"] --> D["Filiform Apparatus guides Pollen Tube"]
  B --> D
  D --> E["Double Fertilization"]
  E --> E1["Syngamy: n + n -> 2n Zygote -> Embryo"]
  E --> E2["Triple Fusion: n + 2n -> 3n PEN -> Endosperm"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330323',
    chapter_id: BOT12_IDS.inheritance,
    title: 'Inheritance Patterns, Sex Determination & Disorders',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Mendelian Deviations"] --> A1["Incomplete Dominance (1:2:1) | Codominance (ABO) | Pleiotropy (PKU)"]
  B["Linkage & Mapping"] --> B1["Morgan (Drosophila) -> Sturtevant (Recombination % = cM)"]
  C["Sex Determination"] --> C1["XX-XY (Human/Drosophila) | XX-XO (Grasshopper) | ZZ-ZW (Birds) | Haplodiploid (Bee)"]
  D["Disorders"] --> D1["Mendelian: Haemophilia (X-rec), Sickle-Cell (Glu->Val), Thalassemia (Chr 16/11)"]
  D --> D2["Chromosomal: Down (+21), Klinefelter (XXY), Turner (XO)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330324',
    chapter_id: BOT12_IDS.microbes,
    title: 'Microbes in Industry, Sewage & Biocontrol',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Industrial Bioactives"] --> A1["Streptokinase (Clot Buster) | Cyclosporin A (Immunosuppressant) | Statin (Cholesterol ↓)"]
  B["Sewage Treatment"] --> B1["Primary (Filtration/Sedimentation)"]
  B1 --> B2["Secondary (Aerobic Flocs -> BOD ↓)"]
  B2 --> B3["Anaerobic Digester -> Biogas (CH4 + H2S + CO2)"]
  C["Biocontrol & Biofertilizers"] --> C1["Bt, Trichoderma, Baculovirus | Rhizobium, Glomus (P), Cyanobacteria"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330325',
    chapter_id: BOT12_IDS.biotechApps,
    title: 'Biotech Applications in Agriculture & Medicine',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Agriculture"] --> A1["Bt Cotton: cryIAc/cryIIAb (Bollworm), cryIAb (Corn Borer), Alkaline Gut Activation"]
  A --> A2["RNAi: dsRNA Silences Meloidogyne incognita in Tobacco"]
  B["Medicine"] --> B1["Humulin (Eli Lilly 1983): Separate A & B Chains in E. coli"]
  B --> B2["ADA Gene Therapy (1990): Retroviral cDNA in Lymphocytes"]
  B --> B3["Diagnostics: PCR, ELISA, Autoradiography Probe"]
  C["Ethics & Transgenics"] --> C1["Rosie (1997 α-lactalbumin) | GEAC | Basmati Biopiracy (1997)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330326',
    chapter_id: BOT12_IDS.organismsPop,
    title: 'Population Growth Models & Interactions',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Population Density"] --> A1["Nt+1 = Nt + (B+I) - (D+E)"]
  B["Growth Curves"] --> B1["Exponential (J-curve): dN/dt = rN"]
  B --> B2["Logistic (S-curve): dN/dt = rN (K-N)/K"]
  C["Interactions"] --> C1["Mutualism (+,+): Fig-Wasp, Ophrys-Bee"]
  C --> C2["Commensalism (+,0): Orchid-Mango, Clownfish-Anemone"]
  C --> C3["Competition (-,-) & Predation/Parasitism (+,-) & Amensalism (-,0)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330327',
    chapter_id: BOT12_IDS.ecosystem,
    title: 'Productivity, Decomposition & Ecological Pyramids',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Primary Productivity"] --> A1["NPP = GPP - R (Global 170B tons | Oceans 55B tons)"]
  B["Decomposition"] --> B1["Fragmentation -> Leaching -> Catabolism -> Humification -> Mineralisation"]
  C["Energy Flow"] --> C1["<50% Solar is PAR -> Plants fix 2-10% PAR -> 10% Transfer Law"]
  D["Pyramids"] --> D1["Energy: ALWAYS Upright | Sea Biomass: Inverted | Tree Number: Inverted"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330328',
    chapter_id: BOT12_IDS.biodiversity,
    title: 'Biodiversity Patterns, Threats & Conservation',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Biodiversity (7M est)"] --> A1["Genetic, Species, Ecological | India: 2.4% land -> 8.1% species"]
  A --> A2["Species-Area: log S = log C + Z log A"]
  B["Evil Quartet Losses"] --> B1["Habitat Loss, Over-exploitation, Alien Invasion (Nile Perch), Co-extinction"]
  C["Conservation"] --> C1["In situ: 34 Hotspots (<2% area), Sacred Groves, National Parks"]
  C --> C2["Ex situ: Cryopreservation (-196C), Zoos, Seed Banks"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const BOTANY_12_REM_QUESTIONS: Question[] = [
  // Sexual Reproduction in Flowering Plants (5)
  {
    id: '44444444-4444-4444-8444-444444440366',
    chapter_id: BOT12_IDS.sexualRepro,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'In aquatic plants like **Water hyacinth (*Eichhornia*)** and **Water lily**, pollination occurs by:',
    image_url: null,
    options: [
      'Insects or wind',
      'Water currents beneath the surface (hypohydrophily)',
      'Floating pollen grains on the water surface (epihydrophily)',
      'Cleistogamy only',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Sexual Reproduction in Flowering Plants): In most aquatic plants such as **water hyacinth and water lily**, flowers emerge above the level of water and are pollinated by **insects or wind** as in most land plants.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440367',
    chapter_id: BOT12_IDS.sexualRepro,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which statement is **correct** regarding **geitonogamy**?',
    image_url: null,
    options: [
      'It is functionally cross-pollination involving a pollinating agent, but genetically similar to autogamy',
      'It brings genetically different types of pollen grains to the stigma',
      'It occurs only in cleistogamous flowers without pollinators',
      'It is completely prevented in monoecious plants like maize and castor',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Geitonogamy transfers pollen between different flowers of the **same plant**—functionally cross-pollination (requires a pollinator) but genetically identical to autogamy.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440368',
    chapter_id: BOT12_IDS.sexualRepro,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'A typical mature angiosperm **embryo sac** (*Polygonum* type) is:',
    image_url: null,
    options: [
      '$7$-celled and $8$-nucleate',
      '$8$-celled and $7$-nucleate',
      '$7$-celled and $7$-nucleate',
      '$8$-celled and $8$-nucleate',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Three cells at micropylar end (1 egg + 2 synergids), three antipodals at chalazal end, and one large central cell containing 2 polar nuclei make it **$7$-celled and $8$-nucleate**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440369',
    chapter_id: BOT12_IDS.sexualRepro,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Residual, persistent **nucellus** present in some seeds like **black pepper and beet** is termed:',
    image_url: null,
    options: ['Perisperm', 'Pericarp', 'Scutellum', 'Coleoptile'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Occasionally, in some seeds such as **black pepper and beet**, remnants of nucellus are persistent; this residual, persistent nucellus is the **perisperm** ($2n$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440370',
    chapter_id: BOT12_IDS.sexualRepro,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which special cellular thickenings at the **micropylar tip of synergids** play an important role in guiding the pollen tube into the synergid?',
    image_url: null,
    options: [
      'Filiform apparatus',
      'Tapetum',
      'Germ pores',
      'Sporopollenin',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Synergids have special cellular thickenings at the micropylar tip called **filiform apparatus**, which guide the pollen tube into the synergid.',
    difficulty: 'easy',
  },

  // Principles of Inheritance and Variation (5)
  {
    id: '44444444-4444-4444-8444-444444440371',
    chapter_id: BOT12_IDS.inheritance,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'In **garden pea**, the gene $B$ controls both seed shape and starch grain size. What does a heterozygote ($Bb$) exhibit for **seed shape** vs **starch grain size**?',
    image_url: null,
    options: [
      'Complete dominance for seed shape (round), but incomplete dominance for starch grain size (intermediate)',
      'Incomplete dominance for seed shape, but complete dominance for starch grain size',
      'Co-dominance for both seed shape and starch grain size',
      'Complete dominance for both traits',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Principles of Inheritance and Variation): $Bb$ seeds are round (so round is completely dominant over wrinkled), whereas starch grains in $Bb$ are of **intermediate size** (incomplete dominance).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440372',
    chapter_id: BOT12_IDS.inheritance,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'How do **Sickle-cell anaemia** and **Thalassemia** differ?',
    image_url: null,
    options: [
      'Sickle-cell anaemia is a qualitative problem of synthesising an incorrectly functioning globin, whereas thalassemia is a quantitative problem of synthesising too few globin molecules',
      'Sickle-cell anaemia is X-linked recessive, whereas thalassemia is autosomal dominant',
      'Both are chromosomal aneuploidies',
      'Thalassemia is caused by a single substitution GAG to GUG at the 6th codon',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Thalassemia differs from sickle-cell anaemia in that the former is a **quantitative** problem of synthesising too few globin molecules while the latter is a **qualitative** problem of synthesising an incorrectly functioning globin.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440373',
    chapter_id: BOT12_IDS.inheritance,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'Who used the frequency of recombination between gene pairs on the same chromosome as a measure of distance between genes and **mapped their position**?',
    image_url: null,
    options: [
      'Alfred Sturtevant',
      'T.H. Morgan',
      'Walter Sutton',
      'Theodor Boveri',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: T.H. Morgan’s student **Alfred Sturtevant** used recombination frequency as a measure of distance between genes and constructed the first genetic map.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440374',
    chapter_id: BOT12_IDS.inheritance,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Which chromosomal disorder has karyotype **$47, XXY$** (an additional copy of X-chromosome) leading to overall masculine development with **gynaecomastia**?',
    image_url: null,
    options: [
      'Klinefelter’s Syndrome',
      'Turner’s Syndrome ($45, XO$)',
      'Down’s Syndrome (Trisomy 21)',
      'Phenylketonuria',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **Klinefelter’s Syndrome** ($47, XXY$) results in sterile males with feminine characters such as gynaecomastia (development of breast).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440375',
    chapter_id: BOT12_IDS.inheritance,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'In **honey bees**, which statement is **true** regarding sex determination?',
    image_url: null,
    options: [
      'Males (drones, $n=16$) develop parthenogenetically and produce sperms by mitosis; they have no father but have a grandfather',
      'Males are diploid ($2n=32$) and females are haploid ($n=16$)',
      'Sex is determined by $ZZ-ZW$ mechanism',
      'Males produce sperms by meiosis',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: In haplodiploid honey bees, unfertilized eggs develop by parthenogenesis into haploid males ($n=16$), which produce sperms by mitosis and do not have fathers or sons, but have grandfathers and grandsons.',
    difficulty: 'medium',
  },

  // Microbes in Human Welfare (5)
  {
    id: '44444444-4444-4444-8444-444444440376',
    chapter_id: BOT12_IDS.microbes,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Match the bioactive molecule with its microbial source: (i) **Cyclosporin A**, (ii) **Statins**, (iii) **Streptokinase**.',
    image_url: null,
    options: [
      '(i) *Trichoderma polysporum*, (ii) *Monascus purpureus*, (iii) *Streptococcus*',
      '(i) *Monascus purpureus*, (ii) *Trichoderma polysporum*, (iii) *Aspergillus niger*',
      '(i) *Penicillium notatum*, (ii) *Saccharomyces cerevisiae*, (iii) *Lactobacillus*',
      '(i) *Propionibacterium sharmanii*, (ii) *Streptococcus*, (iii) *Monascus purpureus*',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Microbes in Human Welfare): Cyclosporin A (immunosuppressant) = *Trichoderma polysporum*; Statins (blood-cholesterol lowering) = *Monascus purpureus*; Streptokinase (clot buster) = *Streptococcus*.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440377',
    chapter_id: BOT12_IDS.microbes,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Why are **Baculoviruses** (genus *Nucleopolyhedrovirus*) considered excellent candidates for species-specific, narrow-spectrum insecticidal applications in **IPM**?',
    image_url: null,
    options: [
      'They have no negative impacts on plants, mammals, birds, fish, or even non-target insects',
      'They kill all arthropods broadly including ladybirds and honey bees',
      'They fix atmospheric nitrogen in paddy fields',
      'They degrade plastic waste in anaerobic sludge digesters',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Baculoviruses (*Nucleopolyhedrovirus*) are species-specific, narrow-spectrum biocontrol agents with **no negative impacts** on non-target organisms, making them ideal for Integrated Pest Management (IPM).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440378',
    chapter_id: BOT12_IDS.microbes,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'In **secondary sewage treatment**, what are **flocs** and what happens to **BOD** during aeration?',
    image_url: null,
    options: [
      'Masses of bacteria associated with fungal filaments forming mesh-like structures; BOD is significantly reduced',
      'Inorganic grit and pebbles; BOD increases',
      'Methanogenic archaebacteria only; BOD doubles',
      'Pure viral particles; BOD remains unchanged',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Vigorous growth of useful aerobic microbes into **flocs** (bacteria + fungal filaments) consumes major organic matter in effluent, significantly **reducing BOD**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440379',
    chapter_id: BOT12_IDS.microbes,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'The fungal symbiont in **mycorrhiza** (many members of genus ***Glomus***) primarily absorbs which mineral nutrient from soil and passes it to the plant?',
    image_url: null,
    options: ['Phosphorus', 'Nitrogen gas directly', 'Sodium', 'Cadmium'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Fungal symbiont in mycorrhiza (*Glomus*) absorbs **phosphorus** from soil and passes it to the plant, while also conferring resistance to root-borne pathogens and salinity/drought tolerance.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440380',
    chapter_id: BOT12_IDS.microbes,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which gases are produced by **methanogens** inside an **anaerobic sludge digester** or biogas plant?',
    image_url: null,
    options: [
      'Methane ($CH_4$), Hydrogen sulphide ($H_2S$), and Carbon dioxide ($CO_2$)',
      'Oxygen ($O_2$) and Nitrogen ($N_2$) only',
      'Carbon monoxide ($CO$) and Ozone ($O_3$)',
      'Ammonia ($NH_3$) and Helium ($He$)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Anaerobic bacteria digesting activated sludge produce a mixture of **methane, hydrogen sulphide, and carbon dioxide** (biogas).',
    difficulty: 'easy',
  },

  // Biotechnology and its Applications (5)
  {
    id: '44444444-4444-4444-8444-444444440381',
    chapter_id: BOT12_IDS.biotechApps,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Which *Bacillus thuringiensis* crystal protein genes control **cotton bollworms** vs **corn borer** respectively?',
    image_url: null,
    options: [
      '*cryIAc* and *cryIIAb* control cotton bollworms; *cryIAb* controls corn borer',
      '*cryIAb* controls cotton bollworms; *cryIAc* controls corn borer',
      '*cryIIAb* controls corn borer only; *cryIAb* controls nematode *Meloidogyne*',
      '*lacZ* controls bollworms; *rop* controls corn borer',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Biotechnology and its Applications): Proteins encoded by ***cryIAc* and *cryIIAb*** control **cotton bollworms**, whereas ***cryIAb*** controls **corn borer**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440382',
    chapter_id: BOT12_IDS.biotechApps,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Why does the **Bt protoxin** NOT kill the *Bacillus* bacterium itself, yet proves fatal to the ingesting insect?',
    image_url: null,
    options: [
      'It exists as an inactive protoxin in the bacterium and converts to an active form due to the alkaline pH of the insect gut',
      'It is activated by the acidic pH of the insect stomach',
      'Bacteria possess cellulose cell walls impervious to toxin',
      'The toxin only binds to insect chitin exoskeleton externally',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Bt toxin exists as inactive **protoxins**; once ingested by an insect, the **alkaline pH of the gut** solubilizes the crystals and activates the toxin, creating pores in midgut epithelial cells.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440383',
    chapter_id: BOT12_IDS.biotechApps,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'How did **Eli Lilly (1983)** prepare genetically engineered human insulin (**Humulin**)?',
    image_url: null,
    options: [
      'Prepared two DNA sequences corresponding to A and B chains separately in *E. coli* plasmids and joined them by disulphide bonds',
      'Expressed full pro-insulin with C-peptide in *E. coli* without removing C-peptide',
      'Isolated insulin directly from transgenic cow Rosie’s milk',
      'Used RNA interference to silence pancreatic glucagon',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Eli Lilly prepared two DNA sequences corresponding to **A and B chains** of human insulin, introduced them in plasmids of *E. coli* separately, and combined the extracted chains by creating **disulphide bonds**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440384',
    chapter_id: BOT12_IDS.biotechApps,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'In **autoradiography** used for molecular diagnosis of a genetic disorder, why does a **mutated gene NOT appear** on the photographic film?',
    image_url: null,
    options: [
      'The radioactive single-stranded probe does not have complementarity with the mutated gene and fails to hybridize',
      'Mutated genes destroy X-ray film silver halides',
      'PCR degrades all mutated DNA strands',
      'ELISA antibodies block probe binding',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: The clone having the **mutated gene** will NOT appear on the photographic film because the radioactive probe does not have complementarity with the mutated gene.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440385',
    chapter_id: BOT12_IDS.biotechApps,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'In **1997**, the first transgenic cow **Rosie** produced human protein-enriched milk ($2.4\\text{ g/L}$) containing:',
    image_url: null,
    options: [
      'Human alpha-lactalbumin',
      'Human $\\alpha$-1-antitrypsin',
      'Human insulin',
      'Adenosine deaminase (ADA)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Rosie (1997) produced milk containing **human alpha-lactalbumin** ($2.4\\text{ g/L}$), nutritionally more balanced for human babies than natural cow-milk.',
    difficulty: 'easy',
  },

  // Organisms and Populations (5)
  {
    id: '44444444-4444-4444-8444-444444440386',
    chapter_id: BOT12_IDS.organismsPop,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'In the **Verhulst–Pearl Logistic Growth** equation $\\dfrac{dN}{dt} = rN\\left(\\dfrac{K-N}{K}\\right)$, what does $K$ represent and when does growth rate become **zero**?',
    image_url: null,
    options: [
      'Carrying capacity; growth rate becomes zero when population density $N$ equals $K$',
      'Intrinsic rate of natural increase; growth rate is maximum at $N = K$',
      'Mortality rate; growth rate is zero at $N = K/2$',
      'Environmental resistance; growth curve is J-shaped',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Organisms and Populations): $K$ is **carrying capacity** (maximum individuals a habitat can support). When $N = K$, $(K-N)/K = 0$, so $dN/dt = 0$ (asymptote).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440387',
    chapter_id: BOT12_IDS.organismsPop,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which population interaction is shown by (i) **An orchid growing as an epiphyte on a mango branch** and (ii) **Clown fish living among stinging tentacles of sea anemone**?',
    image_url: null,
    options: [
      'Commensalism ($+, 0$)',
      'Mutualism ($+, +$)',
      'Amensalism ($-, 0$)',
      'Parasitism ($+, -$)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: In both examples, one species (orchid / clown fish) benefits while the other (mango tree / sea anemone) derives no apparent benefit nor harm — **Commensalism ($+, 0$)**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440388',
    chapter_id: BOT12_IDS.organismsPop,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'How does the Mediterranean orchid ***Ophrys*** ensure pollination by a specific species of bee?',
    image_url: null,
    options: [
      'Sexual deceit: one petal mimics the female bee in size, colour, and markings, inducing pseudocopulation',
      'Provides abundant nectar and edible pollen rewards',
      'Traps the bee inside a cleistogamous flower',
      'Produces poisonous cardiac glycosides',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: *Ophrys* employs **sexual deceit** — one petal of its flower bears an uncanny resemblance to the female bee, and the male bee pseudocopulates with it, dusting/transferring pollen.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440389',
    chapter_id: BOT12_IDS.organismsPop,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'MacArthur showed that **five closely related species of warblers** living on the same tree could avoid competition and co-exist due to:',
    image_url: null,
    options: [
      'Behavioural differences in their foraging activities (resource partitioning)',
      'Mutualistic nitrogen fixation',
      'Brood parasitism',
      'Unlimited food supply (exponential growth)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Rather than competitive exclusion, **resource partitioning** (different times/foraging patterns on the same tree) allowed all 5 warbler species to co-exist.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440390',
    chapter_id: BOT12_IDS.organismsPop,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'In a pond there were $20$ lotus plants last year and through reproduction $8$ new plants are added. What is the **birth rate** of the lotus population?',
    image_url: null,
    options: [
      '$0.4$ offspring per lotus per year',
      '$2.5$ offspring per lotus per year',
      '$0.8$ offspring per lotus per year',
      '$8.0$ offspring per lotus per year',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Birth rate = $8 / 20 = 0.4$ offspring per lotus per year.',
    difficulty: 'easy',
  },

  // Ecosystem (5)
  {
    id: '44444444-4444-4444-8444-444444440391',
    chapter_id: BOT12_IDS.ecosystem,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Out of the total incident solar radiation, what proportion is **Photosynthetically Active Radiation (PAR)**, and how much of PAR do plants actually capture?',
    image_url: null,
    options: [
      'Less than $50\\%$ is PAR; plants capture only $2-10\\%$ of PAR',
      'More than $80\\%$ is PAR; plants capture $50\\%$ of PAR',
      'Exactly $10\\%$ is PAR; plants capture $90\\%$ of PAR',
      'Less than $10\\%$ is PAR; plants capture $100\\%$ of PAR',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Ecosystem): Of the incident solar radiation, **less than $50\\%$** is PAR, and plants capture only **$2-10\\%$ of the PAR**, sustaining the entire living world.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440392',
    chapter_id: BOT12_IDS.ecosystem,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which ecological pyramid is **always upright** and can **never be inverted**, and which pyramid is generally **inverted in a sea** ecosystem?',
    image_url: null,
    options: [
      'Pyramid of Energy is always upright; Pyramid of Biomass is inverted in sea',
      'Pyramid of Biomass is always upright; Pyramid of Energy is inverted in sea',
      'Pyramid of Number is always upright; Pyramid of Energy is inverted on land',
      'All three pyramids are inverted in sea ecosystems',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **Pyramid of energy** is always upright because energy is always lost as heat at each step. **Pyramid of biomass in sea** is generally inverted because fish biomass far exceeds phytoplankton biomass.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440393',
    chapter_id: BOT12_IDS.ecosystem,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'Which chemical composition of detritus and environmental conditions **slow down** the rate of decomposition?',
    image_url: null,
    options: [
      'Detritus rich in lignin and chitin, low temperature, and anaerobiosis',
      'Detritus rich in nitrogen and water-soluble sugars, warm temperature, and high oxygen',
      'High moisture and neutral soil pH',
      'Presence of earthworms (fragmentation)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Decomposition rate is **slower** if detritus is rich in **lignin and chitin**, and inhibited by **low temperature and anaerobiosis**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440394',
    chapter_id: BOT12_IDS.ecosystem,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'What is the annual **Net Primary Productivity (NPP)** of the whole biosphere, and how much of it is contributed by the **oceans** (which cover ~70% of Earth’s surface)?',
    image_url: null,
    options: [
      'Total $170\\text{ billion tons}$; oceans contribute only $55\\text{ billion tons}$',
      'Total $170\\text{ billion tons}$; oceans contribute $115\\text{ billion tons}$',
      'Total $55\\text{ billion tons}$; oceans contribute $40\\text{ billion tons}$',
      'Total $500\\text{ billion tons}$; oceans contribute $350\\text{ billion tons}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Annual NPP of the whole biosphere is approx. **$170\\text{ billion tons}$** (dry weight), of which oceans contribute only **$55\\text{ billion tons}$** ($115\\text{ billion tons}$ on land).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440395',
    chapter_id: BOT12_IDS.ecosystem,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'During **decomposition**, the process by which water-soluble inorganic nutrients go down into the soil horizon and get precipitated as unavailable salts is called:',
    image_url: null,
    options: ['Leaching', 'Fragmentation', 'Catabolism', 'Mineralisation'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **Leaching** carries water-soluble inorganic nutrients down into the soil horizon where they precipitate as unavailable salts.',
    difficulty: 'easy',
  },

  // Biodiversity and Conservation (5)
  {
    id: '44444444-4444-4444-8444-444444440396',
    chapter_id: BOT12_IDS.biodiversity,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'In Alexander von Humboldt’s **Species–Area relationship** $\\log S = \\log C + Z\\log A$, what is the slope $Z$ for **frugivorous birds and mammals in tropical forests** of different continents?',
    image_url: null,
    options: ['$1.15$', '$0.15$', '$0.1 - 0.2$', '$0.05$'],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Biodiversity and Conservation): For very large areas like entire continents, $Z$ is $0.6-1.2$; specifically for **frugivorous birds and mammals** in tropical forests, the slope is **$1.15$**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440397',
    chapter_id: BOT12_IDS.biodiversity,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which of the following is an **ex situ** biodiversity conservation strategy?',
    image_url: null,
    options: [
      'Cryopreservation of gametes at $-196^\\circ\\text{C}$ in liquid nitrogen and Botanical gardens',
      'Biodiversity hotspots (Western Ghats, Indo-Burma, Himalaya)',
      'Sacred groves in Khasi and Jaintia Hills',
      'National Parks and Biosphere Reserves',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **Cryopreservation**, zoological parks, botanical gardens, wildlife safari parks, and seed banks are **ex situ** (off-site) conservation methods; hotspots, sacred groves, and national parks are *in situ*.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440398',
    chapter_id: BOT12_IDS.biodiversity,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'Introduction of **Nile perch** into Lake Victoria (East Africa) led eventually to the extinction of an ecologically unique assemblage of more than $200$ species of:',
    image_url: null,
    options: [
      'Cichlid fish',
      'African catfish (*Clarias gariepinus*)',
      'Steller’s sea cow',
      'Passenger pigeons',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Nile perch introduced into Lake Victoria caused the extinction of $>200$ species of native **cichlid fish** (classic example of Alien species invasion).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440399',
    chapter_id: BOT12_IDS.biodiversity,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Although **India** has only **$2.4\\%$** of the world’s land area, its share of the global species diversity is an impressive:',
    image_url: null,
    options: ['$8.1\\%$', '$2.4\\%$', '$14.0\\%$', '$22.0\\%$'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: India has $2.4\\%$ of the world’s land area and **$8.1\\%$** of global species diversity, making it one of the 12 mega-diversity countries.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440400',
    chapter_id: BOT12_IDS.biodiversity,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which medicinal plant growing in different Himalayan ranges shows genetic variation in terms of the potency and concentration of the active chemical **reserpine**?',
    image_url: null,
    options: [
      '*Rauwolfia vomitoria*',
      '*Atropa belladonna*',
      '*Papaver somniferum*',
      '*Parthenium hysterophorus*',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **Genetic diversity** is illustrated by *Rauwolfia vomitoria* growing in different Himalayan ranges showing variations in potency and concentration of **reserpine**.',
    difficulty: 'easy',
  },
];
