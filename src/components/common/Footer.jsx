import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0C0502] text-white py-12 px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 pb-12 border-b border-white/10">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-6">
            <div className="w-7 h-7 border border-[#A75020] rotate-45 flex items-center justify-center">
              <span className="text-[9px] text-white -rotate-45 font-serif font-bold italic">S</span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold leading-none mb-1">Smart City</p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-light italic">Digital Infrastructure</p>
            </div>
          </div>

          {/* Minimal Links */}
          <nav className="flex flex-wrap gap-x-10 gap-y-4">
            {['Services', 'Governance', 'Privacy', 'Contact'].map((item) => (
              <Link 
                key={item} 
                to={`/${item.toLowerCase()}`} 
                className="text-[10px] uppercase tracking-[0.3em] text-gray-400 hover:text-[#A75020] transition-colors duration-500"
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Utility Row */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8">
          <p className="text-[8px] uppercase tracking-[0.5em] text-gray-600">
            © 2026 Smart City. All Rights Reserved.
          </p>
          
          {/* Subtle Version Label */}
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <span className="text-[8px] uppercase tracking-[0.3em] text-gray-700 font-mono italic">v2.0.4 — Internal Registry</span>
            <div className="flex gap-4">
              {['Tw', 'Li', 'In'].map(s => (
                <Link key={s} to="/" className="text-[9px] text-gray-500 hover:text-white transition-colors">{s}</Link>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
