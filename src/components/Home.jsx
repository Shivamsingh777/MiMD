import React, { useEffect } from "react";
import Collaborators from "./Collaborators";
import Navbar from "./Navbar"; // Imported Header
import Footer from "./Footer"; // Imported Footer
import "./Home.css";

// Import assets (Hero and Focus Areas images)
import heroBg from "../static/assets/hero-bg.png";
import focus1 from "../static/assets/focus-1.jpg";
import focus2 from "../static/assets/focus-2.jpg";
import focus3 from "../static/assets/focus-3.jpg";

const Home = () => {
  // useEffect handles the smooth scroll for the "Explore Our Research" button
  useEffect(() => {
    const btn = document.getElementById("explore-research-btn");

    const scrollToFocusAreas = () => {
      const focusArea = document.getElementById("focus-areas");
      if (focusArea) focusArea.scrollIntoView({ behavior: "smooth" });
    };

    if (btn) {
      btn.addEventListener("click", scrollToFocusAreas);
    }

    return () => {
      if (btn) btn.removeEventListener("click", scrollToFocusAreas);
    };
  }, []);

  // Define focus areas data (Data lives in the main component)
  const focusAreasData = [
    {
      title: "Imaging Assays",
      image: focus1,
      text: "We're merging cutting-edge AI with whole-slide imaging for faster, automated diagnoses.",
    },
    {
      title: "Molecular Assays",
      image: focus2,
      text: "We develop ultra-sensitive molecular tools ensuring contamination-free, rapid, and reliable results.",
    },
    {
      title: "Point of Care Assays",
      image: focus3,
      text: "We design low-cost, rapid diagnostic devices deployable at the patient’s bedside for immediate results.",
    },
  ];

  // Component for rendering a single focus area
  const FocusAreaCard = ({ area }) => (
    <div className="flex flex-col flex-1 bg-white border border-[#e5e7eb] rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div
        className="w-full aspect-video bg-center bg-cover"
        style={{ backgroundImage: `url(${area.image})` }}
      ></div>
      <div className="p-4 flex flex-col gap-2">
        <p className="text-[#111418] text-base sm:text-lg font-bold">{area.title}</p>
        <p className="text-[#617589] text-sm sm:text-base text-justify">{area.text}</p>
      </div>
    </div>
  );

  return (
    <div
      className="relative flex min-h-screen w-full flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
    >
      {/* Header */}
      <Navbar />

      {/* Hero + Mission + Focus Areas */}
      <section className="px-[5%] flex flex-1 justify-center py-8 sm:py-10">
        <div className="flex flex-col max-w-[100%] w-full flex-1">
          {/* Hero Section */}
   <div
  className="flex flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-lg items-start justify-end px-5 sm:px-10 pt-32 sm:pt-40 pb-10 sm:pb-16"
  style={{
    backgroundImage:
      `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url(${heroBg})`,
  }}
>
  <div className="flex mt-[10%] flex-col gap-2 text-left">
    <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-[-0.02em]">
      Molecular Imaging and Diagnostics Laboratory
    </h1>
    <h2 className="text-white text-sm sm:text-base md:text-lg font-normal leading-normal">
      Department of Biochemical Engineering and Biotechnology, IIT Delhi
    </h2>
  </div>
  <button
    id="explore-research-btn"
    className="mt-4 sm:mt-6 flex items-center justify-center h-10 sm:h-12 px-4 sm:px-6 rounded-lg bg-[#1380ec] text-white text-sm sm:text-base font-bold hover:bg-[#0f6fd3] transition"
  >
    Explore Our Research
  </button>
</div>

          {/* Mission Section */}
          <div className="mt-8 sm:mt-10 px-2 sm:px-4">
            <p className="text-[#111418] text-sm sm:text-base text-justify leading-relaxed pb-3">
              Our mission is to democratize healthcare. We engineer rapid, accurate, and low-cost diagnostics to bring
              sophisticated infectious disease detection out of the central lab and directly to low-resource communities.
              We're building a world where a timely diagnosis is a universal right, not a luxury.
            </p>

            <h2 className="text-[#111418] text-lg sm:text-xl font-bold pb-3 pt-5">
              Breaking Down Barriers to Global Health
            </h2>
            <p className="text-[#111418] text-sm sm:text-base text-justify leading-relaxed pb-3">
              Traditional diagnostics are often a bottleneck: they're expensive, slow, and dependent on complex
              infrastructure and highly-trained staff. These limitations delay treatment and cost lives. Our lab is
              changing this. We engineer breakthrough solutions that eliminate the hurdles of manual preparation,
              contamination risk, and infrastructure demands, making diagnostics fast, simple, and reliable for everyone.
            </p>
          </div>

          {/* Focus Areas */}
          <h2
            id="focus-areas"
            className="text-[#111418] text-lg sm:text-xl font-bold leading-tight px-2 sm:px-4 pb-3 pt-5"
          >
            Our Focus Areas
          </h2>

          <div className="flex flex-col md:flex-row gap-5 sm:gap-6 p-2 sm:p-4">
            {focusAreasData.map((area, idx) => (
              <FocusAreaCard key={idx} area={area} />
            ))}
          </div>

          {/* Collaborators Section */}
          <Collaborators />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;