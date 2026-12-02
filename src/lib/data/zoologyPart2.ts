import type { Mindmap, Question, Synopsis } from '../../types/database';

const ZOO_IDS = {
  neural: '00000000-0000-4000-8004-000000110007',
  chemical: '00000000-0000-4000-8004-000000110008',
  reproHealth: '00000000-0000-4000-8004-000000120002',
  humanHealth: '00000000-0000-4000-8004-000000120003',
  evolution: '00000000-0000-4000-8004-000000120004',
} as const;

export const ZOOLOGY_PART2_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220408',
    chapter_id: ZOO_IDS.neural,
    markdown_content: `# Neural Control and Coordination

## 1. Neuron Structure & Types
- **Neuron Parts:** Cell body (**Nissl's granules** — RER for protein synthesis), Dendrites (conduct toward cell body), Axon (transmits away to synaptic knob containing synaptic vesicles).
- **Neuron Classification:**
  - **Multipolar:** 1 axon + 2 or more dendrites (**Cerebral cortex**).
  - **Bipolar:** 1 axon + 1 dendrite (**Retina of eye**).
  - **Unipolar:** Cell body with 1 axon only (**Embryonic stage**).
- **Myelinated vs Unmyelinated:** **Schwann cells** form myelin sheath around PNS axons (gaps = **Nodes of Ranvier**); **Oligodendrocytes** myelinate CNS axons.

---

## 2. Generation & Conduction of Nerve Impulse
- **Resting Membrane Potential ($-70\\text{ mV}$):** Axonal membrane is **comparatively more permeable to $K^+$** and nearly impermeable to $Na^+$ and negatively charged axoplasmic proteins.
- **$Na^+/K^+$ ATPase Pump:** Actively transports **$3\\,Na^+$ outwards** for **$2\\,K^+$ into the cell** (maintains high $[K^+]$ inside, high $[Na^+]$ outside).
- **Depolarisation (Action Potential):** Stimulus causes rapid **influx of $Na^+$** $\\to$ polarity reverses (inner side becomes positive, $+30\\text{ to }+45\\text{ mV}$).
- **Repolarisation:** $Na^+$ channels close; **$K^+$ diffuses outside** rapidly to restore resting potential.

---

## 3. Synapses & Human Brain (Updated Rationalized NCERT)

| Brain Region | Components & Key Functions |
|---|---|
| **Forebrain** | **Cerebrum** (corpus callosum connects hemispheres; association areas for memory, intersensory integration), **Thalamus** (major coordinating centre for sensory/motor signaling), **Hypothalamus** (thermoregulation, urge for eating/drinking, neurosecretory hormones) |
| **Limbic System** | Inner cerebral hemispheres + **Amygdala** + **Hippocampus** $\\to$ regulates sexual behaviour, emotional reactions (excitement, pleasure, rage, fear), motivation |
| **Midbrain** | Between thalamus/hypothalamus and pons; **Cerebral aqueduct** passes through; **Corpora quadrigemina** (4 dorsal swellings) |
| **Hindbrain** | **Pons** (fibre tracts interconnecting brain regions), **Cerebellum** (convoluted surface, balance & posture), **Medulla oblongata** (respiration, cardiovascular reflexes, gastric secretions) |

- **Electrical vs Chemical Synapse:** Electrical synapses have **very close** membranes allowing direct current flow (rare in human system, faster); Chemical synapses have a **synaptic cleft** ($Ca^{2+}$ influx triggers vesicle fusion and neurotransmitter release).
`,
    trap_lines: [
      'Nissl granules are found in BOTH cell body (cyton) and DENDRITES, but are ABSENT in the axon.',
      'At resting state, the axonal membrane is more permeable to K+ ions and nearly IMPERMEABLE to Na+ ions.',
      'The Na+/K+ pump exports 3 Na+ ions OUTWARDS and imports 2 K+ ions INWARDS per ATP.',
      'Myelin sheath in PNS is formed by SCHWANN CELLS; unmyelinated fibres in autonomous/somatic systems ARE STILL ENCLOSED by Schwann cells (just without forming a myelin sheath!).',
      'Multipolar neurons are in cerebral cortex; Bipolar neurons in retina; Unipolar neurons primarily in embryonic stage.',
      'Association areas of cerebral cortex are NEITHER clearly sensory NOR motor—they handle intersensory associations, memory, and communication.',
      'Brain stem is formed by Midbrain + Pons + Medulla oblongata (CEREBELLUM is NOT part of the brain stem!).',
      'Cerebral aqueduct passes specifically through the MIDBRAIN.',
      'Piamater is the innermost thin vascular meninx in direct contact with brain tissue; Duramater is outermost.',
      'In a chemical synapse, binding of neurotransmitter opens ion channels on POST-SYNAPTIC membrane generating either an EPSP or IPSP.',
    ],
    revision_capsule: [
      'Resting membrane: High K+ inside | High Na+ outside | Pump = 3 Na+ out : 2 K+ in.',
      'Action potential = Rapid Na+ influx (Depolarisation) -> K+ efflux (Repolarisation).',
      'Chemical synapse needs Ca2+ influx at axon terminal to release ACh.',
      'Brain stem = Midbrain + Pons + Medulla (excludes Cerebellum).',
      'Hypothalamus = Body temperature + Hunger/Thirst + Endocrine control.',
      'Limbic system (Amygdala + Hippocampus) + Hypothalamus = Emotions, rage, fear, sexual behaviour.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220409',
    chapter_id: ZOO_IDS.chemical,
    markdown_content: `# Chemical Coordination and Integration

## 1. Hypothalamus, Pituitary & Pineal Gland
- **Hypothalamus:** Releasing hormones (*GnRH*) & inhibiting hormones (*Somatostatin*) reach anterior pituitary via **hypophyseal portal system**. Synthesizes **Oxytocin** and **Vasopressin (ADH)**, transported axonally to **Neurohypophysis** (posterior pituitary stores & releases them).
- **Anterior Pituitary (Pars distalis):** **GH, PRL, TSH, ACTH, LH, FSH**; **Pars intermedia:** **MSH** (merged with pars distalis in humans).
- **Pineal Gland:** Dorsal side of forebrain; secretes **Melatonin** (24-hour diurnal rhythm, sleep-wake cycle, pigmentation, menstrual cycle).

---

## 2. Thyroid, Parathyroid, Thymus & Adrenal (Updated NCERT)

| Gland | Hormones | Key Functions & Disorders |
|---|---|---|
| **Thyroid** | **$T_4$ (Thyroxine), $T_3$**; **TCT (Thyrocalcitonin)** | Regulates **BMR**, RBC formation, water-electrolyte balance. Hypothyroidism $\\to$ **Goitre**, **Cretinism**; Hyperthyroidism $\\to$ **Exophthalmic goitre (Graves' disease)**. **TCT** lowers blood $Ca^{2+}$ |
| **Parathyroid** | **PTH** (Peptide) | **Hypercalcemic hormone**: increases blood $Ca^{2+}$ via bone resorption, renal reabsorption, gut absorption |
| **Thymus** | **Thymosins** (Peptide) | Differentiation of **T-lymphocytes** (cell-mediated immunity); **degenerates in old individuals** |
| **Adrenal** *(above kidney)* | **Medulla:** Adrenaline/Noradrenaline **Cortex:** Cortisol, Aldosterone, Androgens | **3 Fs** (Fight/Flight/Fright); **Cortisol** (anti-inflammatory, gluconeogenesis); **Aldosterone** ($Na^+$ reabsorption, $K^+$ excretion). Hyposecretion $\\to$ **Addison's disease** |

---

## 3. Pancreas & Mechanism of Hormone Action
- **Islets of Langerhans ($1-2\\%$ of pancreas):** **$\\alpha$-cells** $\\to$ **Glucagon** (hyperglycemic); **$\\beta$-cells** $\\to$ **Insulin** (hypoglycemic — increases cellular glucose uptake & glycogenesis).
- **Heart, Kidney & GI Tract:** **ANF** (atria, lowers BP), **Erythropoietin** (JGA, stimulates **erythropoiesis**), **Gastrin** ($HCl$ + pepsinogen), **Secretin** (water + $HCO_3^-$ from exocrine pancreas), **CCK** (pancreatic enzymes + bile from gall bladder), **GIP** (inhibits gastric secretion).
- **Hormone Receptors:**
  - **Membrane-bound (2nd messengers: $cAMP, IP_3, Ca^{2+}$):** Protein/peptide hormones, catecholamines (*Insulin, Glucagon, FSH, LH, Epinephrine*).
  - **Intracellular (mostly nuclear, regulate gene expression):** **Steroid hormones** (*Cortisol, Testosterone, Estradiol, Progesterone*) and **Iodothyronines** (*Thyroid hormones*).
`,
    trap_lines: [
      'UPDATED NCERT LOCATION: One pair of adrenal glands is located at the anterior part of each kidney (ABOVE the kidney).',
      'Oxytocin and ADH (vasopressin) are SYNTHESIZED by the HYPOTHALAMUS and only STORED/RELEASED by the posterior pituitary.',
      'Thymus gland DEGENERATES in old individuals, resulting in decreased thymosin production and weak immune responses.',
      'PTH (Parathyroid hormone) INCREASES blood Ca2+ (hypercalcemic), whereas TCT (Thyrocalcitonin from thyroid) DECREASES blood Ca2+ (hypocalcemic).',
      'Cortisol suppresses immune response (anti-inflammatory) and stimulates RBC production.',
      'Thyroid hormones (iodothyronines) are NOT peptide hormones—they act via INTRACELLULAR (nuclear) receptors like steroid hormones!',
      'Epinephrine (adrenaline) is an amino-acid derivative yet binds to MEMBRANE-BOUND receptors (uses cAMP second messenger, does NOT enter target cell).',
      'Erythropoietin is produced by JUXTAGLOMERULAR (JG) cells of the kidney, NOT by bone marrow.',
      'Acromegaly is due to excess GH in ADULTS (middle age), whereas Gigantism is excess GH in childhood.',
      'CCK acts on BOTH pancreas (enzymes) and gall bladder (bile contraction); Secretin acts on exocrine pancreas (water + bicarbonate).',
    ],
    revision_capsule: [
      'Posterior pituitary = Oxytocin (milk ejection + uterine contraction) + ADH (water reabsorption at DCT/CD).',
      'Antagonistic pairs: Insulin vs Glucagon | PTH (↑Ca2+) vs TCT (↓Ca2+).',
      'Adrenal Cortex (3 layers: GFR): Zona glomerulosa (Aldosterone) | fasciculata (Cortisol) | reticularis (Androgens).',
      'Membrane receptors (cAMP/IP3/Ca2+): Peptide/Protein + Epinephrine.',
      'Intracellular receptors (DNA transcription): Steroids + Thyroid hormones.',
      'Diabetes insipidus = Low ADH | Diabetes mellitus = Low Insulin / resistance.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220410',
    chapter_id: ZOO_IDS.reproHealth,
    markdown_content: `# Reproductive Health

## 1. Population, RCH & Amniocentesis
- **Family Planning Programme:** Initiated in India in **1951**; upgraded to **RCH (Reproductive and Child Health)** programmes.
- **Amniocentesis:** Chromosomal pattern analysis of amniotic fluid cells (for Down syndrome, haemophilia, sickle-cell anaemia) — **statutorily banned for sex determination** to stop female foeticide.
- **Saheli:** Non-steroidal oral contraceptive pill developed by **CDRI (Lucknow)**; **once-a-week** pill with high contraceptive value and very few side effects.

---

## 2. Contraceptive Methods

| Category | Examples | Primary Mechanism |
|---|---|---|
| **Natural / Traditional** | Periodic abstinence (avoid Days **10–17**), Withdrawal (*coitus interruptus*), **Lactational amenorrhea** (up to **6 months**) | Avoid meeting of ovum and sperm (no side effects, high failure rate) |
| **Barriers** | Condoms (*Nirodh*), Diaphragms, Cervical caps, Vaults | Prevent physical meeting; condoms also protect against **STIs / AIDS** |
| **IUDs (Non-medicated)** | **Lippes loop** | Increases **phagocytosis of sperms** inside uterus |
| **IUDs (Copper-releasing)** | **CuT, Cu7, Multiload 375** | $Cu$ ions suppress **sperm motility** & fertilising capacity |
| **IUDs (Hormone-releasing)** | **Progestasert, LNG-20** | Makes uterus **unsuitable for implantation** & cervix hostile to sperms |
| **Oral Pills / Implants** | Progestogen or Progestogen–Estrogen combo (21 days + 7 gap); *Saheli* | Inhibit **ovulation & implantation**; alter cervical mucus |
| **Surgical (Terminal)** | **Vasectomy** (vas deferens cut/tied), **Tubectomy** (fallopian tube) | Blocks gamete transport permanently (poor reversibility) |

---

## 3. MTP, STIs & Assisted Reproductive Technologies (ART)
- **MTP (Medical Termination of Pregnancy):** Legalised in India in **1971** (amended 2017). Safe during **first trimester (up to 12 weeks)**; up to **24 weeks** under specific medical indications with registered medical practitioners' opinion.
- **Non-curable STIs:** **Hepatitis-B, Genital herpes, HIV infection** (all other bacterial/protozoan STIs like syphilis, gonorrhoea, chlamydiasis, trichomoniasis are completely curable if detected early).
- **ART Techniques:**
  - **ZIFT (Zygote Intra Fallopian Transfer):** Embryo up to **8 blastomeres** transferred into **fallopian tube**.
  - **IUT (Intra Uterine Transfer):** Embryo with **$> 8$ blastomeres** transferred into **uterus**.
  - **GIFT (Gamete Intra Fallopian Transfer):** Ovum from donor transferred into fallopian tube of female who cannot produce ovum but provides suitable fertilization environment (*in vivo* fertilization!).
  - **ICSI:** Sperm directly injected into ovum in laboratory.
  - **AI / IUI:** Semen from husband or healthy donor artificially introduced into vagina or uterus.
`,
    trap_lines: [
      'GIFT (Gamete Intra Fallopian Transfer) involves IN VIVO fertilization inside the recipient female fallopian tube—NOT in vitro!',
      'ZIFT transfers zygote/embryo UP TO 8 blastomeres into the FALLOPIAN TUBE; IUT transfers >8 blastomeres into the UTERUS.',
      'Copper-releasing IUDs (CuT, Cu7, Multiload 375) suppress sperm MOTILITY; Hormone-releasing IUDs (LNG-20, Progestasert) make uterus unsuitable for IMPLANTATION.',
      'Lippes loop is a NON-MEDICATED IUD (only increases phagocytosis of sperms).',
      'Saheli is a NON-STEROIDAL, once-a-week pill developed at CDRI Lucknow.',
      'Hepatitis-B, Genital Herpes, and HIV are NOT completely curable STIs (even with early detection).',
      'Lactational amenorrhea is effective ONLY up to a maximum period of 6 MONTHS following parturition (while intense lactation continues).',
      'In periodic abstinence, Days 10 to 17 of the menstrual cycle are the fertile period when coitus should be avoided.',
      'Diaphragms, cervical caps, and vaults are REUSABLE barriers for females ONLY—they do NOT protect against STIs like condoms do.',
      'MTP was legalised in India in 1971 and is relatively safe during the first trimester (up to 12 weeks of pregnancy).',
    ],
    revision_capsule: [
      'Non-medicated IUD: Lippes loop | Cu-IUD: CuT, Cu7, Multiload 375 | Hormone-IUD: LNG-20, Progestasert.',
      'Saheli = Non-steroidal + Once-a-week + CDRI Lucknow.',
      'ZIFT (<=8 blastomeres -> Fallopian tube) vs IUT (>8 blastomeres -> Uterus).',
      'GIFT = Ovum donor -> Fallopian tube (in vivo fertilization).',
      'Incurable STIs = Hepatitis-B, Genital herpes, HIV.',
      'Safe MTP window = 1st trimester (up to 12 weeks).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220411',
    chapter_id: ZOO_IDS.humanHealth,
    markdown_content: `# Human Health and Disease

## 1. Common Human Diseases & Pathogens

| Disease | Pathogen | Transmission / Diagnostic / Key Fact |
|---|---|---|
| **Typhoid** | *Salmonella typhi* (Bacteria) | Contaminated food/water; confirmed by **Widal Test** (*Typhoid Mary*) |
| **Pneumonia** | *Streptococcus pneumoniae*, *Haemophilus influenzae* | Alveoli fill with fluid; droplets/aerosols |
| **Common Cold** | **Rhino viruses** | Infects nose & respiratory passage (**NOT lungs**); lasts 3–7 days |
| **Malaria** | *Plasmodium* (*P. falciparum* malignant) | Infective stage to human = **Sporozoites**; **Haemozoin** toxin causes chill/fever every 3–4 days |
| **Amoebiasis** | *Entamoeba histolytica* (Protozoa) | **Houseflies** act as mechanical carriers; blood/mucus stools |
| **Ascariasis / Filariasis** | *Ascaris* / *Wuchereria bancrofti* (Helminths) | Filariasis (**Elephantiasis**) via female ***Culex*** mosquito (chronic lymphatic inflammation) |
| **Ringworm** | *Microsporum, Trichophyton, Epidermophyton* (Fungi) | Dry scaly lesions; thrives in heat & moisture |

---

## 2. Immunity, Lymphoid Organs, AIDS & Cancer
- **Innate Immunity (4 Barriers):** Physical (skin, mucus), Physiological (stomach $HCl$, saliva, tears), Cellular (**PMNL-neutrophils, monocytes, NK cells**), Cytokine (**Interferons** from virus-infected cells).
- **Acquired Immunity:** **B-lymphocytes** $\\to$ **Humoral (AMI)** via antibodies ($H_2L_2$: **IgA** in colostrum, **IgE** in allergy, **IgG** crosses placenta, **IgM**); **T-lymphocytes** $\\to$ **Cell-mediated (CMI)** (responsible for **graft rejection**).
- **Active vs Passive Immunity:** Active (slow, memory cells — vaccination/infection); Passive (fast, preformed antibodies — **colostrum IgA**, **anti-tetanus serum**).
- **Lymphoid Organs:** **Primary** = **Bone marrow & Thymus** (immature lymphocytes differentiate into antigen-sensitive); **Secondary** = **Spleen, Lymph nodes, Tonsils, Peyer's patches, MALT** ($50\\%$ of lymphoid tissue).
- **AIDS (HIV Retrovirus):** Enters **Macrophages** ("HIV factory") & **Helper T-lymphocytes ($T_H$)**; reverse transcriptase makes viral DNA; diagnosed by **ELISA**.
- **Cancer:** Loss of **contact inhibition**; **Benign** (confined) vs **Malignant** (proliferates + **metastasis**); **Proto-oncogenes ($c\\text{-onc}$)** transform into **oncogenes**; treated by surgery, radiation, chemotherapy, **$\\alpha$-interferon** (biological response modifier).

---

## 3. Drugs & Alcohol Abuse
- **Opioids (*Papaver somniferum*):** **Morphine** (sedative/painkiller), **Heroin/Smack** (diacetylmorphine — white, odourless, bitter crystalline; depressant).
- **Cannabinoids (*Cannabis sativa*):** Marietta/Charas/Hashish/Ganja; affect **cardiovascular system**.
- **Coca Alkaloid (*Erythroxylum coca*):** **Cocaine** (coke/crack) interferes with **dopamine** transport $\\to$ euphoria & hallucinations. *Atropa belladonna* & *Datura* also have hallucinogenic properties.
`,
    trap_lines: [
      'Rhino viruses (Common Cold) infect the nose and respiratory passage, but NEVER the lungs (unlike Pneumonia, which fills alveoli with fluid).',
      'Infective stage of Plasmodium for HUMANS is SPOROZOITE; gametocytes develop in human RBCs and fertilize in the mosquito gut.',
      'Cell-mediated immunity (T-lymphocytes) — NOT antibodies — is responsible for GRAFT REJECTION.',
      'MALT (Mucosa-Associated Lymphoid Tissue) constitutes about 50% of the lymphoid tissue in the human body.',
      'Colostrum (IgA) and anti-venom/anti-tetanus injections are examples of PASSIVE immunity, whereas Hepatitis-B vaccine (yeast rDNA) confers ACTIVE immunity.',
      'Macrophages act as the HIV FACTORY while progressive loss of Helper T-cells (TH) causes severe immunodeficiency.',
      'Heroin (Smack) is chemically DIACETYLMORPHINE obtained by acetylation of morphine (from latex of Papaver somniferum) and is a DEPRESSANT.',
      'Cannabinoids act on receptors in the brain and primarily affect the CARDIOVASCULAR system.',
      'Cocaine interferes with the transport of neurotransmitter DOPAMINE (stimulating CNS).',
      'Normal cells show CONTACT INHIBITION; cancer cells lose this property and exhibit METASTASIS when malignant.',
    ],
    revision_capsule: [
      'Typhoid = Widal test | AIDS = ELISA | Cancer = Biopsy + MRI/CT.',
      'Primary lymphoid = Bone marrow + Thymus | Secondary = Spleen, Lymph nodes, MALT (50%).',
      'IgA = Colostrum | IgE = Allergy (Mast cell histamine) | IgG = Crosses placenta.',
      'CMI (T-cells) = Graft rejection | AMI (B-cells) = Humoral antibodies.',
      'Opioids = Morphine/Heroin (depressant) | Coca = Dopamine block (stimulant).',
      'α-interferon activates immune system to destroy tumor cells.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220412',
    chapter_id: ZOO_IDS.evolution,
    markdown_content: `# Evolution

## 1. Origin of Life & Universe (Updated NCERT)
- **Universe Age (Updated NCERT):** Almost **$13.8$ billion years old** (Big Bang theory — updated from 20 billion years in older textbooks).
- **Earth Formation:** **$\sim 4.5$ billion years ago**; first non-cellular forms of life $\\approx 3$ billion years ago; first cellular life $\\approx 2000$ million years ago (**$2$ bya**).
- **Oparin & Haldane:** Chemical evolution preceded life; **S.L. Miller (1953)** created amino acids (*alanine, glycine, aspartic acid*) in closed flask with **$CH_4, H_2, NH_3$ ($2:1:2$) + $H_2O$ vapour at $800^\\circ\\text{C}$** with electric discharge.

---

## 2. Evidences & Mechanisms of Evolution

| Concept | Definition & Classic NEET Examples |
|---|---|
| **Homologous Organs** | **Same anatomy/origin, different function** (**Divergent evolution**): Forelimbs of whale/bat/cheetah/human; Vertebrate hearts/brains; **Thorn of *Bougainvillea* & Tendril of *Cucurbita*** |
| **Analogous Organs** | **Different anatomy/origin, same function** (**Convergent evolution**): Wings of butterfly & birds; **Eye of *Octopus* & mammals**; Flippers of penguins & dolphins; **Sweet potato (root) & Potato (stem)** |
| **Adaptive Radiation** | Diversification from one point to multiple habitats: **Darwin's finches** (Galapagos), **Australian marsupials**, Placental mammals in Australia |
| **Natural Selection** | **Stabilising** (mean favored), **Directional** (one extreme favored — **Industrial melanism** in *Biston betularia*), **Disruptive** (both extremes favored) |
| **Hugo de Vries** | **Mutation Theory** (*Oenothera lamarckiana*): **Saltation** (single-step large mutation, random & directionless), unlike Darwin's small directional variations |

---

## 3. Hardy–Weinberg Principle & Human Evolution
- **Hardy–Weinberg Equilibrium:** $p + q = 1$ and **$p^2 + 2pq + q^2 = 1$** ($p^2 = AA$, $2pq = Aa$, $q^2 = aa$).
- **5 Factors Disturbing Equilibrium:** Gene migration/flow, Genetic drift (**Founder effect**), Mutation, Genetic recombination, Natural selection.
- **Human Evolution Timeline:**
  - **Dryopithecus** (ape-like) & **Ramapithecus** (man-like) — $15\\text{ mya}$.
  - **Australopithecines** — $2\\text{ mya}$ (East African grasslands; hunted with stone weapons, ate fruit).
  - ***Homo habilis*** ($650-800\\text{ cc}$, first tool-maker, probably did not eat meat).
  - ***Homo erectus*** ($900\\text{ cc}$, $1.5\\text{ mya}$ Java fossils, probably ate meat).
  - **Neanderthal man** ($1400\\text{ cc}$, $100,000-40,000\\text{ yrs}$ ago, used hides & **buried their dead**).
  - ***Homo sapiens*** ($75,000-10,000\\text{ yrs}$ ago in Africa; cave art $\\approx 18,000\\text{ yrs}$, agriculture $\\approx 10,000\\text{ yrs}$).
`,
    trap_lines: [
      'UPDATED NCERT: The universe is almost 13.8 BILLION years old (earlier NCERT stated 20 billion years); Earth formed about 4.5 billion years ago.',
      'Sweet potato (root modification) and Potato (stem modification) are ANALOGOUS organs (convergent evolution); Thorn of Bougainvillea and Tendril of Cucurbita are HOMOLOGOUS (divergent).',
      'Flippers of Penguins (birds) and Dolphins (mammals), and Eyes of Octopus and Mammals are ANALOGOUS structures.',
      'In S.L. Miller experiment (1953), the gas mixture was CH4, H2, NH3 and water vapour at 800°C—NO FREE OXYGEN (O2) was present!',
      'Industrial melanism in England (1850 vs 1920) is DIRECTIONAL selection—dark-winged moths NEVER completely wiped out white-winged moths.',
      'Hugo de Vries proposed SALTATION (single-step large mutation) and believed mutations are RANDOM and DIRECTIONLESS, whereas Darwinian variations are small and DIRECTIONAL.',
      'Founder effect is a special case of GENETIC DRIFT where a small drifted population becomes founders of a new population.',
      'Homo habilis (650-800 cc) probably did NOT eat meat, whereas Homo erectus (900 cc) probably ATE meat.',
      'Neanderthal man (1400 cc) lived near east and central Asia, used hides to protect body, and BURIED their dead.',
      'Lobefin fishes (Coelacanth, caught in South Africa in 1938) evolved into the first amphibians.',
    ],
    revision_capsule: [
      'Universe = 13.8 bya | Earth = 4.5 bya | First cellular life = 2000 mya.',
      'Miller (1953): CH4 + H2 + NH3 + H2O @ 800°C -> Amino acids.',
      'Homologous = Divergent (same origin) | Analogous = Convergent (same function).',
      'Hardy-Weinberg: p^2 + 2pq + q^2 = 1 (disturbed by 5 factors).',
      'Natural Selection types: Stabilising | Directional (Biston betularia) | Disruptive.',
      'Dryopithecus/Ramapithecus -> Australopithecus -> H. habilis (650-800cc) -> H. erectus (900cc) -> Neanderthal (1400cc) -> H. sapiens.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

export const ZOOLOGY_PART2_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330408',
    chapter_id: ZOO_IDS.neural,
    title: 'Action Potential, Synapse & Brain Divisions',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Resting Potential (-70 mV): 3 Na+ out / 2 K+ in"] --> B["Stimulus -> Na+ Influx -> Depolarisation"]
  B --> C["K+ Efflux -> Repolarisation -> Refractory Period"]
  C --> D["Chemical Synapse: Ca2+ Influx -> Neurotransmitter in Cleft"]
  E["Human Brain"] --> E1["Forebrain: Cerebrum + Thalamus + Hypothalamus"]
  E --> E2["Midbrain: Cerebral Aqueduct + Corpora Quadrigemina"]
  E --> E3["Hindbrain: Pons + Cerebellum + Medulla"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330409',
    chapter_id: ZOO_IDS.chemical,
    title: 'Endocrine Glands & Hormone Action Pathways',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Hypothalamus"] --> B["Anterior Pituitary (Portal): GH, PRL, TSH, ACTH, LH, FSH"]
  A --> C["Posterior Pituitary (Axonal): Oxytocin + ADH"]
  D["Calcium Balance"] --> D1["PTH increases Ca2+ | TCT decreases Ca2+"]
  E["Adrenal (above kidney)"] --> E1["Medulla: Adrenaline | Cortex: Aldosterone + Cortisol"]
  F["Receptor Types"] --> F1["Membrane (cAMP/IP3/Ca2+): Peptide + Epinephrine"]
  F --> F2["Intracellular (DNA): Steroids + Thyroid Hormones"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330410',
    chapter_id: ZOO_IDS.reproHealth,
    title: 'Contraceptives & Assisted Reproductive Technologies',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Contraceptives"] --> A1["Natural: Rhythm (D10-17), Lactational Amenorrhea (6 mo)"]
  A --> A2["IUDs: Lippes Loop | CuT/Cu7/Multiload 375 | LNG-20/Progestasert"]
  A --> A3["Pills: Combined Steroidal | Saheli (Non-steroidal CDRI)"]
  A --> A4["Surgical: Vasectomy / Tubectomy"]
  B["ART"] --> B1["IVF-ET -> ZIFT (<=8 cells in Fallopian) or IUT (>8 cells in Uterus)"]
  B --> B2["GIFT (in vivo fertilization) | ICSI (direct sperm injection) | AI/IUI"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330411',
    chapter_id: ZOO_IDS.humanHealth,
    title: 'Immunity, Diseases & Drug Abuse Map',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Immunity"] --> A1["Innate: Physical, Physiological, Cellular (PMNL/NK), Cytokine (Interferons)"]
  A --> A2["Acquired: B-cells (Humoral Antibodies) & T-cells (CMI Graft Rejection)"]
  B["Lymphoid Organs"] --> B1["Primary: Bone Marrow + Thymus"]
  B --> B2["Secondary: Spleen, Lymph Nodes, MALT (50%)"]
  C["Major Pathogens & Drugs"] --> C1["HIV (Macrophage Factory, ELISA) | Cancer (Metastasis)"]
  C --> C2["Opioids (Heroin) | Cannabinoids (CVS) | Cocaine (Dopamine)"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330412',
    chapter_id: ZOO_IDS.evolution,
    title: 'Origin of Life, Mechanisms & Human Evolution',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Origin: Universe 13.8 bya -> Earth 4.5 bya -> Miller 1953 (CH4, H2, NH3)"] --> B["Evidences"]
  B --> B1["Homologous (Divergent) vs Analogous (Convergent)"]
  B --> B2["Adaptive Radiation: Darwin Finches & Australian Marsupials"]
  C["Population Genetics"] --> C1["Hardy-Weinberg: p^2 + 2pq + q^2 = 1"]
  D["Human Evolution"] --> D1["Dryopithecus -> Australopithecus -> H. habilis -> H. erectus -> Neanderthal -> H. sapiens"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

export const ZOOLOGY_PART2_QUESTIONS: Question[] = [
  // Neural Control and Coordination (5)
  {
    id: '44444444-4444-4444-8444-444444440436',
    chapter_id: ZOO_IDS.neural,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which parts together make up the **human brain stem**?',
    image_url: null,
    options: [
      'Midbrain, pons, and medulla oblongata',
      'Cerebrum, cerebellum, and pons',
      'Thalamus, hypothalamus, and midbrain',
      'Cerebellum, pons, and medulla oblongata',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Neural Control and Coordination): Three major regions make up the brain stem: **midbrain, pons, and medulla oblongata** (cerebellum is NOT part of the brain stem).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440437',
    chapter_id: ZOO_IDS.neural,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'During the resting state of a neuron, the axonal membrane is:',
    image_url: null,
    options: [
      'Comparatively more permeable to $K^+$ ions and nearly impermeable to $Na^+$ ions',
      'Comparatively more permeable to $Na^+$ ions and impermeable to $K^+$ ions',
      'Equally permeable to $Na^+$, $K^+$, and negatively charged proteins',
      'Impermeable to both $Na^+$ and $K^+$ ions',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: When a neuron is not conducting any impulse (resting), the axonal membrane is comparatively more permeable to **$K^+$** and nearly impermeable to **$Na^+$** and negatively charged proteins.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440438',
    chapter_id: ZOO_IDS.neural,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'How does the **sodium-potassium ($Na^+/K^+$) pump** maintain ionic gradients across the resting axonal membrane?',
    image_url: null,
    options: [
      'Transports $3\\,Na^+$ outwards for $2\\,K^+$ into the cell',
      'Transports $2\\,Na^+$ outwards for $3\\,K^+$ into the cell',
      'Transports $3\\,K^+$ outwards for $2\\,Na^+$ into the cell',
      'Allows passive diffusion of $Na^+$ and $K^+$ down their concentration gradients',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: The $Na^+/K^+$ ATPase pump actively transports **$3\\,Na^+$ outwards** for **$2\\,K^+$ into the cell**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440439',
    chapter_id: ZOO_IDS.neural,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'Which part of the brain contains a group of neurosecretory cells and centres for **controlling body temperature, urge for eating and drinking**?',
    image_url: null,
    options: [
      'Hypothalamus',
      'Corpora quadrigemina',
      'Cerebellum',
      'Thalamus',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: The **hypothalamus** lies at the base of the thalamus and contains centres controlling body temperature, urge for eating and drinking, and neurosecretory hormones.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440440',
    chapter_id: ZOO_IDS.neural,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Unmyelinated nerve fibres in the autonomous and somatic neural systems:',
    image_url: null,
    options: [
      'Are enclosed by a Schwann cell that does not form a myelin sheath around the axon',
      'Lack Schwann cells completely',
      'Contain Nodes of Ranvier between Schwann cells',
      'Possess Nissl granules throughout the entire axon length',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Unmyelinated nerve fibres ARE enclosed by a Schwann cell, which simply does **not** form a myelin sheath around the axon.',
    difficulty: 'medium',
  },

  // Chemical Coordination and Integration (5)
  {
    id: '44444444-4444-4444-8444-444444440441',
    chapter_id: ZOO_IDS.chemical,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which pair of hormones binds to **intracellular (mostly nuclear) receptors** to regulate gene expression rather than using second messengers like $cAMP$?',
    image_url: null,
    options: [
      'Cortisol and Thyroid hormones (iodothyronines)',
      'Insulin and Glucagon',
      'Epinephrine and FSH',
      'Oxytocin and Parathyroid hormone',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 (Chemical Coordination and Integration): **Steroid hormones** (e.g., cortisol, testosterone, estradiol, progesterone) and **iodothyronines** (thyroid hormones) interact with intracellular receptors.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440442',
    chapter_id: ZOO_IDS.chemical,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which endocrine gland is located at the **anterior part of each kidney (above the kidney)** and secretes hormones during emergency stress as well as mineralocorticoids?',
    image_url: null,
    options: [
      'Adrenal gland',
      'Thymus gland',
      'Parathyroid gland',
      'Pineal gland',
    ],
    correct_index: 0,
    explanation:
      'Updated NCERT Class 11: Our body has one pair of **adrenal glands**, one at the **anterior part of each kidney (above kidney)**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440443',
    chapter_id: ZOO_IDS.chemical,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Why do old individuals generally have **weak immune responses**?',
    image_url: null,
    options: [
      'The thymus gland degenerates in old individuals, reducing production of thymosins',
      'The pineal gland enlarges and inhibits T-lymphocytes',
      'Thyrocalcitonin destroys B-lymphocytes in bone marrow',
      'Erythropoietin stops RBC synthesis completely',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: **Thymus** is degenerated in old individuals resulting in decreased production of **thymosins**, causing weaker immune responses.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440444',
    chapter_id: ZOO_IDS.chemical,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'Which hormone is produced by the **juxtaglomerular (JG) cells of the kidney** and stimulates **erythropoiesis** (formation of RBCs)?',
    image_url: null,
    options: [
      'Erythropoietin',
      'Atrial Natriuretic Factor (ANF)',
      'Cholecystokinin (CCK)',
      'Gastrin',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: The juxtaglomerular cells of the kidney produce a peptide hormone called **erythropoietin**, which stimulates erythropoiesis.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440445',
    chapter_id: ZOO_IDS.chemical,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which pair of hormones is **synthesized by the hypothalamus** and transported axonally to the **neurohypophysis**?',
    image_url: null,
    options: [
      'Oxytocin and Vasopressin (ADH)',
      'Prolactin and Somatostatin',
      'TSH and ACTH',
      'Melatonin and Thyroxine',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11: Oxytocin and vasopressin are actually **synthesized by the hypothalamus** and transported axonally to neurohypophysis (posterior pituitary).',
    difficulty: 'easy',
  },

  // Reproductive Health (5)
  {
    id: '44444444-4444-4444-8444-444444440446',
    chapter_id: ZOO_IDS.reproHealth,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which of the following is a **hormone-releasing IUD** that makes the uterus unsuitable for implantation and the cervix hostile to sperms?',
    image_url: null,
    options: [
      'LNG-20 and Progestasert',
      'CuT and Cu7',
      'Multiload 375',
      'Lippes loop',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Reproductive Health): **Progestasert** and **LNG-20** are hormone-releasing IUDs; CuT, Cu7, and Multiload 375 are copper-releasing IUDs; Lippes loop is non-medicated.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440447',
    chapter_id: ZOO_IDS.reproHealth,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In Assisted Reproductive Technology (ART), **ZIFT** transfers an early embryo (with up to **8 blastomeres**) into the:',
    image_url: null,
    options: [
      'Fallopian tube',
      'Uterus directly (IUT)',
      'Vaginal canal',
      'Ovary',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Zygote or early embryos with up to 8 blastomeres are transferred into the **fallopian tube** (**ZIFT**), whereas embryos with $> 8$ blastomeres are transferred into the uterus (**IUT**).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440448',
    chapter_id: ZOO_IDS.reproHealth,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Which group of **Sexually Transmitted Infections (STIs)** is **NOT completely curable** even when detected early?',
    image_url: null,
    options: [
      'Hepatitis-B, Genital herpes, and HIV infections',
      'Gonorrhoea, Syphilis, and Chlamydiasis',
      'Trichomoniasis, Genital warts, and Syphilis',
      'Chlamydiasis, Gonorrhoea, and Hepatitis-B',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Except for **Hepatitis-B, genital herpes, and HIV infections**, other STIs are completely curable if detected early and treated properly.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440449',
    chapter_id: ZOO_IDS.reproHealth,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'What is true about the oral contraceptive pill **Saheli**?',
    image_url: null,
    options: [
      'It is a non-steroidal preparation taken once a week, developed by CDRI Lucknow',
      'It is a daily progestogen-estrogen steroidal pill',
      'It is an emergency copper-releasing device',
      'It acts solely by killing sperms inside the vagina',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **Saheli** is a **non-steroidal** oral contraceptive for females, taken **once a week**, developed by scientists at Central Drug Research Institute (**CDRI**), Lucknow.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440450',
    chapter_id: ZOO_IDS.reproHealth,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which ART procedure involves transferring an ovum collected from a donor into the fallopian tube of another female who cannot produce one, allowing **in vivo** fertilization?',
    image_url: null,
    options: ['GIFT', 'ZIFT', 'ICSI', 'IUT'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **GIFT** (Gamete Intra Fallopian Transfer) transfers a donor ovum into the recipient’s fallopian tube, where fertilization occurs *in vivo*.',
    difficulty: 'medium',
  },

  // Human Health and Disease (5)
  {
    id: '44444444-4444-4444-8444-444444440451',
    chapter_id: ZOO_IDS.humanHealth,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which type of immunity is responsible for **graft rejection** in organ transplant recipients?',
    image_url: null,
    options: [
      'Cell-mediated immunity (T-lymphocytes)',
      'Humoral immunity (B-lymphocyte antibodies)',
      'Passive immunity via colostrum IgA',
      'Innate physical barrier immunity',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Human Health and Disease): The body differentiates "self" and "nonself", and the **cell-mediated immune response (T-cells)** is responsible for **graft rejection**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440452',
    chapter_id: ZOO_IDS.humanHealth,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In the life cycle of *Plasmodium*, what is the **infective stage** that enters the human body through the bite of a female *Anopheles* mosquito, and what toxic substance causes the recurring chill and high fever?',
    image_url: null,
    options: [
      'Sporozoite; Haemozoin',
      'Gametocyte; Haemoglobin',
      'Merozoite; Interferon',
      'Trophozoite; Histamine',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: *Plasmodium* enters humans as **sporozoites**; rupture of RBCs releases **haemozoin**, causing the chill and high fever recurring every 3–4 days.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440453',
    chapter_id: ZOO_IDS.humanHealth,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'Which lymphoid tissue constitutes about **$50\\%$** of the total lymphoid tissue in the human body and lines the respiratory, digestive, and urogenital tracts?',
    image_url: null,
    options: [
      'MALT (Mucosa-Associated Lymphoid Tissue)',
      'Thymus',
      'Spleen',
      'Bone marrow',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **MALT** is located within the lining of the major tracts (respiratory, digestive, urogenital) and constitutes about **$50\\%$** of the lymphoid tissue in the human body.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440454',
    chapter_id: ZOO_IDS.humanHealth,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'Match the drug with its plant source and target system: **Heroin (Smack)** is chemically diacetylmorphine extracted from:',
    image_url: null,
    options: [
      'Latex of *Papaver somniferum* (opioid depressant)',
      'Inflorescence of *Cannabis sativa* (affects cardiovascular system)',
      'Leaves of *Erythroxylum coca* (blocks dopamine transport)',
      'Seeds of *Datura* (hallucinogen)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Heroin (smack) is diacetylmorphine obtained by acetylation of morphine extracted from the latex of poppy plant (*Papaver somniferum*); it is a depressant.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440455',
    chapter_id: ZOO_IDS.humanHealth,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which diagnostic test confirms **Typhoid** fever caused by *Salmonella typhi*?',
    image_url: null,
    options: ['Widal test', 'ELISA', 'PCR only', 'Mantoux test'],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Typhoid fever caused by *Salmonella typhi* can be confirmed by the **Widal test** (ELISA is used as a widely used diagnostic test for AIDS).',
    difficulty: 'easy',
  },

  // Evolution (5)
  {
    id: '44444444-4444-4444-8444-444444440456',
    chapter_id: ZOO_IDS.evolution,
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'According to the updated NCERT textbook, how old is the **universe** and when did **Earth** originate?',
    image_url: null,
    options: [
      'Universe is almost $13.8$ billion years old; Earth formed about $4.5$ billion years ago',
      'Universe is $4.5$ billion years old; Earth formed $2.0$ billion years ago',
      'Universe is $10$ billion years old; Earth formed $1.5$ billion years ago',
      'Universe is $2$ billion years old; Earth formed $500$ million years ago',
    ],
    correct_index: 0,
    explanation:
      'Updated NCERT Class 12 (Evolution): The universe is very old — almost **$13.8$ billion years old** (updated from 20 billion years), and Earth was supposed to have been formed about **$4.5$ billion years ago**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440457',
    chapter_id: ZOO_IDS.evolution,
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Flippers of **penguins and dolphins**, and **sweet potato and potato** are classic examples of:',
    image_url: null,
    options: [
      'Analogous structures resulting from convergent evolution',
      'Homologous structures resulting from divergent evolution',
      'Vestigial structures resulting from genetic drift',
      'Atavistic structures resulting from saltation',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Different structures evolving for the same function (analogous) — such as penguin/dolphin flippers or sweet potato (root)/potato (stem) — show **convergent evolution**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440458',
    chapter_id: ZOO_IDS.evolution,
    subject: 'zoology',
    pyq_year: 2022,
    question_text:
      'In a population in **Hardy–Weinberg equilibrium**, the frequency of a recessive allele ($q$) is $0.4$. What is the frequency of **heterozygous individuals ($2pq$)**?',
    image_url: null,
    options: ['$0.48$', '$0.36$', '$0.16$', '$0.24$'],
    correct_index: 0,
    explanation:
      'Since $p + q = 1$, $p = 1 - 0.4 = 0.6$. Heterozygous frequency = $2pq = 2 \\times 0.6 \\times 0.4 = 0.48$ ($48\\%$).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440459',
    chapter_id: ZOO_IDS.evolution,
    subject: 'zoology',
    pyq_year: 2021,
    question_text:
      'What did **Hugo de Vries** mean by **saltation** in his Mutation Theory?',
    image_url: null,
    options: [
      'Single-step large mutation causing speciation',
      'Gradual accumulation of small directional variations',
      'Use and disuse of organs inherited across generations',
      'Random change in allele frequencies by chance alone in small populations',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Hugo de Vries believed it is **mutation** which causes evolution and not minor heritable variations; he called this single-step large mutation **saltation**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440460',
    chapter_id: ZOO_IDS.evolution,
    subject: 'zoology',
    pyq_year: 2020,
    question_text:
      'Which hominid ancestor had a brain capacity of around **$1400\\text{ cc}$**, used hides to protect its body, and **buried its dead**?',
    image_url: null,
    options: [
      'Neanderthal man',
      '*Homo habilis*',
      '*Homo erectus*',
      '*Australopithecus*',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: **Neanderthal man** ($1400\\text{ cc}$) lived in near east and central Asia between $1,00,000-40,000$ years back, used hides to protect their body, and buried their dead.',
    difficulty: 'easy',
  },
];
