import React from 'react'

function Officerprofile() {
  return (
    <div>
      <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-24 p-12 lg:p-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            
            {/* Identity Card */}
            <div className="lg:col-span-4 bg-[#0C0502] p-12 text-white">
              <div className="mb-20">
                <div className="w-20 h-20 bg-zinc-800 rounded-full mb-8 border border-white/10 flex items-center justify-center font-serif text-3xl italic">V</div>
                <h2 className="text-3xl font-serif italic">Officer <br /> Vance Richards</h2>
                <p className="text-[10px] font-mono text-[#A75020] mt-2 uppercase">Badge #992-ARC</p>
              </div>
              <div className="pt-12 border-t border-white/10 space-y-4">
                <p className="text-[9px] uppercase tracking-widest text-gray-500">Department</p>
                <p className="text-sm font-bold tracking-widest uppercase">Urban Architecture</p>
              </div>
            </div>

            {/* Officer Credentials Form */}
            <div className="lg:col-span-8 bg-white p-12 border border-black/5">
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-black pb-4 mb-12">Professional Credentials</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400">Official Email</label>
                  <p className="text-lg font-serif italic">v.richards@city.gov</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400">Authorization Level</label>
                  <p className="text-lg font-serif italic">Level 04 — Senior Auditor</p>
                </div>
              </div>

              {/* Digital Signature Section */}
              <div className="pt-12 border-t border-black/5">
                <label className="text-[10px] uppercase tracking-[0.4em] font-bold mb-8 block">Digital Signature (Cryptographic)</label>
                <div className="h-32 bg-[#F4F4F4] border border-black/5 flex items-center justify-center relative overflow-hidden group">
                  <p className="text-3xl font-serif italic text-gray-300 pointer-events-none select-none">Vance Richards</p>
                  <div className="absolute inset-0 hover:bg-white/40 transition-colors cursor-crosshair flex items-center justify-center">
                    <span className="text-[9px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100">Update Signature</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </div>
  )
}

export default Officerprofile
