import React, { useEffect, useState } from 'react'
import Sidebar from '../../components/admin/Sidebar'
import { getAllPermitsAPI, getAllUsersAPI, assignPermitAPI } from '../../services/allAPI';
import { SERVER_URL } from '../../services/serverURL';
import { toast } from 'react-toastify';

function Managepermit() {
  const [permits, setPermits] = useState([]);
  const [officers, setOfficers] = useState([]);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const [permitRes, userRes] = await Promise.all([
        getAllPermitsAPI(reqHeader),
        getAllUsersAPI(reqHeader)
      ]);

      if (permitRes.status === 200) setPermits(permitRes.data.data);
      if (userRes.status === 200) {
        setOfficers(userRes.data.data.filter(u => u.role === 'officer'));
      }
    } catch (err) {
      console.error("Error loading permits:", err);
    }
  };

  const handleAssign = async (permitId, officerId) => {
    if (!officerId) return;
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };

    try {
      const result = await assignPermitAPI(permitId, { officerId }, reqHeader);
      if (result.status === 200) {
        toast.success("Reviewer Assigned");
        fetchInitialData();
      }
    } catch (err) {
      toast.error("Assignment failed");
    }
  };

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-24 p-12 lg:p-20">
        <div className="flex justify-between items-end mb-20 border-b border-black/5 pb-12">
          <header>
            <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">06 — Infrastructure</span>
            <h1 className="text-6xl font-serif tracking-tighter italic mt-4">Permit Registry</h1>
          </header>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-gray-400">Total Applications</p>
            <span className="text-4xl font-serif">{permits.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {permits.length > 0 ? permits.map((p) => (
            <div key={p._id} className="bg-white p-10 flex flex-col lg:flex-row lg:items-center justify-between group hover:shadow-xl transition-all duration-500 border border-black/5">
              <div className="flex-1">
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-[10px] font-mono text-[#A75020] uppercase tracking-widest">ID: {p._id.slice(-6)}</span>
                  <span className={`text-[9px] uppercase tracking-widest px-3 py-1 border ${p.status === 'Approved' ? 'border-green-500 text-green-500' : 'border-[#A75020] text-[#A75020]'}`}>
                    {p.status}
                  </span>
                </div>
                <h2 className="text-3xl font-serif mb-2">{p.title}</h2>
                <p className="text-sm text-gray-400 font-light italic">Applied by: {p.citizen?.name || 'Unknown'}</p>

                <div className="mt-8 flex gap-8">
                  <a
                    href={`${SERVER_URL}/uploads/${encodeURIComponent(p.blueprint)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Review Document
                  </a>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-center gap-12 mt-10 lg:mt-0">
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase text-gray-400 font-bold mb-2">Assign Reviewer</span>
                  <select
                    value={p.assignedOfficer?._id || ""}
                    onChange={(e) => handleAssign(p._id, e.target.value)}
                    className="text-[11px] uppercase tracking-widest bg-transparent border-b border-black/10 pb-1 outline-none focus:border-[#A75020]"
                  >
                    <option value="">Awaiting Dispatch</option>
                    {officers.map(off => (
                      <option key={off._id} value={off._id}>
                        {off.name} ({off.department?.name || 'Unassigned'})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-[9px] text-gray-300 font-mono">
                    Dated: {new Date(p.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          )) : (
            <div className="py-32 text-center bg-white border border-dashed border-black/10">
              <p className="font-serif italic text-gray-400">No permit applications currently in queue.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Managepermit