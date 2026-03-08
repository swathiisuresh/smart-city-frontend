import React, { useEffect, useState } from 'react'
import CitizenSidebar from '../../components/citizen/CitizenSidebar';
import { getMyComplaintsAPI } from '../../services/allAPI';

function Mycomplaints() {
  // 1. Initialize state for complaints
  const [complaints, setComplaints] = useState([]);

  // 2. Fetch data on component mount
  useEffect(() => {
    fetchUserComplaints();
  }, []);

  const fetchUserComplaints = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      };

      try {
        const result = await getMyComplaintsAPI(reqHeader);
        if (result.status === 200) {
          setComplaints(result.data.data); // result.data.data is the array from your controller
        }
      } catch (err) {
        console.error("Error fetching complaints:", err);
      }
    }
  };

  const downloadResolution = (complaint) => {
  if (!complaint || complaint.status !== 'Resolved') {
    // If you don't have toast imported, you can use alert or console.log
    alert("Resolution is only available for resolved grievances.");
    return;
  }

  const reportContent = `
      OFFICIAL GRIEVANCE RESOLUTION REPORT
      ------------------------------------
      Ticket ID: #${complaint._id.slice(-6).toUpperCase()}
      Title: ${complaint.title}
      Category: ${complaint.category}
      
      CITIZEN DESCRIPTION:
      ${complaint.description}
      
      OFFICIAL OFFICER REMARKS:
      ${complaint.officerRemarks || "The issue has been addressed by the department."}
      
      STATUS: ${complaint.status}
      DATE OF RESOLUTION: ${new Date(complaint.updatedAt).toLocaleDateString()}
      ------------------------------------
      City Management System - Official Document
  `;

  const element = document.createElement("a");
  const file = new Blob([reportContent], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = `Resolution_${complaint._id.slice(-6)}.txt`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

  return (
    <div>
      <div className="bg-[#F4F4F4] min-h-screen flex flex-col pt-32">
        <CitizenSidebar />
        <main className="flex-grow max-w-[1400px] mx-auto px-8 lg:px-16 w-full pb-20">
          <header className="mb-20">
            <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">Records</span>
            <h1 className="text-6xl font-serif italic tracking-tighter mt-4">My Grievances</h1>
          </header>

          <div className="grid grid-cols-1 gap-6">
            {complaints.length > 0 ? (
              complaints.map((c) => (
                <div key={c._id} className="bg-white p-10 flex flex-col md:flex-row justify-between items-center group hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-center gap-10">
                    {/* Status Indicator Color */}
                    <div className={`w-2 h-2 rounded-full ${c.status === 'Resolved' ? 'bg-green-500' :
                        c.status === 'In Progress' ? 'bg-blue-400' : 'bg-[#A75020]'
                      }`} />

                    <div>
                      <span className="text-[9px] font-mono text-gray-400 uppercase">
                        {c._id.slice(-6).toUpperCase()} — {c.category}
                      </span>
                      <h3 className="text-2xl font-serif group-hover:italic transition-all uppercase tracking-tight">
                        {c.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-12 mt-6 md:mt-0">
                    <div className="text-right flex flex-col items-end">
                      <span className="text-[10px] uppercase tracking-widest font-bold">{c.status}</span>
                      <span className="text-[8px] text-gray-400 mt-1">
                        {new Date(c.createdAt).toLocaleDateString('en-GB')}
                      </span>
                    </div>

                    {c.status === 'Resolved' && (
                      <button
                        onClick={() => downloadResolution(c)}
                        className="flex items-center gap-2 px-6 py-3 bg-[#A75020] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-all rounded-sm shadow-lg"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download Resolution
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-20 text-center border border-dashed border-black/10">
                <p className="font-serif italic text-gray-400">Your grievance history is currently empty.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Mycomplaints