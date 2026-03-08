import React from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineOfficeBuilding,
  HiOutlineClipboardCheck,
  HiOutlineChatAlt2,
  HiOutlineShieldCheck,
  HiArrowRight,
} from "react-icons/hi";

const Home = () => {
  return (
    <div className="bg-[#F4F4F4] text-[#0C0502] font-sans selection:bg-[#A75020] selection:text-white">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-[#A75020] uppercase font-bold">
              Digital Governance 2.0
            </span>
            <h1 className="mt-8 text-6xl md:text-8xl font-serif leading-[0.9] tracking-tighter">
              Civic Services <br />
              <span className="italic font-light text-gray-400 text-5xl md:text-7xl block mt-4">
                Redefined for Elegance
              </span>
            </h1>
            <p className="mt-10 text-lg text-gray-600 max-w-md leading-relaxed">
              Experience a unified platform where permits and public reports 
              are handled with the precision of premium design.
            </p>
            <div className="mt-12 flex items-center gap-8">
              <Link
                to="/register"
                className="px-10 py-4 bg-[#0C0502] text-white text-xs uppercase tracking-widest hover:bg-[#A75020] transition-colors duration-500"
              >
                Get Started
              </Link>
              <Link
                to="/services"
                className="group flex items-center gap-3 text-xs uppercase tracking-widest font-bold"
              >
                Explore Services <HiArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
          
          {/* Hero Image - Visualizing a clean "City Interior" */}
          <div className="relative h-[600px] bg-gray-200 overflow-hidden group">
             <img 
               src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
               alt="Modern Architecture"
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
             />
             <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 max-w-xs">
                <p className="text-[10px] uppercase tracking-widest text-[#A75020] mb-2 font-bold">Current Status</p>
                <p className="text-sm font-serif">98% of city permits processed digitally this month.</p>
             </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES / ICON GRID ================= */}
      <section className="py-32 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-serif max-w-md">Our Core Infrastructure</h2>
            <p className="text-xs uppercase tracking-widest text-gray-400 pb-2">01 — Services</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-black/10">
            {[
              { icon: HiOutlineClipboardCheck, label: "Digital Permits", desc: "Automated approval workflows." },
              { icon: HiOutlineOfficeBuilding, label: "City Departments", desc: "Direct access to local governance." },
              { icon: HiOutlineChatAlt2, label: "Public Issues", desc: "Real-time reporting and tracking." },
              { icon: HiOutlineShieldCheck, label: "Secure Workflow", desc: "Blockchain-backed data security." },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#F4F4F4] p-12 hover:bg-white transition-colors duration-500 group"
              >
                <item.icon className="text-4xl stroke-1 text-gray-400 group-hover:text-[#A75020] transition-colors" />
                <h3 className="mt-8 text-xl font-serif tracking-tight">{item.label}</h3>
                <p className="mt-4 text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EDITORIAL SHOWCASE (HOW IT WORKS) ================= */}
      <section className="bg-[#0C0502] py-32 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-4">
                  <div className="h-64 bg-zinc-800 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover opacity-50" alt="Process" />
                  </div>
                  <div className="h-40 bg-[#A75020] flex items-center justify-center">
                    <span className="text-6xl font-serif">24/7</span>
                  </div>
               </div>
               <div className="pt-12">
                  <div className="h-80 bg-zinc-800 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover opacity-50" alt="Interior" />
                  </div>
               </div>
            </div>
            
            <div>
              <h2 className="text-5xl font-serif leading-tight">The Art of Seamless <br /> Interaction</h2>
              <div className="mt-16 space-y-12">
                {[
                  { n: "01", t: "Create Identity", d: "Securely register your digital citizen profile." },
                  { n: "02", t: "Submit Request", d: "A streamlined interface for all your civic needs." },
                  { n: "03", t: "Direct Resolution", d: "Track progress through a beautiful, clean timeline." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-8 border-b border-white/10 pb-8">
                    <span className="text-[#A75020] font-bold tracking-tighter">{step.n}</span>
                    <div>
                      <h4 className="text-lg font-serif mb-2">{step.t}</h4>
                      <p className="text-gray-400 text-sm">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS (MINIMAL) ================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { value: "500+", label: "Permits Approved" },
              { value: "1,200+", label: "Issues Resolved" },
              { value: "25+", label: "Departments" },
              { value: "95%", label: "Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="text-left border-l border-black/10 pl-8">
                <p className="text-5xl font-serif tracking-tighter">{stat.value}</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#A75020] font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-40 bg-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-serif leading-tight tracking-tighter">
            Elevate Your <br /> Civic Experience
          </h2>
          <p className="mt-10 text-gray-500 max-w-md mx-auto leading-relaxed">
            Transition to a world where city management feels as refined as a premium gallery.
          </p>
          <div className="mt-16">
            <Link
              to="/register"
              className="px-16 py-6 bg-[#0C0502] text-white text-xs uppercase tracking-[0.3em] hover:bg-[#A75020] transition-all duration-700"
            >
              Join the Future
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;