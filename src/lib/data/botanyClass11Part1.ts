import type { Mindmap, Question, Synopsis } from '../../types/database';

const BOT11_IDS = {
  livingWorld: '00000000-0000-4000-8003-000000110001',
  bioClass: '00000000-0000-4000-8003-000000110002',
  plantKingdom: '00000000-0000-4000-8003-000000110003',
  morphology: '00000000-0000-4000-8003-000000110004',
  anatomy: '00000000-0000-4000-8003-000000110005',
  cellUnit: '00000000-0000-4000-8003-000000110006',
} as const;

export const BOTANY_11_PART1_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220311',
    chapter_id: BOT11_IDS.livingWorld,
    markdown_content: `# The Living World

## 1. Diversity & Binomial Nomenclature
- **Biodiversity:** Known and described species range between **$1.7-1.8$ million**.
- **Binomial Nomenclature:** Given by **Carolus Linnaeus** (*Systema Naturae*). Codes: **ICBN** (Botanical) & **ICZN** (Zoological).
- **4 Universal Rules:**
  1. Biological names are generally in **Latin** and written in **italics** (or separately underlined when handwritten).
  2. First word = **Genus** (capital first letter); Second word = **specific epithet** (small first letter).
  3. **Author citation** appears after specific epithet in abbreviated Roman script (e.g., *Mangifera indica* Linn.).
  4. Name must be Latinised regardless of origin.

---

## 2. Taxonomic Categories (Obligate Hierarchy)
**Kingdom $\\leftarrow$ Phylum / Division $\\leftarrow$ Class $\\leftarrow$ Order $\\leftarrow$ Family $\\leftarrow$ Genus $\\leftarrow$ Species**
- **Ascending Order:** Common characters **decrease**; complexity of classification increases.
- **Plants use Division** instead of Phylum.

| Organism | Biological Name | Genus | Family | Order | Class | Phylum / Division |
|---|---|---|---|---|---|---|
| **Man** | *Homo sapiens* | *Homo* | Hominidae | Primata | Mammalia | Chordata |
| **Housefly** | *Musca domestica* | *Musca* | Muscidae | Diptera | Insecta | Arthropoda |
| **Mango** | *Mangifera indica* | *Mangifera* | Anacardiaceae | Sapindales | Dicotyledonae | Angiospermae |
| **Wheat** | *Triticum aestivum* | *Triticum* | Poaceae | Poales | Monocotyledonae | Angiospermae |

---

## 3. Systematics & Taxonomy Basics
- **Taxonomy:** Characterisation $\\to$ Identification $\\to$ Classification $\\to$ Nomenclature.
- **Systematics** (Latin *systema* = systematic arrangement): Includes identification, nomenclature, classification **plus evolutionary relationships** between organisms.
`,
    trap_lines: [
      'Author name at the end of a scientific name (e.g., Linn. in Mangifera indica Linn.) is NOT italicised—it is written in abbreviated Roman script.',
      'When handwritten, Genus and specific epithet MUST be underlined SEPARATELY, not as a single continuous underline.',
      'As we go HIGHER from Species to Kingdom, the number of common characteristics DECREASES (highest common traits at Species level).',
      'Plants use the category DIVISION, whereas animals use PHYLUM.',
      'Order for Mango is Sapindales and Family is Anacardiaceae; Order for Wheat is Poales and Family is Poaceae.',
      'Family suffix in plants generally ends in -aceae (e.g., Solanaceae, Convolvulaceae); Order ends in -ales (e.g., Polymoniales).',
      'Systematics differs from basic taxonomy by explicitly taking EVOLUTIONARY relationships into account.',
      'ICBN stands for International Code for Botanical Nomenclature (not Biological).',
      'Order Carnivora includes BOTH Felidae (cats) and Canidae (dogs); Order Polymoniales includes Convolvulaceae and Solanaceae based mainly on floral characters.',
      'Number of known and described species is 1.7 to 1.8 million.',
    ],
    revision_capsule: [
      'Binomial Nomenclature = Carolus Linnaeus (Systema Naturae).',
      'Hierarchy: Species -> Genus -> Family -> Order -> Class -> Phylum/Division -> Kingdom.',
      'Common characters ↑ as you go down toward Species.',
      'Mango = Mangifera indica (Anacardiaceae, Sapindales, Dicotyledonae).',
      'Wheat = Triticum aestivum (Poaceae, Poales, Monocotyledonae).',
      'Housefly = Musca domestica (Muscidae, Diptera, Insecta).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220312',
    chapter_id: BOT11_IDS.bioClass,
    markdown_content: `# Biological Classification

## 1. Five Kingdom Classification (R.H. Whittaker, 1969)
Criteria: **Cell structure, body organisation, mode of nutrition, reproduction, and phylogenetic relationships**.

| Kingdom | Cell Type & Wall | Nuclear Membrane | Mode of Nutrition |
|---|---|---|---|
| **Monera** | Prokaryotic; Non-cellulosic (Polysaccharide + Amino acid) | Absent | Autotrophic (chemo/photo) & Heterotrophic |
| **Protista** | Eukaryotic; Present in some | Present | Autotrophic & Heterotrophic |
| **Fungi** | Eukaryotic; **Chitin** & polysaccharides | Present | Heterotrophic (Saprophytic/Parasitic) |
| **Plantae** | Eukaryotic; **Cellulose** | Present | Autotrophic (Photosynthetic) |
| **Animalia** | Eukaryotic; Absent | Present | Heterotrophic (Holozoic) |

---

## 2. Monera, Protista & Fungi Highlights
- **Archaebacteria:** Differ in **cell wall structure** (survive extreme habitats): **Methanogens** (marshy areas & ruminant gut $\\to$ biogas), **Halophiles** (salty), **Thermoacidophiles** (hot springs).
- **Eubacteria:** **Cyanobacteria** (*Nostoc, Anabaena* fix $N_2$ in **heterocysts**); **Mycoplasma** (completely **lack cell wall**, smallest living cells, survive **without oxygen**).
- **Protista:** **Chrysophytes** (Diatoms — **siliceous indestructible cell walls**, chief producers in oceans), **Dinoflagellates** (2 flagella, *Gonyaulax* red tides), **Euglenoids** (protein-rich **pellicle** instead of cell wall; mixotrophic), **Slime moulds** (plasmodium without cell wall, spores with true walls), **Protozoans** (*Amoeboid, Flagellated, Ciliated, Sporozoan*).
- **Fungi Classes:** **Phycomycetes** (aseptate, coenocytic — *Mucor, Rhizopus, Albugo*), **Ascomycetes** (sac fungi, conidia exogenous, ascospores endogenous — *Aspergillus, Claviceps, Neurospora*), **Basidiomycetes** (club fungi, basidiospores exogenous, **no sex organs, dikaryophase** — *Agaricus, Ustilago, Puccinia*), **Deuteromycetes** (imperfect fungi, only asexual conidia known — *Alternaria, Colletotrichum, Trichoderma*).

---

## 3. Viruses, Viroids, Prions & Lichens (Updated NCERT)
- **Viruses:** **D.J. Ivanowsky (1892)** recognized tobacco mosaic microbes smaller than bacteria; **M.W. Beijerinek (1898)** called extract *Contagium vivum fluidum*; **W.M. Stanley (1935)** crystallized TMV (mainly proteins). Plant viruses usually have **ssRNA**; bacteriophages usually have **dsDNA**.
- **Viroids (T.O. Diener, 1971):** Free **low-molecular-weight RNA** WITHOUT protein coat; cause **Potato spindle tuber disease**.
- **Prions (Updated NCERT):** Abnormally folded **protein** (similar size to viruses) causing neurological diseases: **Bovine Spongiform Encephalopathy (BSE / mad cow disease)** in cattle and its analogous variant **Creutzfeldt-Jakob Disease (CJD)** in humans!
- **Lichens:** Symbiotic association of **Phycobiont** (algae — prepares food) and **Mycobiont** (fungi — shelter & mineral/water absorption); very good **pollution indicators** (do NOT grow in $SO_2$-polluted areas).
`,
    trap_lines: [
      'UPDATED NCERT: Prions are abnormally folded proteins causing BSE (mad cow disease) in cattle and Creutzfeldt-Jakob Disease (CJD) in humans.',
      'Mycoplasma completely lack a cell wall, are the smallest living cells known, and CAN SURVIVE WITHOUT OXYGEN.',
      'In Whittaker 5-Kingdom system, Chlamydomonas and Chlorella (unicellular algae with cell wall) were moved to Protista alongside Paramoecium and Amoeba (which lack cell walls).',
      'Phycomycetes have ASEPTATE and COENOCYTIC mycelium; Ascomycetes, Basidiomycetes, and Deuteromycetes have SEPTATE and BRANCHED mycelium.',
      'In Ascomycetes, asexual CONIDIA are produced EXOGENOUSLY while sexual ASCOSPORES are produced ENDOGENOUSLY inside asci.',
      'In Basidiomycetes, sex organs are ABSENT and basidiospores are produced EXOGENOUSLY on the basidium.',
      'Deuteromycetes are called imperfect fungi because ONLY their asexual/vegetative phase is known (once sexual stage is discovered, they move to Ascomycetes or Basidiomycetes).',
      'Viroids (T.O. Diener, 1971) contain ONLY free low-molecular-weight RNA with NO protein coat.',
      'No virus contains BOTH RNA and DNA; plant-infecting viruses generally have single-stranded RNA.',
      'Diatomaceous earth is formed by SILICA-embedded indestructible cell walls of Diatoms (Chrysophytes).',
    ],
    revision_capsule: [
      'Archaebacteria survive extremes due to unique cell wall structure.',
      'Cyanobacteria fix N2 in specialized cells called Heterocysts (Nostoc, Anabaena).',
      'Diatoms = Chief producers in oceans | Gonyaulax = Red tides.',
      'Phycomycetes (coenocytic) | Ascomycetes (Neurospora) | Basidiomycetes (no sex organs) | Deuteromycetes (conidia only).',
      'Viroids = Free RNA (PSTV) | Prions = Infectious folded protein (BSE, CJD).',
      'Lichens = Algae + Fungi (SO2 pollution indicators).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220313',
    chapter_id: BOT11_IDS.plantKingdom,
    markdown_content: `# Plant Kingdom

## 1. Classification Systems & Algae
- **Artificial (Linnaeus):** Gross superficial morphological characters (vegetative & androecium).
- **Natural (Bentham & Hooker):** External + internal features (ultrastructure, anatomy, embryology, phytochemistry).
- **Phylogenetic:** Evolutionary relationships (**Numerical taxonomy**, **Cytotaxonomy**, **Chemotaxonomy**).

| Algae Class | Major Pigments | Stored Food | Cell Wall | Flagella |
|---|---|---|---|---|
| **Chlorophyceae** (Green) | Chl $a, b$ | **Starch** (Pyrenoids) | Cellulose + outer pectose | $2-8$, equal, **apical** |
| **Phaeophyceae** (Brown) | Chl $a, c$, **Fucoxanthin** | **Mannitol & Laminarin** | Cellulose + **Algin** | $2$, unequal, **lateral** |
| **Rhodophyceae** (Red) | Chl $a, d$, **r-Phycoerythrin** | **Floridean starch** | Cellulose, pectin & polysulphate esters | **Absent** |

---

## 2. Bryophytes, Pteridophytes, Gymnosperms & Angiosperms
- **Bryophytes ("Amphibians of Plant Kingdom"):** Dominant phase = **Gametophyte** ($n$); sporophyte ($2n$) is attached & dependent.
  - **Liverworts (*Marchantia*):** Thalloid, dorsiventral, asexual **gemmae** in gemma cups.
  - **Mosses (*Funaria, Polytrichum, Sphagnum*):** Two gametophytic stages — creeping green **Protonema** (from spore) and upright **Leafy stage** (from lateral bud). *Sphagnum* provides **peat**.
- **Pteridophytes:** First terrestrial plants with **vascular tissues** (xylem & phloem). Dominant phase = **Sporophyte** ($2n$); **Prothallus** is small, multicellular, free-living, photosynthetic gametophyte requiring cool, damp places.
  - **Homosporous** (most) vs **Heterosporous** (*Selaginella, Salvinia* $\\to$ **precursor to seed habit**!).
  - 4 Classes: Psilopsida (*Psilotum*), Lycopsida (*Selaginella, Lycopodium*), Sphenopsida (*Equisetum*), Pteropsida (*Dryopteris, Pteris, Adiantum*).
- **Gymnosperms ("Naked Seeds"):** No ovary wall before or after fertilization; **ovules remain exposed**.
  - *Pinus*: **Mycorrhiza**; monoecious (male & female cones on same tree).
  - *Cycas*: **Coralloid roots** ($N_2$-fixing cyanobacteria); dioecious (male cones & megasporophylls on different trees).
  - **Gametophytes do NOT have an independent free-living existence** in Gymnosperms and Angiosperms.
- **Angiosperms:** Double fertilization (**Syngamy** $\\to 2n$ Zygote; **Triple fusion** $\\to 3n$ PEN).
`,
    trap_lines: [
      'In Rhodophyceae (Red algae), motile flagellated stages are COMPLETELY ABSENT (even gametes and spores are non-motile).',
      'Agar is obtained from Gelidium and Gracilaria (Red algae); Algin is from Brown algae; Carrageen is from Red algae.',
      'Chlorella (unicellular green alga rich in proteins) is used as food supplement even by space travellers.',
      'In Bryophytes, the main plant body is HAPLOID gametophyte; in Pteridophytes, Gymnosperms, and Angiosperms, the main plant body is DIPLOID sporophyte.',
      'Heterospory (producing microspores and megaspores) in Selaginella and Salvinia is considered a PRECURSOR TO THE SEED HABIT.',
      'In Pteridophytes, BOTH gametophyte (prothallus) and sporophyte are free-living and independent (except retention of female gametophyte in heterosporous forms).',
      'In Gymnosperms, male and female gametophytes DO NOT have an independent free-living existence (retained within sporangia on sporophytes).',
      'Pinus has mycorrhizal fungal association and is MONOECIOUS; Cycas has coralloid roots with N2-fixing cyanobacteria and is DIOECIOUS.',
      'Floridean starch (Red algae) is very similar to AMYLOPECTIN and GLYCOGEN in structure.',
      'Cones/strobili are found in Selaginella and Equisetum among Pteridophytes.',
    ],
    revision_capsule: [
      'Green (Chl a,b | Starch | Apical flagella) | Brown (Chl a,c + Fucoxanthin | Mannitol/Laminarin | Lateral) | Red (Chl a,d + Phycoerythrin | Floridean starch | No flagella).',
      'Bryophyte Moss: Spore -> Protonema -> Leafy stage (bearing sex organs).',
      'Heterosporous Pteridophytes = Selaginella & Salvinia (seed habit precursor).',
      'Pinus = Mycorrhiza + Monoecious | Cycas = Coralloid roots + Dioecious.',
      'Gymnosperms have naked ovules (no ovary wall) & haploid endosperm (pre-fertilization).',
      'Angiosperms = Double fertilization (2n zygote + 3n PEN).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220314',
    chapter_id: BOT11_IDS.morphology,
    markdown_content: `# Morphology of Flowering Plants

## 1. Root, Stem, Leaf & Inflorescence
- **Root Regions:** Root cap $\\to$ Meristematic activity $\\to$ Elongation (responsible for root growth in length) $\\to$ Maturation (bears **root hairs**).
- **Root Types:** **Tap root** (Mustard), **Fibrous root** (Wheat — from base of stem), **Adventitious root** (Grass, *Monstera*, Banyan — from parts other than radicle).
- **Phyllotaxy:** **Alternate** (China rose, Mustard, Sunflower), **Opposite** (*Calotropis*, Guava), **Whorled** (*Alstonia*).
- **Inflorescence:** **Racemose** (main axis continues to grow; flowers **acropetal**) vs **Cymose** (main axis terminates in flower; flowers **basipetal**).

---

## 2. Flower Symmetry, Ovary Position, Aestivation & Placentation

| Feature | Types & High-Yield Examples |
|---|---|
| **Symmetry** | **Actinomorphic** (radial — Mustard, *Datura*, Chilli); **Zygomorphic** (bilateral — Pea, Gulmohur, Bean, *Cassia*); **Asymmetric** (*Canna*) |
| **Ovary Position** | **Hypogynous / Superior** (Mustard, China rose, Brinjal); **Perigynous / Half-inferior** (Plum, Rose, Peach); **Epigynous / Inferior** (Guava, Cucumber, ray florets of Sunflower) |
| **Aestivation** | **Valvate** (*Calotropis*); **Twisted** (China rose, Lady's finger, Cotton); **Imbricate** (*Cassia*, Gulmohur); **Vexillary/Papilionaceous** (Pea, Bean: standard $\\to$ wings $\\to$ keel) |
| **Stamens** | **Epipetalous** (Brinjal), **Epiphyllous** (Lily); **Monoadelphous** (China rose), **Diadelphous** (Pea: $(9)+1$), **Polyadelphous** (Citrus); Variation in length (*Salvia*, Mustard) |
| **Placentation** | **Marginal** (Pea), **Axile** (China rose, Tomato, Lemon), **Parietal** (Mustard, *Argemone* — false septum replum), **Free central** (*Dianthus*, Primrose), **Basal** (Sunflower, Marigold) |

---

## 3. Fruit, Seed & Family Solanaceae / NMC Syllabus Families
- **Drupe:** Mango & Coconut (monocarpellary superior ovary, **one-seeded**; mango has fleshy mesocarp & stony endocarp; coconut has **fibrous mesocarp**).
- **Dicot vs Monocot Seed:** Monocot seed (Maize) has **aleurone layer** (proteinaceous, $3n$), single shield-shaped cotyledon (**Scutellum**), **Coleoptile** (plumule sheath), and **Coleorhiza** (radicle sheath).
- **Solanaceae (Potato family):** $\\oplus\\;\\ bisexual\\;\\ K_{(5)}\\;\\widehat{C_{(5)}\\;A_5}\\;\\underline{G}_{(2)}$ (bicarpellary, syncarpous, superior, **obliquely placed ovary** with swollen placenta, axile placentation, persistent calyx).
- **Brassicaceae (Mustard):** $\\oplus\\;\\ bisexual\\;\\ K_{2+2}\\;C_4\\;A_{2+4}\\;\\underline{G}_{(2)}$ (tetradynamous stamens, parietal placentation with false septum).
`,
    trap_lines: [
      'The zone of ELONGATION (not meristematic zone) is primarily responsible for the growth of the root in length; root hairs arise from the zone of MATURATION.',
      'In Coconut and Mango (drupes), the mesocarp is FLESHY in mango and FIBROUS in coconut, while the ENDOCARP is hard/stony in both.',
      'In Parietal placentation (Mustard, Argemone), the ovary is one-chambered initially but becomes two-chambered due to formation of a FALSE SEPTUM (replum).',
      'Free central placentation (Dianthus, Primrose) has ovules borne on a central axis with SEPTA COMPLETELY ABSENT.',
      'In Perigynous flowers (Plum, Rose, Peach), the ovary is HALF INFERIOR; in Epigynous (Guava, Cucumber, Sunflower ray florets), ovary is INFERIOR.',
      'Mustard and Salvia show variation in the length of filaments within a flower (didynamous/tetradynamous).',
      'Castor is a DICOT seed that is ENDOSPERMIC, whereas Bean, Gram, and Pea are non-endospermic dicot seeds.',
      'Orchids are MONOCOT plants whose seeds are NON-ENDOSPERMIC (exception among monocots!).',
      'In Vexillary aestivation (Pea, Bean), the largest posterior petal is Standard (vexillum), two lateral are Wings, and two anterior fused petals form the Keel.',
      'Aleurone layer in monocot seeds (maize) is triploid (3n) and proteinaceous, separating endosperm from the embryo.',
    ],
    revision_capsule: [
      'Symmetry: Actinomorphic (Mustard/Datura/Chilli) | Zygomorphic (Pea/Bean/Gulmohur/Cassia) | Asymmetric (Canna).',
      'Ovary: Superior (Mustard/China rose/Brinjal) | Half-inferior (Plum/Rose/Peach) | Inferior (Guava/Cucumber/Sunflower).',
      'Aestivation: Valvate (Calotropis) | Twisted (China rose/Cotton/Ladys finger) | Imbricate (Cassia/Gulmohur) | Vexillary (Pea).',
      'Placentation: Marginal (Pea) | Axile (Tomato/Lemon/China rose) | Parietal (Mustard/Argemone) | Free central (Dianthus/Primrose) | Basal (Sunflower/Marigold).',
      'Stamens: Monoadelphous (China rose) | Diadelphous (Pea) | Polyadelphous (Citrus).',
      'Monocot seed: Scutellum (cotyledon) + Coleoptile (plumule) + Coleorhiza (radicle) + Aleurone (3n).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220315',
    chapter_id: BOT11_IDS.anatomy,
    markdown_content: `# Anatomy of Flowering Plants

## 1. Tissue Systems (Updated Rationalized NCERT)
1. **Epidermal Tissue System:**
   - Epidermis (parenchymatous, waxy **cuticle** — absent in roots).
   - **Stomata:** Bean-shaped guard cells (dicots) vs **Dumb-bell shaped guard cells** (grasses/monocots). Stomatal apparatus = **stomatal aperture + guard cells + subsidiary cells**.
   - **Root hairs:** **Unicellular** elongations; **Trichomes** (stem): usually **multicellular**, secretory/reduce water loss.
2. **Ground Tissue System:** All tissues except epidermis and vascular bundles (cortex, pericycle, pith, medullary rays; in leaves = **Mesophyll** with chloroplasts).
3. **Vascular Tissue System (Xylem + Phloem):**
   - **Radial:** Xylem & phloem on **different radii** (**Roots**).
   - **Conjoint:** Same radius (**Stems & Leaves**). **Open** (cambium present $\\to$ **Dicot stem**) vs **Closed** (no cambium $\\to$ **Monocot stem**).
   - **Endarch** (protoxylem toward centre $\\to$ **Stems**) vs **Exarch** (protoxylem toward periphery $\\to$ **Roots**).

---

## 2. Dicot vs. Monocot Anatomy Matrix

| Feature | Dicot Root | Monocot Root | Dicot Stem | Monocot Stem |
|---|---|---|---|---|
| **Vascular Bundles** | Radial, **2–4** (diarch to tetrarch) | Radial, **$>6$ (polyarch)** | Conjoint, **open**, arranged in a **ring** | Conjoint, **closed**, **scattered** (sclerenchymatous bundle sheath) |
| **Endodermis** | **Casparian strips** (suberin) | Casparian strips | **Starch sheath** | Absent |
| **Pith** | Small or inconspicuous | **Large, well-developed** | Large parenchymatous | Absent (undifferentiated ground tissue) |
| **Secondary Growth** | Present (vascular cambium) | **Absent** | Present | **Absent** |

---

## 3. Dicot (Dorsiventral) vs. Monocot (Isobilateral) Leaf
- **Dorsiventral (Dicot) Leaf:** More stomata on **abaxial** (lower) surface; mesophyll differentiated into upper **palisade** and lower **spongy** parenchyma; **reticulate venation** $\\to$ varying vascular bundle sizes.
- **Isobilateral (Monocot) Leaf:** Stomata equal on **both** surfaces; **undifferentiated mesophyll**; **parallel venation** $\\to$ nearly similar bundle sizes (except main vein); large, empty, colourless **Bulliform cells** on **adaxial** (upper) epidermis of grasses curl leaves inwards during water stress.
`,
    trap_lines: [
      'In grasses (monocots), guard cells are DUMB-BELL shaped (whereas in dicots they are bean/kidney-shaped).',
      'Root hairs are ALWAYS UNICELLULAR, whereas stem trichomes are usually MULTICELLULAR.',
      'Endodermis of dicot stem is rich in starch grains and is called the STARCH SHEATH (whereas root endodermis has waxy suberin Casparian strips).',
      'Stems show ENDARCH protoxylem (towards pith), whereas Roots show EXARCH protoxylem (towards periphery).',
      'In Monocot stems, phloem parenchyma is ABSENT and water-containing cavities are present within the vascular bundles.',
      'Bulliform cells in grasses are located on the ADAXIAL (upper) epidermis along veins to minimize water loss by curling leaves when flaccid.',
      'Dicot leaves have differentiated Palisade + Spongy mesophyll and MORE stomata on the ABAXIAL (lower) surface.',
      'Monocot roots typically have POLYARCH (>6) xylem bundles and a LARGE, well-developed pith (dicot roots have 2-4 xylem/phloem patches and tiny pith).',
      'Stomatal apparatus consists of THREE parts: stomatal aperture + guard cells + surrounding subsidiary cells.',
      'Pericycle in dicot roots gives rise to BOTH lateral roots AND part of the vascular cambium during secondary growth.',
    ],
    revision_capsule: [
      'Roots = Radial + Exarch | Stems/Leaves = Conjoint + Endarch.',
      'Dicot stem = Open vascular bundles in a ring | Monocot stem = Closed, scattered + no phloem parenchyma.',
      'Dicot root = 2-4 xylem, small pith | Monocot root = Polyarch (>6), large pith.',
      'Grass guard cells = Dumb-bell shaped | Bulliform cells = Adaxial epidermis (leaf curling).',
      'Casparian strips = Suberin in root endodermis.',
      'Dorsiventral leaf = Palisade + Spongy | Isobilateral leaf = Undifferentiated mesophyll.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220316',
    chapter_id: BOT11_IDS.cellUnit,
    markdown_content: `# Cell: The Unit of Life

## 1. Cell Theory & Prokaryotic Cells
- **Cell Theory:** **Schleiden (1838)** & **Schwann (1839)**; **Rudolf Virchow (1855)** added *Omnis cellula-e cellula*.
- **Prokaryotic Cell:** **Mesosome** (infolding of plasma membrane — cell wall formation, DNA replication, respiration, secretion); **70S ribosomes** ($50S + 30S$) form **polysomes** on mRNA; **Inclusion bodies** (phosphate granules, cyanophycean granules, glycogen granules — **no membrane**); **Gas vacuoles** in blue-green, purple & green photosynthetic bacteria.

---

## 2. Eukaryotic Membrane, Endomembrane System & Organelles
- **Fluid Mosaic Model (Singer & Nicolson, 1972):** Quasi-fluid nature of **lipid bilayer** enables **lateral movement** of proteins. Human RBC membrane: **$52\\%$ protein, $40\\%$ lipids**.
- **Endomembrane System (Coordinated):** **ER $\\to$ Golgi apparatus $\\to$ Lysosomes $\\to$ Vacuoles** (Mitochondria, Chloroplasts & Peroxisomes are **NOT** part of endomembrane system).
  - **RER:** Protein synthesis & secretion; **SER:** **Lipid synthesis** & steroid hormones.
  - **Golgi (Camillo Golgi, 1898):** *cis* (forming) face $\\to$ *trans* (maturing) face; site of **glycoproteins & glycolipids** synthesis.
  - **Lysosomes:** Hydrolytic enzymes (**lipases, proteases, carbohydrases**) active at **acidic pH**.
  - **Vacuole:** Bounded by **tonoplast** (active transport of ions **against** concentration gradient); *Amoeba* has **contractile vacuole** for osmoregulation.

---

## 3. Semiautonomous Organelles, Cytoskeleton & Chromosomes
- **Mitochondria & Chloroplasts:** Double-membraned, circular dsDNA, **70S ribosomes**, divide by **fission**. Chloroplast **thylakoids** contain Chl; **stroma** has enzymes for carbohydrate/protein synthesis.
- **Cilia & Flagella:** **$9 + 2$ microtubule axoneme** ($9$ doublets + $2$ central singlets); **Centriole** has **$9 + 0$ cartwheel** arrangement ($9$ triplets, no central microtubule).
- **Chromosomes (based on centromere position):** **Metacentric** (middle, equal arms), **Sub-metacentric** (slightly away), **Acrocentric** (close to end), **Telocentric** (terminal). Non-staining secondary constriction = **Satellite**.
`,
    trap_lines: [
      'Mitochondria, Chloroplasts, and Peroxisomes are NOT part of the Endomembrane System (only ER, Golgi, Lysosomes, and Vacuoles are).',
      'Axoneme of eukaryotic cilia and flagella has a 9+2 arrangement of microtubule DOUBLETS, whereas Centriole (basal body) has a 9+0 cartwheel arrangement of TRIPLETS.',
      'Ribosomes (70S & 80S), Centrosome/Centrioles, Nucleolus, and Prokaryotic Inclusion Bodies are ALL NON-MEMBRANE-BOUND organelles.',
      'Svedberg unit (S) in 70S (50S+30S) and 80S (60S+40S) measures sedimentation coefficient (indirectly density and size), and S values are not additive.',
      'Lysosomal hydrolytic enzymes are optimally active ONLY at ACIDIC pH.',
      'Tonoplast pumps ions against the concentration gradient into the vacuole (concentration is significantly higher inside the vacuole than in the cytoplasm).',
      'Glycocalyx in bacteria differs in composition and thickness: loose sheath is SLIME LAYER, thick and tough is CAPSULE.',
      'Pili and fimbriae in bacteria DO NOT play a role in motility (flagella do; fimbriae help attach to rocks/host tissues).',
      'Middle lamella consists mainly of CALCIUM PECTATE, holding neighbouring plant cells together.',
      'Nucleolus is the site for active RIBOSOMAL RNA (rRNA) synthesis and has NO limiting membrane.',
    ],
    revision_capsule: [
      'Fluid Mosaic Model = Singer & Nicolson (1972); RBC membrane = 52% protein, 40% lipid.',
      'Endomembrane = ER + Golgi (glycoproteins/glycolipids) + Lysosomes (acidic) + Vacuoles (tonoplast).',
      'Mitochondria & Plastids = Double membrane + Circular DNA + 70S ribosomes.',
      'Cilia/Flagella = 9+2 (doublets) | Centriole = 9+0 (triplets, cartwheel).',
      'Membraneless: Ribosome, Centriole, Nucleolus, Inclusion bodies.',
      'Chromosomes: Metacentric | Sub-metacentric | Acrocentric | Telocentric.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const BOTANY_11_PART1_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330311',
    chapter_id: BOT11_IDS.livingWorld,
    title: 'Taxonomic Hierarchy & Binomial Rules',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Binomial Nomenclature (Linnaeus)"] --> A1["Genus (Capital) + species (small) + Author (Roman)"]
  B["Taxonomic Hierarchy"] --> B1["Kingdom -> Phylum/Division -> Class -> Order -> Family -> Genus -> Species"]
  B1 --> C["Higher Rank: Fewer Common Traits"]
  B1 --> D["Lower Rank (Species): Maximum Common Traits"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330312',
    chapter_id: BOT11_IDS.bioClass,
    title: 'Whittaker 5 Kingdoms & Acellular Agents',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["5 Kingdoms (Whittaker 1969)"] --> B["Monera: Prokaryotes (Archaea + Eubacteria + Mycoplasma)"]
  A --> C["Protista: Unicellular Eukaryotes (Diatoms, Dinoflagellates, Euglenoids, Slime Moulds)"]
  A --> D["Fungi: Chitin Wall (Phyco, Asco, Basidio, Deutero)"]
  E["Acellular Agents"] --> E1["Virus: DNA or RNA + Capsid"]
  E --> E2["Viroid (Diener 1971): Free RNA only (PSTV)"]
  E --> E3["Prion: Folded Protein (BSE in cattle, CJD in humans)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330313',
    chapter_id: BOT11_IDS.plantKingdom,
    title: 'Plant Kingdom Groups & Dominant Phases',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Algae: Green (Starch), Brown (Mannitol/Algin), Red (Floridean, No Flagella)"] --> B["Bryophytes: Dominant Gametophyte (n)"]
  B --> B1["Liverworts (Gemmae) & Mosses (Protonema -> Leafy)"]
  A --> C["Pteridophytes: First Vascular + Dominant Sporophyte (2n)"]
  C --> C1["Heterosporous: Selaginella & Salvinia (Seed Habit Precursor)"]
  C --> D["Gymnosperms: Naked Ovules (Pinus Monoecious, Cycas Dioecious)"]
  D --> E["Angiosperms: Double Fertilization (2n Zygote + 3n PEN)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330314',
    chapter_id: BOT11_IDS.morphology,
    title: 'Floral Morphology: Symmetry, Aestivation & Placentation',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Flower"] --> B["Ovary: Hypogynous (Superior) | Perigynous (Half) | Epigynous (Inferior)"]
  A --> C["Aestivation: Valvate | Twisted | Imbricate | Vexillary"]
  A --> D["Placentation: Marginal | Axile | Parietal (Replum) | Free Central | Basal"]
  E["Monocot Seed (Maize)"] --> E1["Aleurone (3n) + Scutellum + Coleoptile + Coleorhiza"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330315',
    chapter_id: BOT11_IDS.anatomy,
    title: 'Plant Tissue Systems & Dicot vs Monocot Anatomy',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["3 Tissue Systems"] --> B["Epidermal: Cuticle, Stomata (Dumb-bell in Grass), Unicellular Root Hairs"]
  A --> C["Ground: Cortex, Endodermis (Casparian/Starch Sheath), Mesophyll"]
  A --> D["Vascular"]
  D --> D1["Roots: Radial + Exarch (Dicot 2-4 vs Monocot Polyarch)"]
  D --> D2["Stems: Conjoint + Endarch (Dicot Ring/Open vs Monocot Scattered/Closed)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330316',
    chapter_id: BOT11_IDS.cellUnit,
    title: 'Eukaryotic Organelles & Endomembrane System',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Endomembrane System"] --> B["ER (RER Protein / SER Lipid) -> Golgi (Glycosylation) -> Lysosome -> Vacuole (Tonoplast)"]
  C["Semiautonomous (70S + Circular DNA)"] --> C1["Mitochondria (ATP) & Chloroplast (Stroma/Thylakoid)"]
  D["Membraneless"] --> D1["Ribosomes (70S/80S), Centriole (9+0), Nucleolus (rRNA)"]
  E["Cytoskeleton"] --> E1["Cilia & Flagella (9+2 Axoneme)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const BOTANY_11_PART1_QUESTIONS: Question[] = [
  // The Living World (5)
  {
    id: '44444444-4444-4444-8444-444444440311',
    chapter_id: BOT11_IDS.livingWorld,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Which taxonomic category in the obligate hierarchy of **Wheat (*Triticum aestivum*)** corresponds to **Poales**?',
    image_url: null,
    options: ['Order', 'Family', 'Class', 'Division'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (The Living World): For *Triticum aestivum*, Family = Poaceae, **Order = Poales**, Class = Monocotyledonae, Division = Angiospermae.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440312',
    chapter_id: BOT11_IDS.livingWorld,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which of the following is **against** the universal rules of binomial nomenclature?',
    image_url: null,
    options: [
      'When handwritten, the genus and specific epithet are underlined together as a single continuous line',
      'Biological names are printed in italics to indicate their Latin origin',
      'The first word starts with a capital letter while the specific epithet starts with a small letter',
      'The name of the author appears after the specific epithet in abbreviated form',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Both words in a biological name, when handwritten, are **separately underlined** (not as a single continuous line), or printed in italics.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440313',
    chapter_id: BOT11_IDS.livingWorld,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'As we go **higher** from species to kingdom in the taxonomic hierarchy, the number of common characteristics goes on:',
    image_url: null,
    options: [
      'Decreasing',
      'Increasing',
      'Remaining constant',
      'First increasing then decreasing',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Lower the taxa, more are the characteristics shared by members. As we go higher from species to kingdom, the number of common characteristics goes on **decreasing**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440314',
    chapter_id: BOT11_IDS.livingWorld,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Housefly (*Musca domestica*) belongs to Order **Diptera** and Family:',
    image_url: null,
    options: ['Muscidae', 'Hominidae', 'Anacardiaceae', 'Poaceae'],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Table 1.1): *Musca domestica* belongs to Family **Muscidae**, Order Diptera, Class Insecta, Phylum Arthropoda.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440315',
    chapter_id: BOT11_IDS.livingWorld,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'The word **systematics** is derived from the Latin word *systema*, and modern systematics specifically takes into account:',
    image_url: null,
    options: [
      'Evolutionary relationships between organisms along with identification, nomenclature, and classification',
      'Only morphological similarities of leaves and flowers',
      'Only habitat and economic uses of plants',
      'Cytological chromosome numbers exclusively',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Systematics includes identification, nomenclature, and classification, and explicitly takes into account **evolutionary relationships** between organisms.',
    difficulty: 'easy',
  },

  // Biological Classification (5)
  {
    id: '44444444-4444-4444-8444-444444440316',
    chapter_id: BOT11_IDS.bioClass,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Which infectious agents consist of **abnormally folded protein** and cause **Bovine Spongiform Encephalopathy (BSE)** in cattle and **Creutzfeldt-Jakob Disease (CJD)** in humans?',
    image_url: null,
    options: ['Prions', 'Viroids', 'Bacteriophages', 'Mycoplasma'],
    correct_index: 0,
    explanation:
      'Updated NCERT Class 11 (Biological Classification): **Prions** are abnormally folded proteins of size similar to viruses causing BSE (mad cow disease) in cattle and **Creutzfeldt-Jakob Disease (CJD)** in humans.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440317',
    chapter_id: BOT11_IDS.bioClass,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which of the following statements is **incorrect** regarding **Mycoplasma**?',
    image_url: null,
    options: [
      'They possess a rigid peptidoglycan cell wall',
      'They are the smallest living cells known',
      'They can survive without oxygen',
      'Many are pathogenic in animals and plants',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Mycoplasma are organisms that **completely lack a cell wall**, are the smallest living cells known, and can survive without oxygen.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440318',
    chapter_id: BOT11_IDS.bioClass,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'In which class of Fungi are **sex organs absent**, mycelium is branched and septate, and **basidiospores are produced exogenously**?',
    image_url: null,
    options: [
      'Basidiomycetes (*Agaricus, Puccinia*)',
      'Ascomycetes (*Neurospora, Claviceps*)',
      'Phycomycetes (*Rhizopus, Albugo*)',
      'Deuteromycetes (*Alternaria, Trichoderma*)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In **Basidiomycetes**, sex organs are absent (plasmogamy occurs by fusion of vegetative/somatic cells), and basidiospores are exogenously produced on the basidium.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440319',
    chapter_id: BOT11_IDS.bioClass,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Who discovered **viroids** in 1971 as free infectious low-molecular-weight RNA lacking a protein coat?',
    image_url: null,
    options: [
      'T.O. Diener',
      'W.M. Stanley',
      'D.J. Ivanowsky',
      'M.W. Beijerinek',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **T.O. Diener (1971)** discovered viroids—free RNA of low molecular weight without a protein coat, causing potato spindle tuber disease.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440320',
    chapter_id: BOT11_IDS.bioClass,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Chief producers in the oceans whose cell walls form two thin overlapping shells embedded with silica are:',
    image_url: null,
    options: [
      'Diatoms (Chrysophytes)',
      'Dinoflagellates (*Gonyaulax*)',
      'Euglenoids (*Euglena*)',
      'Slime moulds',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Diatoms** (Chrysophytes) have indestructible silica cell walls forming two overlapping shells (like a soap box) and are the chief producers in the oceans.',
    difficulty: 'easy',
  },

  // Plant Kingdom (5)
  {
    id: '44444444-4444-4444-8444-444444440321',
    chapter_id: BOT11_IDS.plantKingdom,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Which genera of Pteridophytes are **heterosporous**, producing macro- and microspores as an important evolutionary precursor to the **seed habit**?',
    image_url: null,
    options: [
      '*Selaginella* and *Salvinia*',
      '*Equisetum* and *Psilotum*',
      '*Dryopteris* and *Pteris*',
      '*Adiantum* and *Lycopodium*',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Plant Kingdom): **Selaginella** and **Salvinia** are heterosporous pteridophytes; retention of the female gametophyte on the parent sporophyte is a precursor to the seed habit.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440322',
    chapter_id: BOT11_IDS.plantKingdom,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'In **Rhodophyceae (Red algae)**, what is the stored food material and the status of flagellated motile stages?',
    image_url: null,
    options: [
      'Floridean starch; flagellated stages are completely absent',
      'Mannitol and laminarin; 2 unequal lateral flagella',
      'True starch; 2–8 equal apical flagella',
      'Glycogen; 1 posterior flagellum',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Red algae store **floridean starch** (similar to amylopectin and glycogen) and completely lack motile flagellated gametes/spores.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440323',
    chapter_id: BOT11_IDS.plantKingdom,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'Which hydrocolloid is obtained commercially from **brown algae**, and which two red algae yield **agar**?',
    image_url: null,
    options: [
      'Algin from brown algae; *Gelidium* and *Gracilaria* yield agar',
      'Carrageen from brown algae; *Chlorella* yields agar',
      'Algin from red algae; *Laminaria* and *Sargassum* yield agar',
      'Agar from brown algae; *Volvox* yields algin',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Algin** is produced by brown algae, carrageen by red algae, and **agar** is obtained from *Gelidium* and *Gracilaria*.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440324',
    chapter_id: BOT11_IDS.plantKingdom,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Which statement accurately distinguishes **Cycas** from **Pinus**?',
    image_url: null,
    options: [
      '*Cycas* has coralloid roots with $N_2$-fixing cyanobacteria and is dioecious, whereas *Pinus* has mycorrhiza and is monoecious',
      '*Cycas* has mycorrhiza and is monoecious, whereas *Pinus* is dioecious',
      'Both *Cycas* and *Pinus* have free-living independent gametophytes',
      'Both *Cycas* and *Pinus* possess covered ovaries',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: *Cycas* has specialized coralloid roots associated with $N_2$-fixing cyanobacteria and bears male cones and megasporophylls on different trees (dioecious); *Pinus* has mycorrhiza and is monoecious.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440325',
    chapter_id: BOT11_IDS.plantKingdom,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'In mosses (e.g., *Funaria*, *Sphagnum*), the predominant gametophyte phase consists of two stages in sequence:',
    image_url: null,
    options: [
      'Creeping green protonema stage followed by upright leafy stage',
      'Leafy stage followed by protonema stage',
      'Prothallus followed by strobilus',
      'Gemma cup followed by elaters',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In mosses, the first stage is the **protonema** (develops directly from a spore), and the second is the **leafy stage** (develops from the secondary protonema as a lateral bud).',
    difficulty: 'easy',
  },

  // Morphology of Flowering Plants (5)
  {
    id: '44444444-4444-4444-8444-444444440326',
    chapter_id: BOT11_IDS.morphology,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Identify the correct match of **placentation** type and plant example:',
    image_url: null,
    options: [
      'Free central — *Dianthus* and Primrose; Parietal — Mustard and *Argemone*',
      'Axile — Pea; Marginal — Tomato and Lemon',
      'Basal — China rose; Free central — Sunflower',
      'Parietal — Marigold; Basal — *Dianthus*',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Morphology of Flowering Plants): Free central = *Dianthus*, Primrose; Parietal = Mustard, *Argemone* (false septum); Axile = China rose, Tomato, Lemon; Marginal = Pea; Basal = Sunflower, Marigold.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440327',
    chapter_id: BOT11_IDS.morphology,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Flowers with **half-inferior ovary** (perigynous) are characteristic of:',
    image_url: null,
    options: [
      'Plum, Rose, and Peach',
      'Mustard, China rose, and Brinjal',
      'Guava, Cucumber, and ray florets of Sunflower',
      'Pea, Bean, and *Cassia*',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Perigynous flowers (half-inferior ovary) occur in **plum, rose, and peach**. Hypogynous (superior) = mustard, china rose, brinjal; Epigynous (inferior) = guava, cucumber, ray florets of sunflower.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440328',
    chapter_id: BOT11_IDS.morphology,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'In a monocotyledonous seed (such as maize), what are the **scutellum**, **coleoptile**, and **coleorhiza**?',
    image_url: null,
    options: [
      'Single shield-shaped cotyledon, sheath enclosing plumule, and sheath enclosing radicle respectively',
      'Proteinaceous aleurone layer, radicle sheath, and plumule sheath',
      'Endosperm tissue, root cap, and stem node',
      'Seed coat, hilum, and micropyle',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In monocot seeds, **scutellum** is the single large shield-shaped cotyledon; **coleoptile** encloses the plumule and **coleorhiza** encloses the radicle.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440329',
    chapter_id: BOT11_IDS.morphology,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Diadelphous stamens $(9)+1$ and **vexillary aestivation** are seen in:',
    image_url: null,
    options: [
      'Pea',
      'China rose',
      'Citrus',
      'Calotropis',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Pea** shows vexillary (papilionaceous) aestivation and diadelphous stamens; China rose is monoadelphous with twisted aestivation; Citrus is polyadelphous.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440330',
    chapter_id: BOT11_IDS.morphology,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which region of the root tip is primarily responsible for the **rapid increase in length** of the root?',
    image_url: null,
    options: [
      'Region of elongation',
      'Region of meristematic activity',
      'Region of maturation',
      'Root cap',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Cells proximal to the meristematic region undergo rapid elongation and enlargement in the **region of elongation**, responsible for growth of the root in length.',
    difficulty: 'easy',
  },

  // Anatomy of Flowering Plants (5)
  {
    id: '44444444-4444-4444-8444-444444440331',
    chapter_id: BOT11_IDS.anatomy,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'In **grasses** (monocots), certain **adaxial epidermal cells** along the veins modify themselves into large, empty, colourless cells that help curl leaves inward to minimize water loss. These are:',
    image_url: null,
    options: [
      'Bulliform cells',
      'Subsidiary cells',
      'Casparian cells',
      'Companion cells',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Anatomy of Flowering Plants): **Bulliform cells** on the adaxial epidermis of grass leaves absorb water to become turgid (exposing leaf surface) and become flaccid during water stress to curl leaves inwards.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440332',
    chapter_id: BOT11_IDS.anatomy,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'Which combination correctly describes the vascular bundles of a **monocot stem**?',
    image_url: null,
    options: [
      'Conjoint, closed, scattered, with sclerenchymatous bundle sheath and absent phloem parenchyma',
      'Conjoint, open, arranged in a ring with starch sheath',
      'Radial, polyarch, exarch with large pith',
      'Radial, tetrarch, with Casparian strips',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Monocot stems have scattered, conjoint, **closed** vascular bundles surrounded by a sclerenchymatous bundle sheath; phloem parenchyma is absent and water-containing cavities are present.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440333',
    chapter_id: BOT11_IDS.anatomy,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'In **grasses**, the guard cells of stomata are characteristically:',
    image_url: null,
    options: [
      'Dumb-bell shaped',
      'Bean-shaped',
      'Spherical without chloroplasts',
      'Star-shaped',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In dicots, guard cells are bean-shaped, whereas in **grasses**, the guard cells are **dumb-bell shaped**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440334',
    chapter_id: BOT11_IDS.anatomy,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'The waxy, water-impermeable **Casparian strips** made of suberin are found in the tangential and radial walls of the:',
    image_url: null,
    options: [
      'Endodermis of roots',
      'Epidermis of stems',
      'Mesophyll of leaves',
      'Pericycle of monocot stems',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Endodermal cells of roots have deposition of water-impermeable, waxy material **suberin** in the form of **Casparian strips**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440335',
    chapter_id: BOT11_IDS.anatomy,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'What distinguishes the arrangement of protoxylem in **stems** vs **roots**?',
    image_url: null,
    options: [
      'Stems have endarch protoxylem (towards pith); roots have exarch protoxylem (towards periphery)',
      'Stems have exarch protoxylem; roots have endarch protoxylem',
      'Both stems and roots have exarch protoxylem',
      'Both stems and roots have radial vascular bundles',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In stems, protoxylem lies towards the centre (pith) and metaxylem towards the periphery (**endarch**); in roots, protoxylem lies towards the periphery (**exarch**).',
    difficulty: 'easy',
  },

  // Cell: The Unit of Life (5)
  {
    id: '44444444-4444-4444-8444-444444440336',
    chapter_id: BOT11_IDS.cellUnit,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Which group of organelles is **NOT** included in the coordinated **endomembrane system** of a eukaryotic cell?',
    image_url: null,
    options: [
      'Mitochondria, Chloroplasts, and Peroxisomes',
      'Endoplasmic Reticulum and Golgi apparatus',
      'Lysosomes and Vacuoles',
      'Golgi apparatus and Lysosomes',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Cell: The Unit of Life): The endomembrane system includes ER, Golgi complex, lysosomes, and vacuoles. Functions of **mitochondria, chloroplast, and peroxisomes** are not coordinated with these components.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440337',
    chapter_id: BOT11_IDS.cellUnit,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'What is the microtubule arrangement in the axoneme of **eukaryotic cilia/flagella** compared to a **centriole**?',
    image_url: null,
    options: [
      '$9 + 2$ arrangement in cilia/flagella; $9 + 0$ cartwheel arrangement in centriole',
      '$9 + 0$ arrangement in cilia/flagella; $9 + 2$ in centriole',
      'Both have $9 + 2$ arrangement',
      'Both have $9 + 0$ arrangement',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Axoneme of cilia/flagella has **9 pairs of doublets + 2 central microtubules ($9+2$)**; centrioles have **9 evenly spaced peripheral triplets ($9+0$)** with a central proteinaceous hub.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440338',
    chapter_id: BOT11_IDS.cellUnit,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'Which cell organelle is the principal site for the formation of **glycoproteins and glycolipids**?',
    image_url: null,
    options: [
      'Golgi apparatus',
      'Smooth Endoplasmic Reticulum (SER)',
      'Peroxisome',
      'Lysosome',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Golgi apparatus** is the important site of formation of glycoproteins and glycolipids (SER is the major site for synthesis of lipids and steroidal hormones).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440339',
    chapter_id: BOT11_IDS.cellUnit,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'In the membrane of human **erythrocytes (RBCs)**, the approximate percentage of **proteins** and **lipids** is respectively:',
    image_url: null,
    options: [
      '$52\\%$ protein and $40\\%$ lipids',
      '$40\\%$ protein and $52\\%$ lipids',
      '$70\\%$ protein and $20\\%$ lipids',
      '$20\\%$ protein and $80\\%$ lipids',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In human beings, the membrane of the erythrocyte has approximately **$52\\%$ protein and $40\\%$ lipids**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440340',
    chapter_id: BOT11_IDS.cellUnit,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'Which bacterial surface structure helps bacteria attach to rocks in streams and also to host tissues, but does **NOT** play a role in motility?',
    image_url: null,
    options: [
      'Fimbriae',
      'Flagella',
      'Mesosome',
      'Polysome',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Pili and **fimbriae** are surface structures of bacteria that do not play a role in motility; fimbriae are small bristle-like fibres helping attach bacteria to rocks/host tissues.',
    difficulty: 'easy',
  },
];
