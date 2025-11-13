import React, { useState } from "react";
import { Link, Menu, X } from "lucide-react";
import logoImage from "../static/assets/logo.png"; // Assuming this path is correct

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Define navigation links. "Research" uses a hash link for smooth scrolling.
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Research", href: "/research" }, 
    { name: "Projects", href: "/projects" },
    { name: "The Team", href: "/theteam" },
    { name: "Media", href: "/media" },
    { name: "Contact Us", href: "/contactus" },
  ];

  // Function to handle smooth scrolling for internal links
  const handleLinkClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMenuOpen(false); // Close mobile menu on click
  };

  return (
    <header className="flex items-center justify-between border-b border-solid border-b-[#f0f3f4] px-[5%] py-4 relative">
      {/* Logo + Title */}

      <div className="flex items-center gap-3 sm:gap-4 text-[#111618] ">
        {/* The link functionality is now added here, replacing the original div */}
        <a
          href="/home"
          onClick={(e) => handleLinkClick(e, "/home")}
          className="w-10 h-10 flex-shrink-0 cursor-pointer"
        >
          <img
            src={logoImage}
            alt="MiMD Logo"
            className="h-full w-full object-contain"
          />
        </a>
        <div>
          <h3 className="text-[#111618] text-base sm:text-lg font-bold leading-tight tracking-[-0.015em]">
            Molecular Imaging & Diagnostics Lab
          </h3>
          <p className="text-[#111618] text-xs sm:text-sm leading-tight tracking-[-0.015em]">
            Indian Institute of Technology, Delhi
          </p>
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-6 lg:gap-9">
        {navLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => handleLinkClick(e, item.href)}
            className="text-[#111618] text-sm sm:text-base font-medium hover:text-[#1380ec] transition"
          >
            {item.name}
          </a>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-[#111618] focus:outline-none"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-full right-0 left-0 bg-white border-t border-[#e5e7eb] shadow-md flex flex-col items-center py-4 z-50 animate-slideDown">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="text-[#111618] text-base font-medium py-2 hover:text-[#1380ec] transition"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;