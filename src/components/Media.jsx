import React, { useState } from 'react';
import { Menu, X } from "lucide-react"; // Import icons for mobile menu

// Assuming the logo is available at this relative path
import logoImage from '../static/assets/logo.png'; 
import Navbar from './Navbar';
import Footer from './Footer';

const Media = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    // Define navigation items with their display name and target URL
    const navItems = [
        { name: "Home", href: "https://web.iitd.ac.in/~elangovan/index.html" },
        { name: "Research", href: "https://web.iitd.ac.in/~elangovan/templates/research.html" },
        { name: "Projects", href: "https://web.iitd.ac.in/~elangovan/templates/projects.html" },
        { name: "The Team", href: "https://web.iitd.ac.in/~elangovan/templates/about.html" },
        { name: "Media", href: "https://mimd.in/templates/media.html" },
        { name: "Contact Us", href: "https://web.iitd.ac.in/~elangovan/templates/contact.html" },
    ];

    return (
        <div 
            className="relative flex h-auto min-h-screen w-full flex-col bg-white group/design-root overflow-x-hidden"
            style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
        >
            <div className="layout-container flex h-full grow flex-col">
                
                {/* Header (Refactored to match Navbar component styling/behavior) */}
               <Navbar />

                {/* Mobile Menu (Matching Navbar component styling/behavior) */}
                {menuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-200 flex flex-col items-center gap-4 py-4 text-gray-700 font-medium shadow-md">
                        {navItems.map((item, i) => (
                            <a
                                key={i}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className={`hover:text-blue-600 transition-colors ${item.name === "Media" ? 'text-[#4c669a] font-bold' : ''}`}
                                target={item.href.startsWith('http') ? "_blank" : "_self"}
                                rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                )}

                {/* Main Content (Retained original content) */}
                <main className="flex flex-col items-center justify-center grow py-20 px-[5%]">
                    <div className="text-center max-w-[1200px] w-full">
                        <h1 className="text-3xl font-bold text-[#111618] mb-4">Under Development</h1>
                        <p className="text-lg text-[#617c89]">
                            We're working hard to bring you the media content. Please check back soon!
                        </p>
                    </div>
                </main>
                
                {/* Footer (Retained original content, updated styling) */}
                <Footer />
            </div>
        </div>
    );
};

export default Media;