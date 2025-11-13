import React, { useState } from 'react';
import { Menu, X } from "lucide-react"; // Import necessary icons
import logoImage from "../static/assets/logo.png";
import Navbar from './Navbar';
import Footer from './Footer';

const Contact = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = ["Home", "Research", "Projects", "The Team", "Media", "Contact Us"];

  // Function to generate href path (e.g., "Contact Us" -> "/contactus")
  const getPath = (item) => `/${item.toLowerCase().replace(/\s+/g, "")}`;

  return (
    <div 
      className="relative flex h-auto min-h-screen w-full flex-col bg-white group/design-root overflow-x-hidden"
      style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        
        {/* Header (Modified for Responsiveness) */}
       <Navbar />
        
        {/* Mobile Navigation Menu (Conditionally Rendered) */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 flex flex-col items-center gap-4 py-4 text-gray-700 font-medium shadow-md z-40">
            {navItems.map((item, i) => (
              <a
                key={i}
                href={getPath(item)}
                onClick={() => setMenuOpen(false)} // Close menu on link click
                className="hover:text-blue-600 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        )}

        {/* Main Content Area: Removed outer px-* padding, relies on inner max-width container for content spacing. */}
        <div className="flex flex-1 justify-center py-5">
          
          {/* Content Container: Added safety padding (px-4 sm:px-6) and ensured it takes full width up to max-w. */}
          <div className="layout-content-container flex flex-col max-w-[960px] w-full flex-1 px-4 sm:px-6">
            
            {/* Title and Description: Removed redundant horizontal padding (p-4 -> py-4) */}
            <div className="flex flex-wrap justify-between gap-3 py-4">
              <div className="flex min-w-72 flex-col gap-3">
                <p className="text-[#111418] tracking-light text-[32px] font-bold leading-tight">Get in Touch</p>
                <p className="text-[#617589] text-sm font-normal leading-normal">
                  We welcome inquiries about our research, and potential collaborations. Please use the
                  information below to contact us.
                </p>
              </div>
            </div>
            
            {/* Contact Details Grid: Removed redundant horizontal padding (p-4 -> px-0) */}
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="flex flex-col gap-1 py-4 pl-2">
                <p className="text-[#617589] text-sm font-normal leading-normal">Principal Investigator</p>
                <p className="text-[#111418] text-sm font-normal leading-normal">Prof. Ravi Krishnan Elangovan</p>
              </div>
              <div className="flex flex-col gap-1 py-4 pl-2">
                <p className="text-[#617589] text-sm font-normal leading-normal">Lab Name</p>
                <p className="text-[#111418] text-sm font-normal leading-normal">
                  Molecular Imaging and Diagnostics Laboratory
                </p>
              </div>
              <div className="flex flex-col gap-1 border-t border-solid border-t-[#dbe0e6] py-4 pl-2">
                <p className="text-[#617589] text-sm font-normal leading-normal">Address</p>
                <p className="text-[#111418] text-sm font-normal leading-normal">
                  328, Block I, Department of Biochemical Engineering and Biotechnology, Indian Institute of Technology
                  Delhi, New Delhi
                </p>
              </div>
              <div className="flex flex-col gap-1 border-t border-solid border-t-[#dbe0e6] py-4 pl-2">
                <p className="text-[#617589] text-sm font-normal leading-normal">Email</p>
                <p className="text-[#111418] text-sm font-normal leading-normal">elangovan@dbeb.iitd.ac.in</p>
              </div>
              <div className="flex flex-col gap-1 border-t border-solid border-t-[#dbe0e6] py-4 pl-2">
                <p className="text-[#617589] text-sm font-normal leading-normal">Phone</p>
                <p className="text-[#111418] text-sm font-normal leading-normal">+91-11-2659-1057</p>
              </div>
              <div className="flex flex-col gap-1 border-t border-solid border-t-[#dbe0e6] py-4 pl-2">
                {/* Empty column */}
              </div>
            </div>
          </div>
        </div>
        
        {/* Map Section: Adjusted for full-width responsiveness, centered up to max-w. */}
        <div className="w-full flex justify-center py-10" style={{ height: '700px' }}>
          <div className="border border-gray-300 rounded-lg overflow-hidden w-full max-w-[960px] mx-4 sm:mx-6">
            <iframe
              title="Location Map"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2528.8790650487845!2d77.19305886775307!3d28.54526259945977!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1df604d9d223%3A0xa0152dedab2a1135!2sDepartment%20of%20Biochemical%20Engineering%20and%20Biotechnology!5e0!3m2!1sen!2sin!4v1761918016675!5m2!1sen!2sin"
              width="100%" 
              height="600" 
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
      
      {/* Footer */}
     <Footer />
    </div>
  );
};

export default Contact;