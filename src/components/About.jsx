import React, { useState } from "react";
// --- UPDATED IMPORTS ---
// Use react-icons/fa for LinkedIn and GitHub
import { FaLinkedin, FaGithub } from "react-icons/fa"; 
// Use react-icons/si for ResearchGate
import { SiResearchgate } from "react-icons/si"; 
// Keep Lucide for the fallback academic icon (Google Scholar)
import {
  BookOpenText,
  GraduationCap,
} from "lucide-react"; 

import "./Home.css"; // Assuming this handles the mobile menu styles

// ==================== 1. IMAGE IMPORTS ====================

// Faculty Head
import RKE from "../static/people/RKE.png";
// PhD Scholars
import VK from "../static/people/VK.jpg";
import NK from "../static/people/NK.jpg";
import RS from "../static/people/RS.jpg";
import JKP from "../static/people/JKP.jpg";
import ADA from "../static/people/ADA.jpg";
import RG from "../static/people/RG.jpg";
import SS from "../static/people/SS.jpg";
import DS from "../static/people/DS.jpg";
import JP from "../static/people/JP.jpg";
import AA from "../static/people/AA.jpg";
import JA from "../static/people/JA.jpg";
import NV from "../static/people/NV.jpg";
import DP from "../static/people/DP.jpg";
import VB from "../static/people/VB.jpg";
import KT from "../static/people/KT.jpg";
// Innovation Team
import PB from "../static/people/PB.jpg";
import GJ from "../static/people/GJ.jpg";
import SM from "../static/people/SM.jpg";
import AS1 from "../static/people/AS1.jpg"; // Arun Sharma
import RT from "../static/people/RT.jpg";
import NS from "../static/people/NS.jpg";
import KK from "../static/people/KK.jpg";
import MS from "../static/people/MS.png";
import AS from "../static/people/AS.jpg"; // Akshat Sharma
import MK from "../static/people/MK.jpg";
import Navbar from "./Navbar";
import Footer from "./Footer";

// Map the key string (used in data array) to the imported variable
const peopleMap = {
  RKE: RKE,
  VK: VK,
  NK: NK,
  RS: RS,
  JKP: JKP,
  ADA: ADA,
  RG: RG,
  SS: SS,
  DS: DS,
  JP: JP,
  AA: AA,
  JA: JA,
  NV: NV,
  DP: DP,
  VB: VB,
  KT: KT,
  PB: PB,
  GJ: GJ,
  SM: SM,
  AS1: AS1,
  RT: RT,
  NS: NS,
  KK: KK,
  MS: MS,
  AS: AS,
  MK: MK,
};

// ==================== 2. ICON UTILITY COMPONENT (IMPROVED STYLING) ====================

/**
 * Returns the appropriate React Icon component based on the link icon string,
 * styled for consistency across the team member cards.
 */
const SocialIcon = ({ type, size = 28 }) => {
  // Use LinkedIn blue for consistency
  const blueColor = "#4c669a";
  const hoverClass =
    "hover:text-[#2d497c] transition duration-300 transform hover:scale-110";

  switch (type) {
    case "linkedin":
      // Uses FaLinkedin, styled for an outline/monochromatic look
      return (
        <FaLinkedin
          size={size}
          className={`text-[${blueColor}] ${hoverClass}`}
          style={{ color: blueColor }}
        />
      );
    case "github":
      // Uses FaGithub
      return (
        <FaGithub
          size={size}
          className={`text-[${blueColor}] ${hoverClass}`}
          style={{ color: blueColor }}
        />
      );
    case "researchgate":
      // Uses SiResearchgate
      return (
        <SiResearchgate
          size={size}
          className={`text-[${blueColor}] ${hoverClass}`}
          style={{ color: blueColor }}
        />
      );
    case "google-scholar":
      // Fallback Academic Icon (GraduationCap/BookOpenText - kept filled for distinction)
      return GraduationCap ? (
        <GraduationCap
          size={size}
          className={`${hoverClass}`}
          style={{ color: blueColor, fill: blueColor }} // Kept solid fill
        />
      ) : (
        <BookOpenText
          size={size}
          className={`text-[${blueColor}] ${hoverClass}`}
          style={{ color: blueColor }}
        />
      );
    default:
      return null;
  }
};

const FlipCard = ({ image, name, title, description, links = [] }) => {
  return (
    <div className="relative h-80 w-full group [perspective:1000px]">
      <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0 bg-white border border-[#dbe2e6] shadow-lg flex flex-col items-center justify-center p-4 rounded-xl [backface-visibility:hidden]">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="rounded-full w-32 h-32 object-cover mb-4"
          />
          <h4 className="text-[#111618] text-xl font-bold leading-tight">
            {name}
          </h4>
          <p className="text-[#617c89] text-base font-normal">{title}</p>
        </div>

        {/* Back */}
        <div className="absolute inset-0 bg-white border border-[#dbe2e6] shadow-lg flex flex-col items-center justify-center p-4 rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <h4 className="text-[#111618] text-xl font-bold mb-2">{name}</h4>
          {description && (
            <p className="text-[#617c89] text-sm text-justify mb-4">
              {description}
            </p>
            
          )}
          {links.length > 0 && (
            <ul className="flex justify-center space-x-6">
              {links.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name}'s ${link.icon.replace(/-/g, " ")}`}
                  >
                    <SocialIcon type={link.icon} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

// ==================== 4. DATA DEFINITION (All data preserved) ====================

const phdScholars = [
  {
    image: peopleMap.VK,
    name: "Dr Vikash Kumar",
    title: "Post Doctoral Fellow",
  },
  {
    image: peopleMap.NK,
    name: "Neha Khaware",
    title: "PhD Scholar",
    description:
      "Developing rapid and affordable diagnostic methods for bacterial infections.",
    links: [
      {
        url: "https://www.linkedin.com/in/neha-khaware-6433b0144/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.RS,
    name: "Rukmini Sarma",
    title: "PhD Scholar",
    description:
      "Developing rapid diagnostics for the detection of diarrheal pathogens.",
  },
  {
    image: peopleMap.JKP,
    name: "Jay Patel",
    title: "PhD Scholar",
    description:
      "A genome friendly guy, learning to decipher sequences using pen, paper and computers.",
  },
  {
    image: peopleMap.ADA,
    name: "Ada Zwetlana",
    title: "PhD Scholar",
    description:
      "I am a microbiologist engineering integrated, isothermal amplification-based systems for rapid infectious disease detection across human and aquaculture health, aligning with the One Health framework.",
    links: [
      {
        url: "https://www.linkedin.com/in/ada-zwetlana/",
        icon: "linkedin",
      },
      {
        url: "https://scholar.google.com/citations?user=iktFVHYAAAAJ&hl=en",
        icon: "google-scholar",
      },
    ],
  },
  {
    image: peopleMap.RG,
    name: "Ratnabali Ghosh",
    title: "PhD Scholar",
    description:
      "Turning smears into pixels and pixels into diagnoses, I like exploring AI in digital imaging for cancer and parasite detection!",
    links: [
      {
        url: "https://www.linkedin.com/in/ratnabali-ghosh-51b80a174/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.SS,
    name: "Sonali Sharma",
    title: "PhD Scholar",
    description:
      "Exploring molecular biology techniques for enhanced diagnostics of bacterial pathogens.",
    links: [
      {
        url: "https://www.linkedin.com/in/sonali-sharma-b14352217/",
        icon: "linkedin",
      },
      {
        url: "https://www.researchgate.net/profile/Sonali-9",
        icon: "researchgate",
      },
    ],
  },
  {
    image: peopleMap.DS,
    name: "Deva Sureshbabu",
    title: "PhD Scholar",
    description:
      "Advancing molecular diagnostics through automation; developing integrated systems for DNA extraction and HPV detection using LAMP technology.",
    links: [
      {
        url: "https://www.linkedin.com/in/deva-sureshbabu-7727b3188/",
        icon: "linkedin",
      },
      {
        url: "https://www.researchgate.net/profile/Deva-Sureshbabu-2?ev=hdr_xprf",
        icon: "researchgate",
      },
    ],
  },
  {
    image: peopleMap.JP,
    name: "Jennice Philip",
    title: "PhD Scholar",
    description:
      "My research aims to simplify TB detection and explore the subtle genetic changes behind its resistance, contributing a small step toward accessible diagnostics for this remarkably resilient pathogen.",
    links: [
      {
        url: "https://www.linkedin.com/in/jennice-philip-2b36331b0/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.AA,
    name: "Akshi Agrawal",
    title: "PhD Scholar",
    description:
      "My research focuses on developing an automated, rapid assay technology for lung cancer diagnosis using liquid biopsy for guiding personalized therapy. I strongly believe liquid biopsy is the future of diagnosis! GO PLASMA!",
    links: [
      {
        url: "https://www.linkedin.com/in/akshiagrawal-/",
        icon: "linkedin",
      },
      {
        url: "https://www.researchgate.net/profile/Akshi-Agrawal?ev=hdr_xprf",
        icon: "researchgate",
      },
    ],
  },
  {
    image: peopleMap.JA,
    name: "Jaganath Arunachalam",
    title: "PhD Scholar",
    description:
      "Engineering rapid, accessible, and reliable diagnostic tools for infectious diseases — spanning detection of blood-borne pathogens, automation of TB diagnosis, and diagnostic slide preparation.",
    links: [
      {
        url: "https://www.linkedin.com/in/jaganath-arunachalam-35794411a/",
        icon: "linkedin",
      },
      {
        url: "https://scholar.google.com/citations?user=mfPuNN8AAAAJ&hl=en",
        icon: "google-scholar",
      },
      {
        url: "https://www.researchgate.net/profile/Jaganath-Arunachalam?ev=hdr_xprf",
        icon: "researchgate",
      },
      {
        url: "http://github.com/Jaganatharun",
        icon: "github",
      },
    ],
  },
  {
    image: peopleMap.NV,
    name: "Neha Verma",
    title: "PhD Scholar",
    description: "Single cell imaging for rapid susceptibility test.",
    links: [
      {
        url: "https://www.linkedin.com/in/neha-verma-238ab2138/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.DP,
    name: "Divya Prakash",
    title: "PhD Scholar",
    description:
      "An automated and AI-based microscopy system for digital pathology.",
    links: [
      {
        url: "https://www.linkedin.com/in/divya-prakash-5915181bb/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.VB,
    name: "Vibhi Batham",
    title: "PhD Scholar",
    description:
      "Designing and implementing ultrafast PCR strategies for rapid and high-precision DNA amplification in molecular biology and biotechnology applications.",
    links: [
      {
        url: "https://www.linkedin.com/in/vibhi-batham-20b504202/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.KT,
    name: "Kashish Kumar Taneja",
    title: "Project Research Scientist - I",
    description:
      "Working on the development of a liquid biopsy assay for targeted therapy selection in advanced and metastatic solid tumours.",
    links: [
      {
        url: "https://www.linkedin.com/in/kashish-taneja-20a78020b/",
        icon: "linkedin",
      },
    ],
  },
];

const innovationTeam = [
  {
    image: peopleMap.PB,
    name: "Prabhu Balasubramanian",
    title: "Product Manager",
    links: [
      {
        url: "https://www.linkedin.com/in/prabhu-balasubramanian-69ba551b0/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.GJ,
    name: "Gaurav Jhakda",
    title: "Administrative Manager",
    description:
      "Lab manager with 13 years of IIT Delhi experience. Expert in purchases, vendor relations, and lab management.",
    links: [
      {
        url: "https://www.linkedin.com/in/gaurav-jhakda-7457b244/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.SM,
    name: "Surjonarayan Motilal",
    title: "Project Technical Support - III",
    description: "Regulatory Affairs",
    links: [
      {
        url: "http://www.linkedin.com/in/surjonarayan-motilal-883330213",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.AS1, // Arun Sharma
    name: "Arun Sharma",
    title: "Project Research Scientist - I",
    description: "Mechanical Design",
    links: [
      {
        url: "https://www.linkedin.com/in/arun-sharma-44a63a156/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.RT,
    name: "Rishi Kant Thakur",
    title: "Project Research Scientist - I",
    description: "Mechanical Design (Microfluidics & Automation)",
    links: [
      { url: "https://www.linkedin.com/in/rishikantthakur/", icon: "linkedin" },
      {
        url: "https://www.researchgate.net/profile/Rishi_Thakur2",
        icon: "researchgate",
      },
    ],
  },
  {
    image: peopleMap.NS,
    name: "Nitin Shahi",
    title: "Project Technical Support - III",
    description: "PCB Design",
  },
  {
    image: peopleMap.KK,
    name: "Kartik Shekhar Kachhawa",
    title: "Project Technical Support - III",
    description: "Embedded Electronics Engineering",
    links: [
      {
        url: "https://www.linkedin.com/in/kartik-shekhar-kachhawa-a97177191/",
        icon: "linkedin",
      },
    ],
  },
  {
    image: peopleMap.MS,
    name: "Mohammed Sinad",
    title: "Project Research Scientist - I",
    description: "BioMedical AI Engineering",
    links: [
      { url: "https://www.linkedin.com/in/mohammedsinad/", icon: "linkedin" },
      { url: "https://github.com/mohdsinad", icon: "github" },
    ],
  },
  {
    image: peopleMap.AS, // Akshat Sharma
    name: "Akshat Sharma",
    title: "Project Research Scientist - I",
    description: "Software Development",
    links: [
      {
        url: "https://www.linkedin.com/in/akshat-sharma-5545a1b9/",
        icon: "linkedin",
      },
      { url: "https://github.com/akshats1", icon: "github" },
    ],
  },
  {
    image: peopleMap.MK,
    name: "Mohit Kumar",
    title: "Project Technical Support - II",
    description: "Purchase In-Charge",
  },
];

// ==================== 5. MAIN COMPONENT ====================

const TheTeam = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "Home",
    "Research",
    "Projects",
    "The Team",
    "Media",
    "Contact Us",
  ];

  return (
    // Applying the font family from Home.jsx via the main wrapper
    <div className="min-h-screen flex flex-col bg-white font-['Inter','Noto_Sans',sans-serif]">
      {/* Header */}
      <Navbar activeItem="The Team" />

      {/* Mobile Menu - kept for completeness */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 flex flex-col items-center gap-4 py-4 text-gray-700 font-medium shadow-md">
          {navItems.map((item, i) => (
            <a
              key={i}
              href={`/${item.toLowerCase().replace(/\s+/g, "")}`}
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      )}

      {/* Main Content: */}
      <main className="flex flex-1 justify-center py-10">
        {/* Inner wrapper: */}
        <div className="flex flex-col w-full flex-1 px-4 md:px-12 lg:px-20">
          {/* Meet Our Team Section (Adjusted margin to use inner padding) */}
          <div className="flex flex-wrap justify-between gap-3 pb-3 pt-5">
            <h1 className="text-[#111618] tracking-light text-2xl sm:text-3xl font-bold leading-tight">
              Meet Our Team
            </h1>
          </div>

          <p className="text-[#111418] text-sm sm:text-base font-normal leading-normal pb-6 pt-1 text-justify text-[#617589]">
            Our lab is driven by a multidisciplinary team of dedicated
            researchers, engineers, and students, all committed to our mission
            of enhancing healthcare accessibility.
          </p>

          {/* Faculty Head */}
          <div className="flex mb-10 border border-[#dbe2e6] rounded-xl shadow-lg p-4 sm:p-6 bg-white">
            <div className="flex w-full flex-col gap-4 md:flex-row md:justify-between md:items-start">
              <div className="flex gap-4 sm:gap-6 flex-col sm:flex-row">
                <img
                  src={peopleMap.RKE}
                  alt="Prof. Ravikrishnan Elangovan"
                  loading="lazy"
                  className="w-32 h-32 sm:w-48 sm:h-auto object-cover self-center sm:self-start shrink-0 rounded-lg"
                />
                <div className="flex flex-col justify-center">
                  <p className="text-[#111618] text-[22px] font-bold leading-tight tracking-[-0.015em] flex items-center mb-1">
                    Prof. Ravikrishnan Elangovan{" "}
                    <a
                      className="ml-2 transition duration-300 transform hover:scale-110"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.linkedin.com/in/ravikrishnan-elangovan-0903761/"
                      aria-label="LinkedIn Profile"
                    >
                      {/* LinkedIn Icon: Using FaLinkedin as requested with the specified styling */}
                      <FaLinkedin
                        size={24} // Adjusted size slightly for inline text
                        className="text-[#4c669a] bg-transparent" // Use color for outline/monochromatic style
                        fill="currentColor"
                      />
                    </a>
                    <a
                      className="ml-3 transition duration-300 transform hover:scale-110"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://scholar.google.co.in/citations?user=S0bNQswAAAAJ"
                      aria-label="Google Scholar Profile"
                    >
                      {/* Academic Icon: Solid blue graduation cap/book */}
                      {GraduationCap ? (
                        <GraduationCap
                          size={24}
                          style={{ color: "#4c669a", fill: "#4c669a" }}
                        />
                      ) : (
                        <BookOpenText
                          size={24}
                          className="text-[#4c669a] hover:text-[#2d497c] fill-current"
                        />
                      )}
                    </a>
                  </p>
                  <p className="text-[#617589] text-base font-normal leading-normal">
                    Professor,{" "}
                    <a
                      href="https://beb.iitd.ac.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4c669a] font-bold"
                    >
                      DBEB
                    </a>
                  </p>
                  <p className="text-[#617589] text-base font-normal leading-normal">
                    Chief Innovation Officer,{" "}
                    <a
                      href="https://www.ayukriyam.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4c669a] font-bold"
                    >
                      Ayukriyam Innovations
                    </a>
                  </p>
                  <p className="text-[#617589] text-base font-normal leading-normal">
                    Co-PI{" "}
                    <a
                      href="https://www.mpragati.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4c669a] font-bold"
                    >
                      mPragati
                    </a>{" "}
                    | India Co-ordinator,{" "}
                    <a
                      href="https://dosa-diagnostics.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4c669a] font-bold"
                    >
                      DOSA
                    </a>
                  </p>
                  <p className="text-[#617c89] text-justify font-normal leading-relaxed mt-4 text-sm sm:text-base">
                    Professor Ravikrishnan Elangovan leads the Molecular Imaging
                    & Diagnostics Lab at the Indian Institute of Technology,
                    Delhi. His research focuses on developing novel molecular
                    diagnostic techniques for early disease detection and
                    treatment monitoring. With over 15 years of experience, he
                    has published extensively in leading scientific journals and
                    received numerous awards for his contributions to the field.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Research Team Grid */}
          <h2 className="text-[22px] font-bold text-[#111618] mb-4 mt-10">
            Research Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {phdScholars.map((person, i) => (
              <FlipCard
                key={i}
                // Simplified image prop access to rely on the map key
                image={person.image}
                {...person}
              />
            ))}
          </div>

          {/* Innovation Team Grid */}
          <h2 className="text-[22px] font-bold text-[#111618] mt-10 mb-4">
            Innovation Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {innovationTeam.map((person, i) => (
              <FlipCard
                key={i}
                // Simplified image prop access to rely on the map key
                image={person.image}
                {...person}
              />
            ))}
          </div>

          {/* Join Us CTA */}
          <div className="flex flex-col items-center text-center py-14 gap-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Interested in joining our team?
            </h1>
            <a
              href="/contactus"
              className="bg-[#4169e1] hover:bg-[#3154b6] text-white rounded-lg px-6 py-3 font-bold text-sm md:text-base transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TheTeam;