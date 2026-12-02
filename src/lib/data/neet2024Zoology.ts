import type { Question } from '../../types/database';

export const NEET_2024_ZOOLOGY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444442473',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Organisms / Structures) with **List II** (Respective Phylum / Class):\nA. *Pleurobrachia* — I. Mollusca\nB. Radula — II. Ctenophora\nC. Stomochord — III. Osteichthyes\nD. Air bladder — IV. Hemichordata\nChoose the correct option:',
    image_url: null,
    options: [
      'A-IV, B-II, C-III, D-I',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-I, C-III, D-IV',
      'A-IV, B-III, C-II, D-I',
    ],
    correct_index: 1,
    explanation:
      '*Pleurobrachia* belongs to Ctenophora (II); radula is the file-like rasping feeding organ of Mollusca (I); stomochord is a rudimentary structure in the collar region of Hemichordata (IV); and air bladder regulates buoyancy in Osteichthyes (III).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442474',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Choose the **correct** statement regarding the presence and nature of body cavity (coelom) across animal phyla:',
    image_url: null,
    options: [
      'Annelids are true coelomates',
      'Poriferans are pseudocoelomates',
      'Aschelminthes are acoelomates',
      'Platyhelminthes are pseudocoelomates',
    ],
    correct_index: 0,
    explanation:
      'Annelids, molluscs, arthropods, echinoderms, hemichordates, and chordates possess a true coelom lined by mesoderm (coelomates). Platyhelminthes are acoelomates, Aschelminthes are pseudocoelomates, and sponges lack tissue-grade body cavity.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442475',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which characteristic distinguishes cartilaginous fishes (**Chondrichthyes**) from bony fishes (**Osteichthyes**) in NCERT?',
    image_url: null,
    options: [
      'Presence of air bladder and operculum covering the gill slits',
      'Absence of air bladder, requiring them to swim constantly to avoid sinking',
      'Terminal mouth with four pairs of gills covered by an operculum',
      'Presence of cycloid/ctenoid scales and external fertilization exclusively',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 11 Animal Kingdom, Chondrichthyes have placoid scales, ventral mouth, gill slits without operculum, and lack an air bladder, so they must swim constantly to avoid sinking.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442476',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Given below are two statements regarding animal tissues:\n**Statement I:** Ligaments are dense irregular connective tissue.\n**Statement II:** Cartilage is dense regular connective tissue.\nChoose the correct option:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 1,
    explanation:
      'Both tendons and **ligaments** are examples of **dense regular** connective tissue (so Statement I is false), whereas **cartilage**, bones, and blood are **specialized** connective tissues (so Statement II is also false).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442477',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In both male and female cockroaches (*Periplaneta americana*), a pair of jointed filamentous structures called **anal cerci** arise from which abdominal segment?',
    image_url: null,
    options: [
      '$7$th sternite',
      '$9$th sternite',
      '$10$th segment',
      '$8$th tergite',
    ],
    correct_index: 2,
    explanation:
      'In both sexes of cockroach, the **$10$th segment** bears a pair of jointed filamentous structures called anal cerci, whereas male cockroaches additionally bear a pair of short, thread-like anal styles on the $9$th sternum.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442478',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which statement accurately describes the heart and vascular system of the Indian bullfrog (*Rana tigrina*)?',
    image_url: null,
    options: [
      'Two-chambered heart with non-nucleated erythrocytes',
      'Three-chambered heart with sinus venosus on the dorsal side and conus arteriosus on the ventral side',
      'Four-chambered heart with complete separation of oxygenated and deoxygenated blood',
      'Open circulatory system lacking a hepatic portal vein',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Structural Organisation in Animals (Frog), *Rana tigrina* has a closed circulatory system with a $3$-chambered heart ($2$ atria + $1$ ventricle), a triangular sinus venosus dorsally, conus arteriosus ventrally, both hepatic and renal portal systems, and nucleated RBCs.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442479',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Lung capacity) with **List II** (Composition):\nA. Expiratory capacity (EC) — I. $\\text{ERV} + \\text{TV} + \\text{IRV}$\nB. Functional residual capacity (FRC) — II. $\\text{TV} + \\text{ERV}$\nC. Vital capacity (VC) — III. $\\text{TV} + \\text{IRV}$\nD. Inspiratory capacity (IC) — IV. $\\text{ERV} + \\text{RV}$\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-II, C-IV, D-I',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-III, C-II, D-IV',
      'A-II, B-IV, C-I, D-III',
    ],
    correct_index: 3,
    explanation:
      '$\\text{EC} = \\text{TV} + \\text{ERV}$ (II); $\\text{FRC} = \\text{ERV} + \\text{RV}$ (IV); $\\text{VC} = \\text{ERV} + \\text{TV} + \\text{IRV}$ (I); and $\\text{IC} = \\text{TV} + \\text{IRV}$ (III).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442480',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which combination of physiological conditions in metabolically active body tissues shifts the oxygen–haemoglobin dissociation curve to the **right**, favouring the **dissociation** of oxygen from oxyhaemoglobin?',
    image_url: null,
    options: [
      'High $p\\text{O}_2$, low $p\\text{CO}_2$, low $\\text{H}^+$ concentration, low temperature',
      'Low $p\\text{O}_2$, high $p\\text{CO}_2$, high $\\text{H}^+$ concentration, high temperature',
      'High $p\\text{O}_2$, high $p\\text{CO}_2$, high pH, low temperature',
      'Low $p\\text{O}_2$, low $p\\text{CO}_2$, low $\\text{H}^+$ concentration, low temperature',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 11 Breathing and Exchange of Gases, tissues exhibit low $p\\text{O}_2$, high $p\\text{CO}_2$, high $\\text{H}^+$ (low pH), and higher temperature—all of which promote oxyhaemoglobin dissociation (Bohr effect).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442481',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In human blood, approximately what percentages of $\\text{CO}_2$ are transported as **bicarbonate ions** ($\\text{HCO}_3^-$), as **carbamino-haemoglobin**, and in a **dissolved state through plasma**, respectively?',
    image_url: null,
    options: [
      '$70\\%$, $20\\text{–}25\\%$, and $7\\%$',
      '$97\\%$, $3\\%$, and $0\\%$',
      '$20\\text{–}25\\%$, $70\\%$, and $7\\%$',
      '$7\\%$, $20\\text{–}25\\%$, and $70\\%$',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT, nearly $20\\text{–}25\\%$ of $\\text{CO}_2$ is transported by RBCs as carbamino-haemoglobin, about **$70\\%$ is carried as bicarbonate** (via carbonic anhydrase), and about **$7\\%$** is carried in a dissolved state through plasma.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442482',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** (ECG waves / interval) with **List II** (Cardiac electrical event):\nA. P wave — I. Heart muscles are electrically silent\nB. QRS complex — II. Depolarisation of ventricles\nC. T wave — III. Depolarisation of atria\nD. T–P gap — IV. Repolarisation of ventricles\nChoose the correct option:',
    image_url: null,
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-II, B-IV, C-I, D-III',
      'A-III, B-II, C-IV, D-I',
    ],
    correct_index: 3,
    explanation:
      'In a standard ECG: P wave = atrial depolarisation (III); QRS complex = ventricular depolarisation (II); T wave = ventricular repolarisation (IV); and the T–P interval represents electrical silence before the next cardiac cycle (I).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442483',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'During the human cardiac cycle, the **first heart sound (lub)** and **second heart sound (dub)** are associated respectively with:',
    image_url: null,
    options: [
      'Closure of semilunar valves; closure of tricuspid and bicuspid valves',
      'Closure of tricuspid and bicuspid valves; closure of semilunar valves',
      'Opening of AV valves; opening of semilunar valves',
      'Joint diastole; atrial systole',
    ],
    correct_index: 1,
    explanation:
      'The first heart sound (**lub**) marks closure of the tricuspid and bicuspid (AV) valves at ventricular systole onset, whereas the second heart sound (**dub**) marks closure of the semilunar valves at ventricular diastole onset.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442484',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      '**Erythroblastosis foetalis** (severe anaemia and jaundice in a second foetus) can arise from $\\text{Rh}$ incompatibility when:',
    image_url: null,
    options: [
      'An $\\text{Rh}^{+\\text{ve}}$ mother carries an $\\text{Rh}^{-\\text{ve}}$ foetus',
      'An $\\text{Rh}^{-\\text{ve}}$ mother carries an $\\text{Rh}^{+\\text{ve}}$ foetus in a subsequent pregnancy after prior sensitization',
      'Both mother and foetus are $\\text{Rh}^{-\\text{ve}}$',
      'An $\\text{Rh}^{+\\text{ve}}$ mother carries an $\\text{Rh}^{+\\text{ve}}$ foetus with ABO incompatibility',
    ],
    correct_index: 1,
    explanation:
      'During delivery of the first $\\text{Rh}^{+\\text{ve}}$ child to an $\\text{Rh}^{-\\text{ve}}$ mother, foetal RBCs can stimulate maternal anti-Rh antibody formation, which can cross the placenta in subsequent pregnancies; administering anti-Rh antibodies right after first delivery prevents it.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442485',
    chapter_id: '11111111-1111-4111-8111-111111110401',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Given below are two statements regarding the human nephron:\n**Statement I:** In the nephron, the descending limb of loop of Henle is permeable to water and almost impermeable to electrolytes.\n**Statement II:** The proximal convoluted tubule (PCT) is lined by simple columnar brush border epithelium.\nChoose the correct option:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 2,
    explanation:
      'The descending limb of Henle\'s loop is permeable to water and nearly impermeable to electrolytes (Statement I is true). However, PCT is lined by **simple cuboidal** brush border epithelium, not columnar (Statement II is false).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442486',
    chapter_id: '11111111-1111-4111-8111-111111110401',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In the human kidney, the counter-current mechanism maintains an osmolarity gradient increasing from $300\\text{ mOsmol L}^{-1}$ in the cortex to about $1200\\text{ mOsmol L}^{-1}$ in the inner medulla. Which two solutes are mainly responsible for this medullary gradient?',
    image_url: null,
    options: [
      'Glucose and potassium ions ($\\text{K}^+$)',
      '$\\text{NaCl}$ and urea',
      'Bicarbonate ($\\text{HCO}_3^-$) and creatinine',
      'Calcium ions ($\\text{Ca}^{2+}$) and uric acid',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 11 Excretory Products and their Elimination, the medullary interstitial osmolarity gradient ($300$ to $1200\\text{ mOsmol L}^{-1}$) is mainly caused by **$NaCl$** (transported by ascending limb and exchanged with descending vasa recta) and **urea** (diffusing out of inner collecting duct).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442487',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which of the following are classified as **autoimmune** disorders?\nA. Myasthenia gravis\nB. Rheumatoid arthritis\nC. Gout\nD. Muscular dystrophy\nE. Systemic Lupus Erythematosus (SLE)\nChoose the correct option:',
    image_url: null,
    options: ['C, D and E only', 'A, B and D only', 'A, B and E only', 'B, C and E only'],
    correct_index: 2,
    explanation:
      'Myasthenia gravis (affecting neuromuscular junction), Rheumatoid arthritis (synovial membrane inflammation), and SLE are autoimmune disorders; Gout is due to uric acid crystal deposition, and Muscular dystrophy is a genetic disorder.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442488',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Types of joints) with **List II** (Location & mobility):\nA. Fibrous joints — I. Adjacent vertebrae, limited movement\nB. Cartilaginous joints — II. Humerus and pectoral girdle, rotational movement\nC. Hinge joints — III. Skull bones, do not allow any movement\nD. Ball and socket joints — IV. Knee joint, helps in locomotion\nChoose the correct option:',
    image_url: null,
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-I, C-IV, D-III',
    ],
    correct_index: 1,
    explanation:
      'Fibrous joints unite flat skull bones via sutures with no movement (III); cartilaginous joints occur between adjacent vertebrae permitting limited movement (I); knee joint is a synovial hinge joint (IV); and shoulder joint (humerus + glenoid cavity of pectoral girdle) is a ball and socket joint (II).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442489',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In the **meromyosin** monomer of a thick filament (myosin), which component projects outward as a cross arm and bears active binding sites for ATP and actin?',
    image_url: null,
    options: [
      'Light meromyosin (LMM) tail only',
      'Globular head and short arm of heavy meromyosin (HMM)',
      'Troponin subunit I on tropomyosin',
      'F-actin helical double strand',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 11 Locomotion and Movement, heavy meromyosin (**HMM**) consists of a globular head with a short arm forming cross arms; the globular head is an active **ATPase enzyme** with binding sites for ATP and active sites for actin.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442490',
    chapter_id: '00000000-0000-4000-8004-000000110007',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In a neuron at resting state, how do membrane permeability and the sodium-potassium pump maintain the polarized resting membrane potential?',
    image_url: null,
    options: [
      'Membrane is more permeable to $\\text{Na}^+$ than $\\text{K}^+$, and pump moves $2\\,\\text{Na}^+$ out for $3\\,\\text{K}^+$ in',
      'Membrane is comparatively more permeable to $\\text{K}^+$ and nearly impermeable to $\\text{Na}^+$, while the pump actively transports $3\\,\\text{Na}^+$ outwards for $2\\,\\text{K}^+$ into the cell',
      'Both $\\text{Na}^+$ and $\\text{K}^+$ diffuse equally through voltage-gated channels without ATP',
      'Inside of the axoplasm carries a net positive charge relative to the outer surface',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 11 Neural Control and Coordination, at rest the axonal membrane is much more permeable to $\\text{K}^+$ and nearly impermeable to $\\text{Na}^+$ and negatively charged proteins, while the $\\text{Na}^+\\text{–K}^+$ pump actively transports $3\\,\\text{Na}^+$ outwards for $2\\,\\text{K}^+$ inwards.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442491',
    chapter_id: '00000000-0000-4000-8004-000000110007',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which group of brain structures forms the **limbic system** that, together with the **hypothalamus**, regulates sexual behaviour, emotional reactions (excitement, pleasure, rage, fear), and motivation?',
    image_url: null,
    options: [
      'Cerebellum, pons, and medulla oblongata',
      'Inner parts of cerebral hemispheres, amygdala, and hippocampus',
      'Corpora quadrigemina and corpus callosum only',
      'Thalamus and spinal cord dorsal horn',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT, the inner parts of cerebral hemispheres and associated deep structures like the **amygdala** and **hippocampus** form the limbic lobe/system, which along with the hypothalamus governs emotion, motivation, and sexual behaviour.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442492',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Endocrine disorders) with **List II** (Cause / Clinical features):\nA. Exophthalmic goitre — I. Excess secretion of cortisol, moon face & hyperglycaemia\nB. Acromegaly — II. Hypo-secretion of thyroid hormone causing stunted growth\nC. Cushing\'s syndrome — III. Hypersecretion of thyroid hormone & protruding eyeballs\nD. Cretinism — IV. Excessive secretion of growth hormone in middle-aged adults\nChoose the correct option:',
    image_url: null,
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-IV, B-II, C-I, D-III',
      'A-III, B-IV, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
    ],
    correct_index: 3,
    explanation:
      'Exophthalmic goitre (Graves\' disease) involves hyperthyroidism with protruding eyeballs (III); Acromegaly is caused by adult GH excess (IV); Cushing\'s syndrome results from excess cortisol (I); and Cretinism is congenital hypothyroidism causing stunted physical and mental growth (II).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442493',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which pair of human hormones acts **antagonistically** to regulate blood calcium levels, where the first increases blood $\\text{Ca}^{2+}$ (hypercalcemic) and the second lowers blood $\\text{Ca}^{2+}$ (hypocalcemic)?',
    image_url: null,
    options: [
      'Insulin and Glucagon',
      'Parathyroid hormone (PTH) and Thyrocalcitonin (TCT)',
      'Aldosterone and Atrial Natriuretic Factor (ANF)',
      'Vasopressin (ADH) and Oxytocin',
    ],
    correct_index: 1,
    explanation:
      'Parathyroid hormone (**PTH**) is a hypercalcemic peptide hormone stimulating bone resorption and renal $\\text{Ca}^{2+}$ reabsorption, whereas thyroid **TCT** (thyrocalcitonin) lowers high blood calcium.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442494',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'According to the rationalized NCERT textbook, where is the **adrenal gland** located, and what is the correct sequence of its three cortical layers from **outermost to innermost**?',
    image_url: null,
    options: [
      'Below each kidney; *zona reticularis*, *zona fasciculata*, *zona glomerulosa*',
      'At the anterior part (above) of each kidney; *zona glomerulosa*, *zona fasciculata*, *zona reticularis*',
      'Posterior to the thymus; *zona fasciculata*, *zona glomerulosa*, *zona reticularis*',
      'Embedded inside the pancreas; *zona glomerulosa*, *zona reticularis*, *zona fasciculata*',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Chemical Coordination and Integration, our body has one pair of adrenal glands located at the anterior part (**above**) each kidney, with cortex layers ordered outside-in as *zona glomerulosa* (outer), *zona fasciculata* (middle), and *zona reticularis* (inner).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442495',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Given below are two statements regarding the human hymen:\n**Statement I:** The presence or absence of hymen is not a reliable indicator of virginity or sexual experience.\n**Statement II:** The hymen is torn during the first coitus only.\nChoose the correct option:',
    image_url: null,
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    correct_index: 2,
    explanation:
      'Per NCERT Class 12 Human Reproduction, the hymen can often tear due to sudden falls, jolts, insertion of a vaginal tampon, or active sports like horseback riding and cycling, and may persist even after coitus. Thus Statement I is true and Statement II is false.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442496',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).\n**Assertion (A):** FSH acts upon ovarian follicles in females and Leydig cells in males.\n**Reason (R):** Growing ovarian follicles secrete oestrogen in females, while interstitial (Leydig) cells secrete androgens in males.\nChoose the correct option:',
    image_url: null,
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is true but (R) is false',
      '(A) is false but (R) is true',
    ],
    correct_index: 3,
    explanation:
      'In males, **LH** (not FSH) acts on Leydig cells to stimulate androgen synthesis, while **FSH** acts on **Sertoli cells**—making Assertion (A) false. Reason (R) accurately describes oestrogen secretion by growing follicles and androgen secretion by Leydig cells.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442497',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Reproductive process/structure) with **List II** (Key physiological role):\nA. Parturition — I. Supplies several antibodies (such as IgA) to the newborn\nB. Placenta — II. Collection of ovum after ovulation\nC. Colostrum — III. Induced via the foetal ejection reflex\nD. Fimbriae — IV. Secretes human chorionic gonadotropin (hCG)\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-I, B-IV, C-II, D-III',
      'A-II, B-III, C-IV, D-I',
      'A-III, B-IV, C-II, D-I',
    ],
    correct_index: 0,
    explanation:
      'Parturition is triggered by the foetal ejection reflex (III); the placenta acts as an endocrine organ secreting hCG and hPL (IV); colostrum provides passive IgA antibodies to newborns (I); and infundibular fimbriae collect the ovulated ovum (II).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442498',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In the hormonal regulation pathway of human spermatogenesis:\n$\\text{GnRH} \\to \\text{LH} \\to \\mathbf{(B)} \\to \\text{Androgens} \\to \\text{Spermatogenesis}$\n$\\text{GnRH} \\to \\mathbf{(A)} \\to \\mathbf{(C)} \\to \\text{Factors} \\to \\mathbf{(D)}$\nIdentify **(A)**, **(B)**, **(C)**, and **(D)** in exact sequence:',
    image_url: null,
    options: [
      'FSH, Leydig cells, Sertoli cells, spermiogenesis',
      'ICSH, Interstitial cells, Leydig cells, spermiogenesis',
      'FSH, Sertoli cells, Leydig cells, spermatogenesis',
      'ICSH, Leydig cells, Sertoli cells, spermatogenesis',
    ],
    correct_index: 0,
    explanation:
      'GnRH stimulates anterior pituitary release of **LH** (which acts on **Leydig cells**, B, to secrete androgens) and **FSH** (A, which acts on **Sertoli cells**, C, to secrete factors that assist in **spermiogenesis**, D).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442499',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Among the following pregnancy-associated hormones, identify the pair that is **NOT** secreted by the human placenta:\nA. Estrogens\nB. Progestogens\nC. Relaxin and Inhibin\nD. Human chorionic gonadotropin (hCG)\nE. Human placental lactogen (hPL)\nChoose the correct option:',
    image_url: null,
    options: ['D and E only', 'C only', 'B only', 'A and C only'],
    correct_index: 1,
    explanation:
      'Per NCERT Human Reproduction, the placenta secretes hCG, hPL, estrogens, and progestogens, whereas **relaxin** is secreted by the ovary during the later phase of pregnancy (alongside gonadal inhibin).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444442500',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Except for three viral infections, sexually transmitted infections (STIs) are completely curable if detected early and treated properly. Which group lists those **three non-curable** STIs per NCERT?',
    image_url: null,
    options: [
      'Gonorrhoea, Syphilis, and Chlamydiasis',
      'Hepatitis-B, Genital herpes, and HIV infection',
      'Genital warts, Trichomoniasis, and Syphilis',
      'Chlamydiasis, Genital herpes, and Gonorrhoea',
    ],
    correct_index: 1,
    explanation:
      'Per NCERT Class 12 Reproductive Health, **Hepatitis-B, Genital herpes, and HIV infections** are the three STIs that are not completely curable, whereas bacterial/protozoan STIs like syphilis, gonorrhoea, chlamydiasis, and trichomoniasis are curable when caught early.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442501',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'In Assisted Reproductive Technologies (ART), what is the key distinction between **ZIFT** (Zygote Intra Fallopian Transfer) and **IUT** (Intra Uterine Transfer)?',
    image_url: null,
    options: [
      'ZIFT transfers an embryo up to $8$ blastomeres into the fallopian tube, whereas IUT transfers an embryo with more than $8$ blastomeres into the uterus',
      'ZIFT injects sperm directly into the ovum, whereas IUT uses donor gametes in vivo',
      'ZIFT transfers embryos with $>16$ blastomeres into the uterus, whereas IUT transfers ovum into the fallopian tube',
      'ZIFT is performed exclusively after artificial insemination, whereas IUT requires GIFT',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT Reproductive Health, following IVF, the zygote or early embryo with up to $8$ blastomeres is transferred into the fallopian tube (**ZIFT**), whereas embryos with more than $8$ blastomeres are transferred into the uterus (**IUT**) for further development.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442502',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** with **List II** (Human Health & Immunity):\nA. Malignant tumors — I. Activate immune system and help destroy tumors\nB. MALT — II. National AIDS Control Organisation\nC. NACO — III. Exhibit metastasis\nD. $\\alpha$-Interferons — IV. Lymphoid tissue lining major tracts ($\\approx 50\\%$ of body lymphoid tissue)\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-IV, D-II',
    ],
    correct_index: 0,
    explanation:
      'Malignant tumors show **metastasis** (III); **MALT** (Mucosa-Associated Lymphoid Tissue) constitutes ~50% of lymphoid tissue in human body (IV); **NACO** coordinates AIDS control (II); and **$\\alpha$-interferons** act as biological response modifiers against tumors (I).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442503',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Match **List I** (Condition / Diagnostic / Toxin) with **List II** (Causative agent / Disease / Trigger):\nA. Common cold — I. *Plasmodium*\nB. Haemozoin — II. Typhoid\nC. Widal test — III. Rhinoviruses\nD. Allergy — IV. Dust mites\nChoose the correct option:',
    image_url: null,
    options: [
      'A-III, B-I, C-II, D-IV',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-IV, C-III, D-I',
      'A-I, B-III, C-II, D-IV',
    ],
    correct_index: 0,
    explanation:
      'Common cold is caused by Rhinoviruses (III); toxic haemozoin is released during *Plasmodium* RBC rupture causing chills and high fever (I); Widal test confirms Typhoid fever caused by *Salmonella typhi* (II); and dust mites are common allergens (IV).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442504',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Which one of the following will **NOT** affect the Hardy–Weinberg equilibrium of a large randomly mating population?',
    image_url: null,
    options: [
      'Genetic drift',
      'Gene migration (gene flow)',
      'Constant gene pool',
      'Genetic recombination',
    ],
    correct_index: 2,
    explanation:
      'Hardy–Weinberg equilibrium specifically denotes a stable, constant gene pool across generations. Five factors disturb it: gene migration, genetic drift, mutation, genetic recombination, and natural selection.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444442505',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2024,
    question_text:
      'Arrange the following stages of **human evolution** in the correct chronological sequence from earliest to most recent:\nA. *Homo habilis*\nB. *Homo sapiens*\nC. *Homo neanderthalensis*\nD. *Homo erectus*\nE. *Australopithecus*\nChoose the correct option:',
    image_url: null,
    options: [
      'E $\\to$ A $\\to$ D $\\to$ C $\\to$ B',
      'A $\\to$ E $\\to$ D $\\to$ C $\\to$ B',
      'E $\\to$ D $\\to$ A $\\to$ C $\\to$ B',
      'D $\\to$ E $\\to$ A $\\to$ B $\\to$ C',
    ],
    correct_index: 0,
    explanation:
      'Per NCERT Class 12 Evolution, the chronological sequence is *Australopithecus* ($\\sim 2\\text{ mya}$, E) $\\to$ *Homo habilis* ($650\\text{–}800\\text{ cc}$, A) $\\to$ *Homo erectus* ($\\sim 1.5\\text{ mya}, 900\\text{ cc}$, D) $\\to$ *Homo neanderthalensis* ($1400\\text{ cc}$, C) $\\to$ modern *Homo sapiens* (B).',
    difficulty: 'easy',
  },
];
