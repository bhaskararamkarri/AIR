import type { Mindmap, Question, Synopsis } from '../../types/database';
import { STARTER_CHAPTER_IDS } from './chapters';
import {
  BOTANY_11_PART1_MINDMAPS,
  BOTANY_11_PART1_QUESTIONS,
  BOTANY_11_PART1_SYNOPSES,
} from './botanyClass11Part1';
import {
  BOTANY_11_PART2_MINDMAPS,
  BOTANY_11_PART2_QUESTIONS,
  BOTANY_11_PART2_SYNOPSES,
} from './botanyClass11Part2';
import {
  BOTANY_12_REM_MINDMAPS,
  BOTANY_12_REM_QUESTIONS,
  BOTANY_12_REM_SYNOPSES,
} from './botanyClass12Remaining';
import { NEET_2024_BOTANY_QUESTIONS } from './neet2024Botany';
import { NEET_2023_BOTANY_QUESTIONS } from './neet2023Botany';
import { NEET_2022_BOTANY_QUESTIONS } from './neet2022Botany';
import { NEET_2021_BOTANY_QUESTIONS } from './neet2021Botany';
import { NEET_2020_BOTANY_QUESTIONS } from './neet2020Botany';
import { NEET_2019_BOTANY_QUESTIONS } from './neet2019Botany';
import { NEET_2025_BOTANY_QUESTIONS } from './neet2025Botany';

const CORE_BOTANY_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220301',
    chapter_id: STARTER_CHAPTER_IDS.botMolecular,
    markdown_content: `# Molecular Basis of Inheritance

## 1. Structure of Polynucleotide Chain & Packaging
- **DNA Length:** Number of base pairs $\\times 0.34\\text{ nm}$. For human diploid cell ($6.6 \\times 10^9\\text{ bp}$), length $\\approx 2.2\\text{ m}$!
- **Nucleosome:** Negatively charged DNA ($200\\text{ bp}$) wrapped around positively charged **Histone octamer** (rich in basic amino acids **Lysine** and **Arginine**).
- **Euchromatin vs Heterochromatin:** Euchromatin is loosely packed, stains **light**, and is **transcriptionally active**.

---

## 2. Transcription, Genetic Code & Lac Operon

| Process / Enzyme | Prokaryotes | Eukaryotes |
|---|---|---|
| **RNA Polymerase** | Single RNA Pol transcribes mRNA, tRNA, rRNA | **Pol I** (rRNAs: 28S, 18S, 5.8S), **Pol II** (hnRNA/mRNA), **Pol III** (tRNA, 5srRNA, snRNA) |
| **Post-transcriptional** | Coupled transcription & translation (no splicing) | **Capping** ($m^7Gppp$ at $5'$), **Splicing** (introns removed), **Tailing** (Poly-A at $3'$) |
| **Lac Operon Genes** | $z$ ($\\beta$-galactosidase), $y$ (permease), $a$ (transacetylase) | Inducer = **Lactose / Allolactose** (negative regulation) |

---

## 3. DNA Replication & Fingerprinting
- **Semiconservative Replication:** Proved by **Meselson and Stahl (1958)** in *E. coli* using $^{15}N$ heavy isotope & $CsCl$ density gradient; **Taylor (1958)** proved it in *Vicia faba* using $^3H$-thymidine.
- **Main Enzyme:** DNA-dependent DNA polymerase polymerizes strictly in **$5' \\to 3'$** direction (Leading strand continuous; Lagging strand discontinuous Okazaki fragments joined by **DNA ligase**).
- **DNA Fingerprinting & HGP:** **$99.9\\%$ of nucleotide bases are exactly the same in all humans** (only $0.1\\%$ differs — repetitive DNA/polymorphism). Alec Jeffreys used **VNTR** (Variable Number of Tandem Repeats, minisatellites) as probe; Steps: Isolation $\\to$ Digestion $\\to$ Electrophoresis $\\to$ **Southern Blotting** $\\to$ Hybridization $\\to$ Autoradiography.
`,
    trap_lines: [
      'In eukaryotes, RNA Polymerase III transcribes tRNA, 5srRNA, and snRNA (NOT mRNA, which is Pol II).',
      'Adenylate residues (Poly-A tail, 200-300) at 3\' end are added in a TEMPLATE-INDEPENDENT manner.',
      'Histones are rich in basic amino acids LYSINE and ARGININE (positively charged), NOT acidic amino acids.',
      'AUG has a dual function: codes for Methionine (met) AND acts as the initiator codon.',
      'UAA, UAG, and UGA are stop codons that do NOT code for any amino acid (no tRNA binds them).',
      'Lac operon is under NEGATIVE regulation by the i-gene repressor protein (active unless bound by lactose/allolactose).',
      'Meselson & Stahl used 15NH4Cl and CsCl equilibrium density gradient centrifugation—NOT radioactive isotope 15N (15N is heavy, non-radioactive).',
      'In Hershey-Chase experiment (1952), 32P labeled DNA (entered bacteria) and 35S labeled protein coat (stayed in supernatant).',
      'In human genome (HGP), 99.9% of nucleotide bases are EXACTLY the same in all humans; Chromosome 1 has the MOST genes (2968) and Chromosome Y has the FEWEST (231).',
      'During transcription, the DNA strand with 3\'->5\' polarity acts as TEMPLATE strand; the 5\'->3\' strand is the CODING strand.',
    ],
    revision_capsule: [
      'Chargaff Rule: [A] = [T] and [G] = [C]; (A+G)/(T+C) = 1 for dsDNA.',
      'RNA Pol I = rRNA | RNA Pol II = hnRNA | RNA Pol III = tRNA + 5srRNA + snRNA.',
      'Lac Operon: z -> β-gal | y -> Permease | a -> Transacetylase.',
      '61 codons code for 20 amino acids; 3 codons (UAA, UAG, UGA) are stop.',
      '23S rRNA in bacteria acts as a ribozyme (peptidyl transferase) for peptide bond formation.',
      'VNTR size varies from 0.1 to 20 kb (basis of DNA fingerprinting).',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222201',
    chapter_id: STARTER_CHAPTER_IDS.botBiotech,
    markdown_content: `# Biotechnology: Principles and Processes

## 1. Core Principles (EFB Definition)
The **European Federation of Biotechnology (EFB)** defines biotechnology as *"The integration of natural science and organisms, cells, parts thereof, and molecular analogues for products and services."*

Two core techniques enabled modern biotechnology:
1. **Genetic Engineering:** Altering chemistry of genetic material ($DNA$ and $RNA$) to introduce into host organisms and change phenotype.
2. **Bioprocess Engineering:** Maintenance of sterile (microbial contamination-free) ambience in chemical engineering processes for large-scale growth of desired microbes/eukaryotic cells.

---

## 2. Tools of Recombinant DNA (rDNA) Technology

### A. Restriction Enzymes ("Molecular Scissors")
- First restriction endonuclease isolated: **Hind II** (always cuts DNA at a specific 6 bp sequence).
- Over **900 restriction enzymes** have been isolated from over **230 strains** of bacteria.
- Belong to class **Nucleases** (Type: *Endonucleases* cut internally; *Exonucleases* remove nucleotides from ends).

#### Naming Convention: **EcoRI**
- **E** = Genus (*Escherichia*) • **co** = Species (*coli*) • **R** = Strain (RY13) • **I** = Order of isolation.

#### Palindromic Sequence & Cut Site of EcoRI
EcoRI recognizes the 6-base palindromic sequence and cuts **between G and A** on both strands, producing **sticky (cohesive) ends**:

$$
5'-\\text{G}\\downarrow\\text{A A T T C}-3' \\qquad / \\qquad 3'-\\text{C T T A A}\\uparrow\\text{G}-5'
$$

---

### B. Gel Electrophoresis vs. PCR Comparison

| Parameter | Agarose Gel Electrophoresis | Polymerase Chain Reaction (PCR) |
|---|---|---|
| **Purpose** | Separation of DNA fragments by size | *In vitro* amplification of DNA ($2^n$ copies) |
| **Key Principle** | Negatively charged DNA migrates toward **Anode (+)** | Cyclic **Denaturation → Annealing → Extension** |
| **Staining / Enzyme** | **Ethidium bromide (EtBr)** + UV light (bright orange bands) | Thermostable ***Taq* DNA polymerase** (*Thermus aquaticus*) |
| **Extraction** | **Elution** (cutting band from gel) | Yields $\\approx 10^9$ copies after 30 cycles |

---

## 3. Cloning Vector: **pBR322** & Selectable Markers
- **ori (Origin of replication):** Controls copy number of linked DNA.
- **Selectable Markers:** \`amp^R\` (contains *Pvu I*, *Pst I*) and \`tet^R\` (contains *BamH I*, *Sal I*).
- **rop:** Codes for proteins involved in **replication of the plasmid** (contains *Pvu II*).
- **Insertional Inactivation:** Cloning into \`tet^R\` with *BamH I* destroys tetracycline resistance; recombinants grow on **ampicillin** but die on **tetracycline**. Alternative chromogenic selection uses **$\\beta$-galactosidase** (recombinants form **white** colonies; non-recombinants form **blue** colonies).

---

## 4. Downstream Processing & Bioreactors
- **Sparged stirred-tank bioreactor:** Cylindrical or curved base improves mixing; sterile air bubbles increase oxygen transfer surface area.
- **Downstream processing:** Separation and purification of product before formulation and clinical trials.
`,
    trap_lines: [
      "EcoRI cuts between G and A (5'-G↓AATTC-3'), NOT between A and A or at the ends.",
      'DNA moves toward the ANODE (+), not the cathode (-), during agarose gel electrophoresis.',
      'Pure DNA is invisible even after Ethidium Bromide staining until exposed to UV radiation (bright orange bands).',
      'In pBR322, the rop gene codes for proteins involved in plasmid replication—NOT antibiotic resistance.',
      'White colonies indicate recombinant plasmids (insertional inactivation of lacZ / beta-galactosidase); blue colonies are non-recombinants.',
      'Chitinase breaks fungal cell walls, Cellulase breaks plant walls, Lysozyme breaks bacterial walls (never confuse host enzymes).',
      'Chilled ethanol precipitates purified DNA out of solution—warm ethanol does not.',
      'Taq polymerase remains active during high-temperature denaturation (~94°C), isolated from Thermus aquaticus.',
      'Micro-injection is used for animal cells; Biolistics (gene gun with gold/tungsten particles) is used for plant cells.',
      'The first recombinant DNA was constructed by Stanley Cohen and Herbert Boyer (1972) using Salmonella typhimurium plasmid.',
    ],
    revision_capsule: [
      'EFB = Integration of natural science & organisms/cells/molecular analogues.',
      'Hind II = First restriction endonuclease (6 bp recognition site).',
      'PCR 3 Steps: Denaturation (94°C) -> Annealing (primers) -> Extension (Taq polymerase, 72°C).',
      'Amplification formula: N = N0 × 2^n (30 cycles ≈ 1 billion copies).',
      'Ti plasmid of Agrobacterium tumefaciens = natural genetic engineer of dicot plants (disarmed before use).',
      'Downstream processing = Separation + Purification + Preservatives + Clinical Trials.',
    ],
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_BOTANY_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330301',
    chapter_id: STARTER_CHAPTER_IDS.botMolecular,
    title: 'Central Dogma & Lac Operon Flow',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["DNA Replication (5' -> 3')"] --> B["Transcription (RNA Pol I, II, III)"]
  B --> C["Eukaryotic Processing: Capping + Splicing + Poly-A"]
  C --> D["Translation on Ribosome (AUG Start -> UAA/UAG/UGA Stop)"]
  A --> E["Lac Operon Regulation"]
  E --> E1["No Lactose: Repressor binds Operator -> OFF"]
  E --> E2["Lactose Present: Inducer inactivates Repressor -> z, y, a ON"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330302',
    chapter_id: STARTER_CHAPTER_IDS.botBiotech,
    title: 'Steps of Recombinant DNA Technology',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["1. Isolate Genomic DNA<br/>Lysozyme / Cellulase / Chitinase + Chilled Ethanol"] --> B["2. Cut DNA at Specific Sites<br/>Restriction Endonucleases (EcoRI: G↓AATTC)"]
  B --> C["3. Agarose Gel Electrophoresis<br/>EtBr + UV -> Elution"]
  C --> D["4. Amplify via PCR<br/>Denaturation -> Annealing -> Extension"]
  D --> E["5. Ligate into Vector (pBR322)<br/>DNA Ligase -> rDNA"]
  E --> F["6. Transfer into Host<br/>Heat Shock / Micro-injection / Gene Gun"]
  F --> G["7. Screen Recombinants<br/>Antibiotic Markers / Blue-White"]
  G --> H["8. Bioreactor & Downstream Processing<br/>Separation -> Purification -> QC"]`,
    file_url: null,
    created_at: '2026-01-01T00:00:00.000Z',
  },
];

const CORE_BOTANY_QUESTIONS: Question[] = [
  {
    id: '44444444-4444-4444-8444-444444444401',
    chapter_id: STARTER_CHAPTER_IDS.botBiotech,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      "The enzyme **EcoRI** cuts the DNA strand at a specific palindromic recognition site $5'-\\text{GAATTC}-3'$. Where does EcoRI cleave the sugar-phosphate backbone on both strands?",
    image_url: null,
    options: [
      'Between G and A on both strands',
      'Between A and A on both strands',
      'Between A and T on both strands',
      'Between T and C on both strands',
    ],
    correct_index: 0,
    explanation:
      "NCERT Class 12 (Biotechnology: Principles and Processes): EcoRI recognizes the 6-bp palindrome $5'-\\text{GAATTC}-3'$ and cuts both DNA strands specifically **between the bases G and A** ($5'-\\text{G}\\downarrow\\text{AATTC}-3'$), leaving overhanging single-stranded sticky ends ($5'-\\text{AATT}-3'$).",
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444444402',
    chapter_id: STARTER_CHAPTER_IDS.botBiotech,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'In the cloning vector **pBR322**, what is the exact function of the `rop` gene?',
    image_url: null,
    options: [
      'Codes for proteins involved in the replication of the plasmid',
      'Confers resistance against ampicillin',
      'Confers resistance against tetracycline',
      'Acts as the origin of replication (ori)',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: In vector pBR322, `rop` codes for the proteins involved in the replication of the plasmid. `amp^R` and `tet^R` are the antibiotic resistance selectable markers, and `ori` is the origin of replication.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444444403',
    chapter_id: STARTER_CHAPTER_IDS.botBiotech,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'During agarose gel electrophoresis, how are separated DNA fragments visualized?',
    image_url: null,
    options: [
      'Staining with ethidium bromide followed by exposure to UV radiation',
      'Staining with methylene blue under visible light',
      'Staining with ethidium bromide under infrared radiation',
      'Direct visualization under bright visible light without staining',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Pure DNA fragments cannot be seen in visible light without staining. The separated DNA fragments are stained with **ethidium bromide (EtBr)** and then exposed to **UV radiation**, appearing as bright orange-colored bands.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444444404',
    chapter_id: STARTER_CHAPTER_IDS.botBiotech,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'If a foreign DNA fragment is ligated at the **BamH I** site of the tetracycline resistance gene in vector **pBR322**, how will the recombinant transformants behave?',
    image_url: null,
    options: [
      'Grow on ampicillin-containing medium but fail to grow on tetracycline-containing medium',
      'Grow on both ampicillin and tetracycline media',
      'Fail to grow on ampicillin medium but grow on tetracycline medium',
      'Fail to grow on both ampicillin and tetracycline media',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Insertional Inactivation): Ligation at the *BamH I* site disrupts the `tet^R` gene, causing loss of tetracycline resistance while keeping the `amp^R` gene intact. Hence recombinants grow on ampicillin but not on tetracycline.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444444405',
    chapter_id: STARTER_CHAPTER_IDS.botBiotech,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'Which of the following is the correct sequence of steps in a single cycle of **Polymerase Chain Reaction (PCR)**?',
    image_url: null,
    options: [
      'Denaturation -> Annealing -> Extension',
      'Annealing -> Denaturation -> Extension',
      'Extension -> Denaturation -> Annealing',
      'Denaturation -> Extension -> Annealing',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Each PCR cycle consists of three ordered steps: (1) **Denaturation** of dsDNA at ~94°C, (2) **Annealing** of primers to single-stranded templates, and (3) **Extension** of primers by thermostable *Taq* DNA polymerase using dNTPs.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440301',
    chapter_id: STARTER_CHAPTER_IDS.botMolecular,
    subject: 'botany',
    pyq_year: 2024,
    question_text:
      'In eukaryotic transcription, which RNA polymerase is responsible for transcribing **tRNA, 5srRNA, and snRNAs**?',
    image_url: null,
    options: [
      'RNA Polymerase III',
      'RNA Polymerase I',
      'RNA Polymerase II',
      'DNA Polymerase I',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12 (Molecular Basis of Inheritance): RNA Polymerase I transcribes rRNAs (28S, 18S, 5.8S); RNA Polymerase II transcribes hnRNA (precursor of mRNA); RNA Polymerase III transcribes tRNA, 5srRNA, and snRNAs.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440302',
    chapter_id: STARTER_CHAPTER_IDS.botMolecular,
    subject: 'botany',
    pyq_year: 2023,
    question_text:
      'In the **lac operon**, what is the function of the **y** gene?',
    image_url: null,
    options: [
      'Codes for permease, which increases permeability of the cell to beta-galactosides',
      'Codes for beta-galactosidase',
      'Codes for transacetylase',
      'Codes for the repressor protein',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Structural genes of the lac operon: `z` codes for $\\beta$-galactosidase, `y` codes for permease, and `a` codes for transacetylase. Regulator `i` codes for the repressor.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440303',
    chapter_id: STARTER_CHAPTER_IDS.botMolecular,
    subject: 'botany',
    pyq_year: 2022,
    question_text:
      'If a double-stranded DNA has $20\\%$ **cytosine**, what will be the percentage of **adenine** in that DNA according to Chargaff’s rule?',
    image_url: null,
    options: ['$30\\%$', '$20\\%$', '$40\\%$', '$60\\%$'],
    correct_index: 0,
    explanation:
      'By Chargaff’s rule, $[C] = [G] = 20\\%$, so $[A] + [T] = 100\\% - 40\\% = 60\\%$. Since $[A] = [T]$, Adenine = $30\\%$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440304',
    chapter_id: STARTER_CHAPTER_IDS.botMolecular,
    subject: 'botany',
    pyq_year: 2021,
    question_text:
      'Which unequivocal proof that **DNA is the genetic material** came from experiments with bacteriophage using $^{32}P$ and $^{35}S$?',
    image_url: null,
    options: [
      'Alfred Hershey and Martha Chase (1952)',
      'Oswald Avery, Colin MacLeod and Maclyn McCarty',
      'Matthew Meselson and Franklin Stahl',
      'Frederick Griffith',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: Hershey and Chase (1952) proved DNA is the genetic material because $^{32}P$-labeled viral DNA entered *E. coli* cells while $^{35}S$-labeled protein coats stayed outside.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440305',
    chapter_id: STARTER_CHAPTER_IDS.botMolecular,
    subject: 'botany',
    pyq_year: 2020,
    question_text:
      'During DNA tailing in eukaryotic mRNA processing, adenylate residues ($200-300$) are added at the $3\'$ end:',
    image_url: null,
    options: [
      'In a template-independent manner',
      'Using the coding DNA strand as template',
      'Before transcription begins',
      'By RNA Polymerase I',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 12: In tailing, adenylate residues ($200-300$) are added at the $3\'$-end of hnRNA in a **template-independent** manner.',
    difficulty: 'medium',
  },
];

export const BOTANY_SYNOPSES: Synopsis[] = [
  ...CORE_BOTANY_SYNOPSES,
  ...BOTANY_11_PART1_SYNOPSES,
  ...BOTANY_11_PART2_SYNOPSES,
  ...BOTANY_12_REM_SYNOPSES,
];

export const BOTANY_MINDMAPS: Mindmap[] = [
  ...CORE_BOTANY_MINDMAPS,
  ...BOTANY_11_PART1_MINDMAPS,
  ...BOTANY_11_PART2_MINDMAPS,
  ...BOTANY_12_REM_MINDMAPS,
];

export const BOTANY_QUESTIONS: Question[] = [
  ...CORE_BOTANY_QUESTIONS,
  ...BOTANY_11_PART1_QUESTIONS,
  ...BOTANY_11_PART2_QUESTIONS,
  ...BOTANY_12_REM_QUESTIONS,
  ...NEET_2024_BOTANY_QUESTIONS,
  ...NEET_2023_BOTANY_QUESTIONS,
  ...NEET_2022_BOTANY_QUESTIONS,
  ...NEET_2021_BOTANY_QUESTIONS,
  ...NEET_2020_BOTANY_QUESTIONS,
  ...NEET_2019_BOTANY_QUESTIONS,
  ...NEET_2025_BOTANY_QUESTIONS,
];
