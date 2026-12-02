import type { Question } from '../../types/database';

export const NEET_2019_ZOOLOGY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444448121',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Consider the following features:\n(a) Organ system level of organisation\n(b) Bilateral symmetry\n(c) True coelomates with segmentation of body\n\nSelect the correct option of animal groups which possess **all** the above characteristics:',
    image_url: null,
    options: [
      'Annelida, Mollusca and Chordata',
      'Annelida, Arthropoda and Chordata',
      'Arthropoda, Mollusca and Chordata',
      'Annelida, Mollusca and Arthropoda',
    ],
    correct_index: 1,
    explanation:
      'True metamerism (**segmentation**), organ-system organisation, bilateral symmetry, and true coelom are all present together in **Annelida, Arthropoda, and Chordata** (Mollusca are unsegmented).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448122',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Match the following organisms with their respective characteristic structures:\n(a) *Pila* — (i) Flame cells\n(b) *Bombyx* — (ii) Comb plates\n(c) *Pleurobrachia* — (iii) Radula\n(d) *Taenia* — (iv) Malpighian tubules',
    image_url: null,
    options: [
      '(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)',
      '(a)-(iii), (b)-(iv), (c)-(ii), (d)-(i)',
      '(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)',
      '(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)',
    ],
    correct_index: 1,
    explanation:
      '*Pila* (Mollusca) uses file-like rasping organ **radula** (iii); *Bombyx* (Arthropoda) excretes via **Malpighian tubules** (iv); *Pleurobrachia* (Ctenophora) bears $8$ **comb plates** (ii); *Taenia* (Platyhelminthes) uses **flame cells** (i).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448123',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'The **ciliated epithelial cells** are required to move particles or mucus in a specific direction. In humans, these cells are mainly present in:',
    image_url: null,
    options: [
      'Eustachian tube and Salivary duct',
      'Bronchioles and Fallopian tubes',
      'Bile duct and Bronchioles',
      'Fallopian tubes and Pancreatic duct',
    ],
    correct_index: 1,
    explanation:
      'Ciliated epithelium lines the inner surface of hollow organs like **bronchioles** and **Fallopian tubes** to propel mucus or ova in a specific direction (NCERT Class 11).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448124',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Select the **correct sequence of steps** in human respiration:\n(A) Diffusion of gases ($O_2$ and $CO_2$) across alveolar membrane\n(B) Diffusion of $O_2$ and $CO_2$ between blood and tissues\n(C) Transport of gases by the blood\n(D) Pulmonary ventilation by which atmospheric air is drawn in and $CO_2$-rich alveolar air is released out\n(E) Utilisation of $O_2$ by cells for catabolic reactions and resultant release of $CO_2$',
    image_url: null,
    options: [
      '(D), (A), (C), (B), (E)',
      '(C), (B), (A), (E), (D)',
      '(B), (C), (E), (D), (A)',
      '(A), (C), (B), (E), (D)',
    ],
    correct_index: 0,
    explanation:
      'Respiration proceeds sequentially: (D) pulmonary ventilation $\\to$ (A) alveolar gas diffusion $\\to$ (C) transport by blood $\\to$ (B) tissue–blood gas diffusion $\\to$ (E) cellular respiration.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448125',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      '**Tidal Volume** and **Expiratory Reserve Volume** of an athlete are $500\\text{ mL}$ and $1000\\text{ mL}$, respectively. What will be his **Expiratory Capacity ($\\text{EC}$)** if the Residual Volume is $1200\\text{ mL}$?',
    image_url: null,
    options: ['$1000\\text{ mL}$', '$1500\\text{ mL}$', '$1700\\text{ mL}$', '$2200\\text{ mL}$'],
    correct_index: 1,
    explanation:
      'Expiratory Capacity $\\text{EC} = \\text{TV} + \\text{ERV} = 500 + 1000 = 1500\\text{ mL}$ (Residual Volume is not part of Expiratory Capacity).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448126',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Match Column-I with Column-II regarding an **Electrocardiogram (ECG)**:\n(a) $P$-wave — (i) Depolarisation of ventricles\n(b) $QRS$ complex — (ii) Repolarisation of ventricles\n(c) $T$-wave — (iii) Coronary ischemia\n(d) Reduction in the size of $T$-wave — (iv) Depolarisation of atria',
    image_url: null,
    options: [
      '(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)',
      '(a)-(iv), (b)-(i), (c)-(iii), (d)-(ii)',
      '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)',
      '(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)',
    ],
    correct_index: 0,
    explanation:
      '$P$-wave = atrial depolarisation (iv); $QRS$ complex = ventricular depolarisation (i); $T$-wave = ventricular repolarisation (ii); flattened/reduced $T$-wave indicates insufficient oxygen to heart muscle (**coronary ischemia**) (iii).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448127',
    chapter_id: '11111111-1111-4111-8111-111111110401',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which of the following factors is responsible for the formation of **concentrated urine** in human kidneys?',
    image_url: null,
    options: [
      'Secretion of erythropoietin by juxtaglomerular complex',
      'Hydrostatic pressure during glomerular filtration',
      'Low levels of antidiuretic hormone (ADH)',
      'Maintaining **hyperosmolarity towards inner medullary interstitium** in the kidneys',
    ],
    correct_index: 3,
    explanation:
      'The counter-current mechanism between Henle\'s loop and vasa recta maintains an osmolarity gradient ($300$ to $1200\\text{ mOsmol L}^{-1}$) toward the inner medullary interstitium, drawing water osmotically from collecting ducts.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448128',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2019,
    question_text: 'Which of the following **muscular disorders** is **inherited**?',
    image_url: null,
    options: [
      'Muscular dystrophy',
      'Myasthenia gravis',
      'Botulism',
      'Tetany',
    ],
    correct_index: 0,
    explanation:
      '**Muscular dystrophy** is a progressive degeneration of skeletal muscle mostly due to a **genetic disorder**; myasthenia gravis is autoimmune and tetany is caused by low $Ca^{2+}$ in body fluid.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448129',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2019,
    question_text: 'Which of the following **glucose transporters** is **insulin-dependent**?',
    image_url: null,
    options: ['GLUT I', 'GLUT II', 'GLUT III', 'GLUT IV'],
    correct_index: 3,
    explanation:
      '**GLUT IV** (expressed in skeletal/cardiac muscle and adipose tissue) is **insulin-dependent**, translocating to the plasma membrane upon insulin stimulation to enhance glucose uptake (NCERT Class 11).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448130',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Select the **correct sequence** for transport of **sperm cells** in the human male reproductive system:',
    image_url: null,
    options: [
      'Testis $\\to$ Epididymis $\\to$ Vasa efferentia $\\to$ Rete testis $\\to$ Inguinal canal $\\to$ Urethra',
      'Seminiferous tubules $\\to$ Rete testis $\\to$ Vasa efferentia $\\to$ Epididymis $\\to$ Vas deferens $\\to$ Ejaculatory duct $\\to$ Urethra $\\to$ Urethral meatus',
      'Seminiferous tubules $\\to$ Vasa efferentia $\\to$ Epididymis $\\to$ Inguinal canal $\\to$ Urethra',
      'Testis $\\to$ Epididymis $\\to$ Vasa efferentia $\\to$ Vas deferens $\\to$ Ejaculatory duct $\\to$ Inguinal canal $\\to$ Urethra',
    ],
    correct_index: 1,
    explanation:
      'Sperms pass from **seminiferous tubules $\\to$ rete testis $\\to$ vasa efferentia $\\to$ epididymis $\\to$ vas deferens $\\to$ ejaculatory duct $\\to$ urethra $\\to$ urethral meatus** (NCERT Class 12 Human Reproduction).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448131',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2019,
    question_text: '**Extrusion of the second polar body** from egg nucleus occurs:',
    image_url: null,
    options: [
      'After entry of sperm, but before fertilisation (syngamy)',
      'After fertilisation (karyogamy)',
      'Before entry of sperm into ovum',
      'Simultaneously with first cleavage',
    ],
    correct_index: 0,
    explanation:
      'Entry of the sperm into the secondary oocyte cytoplasm stimulates completion of Meiosis-II, forming a haploid ootid and **extruding the second polar body before syngamy**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448132',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which of the following combinations of **contraceptive methods** ALL involve a **role of hormones**?',
    image_url: null,
    options: [
      'Barrier method, Lactational amenorrhea, Pills',
      'Lactational amenorrhea, Pills, Emergency contraceptives',
      'Copper-T ($CuT$), Pills, Emergency contraceptives',
      'Pills, Emergency contraceptives, Barrier methods',
    ],
    correct_index: 1,
    explanation:
      'Pills and emergency contraceptives use progestogen/estrogen combinations, while **lactational amenorrhea** suppresses ovulation via elevated **prolactin** hormones during intense lactation (barriers and $CuT$ are non-hormonal).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448133',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      '**Colostrum**, the yellowish fluid secreted by mother during the initial days of lactation, is very essential to impart immunity to newborn infants because it contains:',
    image_url: null,
    options: [
      'Natural killer cells',
      'Monocytes',
      'Macrophages',
      'Immunoglobulin A ($IgA$)',
    ],
    correct_index: 3,
    explanation:
      'Colostrum contains abundant maternal **$IgA$ antibodies** that provide natural passive immunity to protect the newborn infant.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448134',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text: "The opioid drug called **'Heroin'** (commonly called smack) is chemically synthesised by:",
    image_url: null,
    options: [
      'Nitration of morphine',
      'Methylation of morphine',
      'Acetylation of morphine',
      'Glycosylation of morphine',
    ],
    correct_index: 2,
    explanation:
      'Heroin is diacetylmorphine, obtained by **acetylation of morphine** extracted from the latex of *Papaver somniferum* (opium poppy).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448135',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which of the following statements is **correct** about the **origin and evolution of man**?',
    image_url: null,
    options: [
      'Agriculture came around $50{,}000$ years back',
      'The *Dryopithecus* and *Ramapithecus* primates existing $15\\text{ mya}$ walked like modern men completely',
      '*Homo habilis* probably ate meat',
      'Neanderthal men lived in near east and central Asia between $1{,}00{,}000$ and $40{,}000$ years back',
    ],
    correct_index: 3,
    explanation:
      'According to NCERT Class 12 Evolution: **Neanderthal man** ($1400\\text{ cc}$) lived in near east and central Asia between $1{,}00{,}000$ and $40{,}000$ years back; *Homo habilis* probably did not eat meat; agriculture began $\\sim 10{,}000$ years back.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448136',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Match the hominids with their **correct cranial capacity (brain size)**:\n(a) *Homo habilis* — (i) $900\\text{ cc}$\n(b) *Homo neanderthalensis* — (ii) $1400\\text{ cc}$\n(c) *Homo erectus* — (iii) $650\\text{–}800\\text{ cc}$',
    image_url: null,
    options: [
      '(a)-(iii), (b)-(ii), (c)-(i)',
      '(a)-(i), (b)-(ii), (c)-(iii)',
      '(a)-(ii), (b)-(iii), (c)-(i)',
      '(a)-(iii), (b)-(i), (c)-(ii)',
    ],
    correct_index: 0,
    explanation:
      'In NCERT Class 12 Evolution: *Homo habilis* had brain capacity $650\\text{–}800\\text{ cc}$ (iii), *Homo erectus* had $\\sim 900\\text{ cc}$ (i), and *Neanderthal man* had brain size $1400\\text{ cc}$ (ii).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448137',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which cnidarian exhibits **metagenesis** (alternation of generations), where asexually reproducing **polyps** produce **medusae** and sexually reproducing medusae produce polyps?',
    image_url: null,
    options: ['*Hydra*', '*Adamsia*', '***Obelia***', '*Meandrina*'],
    correct_index: 2,
    explanation:
      'Those cnidarians existing in both polyp and medusa forms (e.g., ***Obelia***) exhibit alternation of generations (**metagenesis**); *Hydra* and *Adamsia* exist only as polyps.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448138',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which group of chordates is characterised by **placoid scales**, **ventral mouth**, persistent notochord throughout life, **lack of an air bladder** (forcing continuous swimming), and **internal fertilisation** with pelvic claspers in males?',
    image_url: null,
    options: ['Cyclostomata', '**Chondrichthyes**', 'Osteichthyes', 'Amphibia'],
    correct_index: 1,
    explanation:
      'Cartilaginous fishes (**Chondrichthyes**, e.g., *Scoliodon*, *Pristis*, *Carcharodon*) have placoid scales, gill slits without operculum, no air bladder, and claspers on male pelvic fins.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448139',
    chapter_id: '00000000-0000-4000-8004-000000110001',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'In **Aves** (birds), which skeletal and digestive adaptations support flight?',
    image_url: null,
    options: [
      'Solid heavy marrow-filled long bones and urinary bladder',
      '**Pneumatic (hollow) long bones** with air cavities, plus **crop and gizzard** in the digestive tract',
      'Three-chambered heart and external gills',
      'Cutaneous glands distributed evenly across dry skin',
    ],
    correct_index: 1,
    explanation:
      'Endoskeleton of birds is fully ossified and long bones are hollow with air cavities (**pneumatic**); their digestive tract has additional chambers **crop and gizzard**, and skin is dry without glands except the oil gland at tail base.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448140',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which specialised **epithelial cell junctions** help to **stop substances from leaking** across a tissue, and which junctions facilitate rapid **transfer of ions and small molecules** between adjoining cells?',
    image_url: null,
    options: [
      'Adhering junctions stop leakage; tight junctions connect cytoplasm',
      '**Tight junctions** stop leakage; **gap junctions** allow rapid ion/molecule transfer',
      'Desmosomes stop leakage; tight junctions enable electrical coupling',
      'Gap junctions stop leakage; adhering junctions exchange cytoplasm',
    ],
    correct_index: 1,
    explanation:
      'In NCERT Class 11: **Tight junctions** prevent leakage across tissue; **adhering junctions** cement neighbouring cells; **gap junctions** connect cytoplasms of adjoining cells for rapid ion/molecule transfer.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448141',
    chapter_id: '00000000-0000-4000-8004-000000110002',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'In frog (*Rana tigrina*), what is the **foramen of Magnum**, and how many pairs of **cranial nerves** arise from the frog brain?',
    image_url: null,
    options: [
      '$12$ pairs of cranial nerves; medulla passes through foramen ovale',
      '**$10$ pairs** of cranial nerves; medulla oblongata passes out through **foramen magnum** into spinal cord',
      '$8$ pairs of cranial nerves; optic lobes exit foramen magnum',
      '$10$ pairs of spinal nerves and $12$ pairs of cranial nerves',
    ],
    correct_index: 1,
    explanation:
      'In *Rana tigrina*, there are **$10$ pairs of cranial nerves** arising from the brain, and the medulla oblongata passes out through the **foramen magnum** to continue as the spinal cord (NCERT Class 11).',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448142',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which centre in the **pons** region of the brain moderates the functions of the **respiratory rhythm centre** (in medulla) by reducing the duration of inspiration?',
    image_url: null,
    options: [
      'Chemosensitive area in aortic arch',
      '**Pneumotaxic centre**',
      'Corpus callosum',
      'Apneustic loop in cerebellum',
    ],
    correct_index: 1,
    explanation:
      'Neural signals from the **pneumotaxic centre** in the **pons** can reduce the duration of inspiration and thereby alter the respiratory rate controlled by the medullary respiratory rhythm centre.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448143',
    chapter_id: '00000000-0000-4000-8004-000000110003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'How does the **oxygen–haemoglobin dissociation curve** shift when blood $pCO_2$ rises, $H^+$ concentration increases (pH drops), or temperature rises in metabolically active tissues?',
    image_url: null,
    options: [
      'Shifts to the **left**, increasing $O_2$ affinity',
      'Shifts to the **right** (**Bohr effect**), promoting dissociation of $O_2$ from oxyhaemoglobin',
      'Becomes strictly linear instead of sigmoid',
      'Remains completely unaffected by $pCO_2$ or pH',
    ],
    correct_index: 1,
    explanation:
      'High $pCO_2$, high $[H^+]$ (low pH), and elevated temperature shift the sigmoid dissociation curve to the **right**, favouring $O_2$ unloading in active tissues.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448144',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'In a standard **cardiac cycle** lasting $0.8\\text{ s}$ ($72\\text{ beats/min}$), what causes the **"lub"** and **"dub"** heart sounds respectively?',
    image_url: null,
    options: [
      '"Lub" = opening of AV valves; "Dub" = opening of semilunar valves',
      '"Lub" = **closure of tricuspid and bicuspid (AV) valves**; "Dub" = **closure of semilunar valves**',
      '"Lub" = SA node firing; "Dub" = atrial diastole',
      '"Lub" = closure of semilunar valves; "Dub" = closure of AV valves',
    ],
    correct_index: 1,
    explanation:
      'The first heart sound (**lub**) is produced by closure of the **tricuspid and bicuspid valves** at ventricular systole onset; the second heart sound (**dub**) is produced by closure of the **semilunar valves** at ventricular diastole onset.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448145',
    chapter_id: '00000000-0000-4000-8004-000000110004',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Why is the **Sino-atrial Node (SAN)** in the right upper corner of the right atrium called the **pacemaker** of the human heart?',
    image_url: null,
    options: [
      'Because it is located at the apex of the left ventricle',
      'Because it is autoexcitable and generates the **maximum number of action potentials ($70\\text{–}75\\text{ min}^{-1}$)**, initiating and maintaining rhythmic cardiac contraction',
      'Because it delays the impulse by $0.1\\text{ s}$ before ventricular systole',
      'Because it pumps oxygenated blood directly to the coronary arteries',
    ],
    correct_index: 1,
    explanation:
      'SAN initiates rhythmic contractile activity at the highest rate ($70\\text{–}75\\text{ min}^{-1}$) among nodal tissues (AVN delays/conducts to Bundle of His and Purkinje fibres), acting as the **pacemaker**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448146',
    chapter_id: '11111111-1111-4111-8111-111111110401',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'According to **2026–2027 updated NCERT**, which excretory substances are selectively **secreted** into the filtrate by the **Proximal Convoluted Tubule (PCT)** to help maintain pH and ionic balance?',
    image_url: null,
    options: [
      '$H^+$, $K^+$ and $NH_3$',
      '**$H^+$ and $NH_3$ only**',
      'Urea and glucose only',
      '$Ca^{2+}$ and $PO_4^{3-}$ only',
    ],
    correct_index: 1,
    explanation:
      'Updated NCERT Class 11 Excretory Products specifies that PCT helps maintain pH and ionic balance by selective secretion of **$H^+$ and $NH_3$** into the filtrate and absorption of $HCO_3^-$ from it.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444448147',
    chapter_id: '11111111-1111-4111-8111-111111110401',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which group of animals excretes nitrogenous waste primarily as **uric acid** in the form of pellet or paste with minimum loss of water (**uricotelism**)?',
    image_url: null,
    options: [
      'Bony fishes, aquatic amphibians, and aquatic insects',
      'Mammals, marine fishes, and adult frogs',
      '**Reptiles, birds, land snails, and insects**',
      'Tadpoles and hydra',
    ],
    correct_index: 2,
    explanation:
      'In NCERT Class 11: bony fishes/aquatic amphibians = ammonotelic; mammals/many terrestrial amphibians/marine fishes = ureotelic; **reptiles, birds, land snails, and insects** = **uricotelic**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448148',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Match the human **synovial joints** with their locations:\n(a) Ball and socket joint — (i) Between carpal and metacarpal of thumb\n(b) Hinge joint — (ii) Between atlas and axis\n(c) Pivot joint — (iii) Between humerus and pectoral girdle\n(d) Saddle joint — (iv) Knee joint',
    image_url: null,
    options: [
      '(a)-(iii), (b)-(iv), (c)-(ii), (d)-(i)',
      '(a)-(iii), (b)-(i), (c)-(iv), (d)-(ii)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)',
    ],
    correct_index: 0,
    explanation:
      'Ball and socket = humerus–pectoral girdle (iii); Hinge = knee joint (iv); Pivot = atlas–axis (ii); Saddle = carpal–metacarpal of thumb (i) (NCERT Class 11).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448149',
    chapter_id: '00000000-0000-4000-8004-000000110006',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'According to **2026–2027 updated NCERT**, which bone is a single U-shaped structure at the base of the buccal cavity and is **NOT included** in the count of **$22$ skull bones** ($8$ cranial + $14$ facial)?',
    image_url: null,
    options: ['Sphenoid', 'Mandible', '**Hyoid**', 'Vomer'],
    correct_index: 2,
    explanation:
      'Revised NCERT explicitly notes that the skull comprises $22$ bones ($8$ cranial + $14$ facial), while the single U-shaped **hyoid bone** at the base of the buccal cavity is **not included in the skull**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448150',
    chapter_id: '00000000-0000-4000-8004-000000110007',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'During **depolarisation** of a neuronal axonal membrane upon threshold stimulus, which ion channel opens rapidly to reverse membrane polarity from $-70\\text{ mV}$ towards $+30\\text{ mV}$?',
    image_url: null,
    options: [
      'Rapid influx of $K^+$ ions into axoplasm',
      'Rapid **influx of $Na^+$ ions** into the axoplasm due to increased membrane permeability to $Na^+$',
      'Efflux of $Cl^-$ ions out of axoplasm',
      'Inactivation of all ion channels',
    ],
    correct_index: 1,
    explanation:
      'A threshold stimulus makes the membrane freely permeable to $Na^+$, causing rapid **$Na^+$ influx** so the inner side becomes positively charged (**depolarisation / action potential**).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448151',
    chapter_id: '00000000-0000-4000-8004-000000110007',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which group of inner-forebrain structures (**amygdala, hippocampus**, etc.) works closely with the **hypothalamus** to regulate sexual behaviour, expression of emotional reactions (excitement, pleasure, rage, fear), and motivation?',
    image_url: null,
    options: [
      'Cerebellar cortex',
      '**Limbic lobe / Limbic system**',
      'Medulla oblongata',
      'Pons varolii',
    ],
    correct_index: 1,
    explanation:
      'The inner parts of cerebral hemispheres and associated deep structures like amygdala and hippocampus form the **limbic system**, which with the hypothalamus regulates emotions, sexual behaviour, and motivation.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448152',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which hormone secreted by the **pineal gland** located on the dorsal side of the forebrain regulates the **$24$-hour diurnal rhythm** (sleep–wake cycle) and body temperature?',
    image_url: null,
    options: ['Melanocyte-stimulating hormone (MSH)', '**Melatonin**', 'Oxytocin', 'Aldosterone'],
    correct_index: 1,
    explanation:
      'The pineal gland secretes **melatonin**, which maintains the $24$-hour diurnal (circadian) sleep–wake cycle, body temperature, and also influences metabolism, pigmentation, and menstrual cycle.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448153',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which hormone produced by the **pancreatic $\\alpha$-cells** (islets of Langerhans) stimulates **glycogenolysis** and **gluconeogenesis** in hepatocytes to elevate blood glucose?',
    image_url: null,
    options: ['Insulin', '**Glucagon**', 'Somatostatin', 'Cortisol'],
    correct_index: 1,
    explanation:
      '$\\alpha$-cells of pancreatic islets secrete **glucagon** (a peptide hyperglycaemic hormone) acting mainly on liver cells (hepatocytes) to increase blood glucose; $\\beta$-cells secrete insulin.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448154',
    chapter_id: '00000000-0000-4000-8004-000000110008',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'According to **2026–2027 updated NCERT**, where are the pair of **adrenal glands** located, and which condition arises from **underproduction of hormones by the adrenal cortex** (causing acute weakness and fatigue due to altered carbohydrate metabolism)?',
    image_url: null,
    options: [
      'Below each kidney; Cushing syndrome',
      'One pair located **at the anterior part of (above) each kidney**; **Addison\'s disease**',
      'Embedded in spleen; Graves\' disease',
      'Inside pancreas; Cretinism',
    ],
    correct_index: 1,
    explanation:
      'Updated NCERT locates one adrenal gland **above / at the anterior part of each kidney**; hyposecretion of adrenal cortex hormones alters carbohydrate metabolism, causing **Addison\'s disease**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448155',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'In human males, what is the distinction between **spermiogenesis** and **spermiation**?',
    image_url: null,
    options: [
      'Spermiogenesis is mitotic division of spermatogonia; spermiation is ejaculation out of penis',
      '**Spermiogenesis** is transformation of haploid **spermatids into spermatozoa**, whereas **spermiation** is release of sperm heads from **Sertoli cells** into seminiferous tubule lumen',
      'Spermiogenesis takes place in epididymis; spermiation occurs in vas deferens',
      'Both terms refer strictly to Meiosis-I of primary spermatocytes',
    ],
    correct_index: 1,
    explanation:
      'Spermatids transform into spermatozoa by **spermiogenesis**; thereafter sperm heads embedded in Sertoli cells are finally released into the lumen of seminiferous tubules by **spermiation**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448156',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'According to **2026–2027 updated NCERT**, which stage of oogenesis is **actually released from the ovary at ovulation (Day 14)**?',
    image_url: null,
    options: [
      'Primary oocyte',
      '**Secondary oocyte**',
      'Mature ovum after Meiosis-II',
      'Zygote',
    ],
    correct_index: 1,
    explanation:
      'Updated NCERT Class 12 Human Reproduction clarifies that the Graafian follicle ruptures to release the **secondary oocyte** from the ovary by ovulation.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448157',
    chapter_id: '11111111-1111-4111-8111-111111110402',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which hormone is secreted by the **ovary** in the **later phase of pregnancy** (in addition to placental hCG, hPL, estrogens, and progestogens) to soften the pubic symphysis for parturition?',
    image_url: null,
    options: ['Inhibin', '**Relaxin**', 'Androgen', 'FSH'],
    correct_index: 1,
    explanation:
      'During pregnancy, **hCG, hPL, and relaxin** are produced in women only during pregnancy: hCG and hPL by placenta, and **relaxin** by the **ovary** in the later phase of pregnancy (NCERT Class 12).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448158',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'During which period of pregnancy is **Medical Termination of Pregnancy (MTP)** considered relatively **safe** according to the NCERT / MTP (Amendment) Act, 2017?',
    image_url: null,
    options: [
      'Third trimester ($28\\text{–}36$ weeks)',
      '**First trimester** (up to $12$ weeks of pregnancy)',
      'Only after $24$ weeks',
      'During parturition only',
    ],
    correct_index: 1,
    explanation:
      'MTPs are considered relatively safe during the **first trimester**, i.e., up to **$12$ weeks** of pregnancy; second-trimester terminations carry much higher medical risk (NCERT Class 12 Reproductive Health).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448159',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'What is the once-a-week non-steroidal oral contraceptive pill developed by **CDRI (Central Drug Research Institute), Lucknow**, and what is its key advantage?',
    image_url: null,
    options: [
      'Mala-D; daily high-dose estrogen pill',
      '**Saheli** (centchroman); non-steroidal preparation with very few side effects and high contraceptive value',
      'Depo-Provera; surgical sterilisation',
      'Norplant; copper-releasing IUD',
    ],
    correct_index: 1,
    explanation:
      '**Saheli**, developed by scientists at CDRI Lucknow, is a **non-steroidal** oral pill taken **once a week** with minimal side effects and high contraceptive efficacy.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448160',
    chapter_id: '00000000-0000-4000-8004-000000120002',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which Assisted Reproductive Technology (ART) directly injects a single sperm into the cytoplasm of an ovum in the laboratory when male infertility is due to very low sperm count or poor motility?',
    image_url: null,
    options: ['GIFT', 'ZIFT', '**ICSI (Intra-Cytoplasmic Sperm Injection)**', 'IUI'],
    correct_index: 2,
    explanation:
      '**ICSI** is a specialised laboratory procedure to form an embryo by directly injecting a sperm into the ovum.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448161',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Why does an HIV-infected person progressively lose immunity in **AIDS**?',
    image_url: null,
    options: [
      'HIV destroys $B$-lymphocytes directly in bone marrow',
      'HIV selectively enters and destroys **helper $T$-lymphocytes ($T_H$ cells)** after reverse transcription, causing a progressive drop in $T_H$ count',
      'HIV lyses mature red blood cells releasing haemozoin',
      'HIV stimulates excessive $IgE$ production',
    ],
    correct_index: 1,
    explanation:
      'After replicating inside macrophages (HIV factory), progeny viruses attack **helper $T$-lymphocytes ($T_H$)**, progressively depleting them and leaving the patient vulnerable to opportunistic infections.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448162',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which property is **lost** in **cancerous cells**, leading to uncontrolled proliferation and formation of masses of cells called tumours?',
    image_url: null,
    options: [
      'Ability to divide by mitosis',
      '**Contact inhibition** (cells no longer stop growing upon touching neighbouring cells)',
      'Presence of ribosomes',
      'Ability to take up nutrients via blood vessels',
    ],
    correct_index: 1,
    explanation:
      'Normal cells exhibit **contact inhibition**, whereby contact with other cells inhibits their uncontrolled growth; cancer cells appear to have lost this property (NCERT Class 12 Human Health and Disease).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448163',
    chapter_id: '00000000-0000-4000-8004-000000120003',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'Which lymphoid organs are classified as **primary lymphoid organs** where immature lymphocytes differentiate into antigen-sensitive lymphocytes?',
    image_url: null,
    options: [
      'Spleen and Lymph nodes',
      '**Bone marrow and Thymus**',
      'Tonsils and Peyer\'s patches of small intestine',
      'Appendix and MALT',
    ],
    correct_index: 1,
    explanation:
      '**Bone marrow** and **thymus** are **primary lymphoid organs**; spleen, lymph nodes, tonsils, Peyer\'s patches, and appendix are **secondary lymphoid organs** where lymphocytes interact with antigens.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448164',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'According to **2026–2027 updated NCERT** Class 12 Evolution, the **universe** is almost **$13.8$ billion years old**; roughly when did the **first non-cellular forms of life** originate on Earth?',
    image_url: null,
    options: [
      '$13.8$ billion years ago',
      '$4.5$ billion years ago',
      '**$3$ billion years back** (with first cellular forms around $2000$ million years ago)',
      '$500$ million years ago',
    ],
    correct_index: 2,
    explanation:
      'Updated NCERT dates the universe at $\\sim 13.8$ billion years, Earth at $4.5$ billion years, **first non-cellular forms of life at $\\sim 3$ billion years back**, and first cellular life around $2000\\text{ mya}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444448165',
    chapter_id: '00000000-0000-4000-8004-000000120004',
    subject: 'zoology',
    pyq_year: 2019,
    question_text:
      'In a Hardy–Weinberg population at equilibrium, if the frequency of the recessive allele ($q$) is $0.4$, what will be the frequency of **heterozygous carrier individuals ($2pq$)**?',
    image_url: null,
    options: ['$0.16$', '$0.36$', '**$0.48$**', '$0.24$'],
    correct_index: 2,
    explanation:
      'Since $p + q = 1$, $p = 1 - 0.4 = 0.6$. Heterozygote frequency $= 2pq = 2(0.6)(0.4) = 0.48$ ($48\\%$).',
    difficulty: 'easy',
  },
];
