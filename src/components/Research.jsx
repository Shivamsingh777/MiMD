import { useEffect, useRef, useState } from "react";
import "./Research.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
const CLOSE_RATE_MS = 200;
const OPEN_RATE_MS = 400;

const patents = [
  {
    title: "Collection Device for Sample Collection",
    inventors: "Elangovan et al.",
    status: "Granted",
    number: "WO2022113111A1",
    link: "https://patentimages.storage.googleapis.com/a6/1c/1d/7514e15a1b6dc5/WO2022113111A1.pdf",
  },
  {
    title: "Device for RNA Extraction for SARS-CoV-2 Detection",
    inventors: "Elangovan et al.",
    status: "Granted",
    number: "WO2022113112A1",
    link: "https://patentimages.storage.googleapis.com/2f/28/4d/82f76511bbfff6/WO2022113112A1.pdf",
  },
  {
    title: "Microfluidic Analyser for In-Vitro Biosensing and Diagnostics",
    inventors: "Elangovan et al.",
    status: "Granted",
    number: "US20240001359A1",
    link: "https://patentimages.storage.googleapis.com/38/3d/2e/93144a0c859c06/US20240001359A1.pdf",
  },
  {
    title: "Magnetic Enrichment of Magnetically Marked Analytes",
    inventors: "Elangovan et al.",
    status: "Granted",
    number: "ZA201706284B",
  },
  {
    title: "Magnetic Capturing of Rare Cells",
    inventors: "Elangovan et al.",
    status: "Granted",
    number: "GB2549624B",
    link: "https://patentimages.storage.googleapis.com/8e/23/28/58b2bc70cc570c/GB2549624B.pdf",
  },
  {
    title:
      "A Composition For Mucus Or Sputum Liquefaction And A Process Thereof",
    inventors: "Hasnain et al.",
    status: "Granted",
    number: "361905",
  },
];

const publications = [
  {
    year: "2025",
    journal: "bioRxiv",
    title:
      "MetaMiner: Streamlined GUI Tool for Retrieving, Normalizing and Exploring Metadata",
    authors: "Jaykumar Kiritkumar Patel, Ravikrishnan Elangovan",
    abstract: `Over the past decade, publicly available genomic data has expanded exponentially. However, the usability of these genomes heavily depends on their associated metadata. Metadata provides context about the data that from where, when and how the data was obtained. When not consistent, it limits the re-usage of the available public data and prevents data’s integration into broader genomic analyses. Here, we introduce MetaMiner, a GUI tool designed to retrieve, normalize, and interactively visualize metadata associated with prokaryotic genomes. MetaMiner streamlines the normalization of key metadata elements such as geographical locations, isolation sources sequencing technologies. To assess its usability, we used metadata of Acinetobacter baumannii genomes and compared it with NCBI’s data processing tools and manually curated datasets. MetaMiner demonstrated superior performance in data transformation and showed high classification accuracy, with only minor discrepancies arising from recent geopolitical changes or ambiguous submissions. This cleaned and standardized metadata is integrated into an interactive dashboard, which allows users to explore data holistically through visualizations and custom filtering options. The dashboard has interactive plots related to submission date trend, geographical origins, sequencing methods, genome quality scores (e.g., ANI > 95, BUSCO > 95), coverage, etc. Overall, MetaMiner minimizes manual curation efforts of genomic metadata and enhances the accessibility, and re-usability of publicly available genomes.`,
    link: "https://doi.org/10.1101/2025.08.20.666107",
  },
  {
    year: "2025",
    journal: "Clinica Chimica Acta",
    title:
      "Tailored pharmacotherapy monitoring in Parkinson's disease and Schizophrenia using a rapid and sensitive α-Synuclein assay",
    authors:
      "Neelam Upadhyay, Manjari Tripathi, Rakesh Kumar Chaddha, Rashmi Ramachandran, Arunmozhimaran Elavarasi, Gururao Hariprasad, Ravikrishnan Elangovan",
    abstract: ` A rapid and sensitive assay for α-Synuclein based on magnetic enrichment and enzymatic fluorescent
                      signal generation was developed. This assay has been benchmarked with conventional ELISA and
                      validated in 53 CSF and 36 serum samples and can be used to quantify alpha-synuclein in serum and
                      CSF samples, thereby setting a translational platform for diagnosis, prognosis, and monitoring
                      pharmacotherapy patients with Parkinson’s disease and Schizophrenia.`,

    link: "https://doi.org/10.1016/j.cca.2025.120349",
  },
  {
    year: "2024",
    journal: "Bioprocess and Biosystems Engineering",
    title:
      "Optimization of dilution rate and mixed carbon feed for continuous production of recombinant plant sucrose:sucrose 1-fructosyltransferase in Komagataella phaffii",
    authors: "Avijeet S Jaswal, Ravikrishnan Elangovan, Saroj Mishra",
    abstract:
`The trisaccharide 1-kestose, a major constituent of commercial fructooligosaccharide (FOS)
                      formulations, shows a superior prebiotic effect compared to higher-chain FOS. The plant
                      sucrose:sucrose 1-fructosyltransferases (1-SST) are extensively used for selective synthesis of
                      lower chain FOS. In this study, enhanced recombinant (r) 1-SST production was achieved in
                      Komagataella phaffii (formerly Pichia pastoris) containing three copies of a codon-optimized
                      Festuca arundinacea 1-SST gene. R1-SST production reached 47 U/mL at the shake-flask level after a
                      96-h methanol induction phase. A chemostat-based strain characterization methodology was adopted
                      to assess the influence of specific growth rate (µ) on cell-specific r1-SST productivity (Qp) and
                      cell-specific oxygen uptake rate (Qo) under two different feeding strategies across dilution rates
                      from 0.02 to 0.05 h<sup>−1</sup>. The methanol–sorbitol co-feeding strategy significantly reduced
                      Qo by
                      46 ± 2.4% compared to methanol-only feeding without compromising r1-SST productivity. Based on the
                      data, a dilution rate of 0.025 h<sup>−1</sup> was applied for continuous cultivation of
                      recombinant cells to
                      achieve a sustained r1-SST productivity of 5000 ± 64.4 U/L/h for 15 days.`,
    link: "https://doi.org/10.1007/s00449-024-03045-w",
  },

  {
    year: "2024",
    journal: "Carbohydrate Polymer Technologies and Applications",
    title:
      "Fructooligosaccharides: Production by recombinant fructosyltransferase from Festuca arundinacea in a continuous reactor and kinetic modeling profile",
    authors: "Avijeet S Jaswal, Ravikrishnan Elangovan, Saroj Mishra",
    abstract:
`In the quest for maximum conversion of sucrose into 1-kestose using fructosyltransferases in a
                      continuous reactor, consideration of the reversible reactions at competing concentrations of
                      sucrose and 1-kestose is crucial. In this study, a kinetic model based on a combined approach of
                      rapid equilibrium and steady-state kinetics was developed to predict the profile of FOS production
                      using recombinant sucrose: sucrose 1-fructosyltransferase from Festuca arundinacea produced in
                      Pichia pastoris. The purified enzyme selectively converted sucrose into 1-kestose with a final
                      yield of 0.66 g/g sucrose consumed. The reaction rate laws adequately described the kinetic
                      profile of the substrate and the products and accurately predicted the composition of the reaction
                      mixture. The model was fitted to experimental data obtained at three enzyme dosages and three
                      initial sucrose concentrations. The model could predict the effect of substrate concentration on
                      initial rate kinetics, half-saturation constant, and transferase to hydrolase ratio. For the known
                      values of initial sucrose and enzyme concentration, the optimum reaction time and the required
                      dilution rate were predicted for the development of a continuous process to produce
                      1-kestose-enriched short-chain FOS. A volumetric productivity of ∼110 g/L/h of 1-kestose with 40 %
                      carbohydrate composition in the permeate flux was demonstrated.`,    link: "https://doi.org/10.1016/j.carpta.2024.100511",
  },
  {
    year: "2023",
    journal: "Journal of the Neurological Sciences",
    title:
      "S-MARSA: A novel assay for quantifying biomarkers in Parkinson’s disease and schizophrenia pharmacotherapy monitoring",
    authors: "Neelam Upadhyay, Ravikrishnan Elangovan, Gururao Hariprasad",
    abstract:
`This paper discusses a novel approach using sensitive magnetic nanoparticles assisted rapid
                      sandwich assay
                      (s-MARSA) to detect Apolipoprotein E in CSF and α-synuclein in both CSF and serum. The immunoassay
                      works on the principle of magnetic nanoparticle functionalized antibody for target protein
                      enrichment and enzyme mediated signal amplification.`,    link: "https://doi.org/10.1016/j.jns.2023.122632",
  },
  {
    year: "2023",
    journal: "Sensors and Actuators B: Chemical",
    title:
      "Revolutionizing Gram-negative bacteria detection: FLIM and multicolor imaging based selective interaction study using colistin passivated carbon dots",
    authors:
      "Abhishek Pathak, Punnakkal Navaneeth, Monika Gupta, Aarathi Pradeep, Bipin G Nair, Punathil Vasu Suneesh, Ravikrishnan Elangovan, Lotta-Riina Sundberg, Varpu Marjomäki, TG Satheesh Babu",
    abstract:
` The rising prevalence of antibiotic-resistant Gram-negative bacteria presents a major challenge
                      for healthcare and requires the development of new and effective detection techniques. In this
                      study, we present a novel and simple method for the selective detection of Gram-negative bacteria
                      using multi-emissive colistin-passivated carbon dots (m-CCD) based on Fluorescence Lifetime (FLT)
                      response and bioimaging. The m-CCD was synthesized using a one-step microwave-assisted
                      hydrothermal process, and its interaction with Gram-negative bacteria was studied using
                      Fluorescence Lifetime Imaging Microscopy (FLIM) and automated Confocal Laser Scanning Microscopy
                      (CLSM). The investigations revealed a notable reduction in the FLT of m-CCD-treated Gram-negative
                      bacteria (average lifetime of m-CCD, (τ<sub>avg</sub>) <sub>m-CCD</sub> is 3.91 ns and m-CCD
                      treated Gram-negative
                      bacteria, (τ<sub>avg</sub>) <sub>m-CCD-bac</sub> is 1.57 ns), demonstrating the selective
                      interaction between them.
                      Furthermore, the CLSM data revealed high specificity of m-CCD for Gram-negative bacteria, even in
                      polymicrobial samples. Importantly, we also demonstrate that this method can quantify Escherichia
                      coli (E. coli) cells with two linear ranges such as 3.40 × 10<sup>5</sup> – 9.80 × 10<sup>5</sup>
                      CFU mL<sup>−1</sup> and 6.90 ×
                      10<sup>7</sup>–4.14 × 10<sup>8</sup> CFU mL<sup>−1</sup> in standard culture and real samples such
                      as tap water and human urine
                      with a limit of detection ∼ 3.68–4.89 × 10<sup>4</sup> CFU mL<sup>−1</sup>. This straightforward
                      method has great
                      potential for the rapid and selective detection of Gram-negative bacteria, paving the way for
                      early diagnosis and treatment of bacterial infections.`,    link: "https://doi.org/10.1016/j.snb.2023.134433",
  },
  {
    year: "2023",
    journal: "Aquaculture",
    title:
      "Whole genome characterization of methicillin-resistant Staphylococcus spp. isolates from aquaculture-cultivated shrimps",
    authors:
      "Jaykumar Kiritkumar Patel, Ada Zwetlana, Dipannita Ghosh, Vineeth Rajan, Gopalan Krishnan Sivaraman, Perumal Vivekanandan, Ravikrishnan Elangovan",
    abstract:
` Aquaculture is one of the fastest-growing agricultural sectors which serves as an invaluable
                      source of animal protein. The presence of pathogenic microbes and antimicrobial resistance is a
                      major concern in aquaculture. Aquaculture has been identified as a hotspot for resistant
                      pathogens, but very less details are available on the origin of these pathogens. Here, to better
                      understand the pathogenic incidence and their resistome and virulome, we have sequenced and
                      analysed the genomes of Staphylococcus spp. isolates (n = 12) from shrimps obtained from
                      aquaculture farms in Kerala, India. These isolates were typed as S. aureus (n = 4), S.
                      haemolyticus (n = 3), S. epidermidis (n = 3), S. saprophyticus (n = 1), and S. warneri (n = 1).
                      Comparative genomic analysis of these isolates was done against reference and published Indian
                      Staphylococcus spp. isolates to identify the strain origin and genetic relatedness. Most of the
                      isolates had a very close identity with human isolates, indicating the human origin of these
                      pathogens. Resistome analysis revealed, S. aureus harbouring anti-microbial resistance genes
                      (ARGs) against methicillin, Norfloxacin, Gentamicin, etc. and S. haemolyticus harbouring ARG
                      against methicillin, erythromycin, etc. S. aureus isolates presented quite an extensive virulome
                      and their clustering with human-pathogens displays their potential for pathogenicity. We here,
                      thus, call attention to monitoring the proper implementation of biosecurity measures in
                      aquaculture farms to avoid entry and enrichment of such isolates.`,    link: "https://doi.org/10.1016/j.aquaculture.2023.739704",
  },
  {
    year: "2023",
    journal: "Journal of Biotechnology",
    title:
      "Synthesis and molecular characterization of levan produced by immobilized Microbacterium paraoxydans",
    authors: "Avijeet Singh Jaswal, Ravikrishnan Elangovan, Saroj Mishra",
    abstract: `
      In this study, we report high molecular weight (HMW) levan production by whole cells of Microbacterium paraoxydans, previously reported to be a good producer of fructooligosaccharides.
      Structural analysis of the extracellularly produced fructan indicated the glycosidic bonds between the adjacent fructose to be of β-(2,6) linkage with over 90% of the fructan to have molecular weight around 2 × 10<sup>8</sup> Da and 10% with a molecular weight of ∼20 kDa.
      Immobilization of the cells in Ca-alginate led to the production of 44.6 g/L levan with a yield of 0.29 g/g sucrose consumed. Factors affecting the conversion rate were identified by One-Factor-At-a-Time (OFAT) analysis and the combination of these (initial sucrose concentration of 400 g/L, 100 mM buffer pH 7, the temperature of 37°C and 20 mM CaCl<sub>2</sub>) led to the production of ∼129 g/L of levan with a yield of ∼0.41 g/g sucrose consumed and volumetric productivity of 1.8 g/L/h.
    `,
    link: "https://doi.org/10.1016/j.jbiotec.2023.07.003",
  },
  {
    year: "2023",
    journal: "Analytical Biochemistry",
    title:
      "Development of sensitive magnetic nanoparticle assisted rapid sandwich assay (s-MARSA) to monitor Parkinson's disease and Schizophrenia pharmacotherapy",
    authors:
      "Neelam Upadhyay, Manjari Tripathi, Rakesh Kumar Chaddha, Rashmi Ramachandran, Arunmozhimaran Elavarasi, Gururao Hariprasad, Ravikrishnan Elangovan",
    abstract: `
      Parkinson's disease and Schizophrenia fall under low dopamine neurodegenerative and high dopamine psychiatric disorders respectively. Pharmacological interventions to correct mid-brain dopamine concentrations sometimes overshoot the physiological dopamine levels leading to psychosis in Parkinson's disease patients and, extra-pyramidal symptoms in schizophrenia patients.
      Currently no validated method is available to monitor side effects in such patients. Apolipoprotein E is one of the CSF biomarkers identified in the recent past that shows an inverse relation to mid-brain dopamine concentration.
      In this study, we have developed s-MARSA for the detection of Apolipoprotein E from ultra-small volume (2 μL) of CSF. s-MARSA exhibits a broad detection range (5 fg mL−1 to 4 μg mL−1) with a better detection limit and could be performed within an hour utilizing only a small volume of CSF sample.
      The values measured by s-MARSA strongly correlate with those measured by ELISA. Our method has advantages over ELISA in having a lower detection limit, a broader linear detection range, shorter analysis time, and requiring a low volume of CSF samples. The values measured by s-MARSA strongly correlates
                      with the values measured by ELISA. Our method has advantages over ELISA in having a lower
                      detection limit, a broader linear detection range, shorter analysis time, and requiring a low
                      volume of CSF samples. The developed s-MARSA method holds promise for the detection of
                      Apolipoprotein E with clinical utility for monitoring pharmacotherapy of Parkinson's and
                      Schizophrenia patients.
    `,
    link: "https://doi.org/10.1016/j.ab.2023.115082",
  },
  {
    year: "2023",
    journal: "ACS Agricultural Science & Technology",
    title:
      "An Indian Perspective on the Infection and Diagnostic Landscape of Shrimp Aquaculture",
    authors:
      "Ada Zwetlana, Pooja Tanwer, Delina Evans, Vineeth Rajan, Alison Prendiville, Till Bachmann, Gopalan Krishnan Sivaraman, Ravikrishnan Elangovan",
    abstract: `
      The shrimp aquaculture industry has seen substantial growth over the past two decades, which is
                      driven by the increasing global demand for food. Farmed shrimp products are a highly valued
                      commodity, with Indian market revenue from this industry alone being more than 10 billion USD.
                      With this growth, the importance of addressing diseases caused by infectious agents such as
                      bacteria, viruses, fungi, and protozoa has become increasingly important. Additionally, the
                      mismanagement of antibiotics and the rise of antimicrobial resistance pose significant challenges
                      in the industry. Efficient diagnostic solutions are needed to address these challenges and protect
                      the sustainability of industry and consumer health. While traditional methods are used for
                      detecting culturable pathogens, molecular diagnostics are still in their early stages of
                      development. The high cost of molecular testing and the limited availability of laboratories are
                      some of the challenges faced by aquaculture farmers. The development of rapid, sensitive, and
                      deployable diagnostics and research tools at the farm and hatchery levels is essential for a
                      better understanding and management of diseases and antimicrobial resistance. The importance of
                      diagnostics in shrimp aquaculture cannot be overstated, as it is essential for the sustainability
                      of the industry and protection of consumer health. In addition to continued research, industry
                      must also focus on the commercialization of these technologies, as commercialized diagnostic
                      solutions can offer a standardized and trustworthy method of disease management. This, in turn,
                      can result in better disease control and a more sustainable shrimp aquaculture industry.`,
    link: "https://doi.org/10.1021/acsagscitech.3c00040",
  },
  {
    year: "2022",
    journal: "Particle & Particle Systems Characterization",
    title:
      "SNC-TIRS: Label-Free Single Nanoparticle Characterization System Based on Total Internal Reflection Scattering Signal",
    authors:
      "Arti Tyagi, Shefali Singh, Vikas Pandey, Sachin Kumar, Prabhat Singh Mallik, Ravikrishnan Elangovan",
    abstract: `
      Nanoparticles are used in various biomedical applications like in vitro diagnostics, imaging, drug
                      delivery, and other therapeutic uses. The performance of such applications requires accurate
                      knowledge of size distribution that needs precise characterization techniques. In this study, a
                      single-nanoparticle characterization system based on the total internal reflected scattering
                      signal (SNC-TIRS) is demonstrated for the size estimation of synthetic nanoparticles and exosomes.
                      A compact waveguide-based evanescent field illumination is used to convert a digital microscope
                      into a nanoparticle characterization system based on scattering signals from diffusing
                      nanoparticles in Brownian motion. By analyzing single-particle trajectories, the system estimates
                      the hydrodynamic size, average number of particles observed per unit volume, and the distribution
                      of sample heterogeneity. SNC-TIRS is benchmarked with inorganic nanoparticles and biomaterials in
                      size range of 80–250 nm. Its utility to characterize the size of exosomes isolated from plasma
                      using magnetic nanoparticles (MNPs) is shown. The hydrodynamic size of bare MNPs (123.83 ± 29.19
                      nm), antibody-bound-MNPs (161.33 ± 29.47 nm), and antibody-exosome-bound-MNP conjugates (224.82 ±
                      25.89) are estimated and the results obtained agree with standard methods such as dynamic light
                      scattering and nanoparticle tracking analysis. SNC-TIRS can enable the label-free characterization
                      of nanomaterials and clinically relevant biomarkers.`,
    link: "https://doi.org/10.1002/ppsc.202200130",
  },
  {
    year: "2022",
    journal: "BMC Microbiology",
    title:
      "Prevalence of S. aureus and/or MRSA from seafood products from Indian seafood products",
    authors:
      "Gopalan Krishnan Sivaraman, Sobin Sonu Gupta, S Visnuvinayagam, T Muthulakshmi, Ravikrishnan Elangovan, Vivekanandan Perumal, Ganesh Balasubramanium, Tushar Lodha, Amit Yadav",
    abstract: `
      Compared to the clinical sector, the prevalence of methicillin-resistant Staphylococcus aureus
                      (MRSA) in the food sector is relatively low. However, their presence in seafood is a significant
                      public health concern. In India, fish and fishery products are maximally manually handled compared
                      to other food products. In this study, 498 fish samples were collected under various conditions
                      (fresh, chilled or dressed) and representatives from their surroundings. These samples were
                      screened for the prevalence of Staphylococcus aureus, determining its antimicrobial resistance,
                      MRSA and genetic profile. It is observed that 15.0% and 3.0% of the total samples were screened
                      positive for S. aureus and MRSA, respectively. The S. aureus strain MRSARF-10 showed higher
                      resistance to linezolid, co-trimoxazole, cefoxitin, ofloxacin, gentamicin, rifampicin,
                      ampicillin/sulbactam and Piperacillin–tazobactam. This MRSA, spa type t021 and SCCmec type V
                      strain isolated from dried ribbon fish (Family Trachipteridae) carried virulence factors for
                      exoenzymes such as aureolysin, serine, toxin genes and a novel MLST ST 243, as revealed from its
                      draft-genome sequence. This highly pathogenic, multidrug-resistant and virulent S. aureus novel
                      strain is circulating in the environment with chances of spreading among the seafood workers and
                      the environment. It is further suggested that Good Hygienic Practices recommended by World Health
                      Organization need to be followed during the different stages of seafood processing to provide
                      pathogen-free fish and fishery products to the consumers.`,
    link: "https://doi.org/10.1186/s12866-022-02640-9",
  },
  {
    year: "2022",
    journal: "Methods and Applications in Fluorescence",
    title:
      "i-scope: a compact automated fluorescence microscope for cell counting applications in low resource settings",
    authors:
      "Arti Tyagi, Neha Khaware, Bramha Tripathi, Tushar Jeet, Prabhu Balasubramanian, Ravikrishnan Elangovan",
    abstract: `
    Fluorescence microscopy has widespread applications across biological sciences and is routinely used for cell counting, which provides a preliminary diagnostic test for many infectious diseases.
    Conventional fluorescence microscopes are bulky, expensive, time-intensive and laborious, requiring trained operators to acquire and analyze data.
    We report a compact automated digital fluorescence microscopy system, i-scope, for cell counting applications.
    The i-scope employs total internal reflection fluorescence (TIRF) mode of sample illumination along with brightfield mode, offering magnification of 30X, optical resolution of ∼0.2 μm/pixel, and sample scanning over 20 mm × 20 mm.
    A custom-written program enables automated image acquisition and analysis.
    It has a compact form-factor and is developed into a standalone system offering a portable and economic point-of-care diagnostic solution in low-resource settings.
    Performance analysis for milk somatic cell enumeration benchmarked it against a conventional fluorescence microscope.
  `,
    link: "https://doi.org/10.1088/2050-6120/ac8f84",
  },
  {
    year: "2022",
    journal: "Journal of Immunological Methods",
    title:
      "Rapid immunomagnetic co-capture assay for quantification of lung cancer associated exosomes",
    authors:
      "Shefali Singh, Abhishek Pathak, Sachin Kumar, Prabhat Singh Malik, Ravikrishnan Elangovan",
    abstract: `
    Exosomes derived from biological fluids have the potential to serve as a biomarker for the early
                      detection of various cancers. However, the lack of reliable enrichment and detection methods posed
                      a challenge for its clinical utility. In this work, we designed a rapid co-capture-based approach
                      for targeted enrichment and detection of lung cancer-derived exosomes from human plasma. This
                      method relies on the formation of a sandwich complex around the exosomes that involves magnetic
                      nanoparticles coupled to CD151 to assist in the immunomagnetic selection of lung-derived exosomes
                      and a secondary detection antibody (CD81) coupled to horseradish peroxidase for signal
                      amplification. The performance of the co-capture method to detect exosomes has been optimized with
                      known exosome concentrations in human plasma and exhibited good linearity
                      (10<sup>8</sup>–10<sup>5</sup> exosomes mL<sup>−1</sup>)
                      with a detection limit of 60.4 exosomes μL<sup>−1</sup>. This study further investigated the
                      potential of the
                      developed assay to differentiate healthy and lung cancer patients using 18 clinical samples by
                      quantifying the CD151+/ CD81+ lung-derived exosomes. In conclusion, this study demonstrated a
                      rapid co-capture-based approach that offers simultaneous isolation and detection of exosomes
                      compatible with low sample volume for detecting lung cancer patients.
                    `,
    link: "https://doi.org/10.1016/j.jim.2022.113324",
  },
  {
    year: "2022",
    journal: "Environmental Microbiology Reports",
    title:
      "Genotypes and phenotypes of methicillin-resistant staphylococci isolated from shrimp aquaculture farms",
    authors:
      "Vineeth Rajan, Gopalan Krishnan Sivaraman, Ardhra Vijayan, Ravikrishnan Elangovan, Alison Prendiville, Till T Bachmann",
    abstract: `
    The population of methicillin-resistant (MR) staphylococci in aquatic environments is rarely investigated.
    We characterized MR staphylococci recovered from shrimp aquaculture farms (n = 37) in Kerala, India.
    A total of 261 samples yielded 47 MR isolates (16 S. aureus, 13 S. haemolyticus, 11 S. epidermidis, 3 S. saprophyticus, and 2 each of S. intermedius and S. kloosii).
    Multi-drug resistance was evident in 72.3% of isolates, primarily to erythromycin (78.7%), norfloxacin and trimethoprim-sulfamethoxazole (53.2%), and gentamicin (34%).
    Genes mecA (100%), ermC (38.3%), aacA-aphD (21.3%), tetK (14.9%), and tetM (21.3%) were common.
    About 60% carried SCCmec type V; others had untypeable elements.
    ST772-t345-V was predominant among S. aureus isolates.
    These findings confirm shrimp aquaculture settings as reservoirs of methicillin-resistant staphylococci.
  `,
    link: "https://doi.org/10.1111/1758-2229.12995",
  },
  {
    year: "2022",
    journal: "Research Square",
    title:
      "RNA profile of immuno-magnetically enriched exosomes isolated from Non-Small Cell Lung Cancer",
    authors:
      "Shefali Singh, Deevanshu Goyal, R Karthikeyan, Sachin Kumar, Prabhat Singh Malik, Ravikrishnan Elangovan",
    abstract: `
    The method discussed in the paper provided adequate RNA quality for high throughput sequencing.
                      The total
                      transcriptome analysis of lung cancer cell-derived exosomes revealed that the majority of DEGs
                      were involved in cancer-related pathways suggesting that this method could be further utilized to
                      identify disease-specific exosome biomarkers for liquid biopsy-based diagnostic applications.
                    `,
    link: "https://doi.org/10.21203/rs.3.rs-1639211/v1",
  },
  {
    year: "2022",
    journal: "Optics and Biophotonics in Low-Resource Settings VIII",
    title: "Automated miniscope for fluorescent cell counting applications",
    authors:
      "Arti Tyagi, Neha Khaware, Bramha Tripathi, Tushar Jeet, Prabhu Balasubramanian, Ravikrishnan Elangovan",
    abstract: `
    We present an automated miniscope designed for fluorescent cell counting in low-resource settings.
    The system integrates compact optics and digital automation to provide cost-effective and portable fluorescence imaging suitable for rapid cell quantification.
  `,
    link: "#",
  },
  {
    year: "2022",
    journal: "Indian J. Anim. Health",
    title:
      "Impact of antimicrobial use and antibiotic resistant pathogens in aquatic products — An Indian perspective",
    authors:
      "GK Sivaraman, A Vijayan, V Rajan, R Elangovan, A Prendivillie, T Bachmann",
    abstract: `
    Among the animal food production sector, aquaculture represents a large share of the global antimicrobial consumption as the industry shows an unprecedented growth by means of intensification.
    The higher production pressure inevitably results in losses due to overstress and diseases.
    Thus, to limit morbidity and mortality, the practice of indiscriminate use of antibiotics within aquaculture systems has become more common.
    This contributes to the emergence and transmission of drug resistance in both pathogenic and non-pathogenic microorganisms, posing severe health risks to human consumers.
    Moreover, transboundary diffusion of drug-resistant pathogens occurs at greater pace, seriously impacting seafood trade as well.
    Key action plans are therefore required to control antimicrobial resistance (AMR) through proper surveillance of the entire food chain.
    This review highlights the growing contribution of the aquaculture industry to the global AMR burden and discusses essential preventive measures.
  `,
    link: "https://ijah.in/upload/snippet/41_0.pdf",
  },
  {
    year: "2022",
    journal: "CIFT",
    title:
      "Extended-Spectrum Beta-Lactamase (ESBL) genotypes among Escherichia coli and Klebsiella pneumoniae isolates recovered from shrimp aquaculture farms",
    authors:
      "Sivaraman GK, Vineeth Rajan, Ardhra Vijayan, Ravikrishnan Elangovan, Alison Prendivillie, Till Bachmann",
    abstract: `
   `,
    link: "https://drs.cift.res.in/items/532673a6-8c6b-4c8a-811b-f6a9dae09617",
  },
  {
    year: "2021",
    journal: "JAC-Antimicrobial Resistance",
    title:
      "Antimicrobial resistance in patients with suspected urinary tract infections in primary care in Assam, India",
    authors:
      "Deepjyoti Paul, Nimmy Anto, Mohit Bhardwaj, Alison Prendiville, Ravikrishnan Elangovan, Till T Bachmann, Debadatta Dhar Chanda, Amitabha Bhattacharjee",
    abstract: `
    This study illustrates the high rate of multidrug resistance in E. coli causing urinary tract infections in primary care in rural Assam.
    UTIs caused by ESBL- or MBL-producing bacteria are very difficult to treat and can often lead to treatment failure.
    Future research should focus on rapid diagnostics to enable targeted treatment options and reduce treatment failures likely to occur with commonly prescribed antibiotics.
    Such efforts will help combat antimicrobial resistance and reduce the overall burden of UTIs.
  `,
    link: "https://doi.org/10.1093/jacamr/dlab164",
  },
  {
    year: "2021",
    journal: "Journal of Optics",
    title: "Computational imaging with an extended field of view",
    authors: "Ritika Malik, Ravikrishnan Elangovan, Kedar Khare",
    abstract: `
     The recorded field of view of any digital imaging system is limited by the physical size of the
                      sensor array. While it is a common knowledge that the image field exists beyond the boundaries of
                      the sensor array, there is generally no way to measure it unless the imaging system (or the
                      object) is translated laterally. We propose a single-shot computational imaging system with a
                      multiple-point impulse response that is able to effectively increase the physical size of the
                      sensor array. The image recorded on the array sensor is not visually meaningful but can be used to
                      recover the image field beyond the native sensor boundary via a sparsity based iterative
                      algorithm, as we demonstrate in this work. The system concept can be considered analogous to
                      structured illumination imaging; however, the structuring is performed here in the Fourier space
                      in order to recover an extended image field. The effective increase in the sensor size depends on
                      the extent of the impulses in the engineered multiple point impulse response. The achievable
                      sensor size extension is therefore limited by the resolution of the phase mask that is introduced
                      in the Fourier plane of the imaging system. We present a simulation study where the individual
                      impulses in the designed impulse response extend over the original array sensor size, thereby
                      doubling the effective sensor dimensions (a four times increase in the number of pixels) without
                      affecting the image resolution. Both binary and gray-scale objects have been considered in our
                      study in order to illustrate that the quality of the extended field of view image depends on the
                      sparsity of the object under consideration. The concept of extended field of view computational
                      imaging as presented here may find a number of practical applications.
                    `,
    link: "https://doi.org/10.1088/2040-8986/ac0ff6",
  },
  {
    year: "2021",
    journal: "PeerJ",
    title:
      "Whole genome sequence analysis of multidrug resistant community-associated methicillin resistant Staphylococcus aureus from food fish: detection of clonal lineage ST 28 and its antimicrobial resistance and virulence genes",
    authors:
      "Gopalan Krishnan Sivaraman, Visnuvinayagam Sivam, Balasubramanian Ganesh, Ravikrishnan Elangovan, Ardhra Vijayan, Mukteswar Prasad Mothadaka",
    abstract: `
     Methicillin-resistant staphylococcus aureus (MRSA) sequence type 28 (ST 28) and spa type t021 is a
                      CC30, prototype of ST-30, Community Associated-MRSA (CA-MRSA) (lukS-lukF +). It is a multi-drug
                      resistant strain harbouring staphylococcal endotoxins, haemolysins, ureolysin, serine protease,
                      and antimicrobial resistance genes. In this study, we report the draft genome sequence of this
                      MRSA isolated from the most commonly used food fish, ribbon fish (Trichiurus lepturus). The total
                      number of assembled paired-end high-quality reads was 7,731,542 with a total length of 2.8Mb of
                      2797 predicted genes. The unique ST28/t021 CA-MRSA in fish is the first report from India, and
                      in addition to antibiotic resistance is known to co-harbour virulence genes, haemolysins,
                      aureolysins and endotoxins. Comprehensive comparative genomic analysis of CA-MRSA strain 7 can
                      help
                      further understand their diversity, genetic structure, diversity and a high degree of virulence to
                      aid in fisheries management.
    `,
    link: "https://doi.org/10.7717/peerj.11224",
  },
  {
    year: "2021",
    journal: "Sensors",
    title:
      "Label-Free Electrochemical Sensor for Rapid Bacterial Pathogen Detection Using Vancomycin-Modified Highly Branched Polymers",
    authors:
      "Holger Schulze, Harry Wilson, Ines Cara, Steven Carter, Edward N Dyson, Ravikrishnan Elangovan, Stephen Rimmer, Till T Bachmann",
    abstract: `
       Rapid point of care tests for bacterial infection diagnosis are of great importance to reduce the
                      misuse of antibiotics and burden of antimicrobial resistance. Here, we have successfully combined
                      a new class of non-biological binder molecules with electrochemical impedance spectroscopy
                      (EIS)-based sensor detection for direct, label-free detection of Gram-positive bacteria making use
                      of the specific coil-to-globule conformation change of the vancomycin-modified highly branched
                      polymers immobilized on the surface of gold screen-printed electrodes upon binding to
                      Gram-positive bacteria. Staphylococcus carnosus was detected after just 20 min incubation of the
                      sample solution with the polymer-functionalized electrodes. The polymer conformation change was
                      quantified with two simple 1 min EIS tests before and after incubation with the sample. Tests
                      revealed a concentration dependent signal change within an OD<sub>600</sub> range of
                      Staphylococcus carnosus
                      from 0.002 to 0.1 and a clear discrimination between Gram-positive Staphylococcus carnosus and
                      Gram-negative Escherichia coli bacteria. This exhibits a clear advancement in terms of simplified
                      test complexity compared to existing bacteria detection tests. In addition, the
                      polymer-functionalized electrodes showed good storage and operational stability.
                    `,
    link: "https://doi.org/10.3390/s21051872",
  },
  {
    year: "2021",
    journal: "Frontiers in Microbiology",
    title:
      "Antibiotic Resistance Profiles and Molecular Characteristics of Extended-Spectrum Beta-Lactamase (ESBL)-Producing Escherichia coli and Klebsiella pneumoniae Isolated From Shrimp Aquaculture Farms in Kerala, India",
    authors:
      "Vineeth Rajan, Sivaraman Gopalan Krishnan, Ardhra Vijayan, Ravikrishnan Elangovan, Alison Prendiville, T Bachmann Till",
    abstract: `
      This study was undertaken to evaluate the prevalence of extended-spectrum beta-lactamase
                      (ESBL)-producing Escherichia coli and Klebsiella pneumoniae in selected shrimp aquaculture farms
                      (n = 37) in Kerala, South India and to characterize the isolates using molecular tools. Overall, a
                      low prevalence of ESBL-producers was found in the farms, most likely due to the reduced antibiotic
                      usage in the shrimp farming sector. Out of the 261 samples (77 shrimp and 92 each of water and
                      sediment), 14 (5.4%) tested positive for ESBL-E. coli or ESBL-K. pneumoniae. A total of 32 ESBL-E.
                      coli and 15 ESBL- K. pneumoniae were recovered from these samples. All ESBL isolates were
                      cefotaxime-resistant with minimal inhibitory concentration (MIC) ≥32 μg/ml. Of all isolates, 9
                      (28.1%) E. coli and 13 (86.7%) K. pneumoniae showed simultaneous resistance to tetracycline,
                      ciprofloxacin, and trimethoprim-sulfamethoxazole. PCR analysis identified CTX-M group 1
                      (bla<sub>CTX–M–15</sub>) as the predominant ESBL genotype in both E. coli (23, 71.9%) and K.
                      pneumoniae (15,
                      100%). Other beta-lactamase genes detected were as follows: bla<sub>TEM</sub> and
                      bla<sub>SHV</sub> (11 K. pneumoniae),
                      bla<sub>CTX–M</sub> group 9 (9 E. coli), and bla<sub>CMY–2</sub> (2 E. coli). Further screening
                      for AMR genes identified
                      tetA and tetB (13, 40.6%), sul1 (11, 34.4%), sul2 (9, 28.1%), catA and cmlA (11, 34.4%), qepA and
                      aac(6′)-Ib-cr (9, 28.1%) and strAB and aadA1 (2, 6.3%) in E. coli, and qnrB (13, 86.7%), qnrS (3,
                      20%), oqxB (13, 86.7%), tetA (13, 86.7%), and sul2 (13, 86.7%) in K. pneumoniae isolates.
                      Phylogenetic groups identified among E. coli isolates included B1 (4, 12.5%), B2 (6, 18.8%), C
                      (10, 31.3%), D (3, 9.4%), and E (9, 28.1%). PCR-based replicon typing (PBRT) showed the
                      predominance of IncFIA and IncFIB plasmids in E. coli; however, in K. pneumoniae, the major
                      replicon type detected was IncHI1. Invariably, all isolates of K. pneumoniae harbored
                      virulence-associated genes viz., iutA, entB, and mrkD. Epidemiological typing by pulsed-field gel
                      electrophoresis (PFGE) revealed that E. coli isolates recovered from different farms were
                      genetically unrelated, whereas isolates of K. pneumoniae showed considerable genetic relatedness.
                      In conclusion, our findings provide evidence that shrimp aquaculture environments can act as
                      reservoirs of multi-drug resistant E. coli and K. pneumoniae.
                     `,
    link: "https://doi.org/10.3389/fmicb.2021.622891",
  },
  {
    year: "2020",
    journal: "bioRxiv",
    title:
      "The Response of Bacterial Flagellar Motor to Stepwise Increase in NaCl Concentration",
    authors: "V Soman, S Kumari, S Nath, R Elangovan",
    abstract: `
     Many species of bacteria use flagella to navigate in its environment. The flagellum is a 7-10 μm
                      long helical filament with a rotary motor at its base embedded in the cell membrane and almost a
                      dozen stator complexes. Proton motive force across the cell membrane powers the flagellar motors
                      of E.coli and Salmonella. The motor stochastically switches between clockwise and
                      counter-clockwise direction. A chemotaxis system causes the motor to change its direction, but the
                      process is more complex as the switch is sensitive to load and proton motive force as well. NaCl
                      is significant with regard to the flagellar motor as it affects the stator dynamics, proton motive
                      force, and osmotaxis at higher concentration. Chemotaxis helps the bacteria for its growth and
                      survival. E.coli’s natural habitat has high osmolarity and the organism uses use various
                      mechanisms for osmoregulation. However, the role of flagellar motor to adapt to the changes in
                      osmolarity, or osmotaxis, is not well studied. In this work, we dissipated the membrane potential
                      of bacteria in pH 7 using step-wise increase in concentration of NaCl in motility buffer and
                      studied the output of E.coli’s flagellar motor using tethered bead assay and swimming Salmonella
                      enteritidis cells. We observed decrease in motor speed and switching rates with stepwise increase
                      in NaCl concentration in the motility buffer. The mean speed of the motors decreased with NaCl
                      concentration. The population of swimming cells tumbled more with increase in concentration of
                      NaCl. At the single motor level, the motors biased to CCW rotation with decrease in membrane
                      potential. In this study, we present our observations of the flagellar motor in high NaCl
                      concentration, and explore how NaCl can be used to study various aspects of the bacterial
                      flagellar motor.`,
    link: "https://doi.org/10.1101/2020.08.19.257477",
  },
  {
    year: "2020",
    journal: "medRxiv",
    title:
      "Probing the dissonance among the diagnostic outputs of multiple approaches used for detection of Methicillin-resistant Staphylococcus aureus (MRSA)",
    authors:
      "Ujjwal Ranjan Dahiya, Arnab Sikidar, Priyanka Sharma, Chitra Rawat, Benu Dhawan, Arti Kapil, Ravikrishnan Elangovan, Dinesh Kalyanasundaram",
    abstract: `
      Methicillin resistant staphylococcus aureus (MRSA) is an extremely infectious hospital acquired
                      bacterial pathogen often found in post-surgical patients globally. Early detection of such
                      pathogens is a critical requirement to eliminate or reduce the incidence of anti-microbial
                      resistance as well as for effective management of the disease. Despite the development of multiple
                      biochemical, microbiological and nucleic acid amplifications techniques (NAATs), conventional
                      culture methods are widely used clinically owing to high variability between the methods,
                      technical skills and infrastructural needs. Further, multiple reports suggest significant
                      variation among diagnostic output for MRSA detection. This work attempts to probe the discordance
                      among the diagnostic output of three commonly used methods, while trying to understand the
                      underlying cause of variability. MRSA detection on 217 clinical pus isolates was carried out using
                      three different methods namely, conventional culture method, qPCR-based amplification and a modern
                      LAMP based detection approach. Also, to confirm the presence of MRSA and distinguish from
                      coagulase-negative staphylococci (CoNS), as well as to investigate the observed differences
                      between qPCR and LAMP outputs, melt curve analysis was performed on discordant samples. LAMP based
                      MRSA detection was found to be the optimum method. In summary, this study evaluates the diagnostic
                      efficiency of the different detection methods, while probing for possible explanations for the
                      observed differences.`,
    link: "https://doi.org/10.1101/2020.07.20.20158519",
  },
  {
    year: "2020",
    journal: "bioRxiv",
    title:
      "Effect of cell size and tethering geometry on rotation rate, torque, and rotational bias of E.coli cells",
    authors:
      "Vidhu Soman, Kanishk Singh Malik, Sunil Nath, Ravikrishnan Elangovan",
    abstract: `
       The bacterial flagellum has a rotary motor embedded in its membrane surrounded by stator-units.
                      Torque is generated by electro-steric interactions between rotor and stator-units. Chemotactic
                      signals entail the motor to switch its direction of rotation. However, other factors such as
                      protonmotive force and torque are involved in switching. In this work, we used peritrichously
                      flagellated E.coli that stochastically tethers on surfaces in random geometries and studied how
                      the cell size and position of the rotational axis affect the output of the motor. We developed a
                      Cell Tethering Analysis Program (CTAP) to measure the length of the cells, the axis of rotation,
                      rotational frequency of tethered cells. A D/L ratio (diameter traced by the cell body to the
                      length of the cell body) was used to quantify the location of the rotational axis wherein, a D/L
                      ratio of 1 and 1.9 means the axis of rotation is at the center of the cell body and near the tip
                      of the cell body respectively. We performed experiments in controlled conditions and quantified
                      the effect of cell size and tethering geometry on the output of the flagellar motor. The estimated
                      torque of the tethered cells was 951 pN.nm and 1390 pN.nm for a D/L ratio of ∼1.0 and ∼1.9
                      respectively. As the torque increased, the motors rotated exclusively in CCW direction. We
                      conclude that quantifying the cell size and tethering geometry is significant to characterize the
                      output of the flagellar motors in a tethered cell assay.
                    `,
    link: "https://doi.org/10.1101/2020.05.11.088310",
  },
  {
    year: "2020",
    journal: "Antimicrobial Agents and Chemotherapy",
    title:
      "Antibiotic Resistance and Epigenetics: More to It than Meets the Eye",
    authors:
      "Dipannita Ghosh, Balaji Veeraraghavan, Ravikrishnan Elangovan, Perumal Vivekanandan",
    link: "https://doi.org/10.1128/aac.02225-19",
    abstract: `The discovery of antibiotics in the last century is considered one of the most important
    achievements in the history of medicine. Antibiotic usage has significantly reduced morbidity and
    mortality associated with bacterial infections. However, inappropriate use of antibiotics has led
    to emergence of antibiotic resistance at an alarming rate. Antibiotic resistance is regarded as a
    major health care challenge of this century. Despite extensive research, well-documented
    biochemical mechanisms and genetic changes fail to fully explain mechanisms underlying antibiotic
    resistance. Several recent reports suggest a key role for epigenetics in the development of
    antibiotic resistance in bacteria. The intrinsic heterogeneity as well as transient nature of
    epigenetic inheritance provides a plausible backdrop for high-paced emergence of drug resistance
    in bacteria. The methylation of adenines and cytosines can influence mutation rates in bacterial
    genomes, thus modulating antibiotic susceptibility. In this review, we discuss a plethora of
    recently discovered epigenetic mechanisms and their emerging roles in antibiotic resistance. We
    also highlight specific epigenetic mechanisms that merit further investigation for their role in
    antibiotic resistance.`,
  },
  {
    year: "2019",
    journal:
      "Mycobacterium Tuberculosis: Molecular Infection Biology, Pathogenesis, Diagnostics and New Interventions",
    title:
      "Breaking the Transmission of TB: A Roadmap to Bridge the Gaps in Controlling TB in Endemic Settings",
    authors:
      "Pooja Singh, Jasmine Samal, Sheeba Zarin, Ravikrishnan Elangovan, Seyed E Hasnain, Nasreen Z Ehtesham",
    link: "https://doi.org/10.1007/978-981-32-9413-4_24",
    abstract: `Tuberculosis (TB), caused by Mycobacterium tuberculosis (M.tb), remains an enormous health burden
                      with nearly 2 billion people worldwide being affected by it, though only 10% progress to active
                      disease. Currently around 58% of people infected with M.tb are being diagnosed and treated. The
                      lack of a standard research setting and limited resource in terms of early diagnosis of TB lead to
                      high incidence of transmission of TB infection in high-TB-burden countries. Therefore, early
                      diagnosis of TB and an effective vaccination can primarily break the cycle of transmission of TB.
                      Recommended diagnostic tests, currently available, have several limitations, making them
                      unsuitable for resource-limited settings and remote areas. The healthcare settings are the highest
                      risk zones for transmission of drug-resistant M.tb strains. Multidrug-resistant (MDR) TB is
                      resilient to diagnosis and pose major complications to patient’s health during treatment. In order
                      to limit the spread of MDR TB, we need to implement better diagnostic tools and health measures
                      which may eventually interrupt transmission of M.tb from TB patients to uninfected individuals.
                      Complete and correct execution of regime of anti-TB therapies at both the individual and community
                      level could help in minimizing the transmission of TB. This chapter gives an insight on strategies
                      that aid in interruption of transmission of TB, especially in high-TB-burden areas across the
                      globe.
                      `,
  },
  {
    year: "2019",
    journal: "Biomedical Microdevices",
    title:
      "Simultaneous and high sensitive detection of Salmonella typhi and Salmonella paratyphi A in human clinical blood samples using an affordable and portable device",
    authors:
      "Avinash Kaur, Ankur Ruhela, Priyanka Sharma, Harshit Khariwal, Sagar Seth, Adarsh Kumar, Arti Kapil, Ravikrishnan Elangovan, Dinesh Kalyanasundaram",
    link: "https://doi.org/10.1007/s10544-019-0441-6",
    abstract: `Enteric fever is one of the leading causes of infection and subsequent fatality (greater than 1.8
                      million) (WHO 2018), especially in the developing countries due to contaminated water and food
                      inter twinned with unhygienic practices. Clinical gold standard technique of culture-based method
                      followed by biochemical tests demand 72+ hours for diagnosis while newly developed techniques
                      (like PCR, RT-PCR, DNA microarray etc.) suffer from high limit of detection or involve high-cost
                      infrastructure or both. In this work, a quick and highly specific method, SMOL was established for
                      simultaneous detection of Salmonella paratyphi A and Salmonella typhi in clinical blood samples.
                      SMOL consists of (i) pre-concentration of S. typhi and S. paratyphi A cells using magnetic
                      nanoparticles followed by (ii) cell lysis and DNA extraction (iii) amplification of select nucleic
                      acids by LAMP technique and (iv) detection of amplified nucleic acids using an affordable portable
                      device (costs less than $70). To identify the viability of target cells at lower concentrations,
                      the samples were processed at two different time periods of t = 0 and t = 4 h. Primers specific
                      for the SPA2539 gene in S. paratyphi A and STY2879 gene in S. typhi were used for LAMP. Within 6 h
                      SMOL was able to detect positive and negative samples from 55 human clinical blood culture samples
                      and detect the viability of the cells. The results were concordant with culture and biochemical
                      tests as well as by qPCR. Statistical power analysis yielded 100%. SMOL results were concordant
                      with culture and biochemical tests as well as by qPCR. The sensitive and affordable system SMOL
                      will be effective for poor resource settings.
                      `,
  },
  {
    year: "2019",
    journal: "Nature Scientific Reports",
    title:
      "SeeTB: A novel alternative to sputum smear microscopy to diagnose tuberculosis in high burden countries",
    authors:
      "Vikas Pandey, Pooja Singh, Saumya Singh, Naresh Arora, Neha Quadir, Saurabh Singh, Ayan Das, Mridu Dudeja, Prem Kapur, Nasreen Zafar Ehtesham, Ravikrishnan Elangovan, Seyed E Hasnain",
    link: "https://doi.org/10.1038/s41598-019-52739-9",
    abstract: ` Microscopy-based tuberculosis (TB) diagnosis i.e. Ziehl-Neelsen screening still remains the
                      primary diagnostic method in resource poor and high TB burden countries, however this method has
                      poor sensitivity (~60%). Bringing three million TB patients who are left undiagnosed under the
                      treatment has been a major focus as part of END-TB strategy across the world. We have developed a
                      portable set-up called ‘SeeTB’ that converts a bright-field microscope into fluorescence
                      microscope (FM) with minimal interventions. SeeTB, a total internal reflection-based fluorescence
                      excitation system allows visualization of auramine-O stained bacilli efficiently with high
                      signal-to-noise ratio. Along with the device, we have developed a sputum-processing reagent called
                      ‘CLR’ that homogenizes and digests the viscous polymer matrix of sputum. We have compared the
                      performance of SeeTB system in 237 clinical sputum samples along with FM, GeneXpert and liquid
                      culture. In comparison with culture as gold standard, FM has sensitivity of 63.77% and SeeTB has
                      improved sensitivity to 76.06%. In comparison with GeneXpert, FM has sensitivity of 73.91% while
                      SeeTB has improved sensitivity to 85.51%. However, there is no significant change in the
                      specificity between FM and SeeTB system. In short, SeeTB system offers the most realistic option
                      for improved TB case identification in resource-limited settings.
                      `,
  },
  {
    year: "2018",
    journal: "Indian Journal of Microbiology",
    title:
      "Rapid Detection Device for Salmonella typhi in Milk, Juice, Water and Calf Serum",
    authors:
      "Avinash Kaur, Ritu Das, Mayank Rai Nigam, Ravikrishnan Elangovan, Deepal Pandya, Sandeep Jha, Dinesh Kalyanasundaram",
    link: "https://doi.org/10.1007/s12088-018-0730-4",
    abstract: `A limit of detection of 200 CFU/mL of Salmonella typhi spiked in various sample matrices were
                      achieved in 30 min. The sample matrices were raw/unprocessed milk, commercially available milk,
                      juice from packed bottles, fresh juice from carts, potable water, turbid water and calf serum. The
                      complete protocol comprised of three steps: (a) cell lysis (b) nucleic acid amplification and (c)
                      an in situ optical detection. The cell lysis was carried out using a simple heating based
                      protocol, while the loop-mediated isothermal amplification of DNA was carried out by an in-house
                      designed and fabricated system. The developed system consists of an aluminum block fitted with two
                      cartridge heaters along with a thermocouple. The system was coupled to a light source and
                      spectrometer for a simultaneous in situ detection. Primers specific for STY2879 gene were used to
                      amplify the nucleic acid sequence, isolated from S. typhi cells. The protocol involves 15 min of
                      cell lysis and DNA isolation followed by 15 min for isothermal amplification and simultaneous
                      detection. No cross-reactivity of the primers were observed at 10<sup>6</sup> CFU/mL of
                      Escherichia coli,
                      Vibrio cholerae, Salmonella typhimurium, Salmonella paratyphi A, Pseudomonas aeruginosa, Bacillus
                      cereus, Lysteria monocytogenes, Clostridium botulinum, Staphylococcus aureus and Salmonella
                      havana. In addition, the system was able to detect S. typhi of 200 CFU/mL in a concoction of
                      10<sup>6</sup>
                      CFU/mL of E. coli, 10<sup>6</sup> CFU/mL of V. cholerae, and 10<sup>6</sup> CFU/mL of
                      hepatocyte-derived cellular
                      carcinoma HUH7 cells. The proposed rapid diagnostic system shows a promising future in the field
                      of food and medical diagnostics.
                      `,
  },
  {
    year: "2018",
    journal: "Public Library of Science",
    title:
      "Highly-sensitive detection of Salmonella typhi in clinical blood samples by magnetic nanoparticle-based enrichment and in-situ measurement of isothermal amplification of nucleic acids",
    authors:
      "Avinash Kaur, Arti Kapil, Ravikrishnan Elangovan, Sandeep Jha, Dinesh Kalyanasundaram",
    link: "https://doi.org/10.1371/journal.pone.0194817",
    abstract: `Enteric fever continues to be a major cause of mortality and morbidity globally, particularly in
    poor resource settings. Lack of rapid diagnostic assays is a major driving factor for empirical treatment.
    In this work, a rapid and sensitive method ‘Miod’ has been developed, which includes magnetic nanoparticle-based
    enrichment, cell lysis, and loop-mediated isothermal amplification (LAMP) with in-situ optical detection.
    Using primers specific for the STY2879 gene, a detection limit of 5 CFU/mL was achieved with no cross-reactivity
    against common blood pathogens. The system identified both pre- and post-incubation infections in under 6 hours
    with 100% sensitivity and specificity.`,
  },
  {
    year: "2017",
    journal: "Methods and Applications in Fluorescence",
    title:
      "Compact 3D printed module for fluorescence and label-free imaging using evanescent excitation",
    authors: "Vikas Pandey, Shalini Gupta, Ravikrishnan Elangovan",
    link: "https://doi.org/10.1088/2050-6120/aa967a",
    abstract: `Total internal reflection fluorescence (TIRF) microscopy is widely used for selective excitation
    and high-resolution imaging of fluorophores and label-free nanosized objects near a liquid–solid interface.
    Traditional high-NA objectives restrict imaging area and increase cost. We developed a compact 3D-printed module
    (cTIRF) that generates evanescent waves through planar waveguide illumination. The module converts any optical
    microscope into a TIRF system for high SNR fluorescence imaging, enabling label-free scattering-based imaging
    of submicron objects without emission filters. The design is flexible, scalable, and affordable for resource-limited settings.`,
  },
  {
    year: "2017",
    journal:
      "2017 IEEE Healthcare Innovations and Point of Care Technologies (HI-POCT)",
    title:
      "Highly-sensitive detection of Salmonella typhi in human blood using a portable optical system for detection of nucleic acids amplification",
    authors:
      "Avinash Kaur, Arti Kapil, Ravikrishnan Elangovan, Sandeep Jha, Dinesh Kalyanasundaram",
    link: "https://doi.org/10.1109/HIC.2017.8227591",
    abstract: `Diseases such as enteric fever continues to be major cause of deaths globally, particularly in
                      poor resource settings. Traditional cell viability test using bacterial culture method followed by
                      confirmatory biochemical tests such as motility, triple sugar iron agar (TSI), citrate, urease
                      test, agglutination tests, forms the gold standard method for diagnosis of enteric fever. However,
                      these existing practices are time consuming. Highly sensitive detection of Salmonella typhi (S.
                      typhi) in blood of 50 CFU/mL was achieved using our protocol involving a magnetic nanoparticle
                      based preconcentration, a loop mediated isothermal amplification assay (LAMP) for signal
                      augmentation and signal detection using an in-house designed optical detection system. Primers
                      specific for STY2879 gene were used to amplify the nucleic acid isolated from S. typhi cells. The
                      protocol involves detection of nucleic acid amplification for both pre and four hour
                      post-incubation that confirms (a) cell viability and (b) specificity of S. typhi and (c)
                      quantification of S. typhi. No cross reactivity of the primers were observed against 106 CFU/mL of
                      common pathogenic bacterial species found in blood such as such as E. coli, P. aeruginosa, S.
                      aureus, A baumanni, E. faecalis, S. paratyphi A and K. pneumonia. This detection system shows a
                      promising future in the field of food and medical diagnostics. The instrument can be extended to
                      other pathogens in the future with modification of the primers and minimal modification of the
                      pre-concentration and lysis protocol.
                      `,
  },
  {
    year: "2016",
    journal: "Advanced Materials Technologies",
    title:
      "Spot Immunomagnetic Enrichment Device for Rapid Detection of Pathogens in Peripheral Blood",
    authors:
      "Saurabh Singh, Mohita Upadhyay, Vikas Pandey, Perumal Vivekanandan, Shalini Gupta, Ravikrishnan Elangovan",
    link: "https://doi.org/10.1002/admt.201600101",
    abstract: `Microbial infection is a leading cause of mortality and morbidity worldwide. Due to lack of rapid
                      and affordable diagnostics test, patients consume broad spectrum antibiotics without diagnostic
                      confirmation of the pathogen, leading to development of antibiotics resistance among microbes.
                      Detection of pathogen is challenging particularly when only few cells per mL are present among
                      billion other blood cells. A portable and cost-effective spot immunomagnetic enrichment device has
                      been developed that allows concentration of cells from 1 to 10 mL sample volume up to 10 000× per
                      mL into a small spot inside a disposable millifluidic capture chip. Salmonella typhi, causative
                      agent for typhoid infection has been used to demonstrate the results. Microbes are specifically
                      labeled with antibody-conjugated magnetic nanoparticles and isolated from bulk sample at 200 μL
                      min<sup>−1</sup> flow rate with >90% capture efficiency. Isolated cells are swept to a single spot
                      by
                      decreasing the area under influence of magnetic field and flowing a wash buffer. Using this spot
                      enrichment method, 4 CFU of S. typhi cells enriched from 5 mL sample is detected with turnaround
                      time of less than 1 h.
                      `,
  },
  {
    year: "2016",
    journal: "Nature Scientific Reports",
    title:
      "Maximum limit to the number of myosin II motors participating in processive sliding of actin",
    authors:
      "Khushboo Rastogi, Mohammed Shabeel Puliyakodan, Vikas Pandey, Sunil Nath, Ravikrishnan Elangovan",
    link: "https://doi.org/10.1038/srep32043",
    abstract: ` In this work, we analysed processive sliding and breakage of actin filaments at various heavy
                      meromyosin (HMM) densities and ATP concentrations in IVMA. We observed that with addition of ATP
                      solution, the actin filaments fragmented stochastically; we then determined mean length and
                      velocity of surviving actin filaments post breakage. Average filament length decreased with
                      increase in HMM density at constant ATP and increased with increase in ATP concentration at
                      constant HMM density. Using density of HMM molecules and length of actin, we estimated the number
                      of HMM molecules per actin filament (N) that participate in processive sliding of actin. N is
                      solely a function of ATP concentration: 88 ± 24 and 54 ± 22 HMM molecules (mean ± S.D.) at 2 mM
                      and 0.1 mM ATP respectively. Processive sliding of actin filament was observed only when N lay
                      within a minimum lower limit (N<sub>min</sub>) and a maximum upper limit (N<sub>max</sub>) to the
                      number of HMM
                      molecules. When N < N<sub>min</sub> the actin filament diffused away from the surface and
                        processivity was
                        lost and when N > N<sub>max</sub> the filament underwent breakage eventually and could not
                        sustain
                        processive sliding. We postulate this maximum upper limit arises due to increased number of
                        strongly bound myosin heads.
                        `,
  },
  {
    year: "2016",
    journal: "Journal of Investigative Medicine",
    type: "Journal Article",
    title:
      "Genetic and Epigenetic Regulation of Myosin Light Chain Kinase by Inflammatory Lung Disease Associated Polymorphisms",
    authors:
      "Xiaoguang Sun, R Elangovan, Yuka Shimizu, T Wang, JG Garcia, S Ma",
    link: "https://doi.org/10.1136/jim-2016-000120.107",
    abstract: null,
  },
  {
    year: "2016",
    journal: "Royal Society of Chemistry",
    type: "Journal Article",
    title:
      "A portable immunomagnetic cell capture system to accelerate culture diagnosis of bacterial infections",
    authors:
      "Saurabh Singh, Mohita Upadhyay, Jyoti Sharma, Shalini Gupta, Perumal Vivekanandan, Ravikrishnan Elangovan",
    link: "https://doi.org/10.1039/C6AN00291A",
    abstract: `Bacterial infections continue to be a major cause of deaths globally, particularly in resource-poor settings.
    In the absence of rapid and affordable diagnostic solutions, patients are mostly administered broad-spectrum antibiotics 
    leading to antibiotic resistance and poor recovery. Culture diagnosis continues to be the gold standard for bacterial 
    infection diagnosis, despite its long turnaround time of 24–48 hours. We developed a portable immunomagnetic cell capture 
    (iMC²) system that allows rapid culture diagnosis of bacterial pathogens. Our approach involves culture growth of blood 
    samples for 6–8 hours, followed by immunomagnetic enrichment of target cells using the iMC² device. The device comprises 
    a disposable capture chip with two chambers (5 mL and 50 μL) connected through a channel with a manual valve. Bacterial 
    cells bound to antibody-coated magnetic nanoparticles are swept from the 5 mL sample chamber into the 50 μL recovery 
    chamber by moving an external magnetic field using a linear positioner. This enables specific isolation and up to 100× 
    enrichment of target cells. The presence of bacteria is confirmed visually using a lateral flow immunoassay. The system 
    was demonstrated in buffer and blood samples spiked with S. typhi, achieving high sensitivity (10 CFU/mL), specificity, 
    and a rapid turnaround time of <7 hours — a significant improvement over conventional methods.`,
  },
];

function Research() {
    const [selectedYear, setSelectedYear] = useState("all");
    const publicationsRef = useRef([]);
    const openTimeoutsRef = useRef({});
    const closeTimeoutsRef = useRef({});

    const years = [...new Set(publications.map((p) => p.year))].sort(
        (a, b) => b - a
    );
    const filteredPublications =
        selectedYear === "all"
            ? publications.sort((a, b) => b.year.localeCompare(a.year) || b.title.localeCompare(a.title))
            : publications.filter((p) => p.year === selectedYear);


    // --- Smooth Toggle Functions ---

    const closeSmoothly = (actualIndex) => {
        const pub = publicationsRef.current[actualIndex];
        if (!pub) return;
        const content = pub.querySelector(".publication-details-content");
        if (!content) return;

        content.style.transitionDuration = CLOSE_RATE_MS + "ms";

        if (content.style.maxHeight === "none")
            content.style.maxHeight = content.scrollHeight + "px";

        void content.offsetHeight;
        
        content.style.maxHeight = "0px";

        if (closeTimeoutsRef.current[actualIndex])
            clearTimeout(closeTimeoutsRef.current[actualIndex]);

        closeTimeoutsRef.current[actualIndex] = setTimeout(() => {
            if (content.style.maxHeight === "0px") pub.removeAttribute("open");
        }, CLOSE_RATE_MS);
    };

    const openSmoothly = (actualIndex) => {
        const pub = publicationsRef.current[actualIndex];
        if (!pub) return;
        const content = pub.querySelector(".publication-details-content");
        if (!content) return;

        content.style.transitionDuration = OPEN_RATE_MS + "ms";

        pub.setAttribute("open", "true");
        content.style.maxHeight = content.scrollHeight + "px";

        pub.scrollIntoView({ behavior: "smooth", block: "nearest" });

        if (openTimeoutsRef.current[actualIndex])
            clearTimeout(openTimeoutsRef.current[actualIndex]);

        openTimeoutsRef.current[actualIndex] = setTimeout(() => {
            if (pub.hasAttribute("open")) content.style.maxHeight = "none";
            content.style.transitionDuration = CLOSE_RATE_MS + "ms";
        }, OPEN_RATE_MS + 50);
    };

    const handleToggle = (filteredIndex, e) => {
        e.preventDefault();

        const pubObj = filteredPublications[filteredIndex];
        const actualIndex = publications.findIndex(p => p === pubObj);

        const pub = publicationsRef.current[actualIndex];
        if (!pub) return;

        const wasOpen = pub.hasAttribute("open");
        let closingAnimationNeeded = false;

        publications.forEach((_, otherActualIndex) => {
            const otherPub = publicationsRef.current[otherActualIndex];
            if (otherActualIndex !== actualIndex && otherPub && otherPub.hasAttribute("open")) {
                closeSmoothly(otherActualIndex);
                closingAnimationNeeded = true;
            }
        });

        if (wasOpen) closeSmoothly(actualIndex);
        else {
            if (closingAnimationNeeded)
                setTimeout(() => openSmoothly(actualIndex), CLOSE_RATE_MS * 0.95);
            else openSmoothly(actualIndex);
        }
    };

    useEffect(() => {
        publicationsRef.current = publications.map((_, i) => publicationsRef.current[i]);
        
        return () => {
            Object.values(openTimeoutsRef.current).forEach(clearTimeout);
            Object.values(closeTimeoutsRef.current).forEach(clearTimeout);
        };
    }, [publications]);

    // --- RENDER JSX ---

    return (
        <div
            className="relative flex min-h-screen w-full flex-col bg-white overflow-x-hidden"
            style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
        >
            <Navbar activeItem="Research" />

            {/* Main Content: Outer container has no horizontal padding */}
            <main className="flex flex-1 justify-center py-10 sm:py-16">
                {/* Inner wrapper now uses the correct padding (px-[5%]) and WIDTHT (w-full) to match Home page behavior */}
                <div className="flex flex-col w-full px-[5%]">

                    {/* Patents Section */}
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#111618] mb-4">
                        Patents
                    </h1>
                    <p className="text-[#0d121b] text-justify mb-10 max-w-3xl">
                        A list of patented technologies and intellectual property developed by the lab members.
                    </p>

                    {/* Patents Table */}
                    <div className="overflow-x-auto rounded-lg border border-[#cfd7e7] bg-[#f8f9fc] mb-10 sm:mb-16">
                        <table className="min-w-full text-sm text-left">
                            <thead className="bg-[#f1f3f9]">
                                <tr>
                                    <th className="px-4 py-3 w-[35%]">Title</th>
                                    <th className="px-4 py-3 w-[25%]">Inventors</th>
                                    <th className="px-4 py-3 w-[20%]">Status</th>
                                    <th className="px-4 py-3 w-[20%]">Number</th>
                                </tr>
                            </thead>
                            <tbody>
                                {patents.map((p, i) => (
                                    <tr key={i} className="border-t border-[#cfd7e7] hover:bg-white transition-colors">
                                        <td className="px-4 py-3 text-[#111618]">{p.title}</td>
                                        <td className="px-4 py-3 text-[#4c669a]">{p.inventors}</td>
                                        <td className="px-4 py-3 text-[#4c669a]">{p.status}</td>
                                        <td className="px-4 py-3">
                                            {p.link ? (
                                                <a
                                                    href={p.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-[#4c669a] font-bold hover:underline"
                                                >
                                                    {p.number}
                                                </a>
                                            ) : (
                                                <span className="text-[#4c669a]">{p.number}</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Publications Section */}
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#111618] mb-4">
                        Publications
                    </h1>
                    <p className="text-[#0d121b] text-justify mb-8 max-w-3xl">
                        Explore our extensive research publications, spanning diverse diagnostic technologies and molecular imaging advancements.
                    </p>

                    {/* Filter Container */}
                    <div className="flex flex-wrap gap-4 mb-8">
                        <label className="flex flex-col max-w-xs w-full">
                            <span className="font-bold mb-1">Select Year</span>
                            <select
                                value={selectedYear}
                                onChange={(e) => setSelectedYear(e.target.value)}
                                className="border border-[#cfd7e7] bg-[#f8f9fc] rounded-lg h-12 px-3 text-base focus:outline-none"
                            >
                                <option value="all">Year (All)</option>
                                {years.map((y) => (
                                    <option key={y} value={y}>
                                        {y}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    {/* Publications List */}
                    <div className="bg-white rounded-lg shadow divide-y divide-[#cfd7e7] mb-10 sm:mb-16">
                        {filteredPublications.map((pub, idx) => {
                            const actualIndex = publications.findIndex(p => p === pub);

                            return (
                                <details
                                    key={idx}
                                    ref={(el) => (publicationsRef.current[actualIndex] = el)}
                                    className="publication-item group transition-all duration-300"
                                >
                                    <summary
                                        className="publication-summary flex items-center justify-between list-none p-4 sm:p-5 cursor-pointer hover:bg-[#f8f9fc] transition-colors"
                                        onClick={(e) => handleToggle(idx, e)}
                                        style={{ display: 'flex', '::-webkit-details-marker': { display: 'none' } }}
                                    >
                                        <div className="flex flex-col flex-grow pr-4">
                                            <p className="text-[#0d121b] text-base font-medium">
                                                {pub.title}
                                            </p>
                                            <p className="text-[#4c669a] text-sm mt-1">
                                                <strong>{pub.year}</strong> • {pub.journal}
                                            </p>
                                        </div>

                                        {/* Expand/Collapse Indicator Placeholder */}
                                        <span className="text-[#4c669a] ml-auto transition-transform duration-300 group-open:rotate-180">
                                            
                                        </span>
                                    </summary>

                                    {/* Publication Details Content */}
                                    <div className="publication-details-content overflow-hidden max-h-0">
                                        <div className="p-4 pt-0 border-t border-dashed border-[#cfd7e7] bg-[#fdfdfd]">
                                            <p className="text-[#4c669a] font-medium mb-2">
                                                <strong>Authors:</strong> {pub.authors}
                                            </p>

                                            <h4 className="text-[#0d121b] text-lg font-semibold mb-2">
                                                Abstract
                                            </h4>

                                            <p className="text-[#0d121b] text-justify mb-4">
                                                {pub.abstract}
                                            </p>

                                            <a
                                                href={pub.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block bg-[#007bff] hover:bg-[#0056b3] text-white rounded-lg px-5 py-2.5 text-sm font-medium transition"
                                            >
                                                View Journal Article ↗
                                            </a>
                                        </div>
                                    </div>
                                </details>
                            );
                        })}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Research;