import React, { useEffect, useState } from 'react'
import Sidebar from '../../components/admin/Sidebar'
import { getAllComplaintsAPI, getAllUsersAPI, assignComplaintAPI } from '../../services/allAPI';
import { toast } from 'react-toastify';

function Complaintcategories() {
  const [complaints, setComplaints] = useState([]);
  const [officers, setOfficers] = useState([]); // State to hold officers

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    
    try {
      const [complaintRes, userRes] = await Promise.all([
        getAllComplaintsAPI(reqHeader),
        getAllUsersAPI(reqHeader)
      ]);

      if (complaintRes.status === 200) setComplaints(complaintRes.data.data);
      if (userRes.status === 200) {
        // Filter only users who are officers
        const officerList = userRes.data.data.filter(user => user.role === 'officer');
        setOfficers(officerList);
      }
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  const handleAssign = async (complaintId, officerId) => {
    if (!officerId) return;
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };

    try {
      const result = await assignComplaintAPI(complaintId, { officerId }, reqHeader);
      if (result.status === 200) {
        toast.success("Officer Dispatched");
        fetchInitialData(); // Refresh to show new assigned officer
      }
    } catch (err) {
      console.error(err);
      toast.error("Assignment failed");
    }
  };

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-24 p-12 lg:p-20">
        <header className="mb-20">
          <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">05 — Oversight</span>
          <h1 className="text-6xl font-serif tracking-tighter italic mt-4">Citizen Grievances</h1>
        </header>

        <div className="space-y-6">
          {complaints.length > 0 ? complaints.map((item) => (
            <div key={item._id} className="bg-white p-10 border-b border-black/5 hover:shadow-2xl transition-all duration-500 group flex flex-col md:flex-row justify-between items-start md:items-center">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[10px] font-mono text-[#A75020]">#{item._id.slice(-6).toUpperCase()}</span>
                  <span className={`text-[9px] uppercase tracking-widest px-2 py-1 border ${item.status === 'Resolved' ? 'border-green-500 text-green-500' : 'border-[#A75020] text-[#A75020]'}`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="text-2xl font-serif group-hover:italic transition-all">{item.title}</h3>
                
                <div className="flex gap-8 mt-6">
                  <div>
                    <p className="text-[9px] uppercase text-gray-400 font-bold mb-1">Reported By</p>
                    <p className="text-[11px] font-medium">{item.citizen?.name || 'Anonymous'}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase text-gray-400 font-bold mb-1">Assigned Officer</p>
                    {/* ASSIGNMENT DROPDOWN */}
                    <select 
                      className="text-[11px] font-medium bg-transparent border-b border-black/10 outline-none focus:border-[#A75020]"
                      value={item.assignedOfficer?._id || ""}
                      onChange={(e) => handleAssign(item._id, e.target.value)}
                    >
                      <option value="">Unassigned</option>
                      {officers.map(off => (
                        <option key={off._id} value={off._id}>
                          {off.name} — {off.department?.name ? off.department.name : "No Dept Assigned"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-8 md:mt-0 md:ml-12 flex flex-col items-end">
                <button className="text-[10px] uppercase tracking-widest font-bold border-b border-black pb-1 hover:text-[#A75020]">
                  View Detail
                </button>
                <p className="text-[9px] text-gray-300 mt-4 font-mono">
                  Submitted: {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          )) : (
            <div className="py-20 text-center border-2 border-dashed border-black/5 font-serif italic text-gray-400">
              No active grievances found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Complaintcategories;