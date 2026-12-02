import type { Mindmap, Question, Synopsis } from '../../types/database';

const ZOO_IDS = {
  animalKingdom: '00000000-0000-4000-8004-000000110001',
  structuralOrg: '00000000-0000-4000-8004-000000110002',
  breathing: '00000000-0000-4000-8004-000000110003',
  bodyFluids: '00000000-0000-4000-8004-000000110004',
  locomotion: '00000000-0000-4000-8004-000000110006',
} as const;

export const ZOOLOGY_PART1_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220403',
    chapter_id: ZOO_IDS.animalKingdom,
    markdown_content: `# Animal Kingdom

## 1. Basis of Classification
- **Levels of Organisation:** Cellular (*Porifera*), Tissue (*Coelenterata*, *Ctenophora*), Organ (*Platyhelminthes*), Organ-system (*Aschelminthes* to *Chordata*).
- **Symmetry:** Asymmetrical (most sponges), Radial (*Coelenterates, Ctenophores, Adult Echinoderms*), Bilateral (*Platyhelminthes* to *Chordata*, including **Echinoderm larvae**).
- **Coelom:** Acoelomate (*Platyhelminthes*), Pseudocoelomate (*Aschelminthes* — mesoderm in scattered pouches), Coelomate (*Annelida* to *Chordata*).
- **Metamerism:** True segmentation in *Annelida*, *Arthropoda*, and *Chordata*.

---

## 2. Non-Chordate Phyla High-Yield Matrix

| Phylum | Distinctive Features | Examples |
|---|---|---|
| **Porifera** | **Water canal system** (ostia $\\to$ spongocoel $\\to$ osculum); **Choanocytes** | *Sycon, Spongilla, Euspongia* |
| **Cnidaria** | **Cnidoblasts/Cnidocytes**; gastro-vascular cavity (hypostome); **Metagenesis** (*Obelia*) | *Physalia, Adamsia, Hydra* |
| **Ctenophora** | Exclusively marine; **8 external ciliated comb plates**; **bioluminescence** | *Pleurobrachia, Ctenoplana* |
| **Platyhelminthes** | Dorsoventrally flattened; **Flame cells** (osmoregulation & excretion) | *Taenia, Fasciola, Planaria* |
| **Aschelminthes** | Circular cross-section; **complete alimentary canal** (muscular pharynx); dioecious | *Ascaris, Wuchereria, Ancylostoma* |
| **Annelida** | Metameric segmentation; **Nephridia**; parapodia (*Nereis*) | *Nereis, Pheretima, Hirudinaria* |
| **Arthropoda** | Largest phylum ($>2/3$ of all named species); **chitinous exoskeleton**; **Malpighian tubules** | *Apis, Bombyx, Limulus* (living fossil) |
| **Mollusca** | 2nd largest; unsegmented body (head, muscular foot, visceral hump); **radula** | *Pila, Pinctada, Sepia, Octopus* |
| **Echinodermata** | Calcareous ossicles; **Water vascular system**; **no excretory system** | *Asterias, Echinus, Antedon* |
| **Hemichordata** | **Stomochord** (collar region); proboscis gland; open circulation | *Balanoglossus, Saccoglossus* |

---

## 3. Chordata & Vertebrata
- **3 Fundamental Chordate Characters:** Notochord, Dorsal hollow nerve cord, Paired pharyngeal gill slits (+ post-anal tail, ventral heart).
- **Urochordata:** Notochord ONLY in larval tail (*Ascidia, Salpa, Doliolum*).
- **Cephalochordata:** Notochord head-to-tail throughout life (*Branchiostoma*).
- **Cyclostomata:** Jawless, 6–15 pairs gill slits, circular sucking mouth, marine but migrate to freshwater for spawning (*Petromyzon, Myxine*).
- **Chondrichthyes vs Osteichthyes:** Cartilaginous fish lack operculum & air bladder (swim continuously), have **placoid scales** and **claspers** in males; Bony fish have **4 pairs of gills with operculum**, **cycloid/ctenoid scales**, and **air bladder**.
- **Mammalia:** Mammary glands, hair, pinnae, 4-chambered heart; **Oviparous** (*Ornithorhynchus* — Platypus) vs Viviparous (*Macropus, Pteropus, Balaenoptera*).
`,
    trap_lines: [
      'Water CANAL system is in Porifera, whereas Water VASCULAR system is in Echinodermata (never confuse the two!).',
      'Adult Echinoderms show RADIAL symmetry, whereas Echinoderm LARVAE show BILATERAL symmetry.',
      'Echinodermata has NO specialized excretory system.',
      'In Cnidaria, Obelia exhibits metagenesis: Polyps produce medusae ASEXUALLY and medusae form polyps SEXUALLY.',
      'Ctenophores reproduce ONLY by sexual means and fertilization is external with indirect development.',
      'Hemichordata was earlier a sub-phylum under Chordata; its stomochord is NOT a true notochord (now a separate non-chordate phylum).',
      'Chondrichthyes lack an air bladder so they must swim constantly to avoid sinking, and males possess pelvic claspers.',
      'Crocodiles are the ONLY reptiles with a FOUR-chambered heart (all other reptiles have 3 chambers).',
      'Birds (Aves) have dry skin WITHOUT glands EXCEPT the oil (preen/uropygial) gland at the base of the tail.',
      'All mammals are NOT viviparous: Ornithorhynchus (Platypus) is oviparous!',
    ],
    revision_capsule: [
      'Porifera = Ostia -> Spongocoel -> Osculum + Choanocytes.',
      'Ctenophora = 8 comb plates + Bioluminescence + Strictly marine + Sexual only.',
      'Arthropoda = Largest phylum; Mollusca = 2nd largest (Radula + Mantle).',
      'Urochordata = Larval tail notochord | Cephalochordata = Persistent head-to-tail notochord.',
      'Cyclostomata = 6-15 gill slits, no jaws, no scales, spawn in freshwater & die.',
      'Living fossil = Limulus (King crab); Gregarious pest = Locusta.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220404',
    chapter_id: ZOO_IDS.structuralOrg,
    markdown_content: `# Structural Organisation in Animals (Tissues & Frog)

## 1. Animal Tissues (Epithelial, Connective, Muscular, Neural)
- **Simple Squamous:** Flattened cells, irregular boundaries — diffusion boundaries (**alveoli, Bowman's capsule, endothelium of blood vessels**).
- **Simple Cuboidal:** Cube-like — **ducts of glands, tubular parts of nephrons** (PCT has **microvilli/brush border**).
- **Simple Columnar / Ciliated:** Stomach & intestine lining (goblet cells); **Ciliated** moves particles in **bronchioles & fallopian tubes**.
- **Cell Junctions:** **Tight junctions** (stop leaking), **Adhering junctions** (cementing), **Gap junctions** (rapid ion/small molecule transfer via cytoplasm).
- **Connective Tissue:** Loose (Areolar, Adipose), Dense Regular (Tendon: muscle to bone; Ligament: bone to bone), Dense Irregular (skin), Specialized (Cartilage, Bone, Blood).

---

## 2. Morphology & Anatomy of Frog (*Rana tigrina*)
- **Poikilotherm (Cold-blooded):** Shows camouflage, **aestivation** (summer sleep), and **hibernation** (winter sleep).
- **Skin:** Moist, smooth, slippery due to mucus (NO scales); dorsal olive green with spots, ventral pale yellow.
- **Sexual Dimorphism:** Male frogs have **sound-producing vocal sacs** AND a **copulatory pad** on the **first digit of the forelimbs** (absent in females).
- **Alimentary Canal:** Short (frog is carnivore); tongue is **bilobed**.

---

## 3. Frog Organ Systems Comparison

| System | Key NCERT Facts (*Rana tigrina*) |
|---|---|
| **Respiration** | **Cutaneous** (water & hibernation/aestivation), **Buccopharyngeal**, **Pulmonary** (lungs on land) |
| **Circulation** | **3-chambered heart** (2 atria + 1 ventricle) + **Sinus venosus** + **Conus arteriosus**; **Nucleated RBCs** with Hb |
| **Portal Systems** | Both **Hepatic portal** AND **Renal portal** systems present |
| **Excretion** | **Ureotelic** (excretes urea); mesonephric kidneys with **Bidder's canal** in males (carries BOTH urine & sperms) |
| **Nervous & Sense** | **10 pairs** of cranial nerves; tympanum (no external ear); optic lobes in midbrain |
| **Reproduction** | Male: **10–12 vasa efferentia** enter kidney & open into **Bidder's canal**; Female lays **2500–3000 ova** at a time (external fertilization) |
`,
    trap_lines: [
      'Frog RBCs are OVAL and NUCLEATED (unlike mature human RBCs, which are biconcave and enucleated).',
      'Male frogs are distinguished by vocal sacs AND a copulatory pad on the FIRST digit of FORELIMBS (not hindlimbs).',
      'Frogs have BOTH hepatic portal system AND renal portal system.',
      'In male frogs, 10-12 vasa efferentia arise from testes, enter the kidneys, and open into Bidder canal (urinogenital duct carries BOTH sperms and urine).',
      'In female frogs, ureters and oviducts open SEPARATELY into the cloaca (no Bidder canal transport of ova).',
      'Frogs have 10 PAIRS of cranial nerves (humans and mammals have 12 pairs).',
      'During aestivation and hibernation, gaseous exchange in frogs takes place EXCLUSIVELY through skin (cutaneous respiration).',
      'Tendons connect skeletal MUSCLE to BONE; Ligaments connect BONE to BONE (both are dense regular connective tissue).',
      'Compound epithelium provides protection against chemical/mechanical stress (skin, buccal cavity, pharynx, inner lining of ducts of salivary glands & pancreas).',
      'Smooth muscles are fusiform, unbranched, unstriated, and involuntary; Cardiac muscles have intercalated discs (communication junctions).',
    ],
    revision_capsule: [
      'Tight = seal | Adhering = cement | Gap = rapid ion coupling.',
      'Frog = Poikilotherm, Ureotelic, Nucleated RBCs, 3-chambered heart.',
      'Male Frog = Vocal sacs + Copulatory pad on 1st digit of forelimb.',
      '10-12 Vasa efferentia -> Kidney -> Bidder canal -> Urinogenital duct -> Cloaca.',
      'Frog cranial nerves = 10 pairs; External ear absent (tympanum only).',
      '2500-3000 ova laid at a time; Tadpole larva is ammonotelic (adult is ureotelic).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220405',
    chapter_id: ZOO_IDS.breathing,
    markdown_content: `# Breathing and Exchange of Gases

## 1. Mechanism of Breathing
- **Inspiration (Active):** Contraction of **diaphragm** (increases volume along anteroposterior axis) + **external intercostal muscles** (lifts ribs & sternum, increases dorsoventral volume) $\\to$ intra-pulmonary pressure drops below atmospheric pressure.
- **Normal Expiration (Passive):** Relaxation of diaphragm and external intercostals. Forced expiration uses **internal intercostals & abdominal muscles**.

---

## 2. Respiratory Volumes & Capacities

| Volume / Capacity | Definition / Formula | Normal Value (mL) |
|---|---|---|
| **Tidal Volume ($TV$)** | Normal quiet breath | $500\\text{ mL}$ |
| **Inspiratory Reserve ($IRV$)** | Extra forcible inspiration | $2500 - 3000\\text{ mL}$ |
| **Expiratory Reserve ($ERV$)** | Extra forcible expiration | $1000 - 1100\\text{ mL}$ |
| **Residual Volume ($RV$)** | Air remaining after forcible expiration | $1100 - 1200\\text{ mL}$ |
| **Inspiratory Capacity ($IC$)** | $TV + IRV$ | $3000 - 3500\\text{ mL}$ |
| **Functional Residual ($FRC$)** | $ERV + RV$ | $2100 - 2300\\text{ mL}$ |
| **Vital Capacity ($VC$)** | $ERV + TV + IRV$ | $4000 - 4600\\text{ mL}$ |
| **Total Lung Capacity ($TLC$)** | $VC + RV = RV + ERV + TV + IRV$ | $5100 - 5800\\text{ mL}$ |

---

## 3. Gas Exchange & Transport
- **Partial Pressures ($mm\\,Hg$):** Alveoli ($pO_2 = 104, pCO_2 = 40$), Deoxygenated blood ($pO_2 = 40, pCO_2 = 45$), Oxygenated blood ($pO_2 = 95, pCO_2 = 40$), Tissues ($pO_2 = 40, pCO_2 = 45$).
- **Diffusion Membrane ($< 1\\text{ mm}$):** 3 layers — thin squamous epithelium of alveoli, endothelium of alveolar capillaries, and basement substance between them.
- **$O_2$ Transport:** $97\\%$ as **oxyhaemoglobin** (max $4\\,O_2$ per Hb); $3\\%$ dissolved in plasma. **Sigmoid dissociation curve** shifts **RIGHT** (dissociation favored) by $\\downarrow pO_2, \\uparrow pCO_2, \\uparrow H^+$ (low pH), $\\uparrow \\text{Temp}$ (**Bohr effect**).
- **$CO_2$ Transport:** **$70\\%$ as bicarbonate ($HCO_3^-$)** via RBC **carbonic anhydrase**, $20-25\\%$ as **carbamino-haemoglobin**, $7\\%$ dissolved in plasma.

---

## 4. Regulation & Disorders
- **Respiratory Rhythm Centre:** **Medulla** (primary); **Pneumotaxic Centre** in **Pons** moderates it (reduces duration of inspiration).
- **Chemosensitive area** adjacent to rhythm centre is highly sensitive to **$CO_2$ and $H^+$** (NOT $O_2$!).
- **Disorders:** **Asthma** (wheezing due to inflammation of bronchi/bronchioles), **Emphysema** (chronic disorder damaging alveolar walls, major cause = **cigarette smoking**), **Occupational Respiratory Disorders** (fibrosis in stone grinding/breaking workers).
`,
    trap_lines: [
      'Role of OXYGEN in the regulation of respiratory rhythm is quite INSIGNIFICANT—chemosensitive area responds primarily to CO2 and H+.',
      'Residual Volume (RV = 1100-1200 mL) and FRC/TLC CANNOT be measured directly by a simple spirometer.',
      'Solubility of CO2 is 20-25 TIMES higher than that of O2 across the diffusion membrane.',
      'Pneumotaxic centre is in the PONS (reduces duration of inspiration), whereas the main Respiratory Rhythm Centre is in the MEDULLA.',
      'Every 100 mL of oxygenated blood delivers ~5 mL of O2 to tissues under normal physiological conditions (NOT 20 mL!).',
      'Every 100 mL of deoxygenated blood delivers ~4 mL of CO2 to the alveoli.',
      'Diffusion membrane total thickness is LESS than 1 mm (three layers: alveolar epithelium, basement substance, capillary endothelium).',
      'Right shift of O2-Hb dissociation curve indicates LOWER affinity (tissue unloading): high pCO2, high H+ (low pH), high temperature.',
      'Carbonic anhydrase is present in VERY HIGH concentration in RBCs and minute quantities in plasma.',
      'Emphysema damages alveolar walls and reduces respiratory surface area (major cause: cigarette smoking).',
    ],
    revision_capsule: [
      'TV = 500 mL | IRV = 2500-3000 | ERV = 1000-1100 | RV = 1100-1200 mL.',
      'VC = TV + IRV + ERV | FRC = ERV + RV | TLC = VC + RV.',
      'O2 transport: 97% Hb + 3% plasma | CO2 transport: 70% HCO3- + 20-25% Hb + 7% plasma.',
      '100 mL blood delivers 5 mL O2 to tissues and 4 mL CO2 to alveoli.',
      'Rhythm centre = Medulla | Pneumotaxic centre = Pons.',
      'High pCO2 + High H+ + High Temp -> Right shift (dissociation at tissues).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220406',
    chapter_id: ZOO_IDS.bodyFluids,
    markdown_content: `# Body Fluids and Circulation

## 1. Blood Components & Coagulation
- **Plasma ($55\\%$):** Water ($90-92\\%$), Proteins ($6-8\\%$): **Fibrinogen** (clotting), **Globulins** (defense), **Albumins** (osmotic balance). Plasma without clotting factors = **Serum**.
- **Formed Elements ($45\\%$):**
  - **RBCs ($5-5.5\\text{ million/mm}^3$):** Lifespan $120\\text{ days}$, destroyed in **spleen** (graveyard of RBCs); $12-16\\text{ g Hb/100 mL}$.
  - **WBCs ($6000-8000/\\text{mm}^3$):** Neutrophils ($60-65\\%$, phagocytic), Lymphocytes ($20-25\\%$), Monocytes ($6-8\\%$, phagocytic), Eosinophils ($2-3\\%$, allergic reactions), Basophils ($0.5-1\\%$, histamine/serotonin/heparin).
  - **Platelets ($1.5-3.5\\text{ lakh/mm}^3$):** Fragments of **megakaryocytes** in bone marrow.
- **Clotting Cascade:** Thrombokinase converts Prothrombin $\\xrightarrow{Ca^{2+}}$ Thrombin $\\to$ Fibrinogen $\\to$ **Fibrin** mesh.

---

## 2. Blood Groups (ABO & Rh)
- **Universal Donor:** **O** (no antigens on RBC); **Universal Recipient:** **AB** (no antibodies in plasma).
- **Erythroblastosis Foetalis:** **Rh-negative mother** carrying **Rh-positive foetus** (2nd pregnancy risk). Prevented by administering **anti-Rh antibodies** to mother immediately after 1st delivery.

---

## 3. Cardiac Cycle, ECG & Double Circulation

| Event / Wave | Meaning & Timing |
|---|---|
| **Cardiac Cycle ($0.8\\text{ s}$)** | Atrial systole ($0.1\\text{ s}$) $\\to$ Ventricular systole ($0.3\\text{ s}$) $\\to$ Joint diastole ($0.4\\text{ s}$) |
| **Heart Sounds** | **Lub** (1st): closure of **AV valves** (tricuspid & bicuspid); **Dub** (2nd): closure of **semilunar valves** |
| **Stroke Volume & CO** | $SV \\approx 70\\text{ mL/beat}$; $\\text{Cardiac Output} = 70 \\times 72 \\approx 5000\\text{ mL/min}$ |
| **P wave (ECG)** | Depolarisation of **atria** |
| **QRS complex (ECG)** | Depolarisation of **ventricles** (start marks onset of ventricular systole) |
| **T wave (ECG)** | Repolarisation (return to normal) of **ventricles** (end marks end of systole) |

- **Pacemaker:** **SAN** (right upper corner of right atrium, $70-75\\text{ bpm}$) $\\to$ **AVN** $\\to$ Bundle of His $\\to$ Purkinje fibres.
- **Disorders:** **Hypertension** ($\ge 140/90\\text{ mmHg}$), **CAD / Atherosclerosis** ($Ca^{2+}$, fat, cholesterol plaque), **Angina** (acute chest pain from low $O_2$), **Heart Failure** (inadequate pumping, lung congestion) vs **Cardiac Arrest** (heart stops) vs **Heart Attack** (myocardial infarction).
`,
    trap_lines: [
      'Serum = Plasma MINUS clotting factors (fibrinogen).',
      'Most abundant WBC = Neutrophils (60-65%); Least abundant WBC = Basophils (0.5-1%).',
      'Erythroblastosis foetalis occurs ONLY when mother is Rh-NEGATIVE and foetus is Rh-POSITIVE (first baby is usually safe; second Rh+ baby is at risk).',
      'SAN (Sino-atrial node) is in the RIGHT UPPER corner of the RIGHT ATRIUM; AVN is in the LOWER LEFT corner of the RIGHT ATRIUM.',
      'During Joint Diastole, BOTH AV valves are OPEN and semilunar valves are CLOSED (~70% passive ventricular filling occurs before atrial systole).',
      'First heart sound LUB is due to closure of TRICUSPID & BICUSPID (AV) valves; DUB is due to closure of SEMILUNAR valves.',
      'Counting the number of QRS complexes in a given time period gives the HEART BEAT RATE (not P or T waves).',
      'T-wave represents ventricular REPOLARISATION (not atrial repolarisation, which is masked by QRS).',
      'Lymph is colourless fluid containing specialized lymphocytes and is an important carrier for fats absorbed through LACTEALS in intestinal villi.',
      'Heart failure (not pumping enough blood) is DIFFERENT from Cardiac arrest (heart stops beating) and Heart attack (heart muscle damaged by inadequate blood supply).',
    ],
    revision_capsule: [
      'WBC order (N-L-M-E-B): Neutrophils (60-65%) > Lymphocytes > Monocytes > Eosinophils > Basophils (0.5-1%).',
      'Platelets = Megakaryocyte fragments; Clotting needs Ca2+ & thrombokinase.',
      'Cardiac cycle = 0.8 s (72 beats/min) | SV = 70 mL | CO ≈ 5 L/min.',
      'ECG: P = Atrial depol | QRS = Ventricular depol | T = Ventricular repol.',
      'Lub = AV valves shut (systole start) | Dub = Semilunar valves shut (diastole start).',
      'Hepatic portal vein carries blood from intestine -> liver BEFORE systemic circulation.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220407',
    chapter_id: ZOO_IDS.locomotion,
    markdown_content: `# Locomotion and Movement

## 1. Types of Movement & Muscle Structure
- **Three Types:** **Amoeboid** (macrophages, leucocytes — pseudopodia/microfilaments), **Ciliary** (trachea, fallopian tubes), **Muscular** (limbs, jaws, tongue).
- **Sarcomere (Functional unit of contraction):** Region between two successive **Z-lines** = 1 full **A-band** + two halves of **I-band**.
- **Thin Filament (Actin):** 2 F-actin helically wound + **Tropomyosin** + **Troponin** (3 subunits; $TpC$ binds $Ca^{2+}$ to unmask myosin-binding sites on actin).
- **Thick Filament (Myosin):** Polymer of **meromyosins**; **HMM** (globular head + short arm; **ATPase** activity & actin binding site) + **LMM** (tail).

---

## 2. Sliding Filament Theory & Muscle Fibers
- Nerve impulse at NMJ releases **Acetylcholine (ACh)** $\\to$ action potential in sarcolemma $\\to$ **$Ca^{2+}$ released from sarcoplasmic reticulum** $\\to$ binds **Troponin** $\\to$ **Cross-bridge** forms (ATP hydrolyzed by myosin head).
- **During Contraction:** **I-band** shortens, **H-zone** narrows/disappears, **Z-lines** pull closer, **A-band retains constant length**!
- **Red vs White Fibres:** Red (high myoglobin, numerous mitochondria, aerobic, slow fatigue); White (low myoglobin, high **sarcoplasmic reticulum**, anaerobic, fast fatigue).

---

## 3. Human Skeletal System (206 Bones — Updated NCERT)

| Division | Bone Breakdown (Updated NCERT) |
|---|---|
| **Axial Skeleton (80)** | **Skull (22: 8 Cranial + 14 Facial)** + **Hyoid (1 — separate, NOT in skull)** + **Ear Ossicles (6)** + **Vertebral Column (26)** + **Sternum (1)** + **Ribs (24 / 12 pairs)** |
| **Ribs (12 pairs)** | **True (1–7)**: vertebrosternal; **False (8–10)**: vertebrochondral (join 7th rib); **Floating (11–12)**: not connected ventrally |
| **Appendicular (126)** | **Pectoral Girdle (4: 2 Clavicles + 2 Scapulae)** + **Pelvic Girdle (2 Coxal bones: Ilium+Ischium+Pubis)** + **Limbs (30 × 4 = 120)** |

- **Joints:** **Fibrous** (immovable — skull sutures), **Cartilaginous** (limited movement — adjacent vertebrae), **Synovial** (fluid-filled cavity, free movement): **Ball & Socket** (humerus–glenoid, femur–acetabulum), **Hinge** (knee), **Pivot** (atlas–axis), **Gliding** (carpals), **Saddle** (carpal & metacarpal of thumb).
- **Disorders:** **Myasthenia gravis** (autoimmune at NMJ), **Muscular dystrophy** (genetic degeneration), **Tetany** (rapid spasms from **low $Ca^{2+}$**), **Osteoporosis** (age-related bone mass loss from **low estrogen**), **Gout** (uric acid crystals in joints).
`,
    trap_lines: [
      'UPDATED NCERT: Skull has 22 bones (8 cranial + 14 facial). The single U-shaped HYOID bone at the base of buccal cavity is NOT included in the 22 skull bones.',
      'During muscle contraction, the A-BAND retains its exact original length; only the I-band and H-zone shorten!',
      'ATP binding to the myosin head is required to BREAK the cross-bridge (lack of ATP after death causes Rigor Mortis).',
      'White muscle fibres have HIGH amounts of sarcoplasmic reticulum (not mitochondria), whereas Red muscle fibres have abundant mitochondria and myoglobin.',
      'Human ribs are BICEPHALIC (two articulation surfaces on dorsal end). Ribs 8, 9, and 10 join the 7th rib via hyaline cartilage (NOT sternum directly).',
      'Acromion process of scapula articulates with CLAVICLE, whereas Glenoid cavity articulates with head of HUMERUS.',
      'Pelvic girdle consists of 2 coxal bones; each coxal bone is formed by fusion of Ilium, Ischium, and Pubis at the ACETABULUM.',
      'Pubic symphysis contains FIBROUS cartilage (cartilaginous joint), NOT hyaline cartilage.',
      'Tetany is caused by LOW Ca2+ in body fluid (causing wild contractions), NOT high Ca2+.',
      'Myasthenia gravis is an AUTOIMMUNE disorder affecting the neuromuscular junction (unlike Muscular dystrophy, which is genetic).',
    ],
    revision_capsule: [
      'Sarcomere = Z-line to Z-line = 1 A-band + 2 half I-bands.',
      'Contraction: I-band ↓, H-zone ↓, A-band UNCHANGED.',
      'Ca2+ binds Troponin (TpC) -> unmasks actin sites; ATPase is on Myosin HMM head.',
      'Axial = 80 (Skull 22 + Hyoid 1 + Ossicles 6 + Vertebrae 26 + Sternum 1 + Ribs 24).',
      'Ribs: 1-7 True | 8-10 False | 11-12 Floating.',
      'Synovial Joints: Atlas-Axis = Pivot | Thumb = Saddle | Knee = Hinge | Shoulder = Ball & Socket.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const ZOOLOGY_PART1_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330403',
    chapter_id: ZOO_IDS.animalKingdom,
    title: 'Animal Kingdom Phyla Classification',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Animalia"] --> B["Cellular Level: Porifera (Water Canal + Choanocytes)"]
  A --> C["Tissue Level (Radial): Cnidaria (Cnidoblasts) and Ctenophora (Comb Plates)"]
  A --> D["Organ Level (Bilateral)"]
  D --> D1["Acoelomate: Platyhelminthes (Flame Cells)"]
  D --> D2["Pseudocoelomate: Aschelminthes (Muscular Pharynx)"]
  D --> D3["Coelomate: Annelida to Chordata"]
  D3 --> E["Non-Chordates: Arthropoda, Mollusca, Echinodermata, Hemichordata"]
  D3 --> F["Chordates: Notochord + Dorsal Nerve Cord + Pharyngeal Gill Slits"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330404',
    chapter_id: ZOO_IDS.structuralOrg,
    title: 'Animal Tissues & Frog Anatomy Summary',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Structural Organisation"] --> B["4 Tissue Types"]
  B --> B1["Epithelial: Squamous, Cuboidal, Columnar, Ciliated, Compound"]
  B --> B2["Connective: Loose, Dense (Tendon/Ligament), Cartilage, Bone, Blood"]
  B --> B3["Muscular (Skeletal/Smooth/Cardiac) and Neural"]
  A --> C["Frog (Rana tigrina)"]
  C --> C1["3-Chambered Heart + Nucleated RBCs + Hepatic & Renal Portals"]
  C --> C2["Respiration: Cutaneous, Buccopharyngeal, Pulmonary"]
  C --> C3["Male: Vocal Sacs + Forelimb Copulatory Pad + Bidders Canal"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330405',
    chapter_id: ZOO_IDS.breathing,
    title: 'Respiratory Volumes, Gas Transport & Regulation',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Breathing Mechanics"] --> A1["Inspiration (Active): Diaphragm + Ext Intercostals"]
  A --> A2["Normal Expiration (Passive)"]
  B["Lung Capacities"] --> B1["VC = TV + IRV + ERV | TLC = VC + RV"]
  C["Gas Transport"] --> C1["O2: 97% OxyHb (Bohr Right Shift: High CO2, H+, Temp)"]
  C --> C2["CO2: 70% Bicarbonate (RBC Carbonic Anhydrase) + 20-25% Hb + 7% Plasma"]
  D["Control"] --> D1["Medulla Rhythm Centre moderated by Pons Pneumotaxic Centre"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330406',
    chapter_id: ZOO_IDS.bodyFluids,
    title: 'Cardiac Cycle, ECG & Blood Clotting',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Conduction: SAN -> AVN -> Bundle of His -> Purkinje"] --> B["Cardiac Cycle (0.8 s)"]
  B --> B1["Atrial Systole (0.1 s) -> P Wave"]
  B --> B2["Ventricular Systole (0.3 s) -> QRS Complex -> Lub (AV Close)"]
  B --> B3["Joint Diastole (0.4 s) -> T Wave -> Dub (Semilunar Close)"]
  C["Clotting"] --> C1["Thrombokinase: Prothrombin -> Thrombin (Ca2+)"]
  C1 --> C2["Fibrinogen -> Fibrin Mesh"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330407',
    chapter_id: ZOO_IDS.locomotion,
    title: 'Sliding Filament Mechanism & Skeletal System',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["ACh at NMJ -> Ca2+ from SR"] --> B["Ca2+ binds Troponin (TpC)"]
  B --> C["Myosin HMM Head binds Actin (ATP Hydrolysis)"]
  C --> D["Contraction: I-band & H-zone shorten, A-band unchanged"]
  E["206 Bones"] --> E1["Axial (80): Skull 22 + Hyoid 1 + Ossicles 6 + Spine 26 + Sternum 1 + Ribs 24"]
  E --> E2["Appendicular (126): Pectoral 4 + Pelvic 2 + Limbs 120"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const ZOOLOGY_PART1_QUESTIONS: Question[] = [
  // Animal Kingdom (5)
  {
    id: '44444444-4444-4444-8444-444444440411',
    chapter_id: ZOO_IDS.animalKingdom,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which of the following statements is **incorrect** regarding **Echinodermata**?',
    image_url: null,
    options: [
      'Adults show bilateral symmetry while larvae show radial symmetry',
      'Presence of water vascular system helps in locomotion and capture of food',
      'An excretory system is absent',
      'Fertilization is usually external with free-swimming larva',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Animal Kingdom): Adult echinoderms are **radially** symmetrical, whereas their **larvae** are **bilaterally** symmetrical (option A reverses them).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440412',
    chapter_id: ZOO_IDS.animalKingdom,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Bioluminescence and eight external rows of ciliated comb plates are characteristic features of phylum:',
    image_url: null,
    options: ['Ctenophora', 'Cnidaria', 'Porifera', 'Platyhelminthes'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Ctenophores (e.g. *Pleurobrachia*, *Ctenoplana*) are exclusively marine, bear 8 external rows of ciliated comb plates, and exhibit well-marked bioluminescence.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440413',
    chapter_id: ZOO_IDS.animalKingdom,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Which of the following is an **oviparous** mammal?',
    image_url: null,
    options: [
      '*Ornithorhynchus* (Platypus)',
      '*Macropus* (Kangaroo)',
      '*Pteropus* (Flying fox)',
      '*Delphinus* (Common dolphin)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Almost all mammals are viviparous with the notable exception of *Ornithorhynchus* (Platypus), which is oviparous (egg-laying).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440414',
    chapter_id: ZOO_IDS.animalKingdom,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'In **metagenesis** exhibited by *Obelia*, how are medusae and polyps produced?',
    image_url: null,
    options: [
      'Polyps produce medusae asexually and medusae form polyps sexually',
      'Polyps produce medusae sexually and medusae form polyps asexually',
      'Both polyps and medusae reproduce only sexually',
      'Both polyps and medusae reproduce only asexually',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In Cnidarians showing alternation of generations (metagenesis, e.g., *Obelia*), polyps produce medusae asexually and medusae form polyps sexually.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440415',
    chapter_id: ZOO_IDS.animalKingdom,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which of the following chordate groups retains the **notochord from head to tail persistently throughout life**?',
    image_url: null,
    options: [
      'Cephalochordata (*Branchiostoma*)',
      'Urochordata (*Ascidia*)',
      'Vertebrata (*Petromyzon*)',
      'Hemichordata (*Balanoglossus*)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In Urochordata, notochord is present only in larval tail; in Cephalochordata (*Branchiostoma*), it extends from head to tail and is persistent throughout life.',
    difficulty: 'easy',
  },

  // Structural Organisation in Animals (5)
  {
    id: '44444444-4444-4444-8444-444444440416',
    chapter_id: ZOO_IDS.structuralOrg,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'How can a **male frog** (*Rana tigrina*) be externally distinguished from a female frog?',
    image_url: null,
    options: [
      'Presence of sound-producing vocal sacs and a copulatory pad on the first digit of the forelimbs',
      'Presence of a copulatory pad on the hindlimbs and absence of tympanum',
      'Presence of scales on the dorsal skin and absence of webbed digits',
      'Presence of external pinnae and 12 pairs of cranial nerves',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Structural Organisation in Animals): Male frogs possess sound-producing vocal sacs and a copulatory pad on the first digit of the forelimbs, both absent in females.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440417',
    chapter_id: ZOO_IDS.structuralOrg,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In male frogs, **10–12 vasa efferentia** arise from the testes, enter the kidneys on their side, and open into:',
    image_url: null,
    options: [
      'Bidder’s canal',
      'Urinary bladder directly',
      'Hepatic portal vein',
      'Mesorchium',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In male frogs, vasa efferentia enter the kidneys and open into **Bidder’s canal**, which communicates with the urinogenital duct that opens into the cloaca.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440418',
    chapter_id: ZOO_IDS.structuralOrg,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Which type of cell junction facilitates the cells to communicate with each other by connecting the cytoplasm of adjoining cells for rapid transfer of ions and small molecules?',
    image_url: null,
    options: [
      'Gap junctions',
      'Tight junctions',
      'Adhering junctions',
      'Desmosomes',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Gap junctions facilitate direct cytoplasmic communication for rapid transfer of ions, small molecules, and sometimes big molecules.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440419',
    chapter_id: ZOO_IDS.structuralOrg,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'The inner surface of hollow organs like **bronchioles and fallopian tubes** is lined by which epithelium?',
    image_url: null,
    options: [
      'Ciliated epithelium',
      'Compound squamous epithelium',
      'Glandular cuboidal epithelium',
      'Simple squamous epithelium',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Ciliated epithelium (columnar or cuboidal cells bearing cilia) lines the inner surface of hollow organs like bronchioles and fallopian tubes to move particles/mucus in a specific direction.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440420',
    chapter_id: ZOO_IDS.structuralOrg,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which statement is **true** regarding the erythrocytes (RBCs) and heart of *Rana tigrina*?',
    image_url: null,
    options: [
      'RBCs are nucleated with haemoglobin and the heart is three-chambered',
      'RBCs are enucleated and the heart is four-chambered',
      'RBCs lack haemoglobin and the heart has two ventricles',
      'Only a hepatic portal system is present; renal portal system is absent',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Frog RBCs are oval and **nucleated** containing haemoglobin, its heart is 3-chambered (2 atria, 1 ventricle), and it has both hepatic and renal portal systems.',
    difficulty: 'easy',
  },

  // Breathing and Exchange of Gases (5)
  {
    id: '44444444-4444-4444-8444-444444440421',
    chapter_id: ZOO_IDS.breathing,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'What is the **Vital Capacity ($VC$)** of human lungs?',
    image_url: null,
    options: [
      '$ERV + TV + IRV$',
      '$TV + IRV$',
      '$ERV + RV$',
      '$RV + ERV + TV + IRV$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Breathing and Exchange of Gases): Vital Capacity is the maximum volume of air a person can breathe in after a forced expiration (or breathe out after forced inspiration): $VC = ERV + TV + IRV$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440422',
    chapter_id: ZOO_IDS.breathing,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which set of conditions in tissues favors the **dissociation of oxygen from oxyhaemoglobin** (rightward shift)?',
    image_url: null,
    options: [
      'Low $pO_2$, high $pCO_2$, high $H^+$ concentration, and higher temperature',
      'High $pO_2$, low $pCO_2$, low $H^+$ concentration, and lower temperature',
      'Low $pO_2$, low $pCO_2$, high pH, and lower temperature',
      'High $pO_2$, high $pCO_2$, high pH, and higher temperature',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: In tissues, low $pO_2$, high $pCO_2$, high $H^+$ (low pH), and higher temperature shift the $O_2$-Hb dissociation curve to the right, promoting $O_2$ unloading.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440423',
    chapter_id: ZOO_IDS.breathing,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Approximately what percentage of **$CO_2$** is transported by blood in the form of **bicarbonate ($HCO_3^-$)**?',
    image_url: null,
    options: ['$70\\%$', '$20-25\\%$', '$7\\%$', '$97\\%$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Nearly **$70\\%$** of $CO_2$ is carried as bicarbonate ($HCO_3^-$) catalyzed by RBC carbonic anhydrase, $20-25\\%$ as carbamino-haemoglobin, and $7\\%$ dissolved in plasma.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440424',
    chapter_id: ZOO_IDS.breathing,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'Which neural centre located in the **pons** region of the brain can moderate the functions of the respiratory rhythm centre by reducing the duration of inspiration?',
    image_url: null,
    options: [
      'Pneumotaxic centre',
      'Chemosensitive area',
      'Respiratory rhythm centre',
      'Hypothalamic thermoregulatory centre',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: The **pneumotaxic centre** in the pons sends neural signals to reduce the duration of inspiration and thereby alter the respiratory rate.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440425',
    chapter_id: ZOO_IDS.breathing,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Every $100\\text{ mL}$ of **oxygenated blood** delivers approximately how much $O_2$ to the tissues under normal physiological conditions?',
    image_url: null,
    options: ['$5\\text{ mL}$', '$20\\text{ mL}$', '$4\\text{ mL}$', '$15\\text{ mL}$'],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Under normal physiological conditions, every $100\\text{ mL}$ of oxygenated blood delivers around **$5\\text{ mL}$** of $O_2$ to the tissues (and $100\\text{ mL}$ of deoxygenated blood delivers $\\approx 4\\text{ mL}$ of $CO_2$ to alveoli).',
    difficulty: 'medium',
  },

  // Body Fluids and Circulation (5)
  {
    id: '44444444-4444-4444-8444-444444440426',
    chapter_id: ZOO_IDS.bodyFluids,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In a standard **ECG**, what does the **QRS complex** represent?',
    image_url: null,
    options: [
      'Depolarisation of the ventricles',
      'Depolarisation of the atria',
      'Repolarisation of the ventricles',
      'Closure of the semilunar valves',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Body Fluids and Circulation): The QRS complex represents the **depolarisation of the ventricles**, which initiates ventricular contraction.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440427',
    chapter_id: ZOO_IDS.bodyFluids,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which leucocytes are the **most abundant** ($60-65\\%$) and **least abundant** ($0.5-1\\%$) of total WBCs respectively?',
    image_url: null,
    options: [
      'Neutrophils and Basophils',
      'Lymphocytes and Eosinophils',
      'Monocytes and Basophils',
      'Neutrophils and Eosinophils',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Neutrophils ($60-65\\%$) are the most abundant WBCs, while Basophils ($0.5-1\\%$) are the least abundant.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440428',
    chapter_id: ZOO_IDS.bodyFluids,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'The first heart sound (**"lub"**) is associated with:',
    image_url: null,
    options: [
      'Closure of the tricuspid and bicuspid (AV) valves',
      'Closure of the semilunar valves',
      'Opening of the tricuspid and bicuspid valves',
      'Atrial systole',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: During ventricular systole, the first heart sound (**lub**) is produced by closure of the tricuspid and bicuspid valves; the second (**dub**) is due to closure of semilunar valves.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440429',
    chapter_id: ZOO_IDS.bodyFluids,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      '**Erythroblastosis foetalis** can occur in a second pregnancy when:',
    image_url: null,
    options: [
      'The mother is Rh-negative and the foetus is Rh-positive',
      'The mother is Rh-positive and the foetus is Rh-negative',
      'Both mother and foetus are Rh-negative',
      'The mother is AB+ and the foetus is O+',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: If an Rh-negative mother is exposed to Rh-positive foetal blood during her first delivery, maternal anti-Rh antibodies can cross the placenta and destroy RBCs of a subsequent Rh-positive foetus.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440430',
    chapter_id: ZOO_IDS.bodyFluids,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which statement correctly distinguishes **serum** from **blood plasma**?',
    image_url: null,
    options: [
      'Serum is plasma without clotting factors',
      'Serum contains RBCs and platelets without WBCs',
      'Serum is plasma enriched with fibrinogen and prothrombin',
      'Serum lacks albumins and globulins',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Plasma without the clotting factors is called **serum**.',
    difficulty: 'easy',
  },

  // Locomotion and Movement (5)
  {
    id: '44444444-4444-4444-8444-444444440431',
    chapter_id: ZOO_IDS.locomotion,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'According to the updated NCERT skeletal classification, how many bones make up the **human skull** and how is the **hyoid bone** classified?',
    image_url: null,
    options: [
      'Skull has 22 bones (8 cranial + 14 facial); the single U-shaped hyoid bone is NOT included in the skull',
      'Skull has 29 bones including hyoid and ear ossicles',
      'Skull has 22 bones including the hyoid bone and 14 cranial bones',
      'Skull has 23 bones (8 cranial + 14 facial + 1 hyoid)',
    ],
    correct_index: 0,
    explanation:
      'Updated NCERT Class 11 (Locomotion and Movement): The human skull consists of two sets of bones — cranial (8) and facial (14) — totalling **22 bones**. The single U-shaped **hyoid** bone at the base of the buccal cavity is separate and **not** counted in the skull.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440432',
    chapter_id: ZOO_IDS.locomotion,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'During **maximal skeletal muscle contraction**, what happens to the **A-band**, **I-band**, and **H-zone** of a sarcomere?',
    image_url: null,
    options: [
      'I-band shortens and H-zone disappears, while A-band retains its constant length',
      'A-band shortens while I-band remains constant',
      'Both A-band and I-band lengthen',
      'H-zone widens while A-band shortens',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: As actin filaments slide inward over myosin, the **I-bands** get reduced and the **H-zone** disappears, whereas the **A-bands retain their length**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440433',
    chapter_id: ZOO_IDS.locomotion,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Match the synovial joint type: The joint between the **atlas and axis** vertebrae, and between **carpal and metacarpal of the thumb**, are respectively:',
    image_url: null,
    options: [
      'Pivot joint and Saddle joint',
      'Hinge joint and Gliding joint',
      'Ball-and-socket joint and Pivot joint',
      'Saddle joint and Hinge joint',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Atlas–axis forms a **pivot joint**, while the carpal–metacarpal joint of the thumb is a **saddle joint**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440434',
    chapter_id: ZOO_IDS.locomotion,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'Which autoimmune disorder affects the **neuromuscular junction**, leading to fatigue, weakening, and paralysis of skeletal muscle?',
    image_url: null,
    options: [
      'Myasthenia gravis',
      'Muscular dystrophy',
      'Tetany',
      'Gout',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Myasthenia gravis** is an autoimmune disorder affecting the neuromuscular junction; Muscular dystrophy is a genetic progressive degeneration.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440435',
    chapter_id: ZOO_IDS.locomotion,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which pairs of ribs in humans are called **vertebrochondral (false) ribs** because they do not articulate directly with the sternum?',
    image_url: null,
    options: [
      '8th, 9th, and 10th pairs',
      '1st to 7th pairs',
      '11th and 12th pairs',
      '7th, 8th, and 9th pairs',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Pairs 1–7 are true ribs; **8th, 9th, and 10th pairs** join the 7th rib with hyaline cartilage (vertebrochondral/false ribs); 11th and 12th pairs are floating ribs.',
    difficulty: 'easy',
  },
];
