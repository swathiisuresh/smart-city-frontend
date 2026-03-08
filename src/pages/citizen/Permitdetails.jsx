// Permitdetails.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import CitizenSidebar from '../../components/citizen/CitizenSidebar';

function Permitdetails() {
  const location = useLocation();
  
  // This is where the "Easy Way" magic happens:
  const permit = location.state?.permit;

  // If someone refreshes the page, the state might be lost. 
  // We add a simple check to prevent the app from crashing.
  if (!permit) {
    return (
      <div className="flex justify-center items-center h-screen font-serif italic">
        No permit data found. Please return to the Registry.
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white min-h-screen pt-32 flex flex-col">
        <CitizenSidebar />
        <main className="flex-grow max-w-[1400px] mx-auto px-8 lg:px-16 w-full pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            
            {/* Document Identity */}
            <div className="lg:col-span-4 border-r border-black/5 pr-12">
              <span className="text-[10px] font-mono text-[#A75020]">REF: {permit._id.slice(-8).toUpperCase()}</span>
              <h1 className="text-5xl font-serif italic tracking-tighter mt-4 mb-10">
                {permit.title}
              </h1>
              
              <div className="space-y-6">
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1">Property ID</p>
                  <p className="text-sm font-bold uppercase tracking-tighter">{permit.propertyId}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1">Submission Date</p>
                  <p className="text-sm font-bold uppercase tracking-tighter">
                    {new Date(permit.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1">Application Status</p>
                  <p className="text-sm font-bold uppercase tracking-tighter text-[#A75020]">
                    {permit.status}
                  </p>
                </div>
              </div>
            </div>

            {/* Review Progress */}
            <div className="lg:col-span-8">
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-black pb-4 mb-12">Application Milestones</h3>
              <div className="space-y-10">
                {[
                  { step: "Architectural Validation", status: "Complete", note: "Structural blueprints received." },
                  { step: "Officer Review", status: permit.status === 'Pending' ? "In Progress" : "Complete", note: permit.adminRemarks || "Awaiting final site inspection." },
                  { step: "Final Decision", status: permit.status === 'Approved' || permit.status === 'Rejected' ? "Complete" : "Pending", note: permit.officerRemarks || "Decision pending official signature." }
                ].map((m, i) => (
                  <div key={i} className="flex justify-between items-start group">
                    <div className="flex gap-8">
                      <span className="text-xl font-serif italic text-gray-300">0{i+1}</span>
                      <div>
                        <h4 className="text-lg font-serif">{m.step}</h4>
                        <p className="text-[11px] text-gray-400 mt-1 italic">{m.note}</p>
                      </div>
                    </div>
                    <span className={`text-[9px] uppercase tracking-widest font-bold ${m.status === 'Complete' ? 'text-[#A75020]' : 'text-gray-300'}`}>
                      {m.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Permitdetails;