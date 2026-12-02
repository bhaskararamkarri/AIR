import type { Question } from '../../types/database';

export const NEET_2023_ZOOLOGY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444443071',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Match **List I** (Organism) with **List II** (Excretory / osmoregulatory structure):\nA. *Taenia* — I. Nephridia\nB. *Paramoecium* — II. Contractile vacuole\nC. *Periplaneta* — III. Flame cells\nD. *Pheretima* — IV. Urecose gland\nChoose the correct option:',
    image_url: null,
    options: [
      'A-I, B-II, C-IV, D-III',
      'A-III, B-II, C-IV, D-I',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    correct_index: 1,
    explanation:
      '*Taenia* (Platyhelminthes) uses flame cells (III); *Paramoecium* uses contractile vacuoles (II); *Periplaneta* (cockroach) uses urecose glands along with Malpighian tubules (IV); and *Pheretima* (earthworm, Annelida) uses nephridia (I).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443072',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2023,
    question_text: '**Radial symmetry** is **NOT** found in the adults of which animal phylum?',
    image_url: null,
    options: ['Hemichordata', 'Coelenterata (Cnidaria)', 'Echinodermata', 'Ctenophora'],
    correct_index: 0,
    explanation:
      'Members of Phylum **Hemichordata** (e.g., *Balanoglossus*) are exclusively bilaterally symmetrical throughout their lives, whereas Coelenterata, Ctenophora, and adult Echinodermata exhibit radial symmetry.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443073',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which combination of features characterizes **Class Aves** (birds) as avian flight and physiological adaptations in NCERT?',
    image_url: null,
    options: [
      'Solid bones filled with marrow, skin covered in oil glands throughout, and $3$-chambered heart',
      'Endothermic ($4$-chambered heart), fully ossified long bones with air cavities (pneumatic bones), and air sacs connected to lungs',
      'Poikilothermic regulation, scales covering the entire forelimbs, and urinary bladder present',
      'Viviparous development with mammary glands and external ear pinnae',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 11 Animal Kingdom, birds are warm-blooded (homoiothermous) with a $4$-chambered heart, pneumatic hollow long bones with air cavities, oil gland at tail base, and air sacs connected to lungs to supplement respiration.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443074',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In **cardiac muscle tissue**, **intercalated discs** serve primarily as communication junctions that allow:',
    image_url: null,
    options: [
      'Voluntary conscious control of ventricular systole via somatic motor nerves',
      'All cardiac muscle cells to contract together as a coordinated unit when one cell receives a signal',
      'Syncytial multinucleated fusion identical to skeletal muscle fibres',
      'Complete electrical insulation between adjacent myocardial cells',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Structural Organisation in Animals, communication junctions (**intercalated discs**) at fusion points allow cardiac cells to contract as a single functional unit whenever one cell receives an impulse.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443075',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which pair correctly matches a human epithelial tissue type with its primary anatomical location per NCERT?',
    image_url: null,
    options: [
      'Ciliated epithelium — inner surface of bronchioles and fallopian tubes',
      'Simple squamous epithelium — lining of salivary and pancreatic ducts',
      'Compound epithelium — alveoli of lungs for rapid gas diffusion',
      'Columnar brush-border epithelium — wall of blood vessels (endothelium)',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT, **ciliated epithelium** (columnar or cuboidal cells bearing cilia) lines hollow organs like **bronchioles and fallopian tubes** to move particles or mucus in a specific direction.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443076',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In the Indian bullfrog (*Rana tigrina*), how does respiration occur during **aestivation** (summer sleep) and **hibernation** (winter sleep), and why is its alimentary canal relatively short?',
    image_url: null,
    options: [
      'Pulmonary respiration only; short gut because frogs are herbivorous',
      'Gaseous exchange takes place exclusively through the moist skin (cutaneous respiration); alimentary canal is short because frogs are carnivores',
      'Buccopharyngeal respiration only; long coiled intestine for cellulose digestion',
      'Internal gills in tadpole-like pouches; short gut due to absence of pancreas',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT (Frog), during aestivation and hibernation gaseous exchange takes place exclusively through the **skin** (cutaneous respiration), and the alimentary canal is short because frogs are carnivores.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443077',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2023,
    question_text: 'The **Vital Capacity ($\\text{VC}$)** of human lungs is equal to:',
    image_url: null,
    options: [
      '$\\text{IRV} + \\text{ERV} + \\text{TV} - \\text{RV}$',
      '$\\text{IRV} + \\text{ERV}$',
      '$\\text{IRV} + \\text{ERV} + \\text{TV} + \\text{RV}$',
      '$\\text{IRV} + \\text{ERV} + \\text{TV}$',
    ],
    correct_index: 3,
    explanation:
      'Vital Capacity ($\\text{VC} = \\text{ERV} + \\text{TV} + \\text{IRV}$) is the maximum volume of air a person can breathe in after a forced expiration (or breathe out after a forced inspiration).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443078',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'During normal **inspiration** in humans, which coordinated muscular contractions increase thoracic chamber volume along the **antero-posterior** and **dorso-ventral** axes, respectively?',
    image_url: null,
    options: [
      'Relaxation of diaphragm; contraction of internal intercostal muscles',
      'Contraction of diaphragm (antero-posterior axis); contraction of external intercostal muscles lifting ribs and sternum (dorso-ventral axis)',
      'Contraction of abdominal muscles; upward arching of diaphragm',
      'Contraction of internal intercostals (antero-posterior); relaxation of external intercostals',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Breathing and Exchange of Gases, **contraction of the diaphragm** increases thoracic volume in the **antero-posterior axis**, while **external intercostal** contraction lifts the ribs and sternum increasing volume in the **dorso-ventral axis**.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443079',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In neural regulation of human breathing, where is the **pneumotaxic centre** located, and which pair of dissolved blood parameters primarily activates the **chemosensitive area** adjacent to the medullary rhythm centre?',
    image_url: null,
    options: [
      'Medulla oblongata; $\\text{O}_2$ deficiency alone',
      'Pons region of brain; increase in $\\text{CO}_2$ and $\\text{H}^+$ ions',
      'Hypothalamus; elevated plasma $\\text{HCO}_3^-$ and high pH',
      'Cerebellum; low partial pressure of nitrogen ($p\\text{N}_2$)',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT, the **pneumotaxic centre** in the **pons** moderates the respiratory rhythm centre in the medulla, while high **$\\text{CO}_2$ and $\\text{H}^+$** concentrations stimulate the adjacent chemosensitive area ($\\text{O}_2$ plays an insignificant role in respiratory rhythm regulation).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443080',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Match **List I** (Standard ECG deflection / complex) with **List II** (Associated cardiac electrical event):\nA. P-wave — I. Beginning of ventricular systole\nB. Q-wave — II. Repolarisation of ventricles\nC. QRS complex — III. Depolarisation of atria\nD. T-wave — IV. Depolarisation of ventricles\nChoose the correct option:',
    image_url: null,
    options: [
      'A-IV, B-III, C-II, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-I, B-II, C-III, D-IV',
      'A-III, B-I, C-IV, D-II',
    ],
    correct_index: 3,
    explanation:
      'In a standard ECG: **P-wave** marks atrial depolarisation (III); **Q-wave** marks the onset/beginning of ventricular systole (I); **QRS complex** represents ventricular depolarisation (IV); and **T-wave** represents ventricular repolarisation (II).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443081',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In the enzyme-linked cascade of **blood coagulation**, which sequence accurately describes clot formation from soluble plasma proteins?',
    image_url: null,
    options: [
      'Thrombin converts insoluble fibrin into fibrinogen; prothrombin is inactivated by $\\text{Ca}^{2+}$',
      'Thrombokinase converts inactive prothrombin into thrombin; thrombin then converts soluble fibrinogen into insoluble fibrin threads',
      'Heparin activates fibrinogen directly into cross-linked fibrin without platelets',
      'Fibrinogen activates thromboplastin, which breaks down RBCs into a platelet plug',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Body Fluids and Circulation, injured tissues and platelets release factors forming **thrombokinase**, which converts prothrombin $\\to$ **thrombin**; thrombin converts soluble **fibrinogen** $\\to$ **fibrin** meshwork in the presence of **$\\text{Ca}^{2+}$ ions**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443082',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'During each cardiac cycle in a healthy resting adult ($72\\text{ beats min}^{-1}$), each ventricle pumps approximately $70\\text{ mL}$ of blood (stroke volume). What is the approximate **cardiac output**?',
    image_url: null,
    options: ['$700\\text{ mL min}^{-1}$', '$2.5\\text{ L min}^{-1}$', '$5040\\text{ mL min}^{-1}$ ($\\approx 5\\text{ L min}^{-1}$)', '$10.2\\text{ L min}^{-1}$'],
    correct_index: 2,
    explanation:
      'Cardiac output $= \\text{Stroke Volume} \\times \\text{Heart Rate} = 70\\text{ mL} \\times 72\\text{ beats min}^{-1} = 5040\\text{ mL min}^{-1} \\approx 5\\text{ L min}^{-1}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443083',
    chapter_id: '11111111-1111-4111-8111-111111110401',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'When glomerular blood flow/GFR falls, **juxtaglomerular (JG) cells** release **renin**, initiating the RAAS pathway. Which statement accurately describes the two major actions of **Angiotensin II**?',
    image_url: null,
    options: [
      'Causes widespread vasodilation and inhibits aldosterone release to decrease blood pressure',
      'Acts as a powerful vasoconstrictor increasing glomerular blood pressure/GFR, and stimulates the adrenal cortex to release aldosterone',
      'Increases atrial ANF release and inhibits $\\text{Na}^+$ reabsorption in DCT',
      'Directly converts urea into uric acid inside the collecting duct',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Excretory Products and their Elimination, **Angiotensin II** is a powerful vasoconstrictor raising glomerular blood pressure and GFR, and stimulates the adrenal cortex to secrete **aldosterone** (promoting $\\text{Na}^+$ and water reabsorption from distal tubules).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443084',
    chapter_id: '11111111-1111-4111-8111-111111110401',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which kidney-related disorder is characterized by **accumulation of urea in blood** ($>40\\text{ mg}/100\\text{ mL}$) due to malfunctioning of kidneys, requiring removal via **haemodialysis**?',
    image_url: null,
    options: ['Renal calculi', 'Glomerulonephritis', 'Uremia', 'Glycosuria'],
    correct_index: 2,
    explanation:
      'Per NCERT, **uremia** is urea accumulation in blood due to kidney failure (managed by haemodialysis), whereas renal calculi are insoluble stones and glomerulonephritis is inflammation of kidney glomeruli.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443085',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Match **List I** (Type of joint) with **List II** (Anatomical location):\nA. Cartilaginous Joint — I. Between flat skull bones\nB. Ball and Socket Joint — II. Between adjacent vertebrae in the vertebral column\nC. Fibrous Joint — III. Between carpal and metacarpal of the thumb\nD. Saddle Joint — IV. Between humerus and pectoral girdle\nChoose the correct option:',
    image_url: null,
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-II, B-IV, C-III, D-I',
      'A-III, B-I, C-II, D-IV',
      'A-I, B-IV, C-III, D-II',
    ],
    correct_index: 0,
    explanation:
      'Cartilaginous joints unite adjacent vertebrae with limited movement (II); Ball & socket joins humerus head to glenoid cavity (IV); Fibrous sutures lock flat skull bones (I); Saddle joint lies between carpal and metacarpal of thumb (III).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443086',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In the human rib cage ($12$ pairs of bicephalic ribs), which pairs constitute **true ribs**, **vertebrochondral (false) ribs**, and **floating ribs**, respectively?',
    image_url: null,
    options: [
      'Pairs $1\\text{–}6$; pairs $7\\text{–}9$; pairs $10\\text{–}12$',
      'Pairs $1\\text{–}7$; pairs $8\\text{–}10$; pairs $11\\text{–}12$',
      'Pairs $1\\text{–}8$; pairs $9\\text{–}10$; pairs $11\\text{–}12$',
      'Pairs $1\\text{–}7$; pairs $8\\text{–}11$; pair $12$ only',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Locomotion and Movement: the first **$7$ pairs** attach directly to the sternum via hyaline cartilage (true ribs); pairs **$8, 9, 10$** join the $7$th rib (vertebrochondral/false ribs); and pairs **$11, 12$** are not connected ventrally (floating ribs).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443087',
    chapter_id: '00000000-0000-4000-8004-000000110007',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'The parts of the human brain that together help in the regulation of sexual behaviour, expression of emotional reactions (excitement, pleasure, rage, fear), and motivation are:',
    image_url: null,
    options: [
      'Corpus callosum and thalamus',
      'Limbic system and hypothalamus',
      'Corpora quadrigemina and hippocampus alone',
      'Brain stem and epithalamus',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 11 Neural Control and Coordination, the **limbic system** (inner parts of cerebral hemispheres, amygdala, hippocampus) along with the **hypothalamus** regulates sexual behaviour, emotional expressions (excitement, pleasure, rage, fear), and motivation.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443088',
    chapter_id: '00000000-0000-4000-8004-000000110007',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'How does impulse transmission across a **chemical synapse** differ from transmission across an **electrical synapse**?',
    image_url: null,
    options: [
      'Chemical synapses lack a synaptic cleft and transmit faster than electrical synapses',
      'In a chemical synapse, an action potential triggers $\\text{Ca}^{2+}$-dependent neurotransmitter release into a fluid-filled synaptic cleft to bind post-synaptic receptors, whereas electrical synapses permit direct current flow across closely apposed membranes',
      'Electrical synapses rely exclusively on acetylcholine breakdown by cholinesterase',
      'Both electrical and chemical synapses are slower than axonal saltatory conduction due to identical synaptic delays',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT, **electrical synapses** allow direct current flow between very closely apposed membranes (faster, rare in humans), whereas **chemical synapses** use neurotransmitters released from synaptic vesicles across a fluid-filled synaptic cleft.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443089',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Match **List I** (Peptide hormone) with **List II** (Target organ / site of action or secretion):\nA. CCK (Cholecystokinin) — I. Kidney\nB. GIP (Gastric Inhibitory Peptide) — II. Heart\nC. ANF (Atrial Natriuretic Factor) — III. Gastric gland\nD. ADH (Vasopressin) — IV. Pancreas (and gall bladder)\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-II, C-IV, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I',
      'A-IV, B-III, C-II, D-I',
    ],
    correct_index: 3,
    explanation:
      '**CCK** acts on pancreas and gall bladder (IV); **GIP** inhibits gastric gland secretion and motility (III); **ANF** is secreted by the atrial wall of the heart (II); and **ADH** acts on kidney tubules/collecting ducts (I).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443090',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Where is the **pineal gland** located in the human brain, and what is the primary physiological role of its hormone **melatonin**?',
    image_url: null,
    options: [
      'Ventral side of hindbrain; regulates basal metabolic rate via iodothyronines',
      'Dorsal side of forebrain; maintains normal $24$-hour (diurnal) rhythm of sleep-wake cycle and body temperature',
      'Between the lungs behind the sternum; stimulates T-lymphocyte maturation',
      'Attached to sella turcica of sphenoid bone; induces uterine smooth muscle contraction',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Chemical Coordination and Integration, the pineal gland sits on the **dorsal side of forebrain** and secretes **melatonin**, regulating $24$-hour diurnal rhythms (sleep-wake cycle, temperature), metabolism, pigmentation, and defence capability.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443091',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which group of human hormones binds exclusively to **membrane-bound receptors** on the target cell surface and acts via **second messengers** (such as $\\text{cAMP}$, $\\text{IP}_3$, or $\\text{Ca}^{2+}$)?',
    image_url: null,
    options: [
      'Cortisol, testosterone, and progesterone',
      'Thyroxine ($\\text{T}_4$) and triiodothyronine ($\\text{T}_3$)',
      'Insulin, glucagon, pituitary hormones, and hypothalamic hormones',
      'Oestradiol and aldosterone',
    ],
    correct_index: 2,
    explanation:
      'Water-soluble peptide/protein hormones (insulin, glucagon, pituitary & hypothalamic hormones) and catecholamines cannot cross the lipid bilayer easily, so they bind **membrane-bound receptors** and generate intracellular second messengers.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443092',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).\n**Assertion (A):** Endometrium is necessary for implantation of the blastocyst.\n**Reason (R):** In the absence of fertilization, the corpus luteum degenerates, causing disintegration of the endometrium.\nChoose the correct option:',
    image_url: null,
    options: [
      '(A) is false but (R) is true',
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is true but (R) is false',
    ],
    correct_index: 2,
    explanation:
      'Both statements are individually true: implantation of the blastocyst occurs in the glandular vascularized endometrium (A), and corpus luteum degeneration lowers progesterone triggering menstruation (R); however, (R) explains menstruation rather than why endometrium is required for implantation.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443093',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In human male gametogenesis, what distinguishes **spermiogenesis** from **spermiation**?',
    image_url: null,
    options: [
      'Spermiogenesis is release of sperms from Sertoli cells; spermiation is mitotic multiplication of spermatogonia',
      'Spermiogenesis is transformation of spermatids into spermatozoa; spermiation is the release of spermatozoa heads from Sertoli cells into the seminiferous tubule lumen',
      'Spermiogenesis occurs in the epididymis; spermiation occurs inside the prostate gland',
      'Both terms denote the first meiotic division of primary spermatocytes',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Human Reproduction, **spermiogenesis** transforms haploid spermatids into spermatozoa, whose heads stay embedded in Sertoli cells until finally released into the seminiferous tubule lumen via **spermiation**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443094',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'During human **fertilization** in the ampullary region of the oviduct, how is **polyspermy** prevented and at what stage does the **secondary oocyte** complete **Meiosis II**?',
    image_url: null,
    options: [
      'Contact of sperm with zona pellucida alters membrane properties blocking additional sperms; entry of sperm cytoplasm induces completion of Meiosis II forming haploid ovum (ootid) and second polar body',
      'Acrosomal hyaluronidase dissolves the corpus luteum; Meiosis II completes prior to ovulation inside the Graafian follicle',
      'Corona radiata hardens before ovulation; Meiosis II occurs only after blastocyst implantation',
      'Fimbriae mechanically block extra sperms; secondary oocyte divides by mitosis after fertilization',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT, when a sperm contacts the **zona pellucida**, it induces changes blocking entry of additional sperms; sperm entry into the secondary oocyte (arrested at Metaphase II) triggers completion of **Meiosis II** forming a haploid ootid (ovum) and second polar body.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443095',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which triad constitutes the **male accessory sex glands** contributing fructose, calcium ions, and enzymes to **seminal plasma** in humans?',
    image_url: null,
    options: [
      'Rete testis, vasa efferentia, and epididymis',
      'Paired seminal vesicles, a single prostate gland, and paired bulbourethral (Cowper\'s) glands',
      'Adrenal cortex, Sertoli cells, and Leydig cells',
      'Bartholin glands, paired prostate glands, and vas deferens',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Human Reproduction, the male accessory glands include paired **seminal vesicles**, a **prostate gland**, and paired **bulbourethral glands**, secreting seminal plasma rich in fructose, $\\text{Ca}^{2+}$, and enzymes (with bulbourethral secretions aiding penis lubrication).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443096',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Match **List I** (Contraceptive method) with **List II** (Category):\nA. Vasectomy — I. Oral method\nB. Coitus interruptus — II. Barrier method\nC. Cervical caps — III. Surgical method\nD. Saheli — IV. Natural method\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-II, B-III, C-I, D-IV',
      'A-IV, B-II, C-I, D-III',
      'A-III, B-I, C-IV, D-II',
    ],
    correct_index: 0,
    explanation:
      'Vasectomy is male sterilization/surgical method (III); coitus interruptus is a natural withdrawal method (IV); cervical caps are reusable rubber barriers (II); and Saheli is an oral non-steroidal weekly pill (I).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443097',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which one of the following common sexually transmitted infections (STIs) is **completely curable** when detected early and treated properly?',
    image_url: null,
    options: ['Genital herpes', 'Gonorrhoea', 'Hepatitis-B', 'HIV infection'],
    correct_index: 1,
    explanation:
      'Bacterial STIs such as **gonorrhoea** (caused by *Neisseria gonorrhoeae*) and syphilis are completely curable with antibiotics if detected early, unlike viral STIs (genital herpes, Hepatitis-B, and HIV).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443098',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Match **List I** (Drug) with **List II** (Primary physiological effect):\nA. Heroin — I. Effect on cardiovascular system\nB. Marijuana — II. Slows down body functions (depressant)\nC. Cocaine — III. Effective sedative and painkiller in surgery\nD. Morphine — IV. Interferes with transport of neurotransmitter dopamine\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-III, C-II, D-I',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Human Health and Disease: Heroin (diacetylmorphine) is a depressant slowing body functions (II); cannabinoids like marijuana affect the cardiovascular system (I); cocaine interferes with dopamine transport causing euphoria (IV); and morphine is a potent clinical painkiller/sedative (III).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443099',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Match **List I** (Human infectious disease) with **List II** (Causative pathogen):\nA. Ringworm — I. *Haemophilus influenzae*\nB. Filariasis (Elephantiasis) — II. *Trichophyton*\nC. Malaria — III. *Wuchereria bancrofti*\nD. Pneumonia — IV. *Plasmodium vivax*\nChoose the correct option:',
    image_url: null,
    options: [
      'A-II, B-III, C-I, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-III, B-II, C-IV, D-I',
      'A-IV, B-III, C-II, D-I',
    ],
    correct_index: 1,
    explanation:
      'Ringworm is caused by fungi (*Microsporum, Trichophyton, Epidermophyton*, II); filariasis by *Wuchereria bancrofti* (III); malaria by *Plasmodium vivax* (IV); and pneumonia by *Streptococcus pneumoniae* or *Haemophilus influenzae* (I).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443100',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Which antibody class primarily mediates **allergic reactions** (triggering histamine and serotonin release from mast cells), and which antibody provides **natural passive immunity** to the newborn via yellowish **colostrum**?',
    image_url: null,
    options: [
      'IgG for allergy; IgM via colostrum',
      'IgE for allergy; IgA via colostrum (and IgG across placenta)',
      'IgA for allergy; IgE via colostrum',
      'IgD for allergy; IgG via colostrum',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Human Health and Disease, **IgE** antibodies trigger mast-cell degranulation (histamine/serotonin) in allergies, while colostrum contains abundant **IgA** (and maternal **IgG** crosses the placenta) giving natural passive immunity.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443101',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'Select the group composed exclusively of **Australian marsupials** exhibiting **adaptive radiation**:',
    image_url: null,
    options: [
      'Tasmanian wolf, Bobcat, and Marsupial mole',
      'Numbat, Spotted cuscus, and Flying phalanger',
      'Mole, Flying squirrel, and Tasmanian tiger cat',
      'Lemur, Anteater, and Wolf',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Evolution, **Numbat, Spotted cuscus, and Flying phalanger** are Australian marsupials that evolved from an ancestral stock on the Australian island continent; Bobcat, Mole, Flying squirrel, Lemur, Anteater, and Wolf are placental mammals.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444443102',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In the classic example of **industrial melanism** in England (*Biston betularia* peppered moths), why did the proportion of dark-winged (melanised) moths surpass white-winged moths after industrialization ($1920$)?',
    image_url: null,
    options: [
      'Industrial smoke directly mutated white-wing genes into melanised alleles in all eggs',
      'Soot and smoke darkened tree trunks devoid of lichens, giving dark-winged moths better camouflage against predators so they survived and reproduced more',
      'Birds preferentially preyed on dark moths before $1850$ due to toxic soot ingestion',
      'White-winged moths became completely extinct across Britain by $1920$',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Evolution, in polluted areas where lichens died and soot darkened bark, dark-winged moths escaped bird predation better than white moths—illustrating directional **natural selection** in a mixed population (no variant was completely wiped out).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444443103',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2023,
    question_text:
      'In **S.L. Miller\'s $1953$ spark-discharge experiment** simulating primitive reducing Earth conditions, which gas mixture and temperature were used to synthesize **amino acids**?',
    image_url: null,
    options: [
      '$\\text{O}_2$, $\\text{N}_2$, $\\text{CO}_2$, and water vapour at $100^\\circ\\text{C}$',
      '$\\text{CH}_4$, $\\text{H}_2$, $\\text{NH}_3$, and water vapour ($\\text{H}_2\\text{O}$) at $800^\\circ\\text{C}$',
      '$\\text{CH}_4$, $\\text{O}_2$, $\\text{H}_2\\text{S}$, and $\\text{SO}_2$ at $400^\\circ\\text{C}$',
      '$\\text{CO}$, $\\text{N}_2$, $\\text{O}_3$, and liquid ammonia at $25^\\circ\\text{C}$',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Evolution, S.L. Miller created electric discharges in a closed flask containing **$\\text{CH}_4, \\text{H}_2, \\text{NH}_3$ and water vapour at $800^\\circ\\text{C}$**, observing formation of amino acids supporting chemical evolution.',
    difficulty: 'easy',
  },
];
