import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiUserGroup, HiClipboardCheck, HiExclamationCircle, HiChartBar } from "react-icons/hi";
import Sidebar from "../../components/admin/Sidebar";
import { getAdminStatsAPI, getAllComplaintsAPI } from "../../services/allAPI";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    approvedPermits: 0,
    pendingPermits: 0,
    resolvedComplaints: 0,
    pendingComplaints: 0
  });
  const [recentComplaints, setRecentComplaints] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    
    try {
      // 1. Fetch Stats
      const statResult = await getAdminStatsAPI(reqHeader);
      if (statResult.status === 200) setStats(statResult.data);

      // 2. Fetch Recent Complaints for the "Urgent Actions" feed
      const complaintResult = await getAllComplaintsAPI(reqHeader);
      if (complaintResult.status === 200) {
        // Take the last 3 complaints as "Recent"
        setRecentComplaints(complaintResult.data.slice(0, 3));
      }
    } catch (err) {
      console.error("Dashboard Load Error:", err);
    }
  };

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-24 p-12 lg:p-20">
        <header className="mb-20">
          <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">01 — Command</span>
          <h1 className="text-6xl font-serif italic tracking-tighter mt-4">City Overview</h1>
        </header>

        {/* KPI GRID - Now using real stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-black/10 border border-black/10">
          {[
            { label: "Citizens Registered", val: stats.totalUsers },
            { label: "Pending Permits", val: stats.pendingPermits },
            { label: "Open Grievances", val: stats.pendingComplaints },
            { label: "Resolved Cases", val: stats.resolvedComplaints }
          ].map((s, i) => (
            <div key={i} className="bg-white p-10 group hover:bg-[#0C0502] transition-colors duration-500">
              <p className="text-[9px] uppercase tracking-widest text-gray-400 group-hover:text-[#A75020] font-bold mb-6">{s.label}</p>
              <span className="text-5xl font-serif tracking-tighter group-hover:text-white transition-colors">{s.val}</span>
            </div>
          ))}
        </div>

        {/* MAP & FEED SECTION */}
        <div className="mt-20 grid grid-cols-12 gap-12">
          {/* Visual Placeholder for Analytics/Map */}
          <div className="col-span-12 lg:col-span-8 h-[500px] bg-white relative overflow-hidden group border border-black/5 flex flex-col p-10">
              <h3 className="text-xs uppercase tracking-[0.3em] font-bold border-b border-black/5 pb-4 mb-6">Departmental Performance</h3>
              <div className="flex-grow flex items-center justify-center border border-dashed border-gray-200">
                  <p className="font-serif italic text-gray-400">System Visualizer active for {stats.totalUsers} nodes.</p>
              </div>
          </div>

          {/* URGENT ACTIONS FEED */}
          <div className="col-span-12 lg:col-span-4 flex flex-col">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold border-b border-black pb-4">Recent Grievances</h3>
            <div className="space-y-8 mt-8 flex-grow">
              {recentComplaints.length > 0 ? (
                recentComplaints.map(c => (
                  <div key={c._id} className="group cursor-pointer border-b border-black/5 pb-4 hover:border-black transition-all">
                    <span className="text-[10px] text-[#A75020] font-mono uppercase">{c.category}</span>
                    <p className="text-sm font-light leading-relaxed mt-1 group-hover:italic">{c.title}</p>
                    <span className="text-[8px] text-gray-400 uppercase tracking-tighter">Status: {c.status}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm italic text-gray-400">No recent incidents reported.</p>
              )}
            </div>
            <button 
              onClick={() => navigate('/admin/complaints')}
              className="mt-12 text-[10px] uppercase tracking-widest font-bold border-b border-black self-start hover:text-[#A75020] hover:border-[#A75020] transition-all"
            >
              Manage All Grievances
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;