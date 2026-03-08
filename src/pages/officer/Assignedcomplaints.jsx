import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOfficerTasksAPI } from '../../services/allAPI';

function Assignedcomplaints() {
  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getOfficerTasksAPI(reqHeader);
      if (result.status === 200) {
        // We extract 'complaints' from the tasks object
        setComplaints(result.data.complaints || []);
      }
    } catch (err) {
      console.error("Failed to fetch complaints:", err);
    }
  };

  return (
    <div className="flex bg-[#F8F9FA] min-h-screen">
      <main className="flex-1 ml-24 p-12">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-5xl font-serif italic tracking-tight text-slate-900">Grievances</h1>
            <p className="text-slate-500 mt-2 font-light tracking-wide uppercase text-[10px]">Active Citizen Complaints — Assigned to You</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-left">Ticket ID</th>
                <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-left">Issue Detail</th>
                <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-left">Status</th>
                <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {complaints.length > 0 ? (
                complaints.map((c) => (
                  <tr key={c._id} className="group hover:bg-slate-50/80 transition-all duration-300">
                    <td className="py-6 px-8">
                      <span className="font-mono text-sm text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        #{c._id.slice(-6).toUpperCase()}
                      </span>
                    </td>
                    <td className="py-6 px-8">
                      <div className="flex flex-col">
                        <span className="text-slate-800 font-medium text-base">{c.title}</span>
                        <span className="text-slate-400 text-xs">{c.category || "General Grievance"}</span>
                      </div>
                    </td>
                    <td className="py-6 px-8">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        c.status === 'Resolved' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-6 px-8 text-right">
                      <button 
                        onClick={() => navigate(`/officer/complaint-action/${c._id}`)}
                        className="text-[11px] font-bold uppercase tracking-widest text-slate-900 hover:text-[#A75020] transition-colors"
                      >
                        Investigate
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-20 text-center font-serif italic text-slate-400">
                    No active grievances assigned to your profile.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Assignedcomplaints;