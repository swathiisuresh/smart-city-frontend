import React from 'react'
import { HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import CitizenSidebar from '../../components/citizen/CitizenSidebar';
function Complaintdetails() {
  return (
    <div>
      <div className="bg-white min-h-screen pt-32 flex flex-col">
        <CitizenSidebar/>
      <main className="flex-grow max-w-[1400px] mx-auto px-8 lg:px-16 w-full pb-32">
        
        {/* Case Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/5 pb-12">
          <div>
            <span className="text-[10px] font-mono text-[#A75020] uppercase tracking-widest">Case ID: GRV-2026-441</span>
            <h1 className="text-5xl font-serif italic tracking-tighter mt-4">Water Main Leakage</h1>
          </div>
          <div className="text-right mt-6 md:mt-0">
            <span className="bg-[#0C0502] text-white px-6 py-2 text-[10px] uppercase tracking-[0.3em]">Status: Dispatched</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Left: Investigation Details */}
          <div className="lg:col-span-7 space-y-16">
            <div className="aspect-video bg-zinc-100 grayscale flex items-center justify-center border border-black/5 overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1542010589005-d1eacc3918f2?auto=format&fit=crop&q=80&w=1000" alt="Evidence" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
            </div>

            <div className="space-y-6">
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-black pb-4">Incident Narrative</h3>
              <p className="font-light text-lg leading-relaxed italic text-gray-600">
                "Observed significant water overflow at the corner of 5th and Madison. The pressure has caused asphalt degradation over a 2-meter radius."
              </p>
            </div>
          </div>

          {/* Right: Resolution Timeline */}
          <div className="lg:col-span-5 border-l border-black/5 pl-12">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-12">Action Log</h3>
            <div className="relative space-y-12">
              <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-black/5 ml-[5px]"></div>
              
              {[
                { time: "Today, 10:30 AM", msg: "Technical team dispatched to site.", actor: "Dept. of Utilities" },
                { time: "Yesterday, 04:15 PM", msg: "Complaint verified and categorized.", actor: "System Automator" },
                { time: "Yesterday, 04:10 PM", msg: "Report logged by Citizen.", actor: "Initial Entry" }
              ].map((log, i) => (
                <div key={i} className="relative pl-10">
                  <div className="absolute left-0 top-1.5 w-[11px] h-[11px] bg-white border-2 border-[#A75020] rounded-full"></div>
                  <p className="text-[9px] font-mono text-[#A75020] mb-1 uppercase tracking-tighter">{log.time}</p>
                  <p className="text-sm font-bold uppercase tracking-tight mb-1">{log.msg}</p>
                  <p className="text-[10px] text-gray-400 italic font-light">{log.actor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
    </div>
  )
}

export default Complaintdetails
