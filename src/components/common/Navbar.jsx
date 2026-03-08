import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-8 py-6 lg:px-16 flex items-center justify-between">
        
        {/* LOGO: Matching the Sidebar & Register theme */}
        <Link to="/" className="flex items-center gap-4 group">
          <div className="w-8 h-8 border border-[#A75020] rotate-45 flex items-center justify-center group-hover:bg-[#A75020] transition-all duration-500">
            <span className="text-[10px] text-[#0C0502] group-hover:text-white -rotate-45 font-serif font-bold italic">S</span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.5em] font-bold text-[#0C0502]">
            Smart City
          </span>
        </Link>

        {/* NAVIGATION: Minimalist spacing */}
        <nav className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500 hover:text-[#A75020] ${
                location.pathname === link.path ? "text-[#A75020]" : "text-gray-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* ACTIONS: Transparent and Refined */}
        <div className="flex items-center gap-8">
          <Link
            to="/login"
            className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 hover:text-black transition-colors"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-8 py-3 bg-[#0C0502] text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#A75020] transition-all duration-500"
          >
            Get Started
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
