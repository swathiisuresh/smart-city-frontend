import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOfficerTasksAPI } from '../../services/allAPI';

function Permitrequests() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getOfficerTasksAPI(reqHeader);

      // IMPORTANT: result.data contains { success: true, permits: [], complaints: [] }
      if (result.data && result.data.success) {
        setRequests(result.data.permits);
      }
    } catch (err) {
      console.error("API Call Failed:", err);
    }
  };
  return (
    <div className="flex bg-[#F8F9FA] min-h-screen">
    <main className="flex-1 ml-24 p-12">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-5xl font-serif italic tracking-tight text-slate-900">Permit Requests</h1>
          <p className="text-slate-500 mt-2 font-light tracking-wide uppercase text-[10px]">Officer Review Portal — City Management</p>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 block uppercase tracking-widest">Total Assigned</span>
          <span className="text-3xl font-mono text-slate-800">{requests.length.toString().padStart(2, '0')}</span>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-left">Reference ID</th>
              <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-left">Applicant Details</th>
              <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-left">Status</th>
              <th className="py-5 px-8 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {requests.length > 0 ? (
              requests.map((r) => (
                <tr key={r._id} className="group hover:bg-slate-50/80 transition-all duration-300">
                  {/* ID Column */}
                  <td className="py-6 px-8">
                    <span className="font-mono text-sm text-[#A75020] bg-[#A75020]/5 px-2 py-1 rounded">
                      #{r._id.slice(-6).toUpperCase()}
                    </span>
                  </td>

                  {/* Applicant Column */}
                  <td className="py-6 px-8">
                    <div className="flex flex-col">
                      <span className="text-slate-800 font-medium text-base">{r.citizen?.name || "Unknown Applicant"}</span>
                      <span className="text-slate-400 text-xs">{r.citizen?.email || "No email provided"}</span>
                    </div>
                  </td>

                  {/* Status Column with Badge */}
                  <td className="py-6 px-8">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      r.status === 'Assigned' ? 'bg-blue-50 text-blue-600' : 
                      r.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 
                      'bg-slate-100 text-slate-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                        r.status === 'Assigned' ? 'bg-blue-600' : 'bg-amber-600'
                      }`}></span>
                      {r.status}
                    </span>
                  </td>

                  {/* Action Column */}
                  <td className="py-6 px-8 text-right">
                    <button 
                      onClick={() => navigate(`/officer/permit-review/${r._id}`)}
                      className="inline-flex items-center text-[11px] font-bold uppercase tracking-widest text-slate-900 group-hover:text-[#A75020] transition-colors"
                    >
                      Process File
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-32 text-center">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                    </div>
                    <p className="font-serif italic text-slate-400 text-lg">Queue currently empty</p>
                    <p className="text-[10px] text-slate-300 uppercase tracking-widest">No permits assigned to your ID</p>
                  </div>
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
export default Permitrequests;