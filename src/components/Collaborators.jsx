import React from "react";
import "./Home.css";

// 🚀 DIRECT IMPORTS: Import all logo assets directly using relative paths
import IITD_Logo from "../static/assets/IITD.png";
import ICMR_Logo from "../static/assets/ICMR.png";
import MHRD_Logo from "../static/assets/MHRD.png";
import DBT_Logo from "../static/assets/DBT.png";
import DST_Logo from "../static/assets/DST.png";
import ESRC_Logo from "../static/assets/ESRC.png";
import UoE_Logo from "../static/assets/UoE.png";
import RELIANCE_Logo from "../static/assets/RELIANCE.png";
import AIIMS_Logo from "../static/assets/AIIMS.png";
import SJH_Logo from "../static/assets/SJH.png";
import NIB_Logo from "../static/assets/NIB.png";
import NITRD_Logo from "../static/assets/NITRD.png";
import NICPR_Logo from "../static/assets/NICPR.png";
import MAMC_Logo from "../static/assets/MAMC.png";

// Create a lookup map using the imported variables
const logoMap = {
  IITD: IITD_Logo,
  ICMR: ICMR_Logo,
  MHRD: MHRD_Logo,
  DBT: DBT_Logo,
  DST: DST_Logo,
  ESRC: ESRC_Logo,
  UoE: UoE_Logo,
  RELIANCE: RELIANCE_Logo,
  AIIMS: AIIMS_Logo,
  SJH: SJH_Logo,
  NIB: NIB_Logo,
  NITRD: NITRD_Logo,
  NICPR: NICPR_Logo,
  MAMC: MAMC_Logo,
};

const Collaborators = () => {
  const logos = [
    "IITD",
    "ICMR",
    "MHRD",
    "DBT",
    "DST",
    "ESRC",
    "UoE",
    "RELIANCE",
    "AIIMS",
    "SJH",
    "NIB",
    "NITRD",
    "NICPR",
    "MAMC",
  ];

  return (
    <div>
      <h2
        id="collaborators"
        className="text-[#111418] text-lg sm:text-xl font-bold leading-tight px-2 sm:px-4 pb-3 pt-5"
      >
        Our Collaborators
      </h2>
      <p className="text-[#111418] text-sm sm:text-base px-2 sm:px-4 pb-3">
        We are proud to work with leading institutions and partners in our
        research.
      </p>

      <div className="px-2 sm:px-4 py-5 overflow-hidden">
        <div className="scroll-container">
          <div className="scroll-content">
            {logos.concat(logos).map((logo, idx) => (
              <div
                // Ensure key is unique using index as well since logos are duplicated
                key={`${logo}-${idx}`}
                className="flex-shrink-0 w-24 sm:w-32 md:w-40 h-10 sm:h-14 md:h-16 flex items-center justify-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <img
                  // ✅ FIX: Use the imported path from the logoMap
                  src={logoMap[logo]}
                  alt={`${logo} Logo`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};







export default Collaborators;