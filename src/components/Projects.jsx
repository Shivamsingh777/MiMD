import React, { useState } from "react";
// Removed Menu, X import as they are part of the original inline header which we are replacing with Navbar
import { Menu, X } from "lucide-react"; // Keeping these imports in case they are used elsewhere in the data block
import "../index.css"; // Tailwind + scroll animation CSS
// Import Navbar and Footer from the home context
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Home.css"; // Assuming this contains any custom styles needed for the font/layout

// ==================== 1. IMAGE IMPORTS & LOOKUP MAP ====================

// Direct imports of all static assets (KEEPING THESE AS IS)
import logoImage from "../static/assets/logo.png";
import IITD_Logo from '../static/assets/IITD.png';
import ICMR_Logo from '../static/assets/ICMR.png';
import MHRD_Logo from '../static/assets/MHRD.png';
import DBT_Logo from '../static/assets/DBT.png';
import DST_Logo from '../static/assets/DST.png';
import ESRC_Logo from '../static/assets/ESRC.png';
import UoE_Logo from '../static/assets/UoE.png';
import RELIANCE_Logo from '../static/assets/RELIANCE.png';
import AIIMS_Logo from '../static/assets/AIIMS.png';
import SJH_Logo from '../static/assets/SJH.png';
import NIB_Logo from '../static/assets/NIB.png';
import NITRD_Logo from '../static/assets/NITRD.png';
import NICPR_Logo from '../static/assets/NICPR.png';
import MAMC_Logo from '../static/assets/MAMC.png';
import Collaborators from "./Collaborators";

// Lookup map for efficient logo access (KEEPING THIS AS IS)
const logoMap = {
  "IITD": IITD_Logo,
  "ICMR": ICMR_Logo,
  "MHRD": MHRD_Logo,
  "DBT": DBT_Logo,
  "DST": DST_Logo,
  "ESRC": ESRC_Logo,
  "UoE": UoE_Logo,
  "RELIANCE": RELIANCE_Logo,
  "AIIMS": AIIMS_Logo,
  "SJH": SJH_Logo,
  "NIB": NIB_Logo,
  "NITRD": NITRD_Logo,
  "NICPR": NICPR_Logo,
  "MAMC": MAMC_Logo,
};

// ==================== 2. DATA DEFINITION ====================

const projects = [ // KEEPING THIS DATA AS IS
  {
    title:
      "Development of Technologies for Epidemiological Diseases-ICMR-DHR Medtech Product Development Acceleration Gateway of India (mPRAGATI)",
    role: "Co-PI",
    collab: "ICMR",
    status: "Ongoing",
  },
  {
    title:
      "Advanced centre for clinical evaluation of Diagnostics of National Importance (Centre of Excellence)",
    role: "Co-PI",
    collab: "ICMR",
    status: "Ongoing",
  },
  {
    title:
      "Automated cartridge-based molecular assay for the screening and confirmation of Tuberculosis infection from saliva samples",
    role: "PI",
    collab: "ICMR",
    status: "Ongoing",
  },
  {
    title:
      "Development and validation of a lab-on-a-chip integrated DNA extraction and LAMP-based detection of high-risk HPV genotypes.",
    role: "PI",
    collab: "ICMR",
    status: "Ongoing",
  },
  {
    title:
      "DOSA Urinary Tract Infection Diagnostic for Low and Middle Income Countries",
    role: "Co-PI",
    collab: "LifeARC, UK",
    status: "Completed",
  },
  {
    title: "Catalysing diagnostics innovation from benchside to bedside",
    role: "PI",
    collab: "MHRD-SPARC",
    status: "Completed (Sep 2023)",
  },
  {
    title:
      "DOSA: Diagnostics for One health and User driven solutions for AMR",
    role: "Co-PI",
    collab: "DBT-ESRC",
    status: "Completed (December 2022)",
  },
  {
    title:
      "Development of an affordable, automated, and field deployable, point of care and contained system for rapid diagnosis of TB caused by Mycobacterium tuberculosis",
    role: "PI",
    collab: "MHRD",
    status: "Completed (February 2020)",
  },
  {
    title:
      "Direct Detection of Enteric Fever in Blood by Evanescent Wave Optical Illumination",
    role: "Co-PI",
    collab: "DBT",
    status: "Completed (September 2017)",
  },
  {
    title:
      "Development of a Novel Magnetic Tweezer to Measure Torque in Bacterial Flagella Motor",
    role: "PI",
    collab: "DBT",
    status: "Completed (June 2016)",
  },
  {
    title: "In Vitro Reconstitution of Muscle Contraction",
    role: "PI",
    collab: "DST",
    status: "Completed (June 2015)",
  },
  {
    title:
      "Development of single molecule fluorescence techniques to study molecular motors",
    role: "PI",
    collab: "IIT Delhi",
    status: "Completed (July 2011)",
  },
];

const collaborators = [ // KEEPING THIS DATA AS IS
  "IITD", "ICMR", "MHRD", "DBT", "DST", "ESRC", "UoE", "RELIANCE",
  "AIIMS", "SJH", "NIB", "NITRD", "NICPR", "MAMC"
];

// ==================== 3. UTILITY COMPONENTS ====================

/**
 * Utility component for displaying a colored status badge. (KEEPING THIS AS IS)
 */
const StatusBadge = ({ status }) => {
  // Updated classes to match the colors used in Home.jsx for better consistency (blue for active, muted for completed)
  let colorClasses = "bg-[#f3f4f6] text-[#617589]"; // Default/Gray
  if (status.includes("Ongoing")) {
    colorClasses = "bg-[#e5f0fa] text-[#1380ec]"; // Blue from Home.jsx button/link hover
  } else if (status.includes("Completed")) {
    colorClasses = "bg-[#f3f4f6] text-[#617589]"; // Muted gray/text from Home.jsx
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-semibold leading-none rounded-full ${colorClasses}`}
    >
      {status}
    </span>
  );
};


// ==================== 4. MAIN PROJECTS COMPONENT ====================

const Projects = () => {
  // Removed useState(menuOpen) and the mobile logic since we are using the imported Navbar component
  // const [menuOpen, setMenuOpen] = useState(false); 

  return (
    <div
      className="relative flex flex-col min-h-screen w-full bg-white overflow-x-hidden"
      // Replicating the font-family style from Home.jsx
      style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
    >
      {/* 4.1. Header: USING NAVBAR COMPONENT FROM HOME.JSX */}
      <Navbar /> 
      {/* Removed Mobile Nav Dropdown logic */}

      {/* 4.2. Main Content Area: Using flex-1 justify-center on main to center content */}
      <main className="flex flex-1 justify-center py-8 sm:py-10">
        {/* Inner wrapper: Uses px-[5%] for consistent horizontal spacing */}
        <div className="flex flex-col max-w-[100%] w-full flex-1 px-[5%]">
          {/* Page Title & Intro: Removed redundant inner horizontal padding */}
          <h1 className="text-[#111618] text-2xl sm:text-3xl font-bold leading-tight pb-3 pt-5">
          Research Projects
          </h1>
          <p className="text-[#617589] text-sm sm:text-base text-justify leading-relaxed mb-6">
            Our lab is actively engaged in several cutting-edge projects focused on developing and applying
            advanced molecular imaging and diagnostic techniques. These are driven by grants from leading
            national and international organizations.
          </p>

          {/* Projects Table: Removed redundant inner horizontal padding */}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-[#111418] divide-y divide-[#e5e7eb] border border-[#e5e7eb] rounded-xl overflow-hidden shadow-md">
              <thead className="bg-[#f9fafb] text-xs md:text-sm uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold w-2/5 text-[#111418]">
                    Project Title
                  </th>
                  <th className="px-4 py-3 text-left font-semibold w-[10%] text-[#111418]">Role</th>
                  <th className="px-4 py-3 text-left font-semibold w-1/4 text-[#111418]">
                    Funder / Collaborator
                  </th>
                  <th className="px-4 py-3 text-left font-semibold w-[15%] text-[#111418]">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#e5e7eb]">
                {projects.map((p, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-50 transition text-sm"
                  >
                    <td className="px-4 py-4 font-medium text-[#111418]">
                      {p.title}
                    </td>
                    <td className="px-4 py-4 text-[#617589]">{p.role}</td>
                    <td className="px-4 py-4 text-[#617589]">{p.collab}</td>
                    <td className="px-4 py-4">
                      <StatusBadge status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Collaborators Section: Removed redundant inner horizontal padding */}
          <div className="mt-10 mb-5">
            <Collaborators />
          </div>
        </div>
      </main>

      {/* 4.3. Footer: USING FOOTER COMPONENT FROM HOME.JSX */}
      <Footer /> 
    </div>
  );
};

export default Projects;