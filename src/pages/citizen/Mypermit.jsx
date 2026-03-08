import React, { useEffect, useState } from 'react'
import CitizenSidebar from '../../components/citizen/CitizenSidebar';
import { getMyPermitsAPI, deletePermitAPI } from '../../services/allAPI';
import { useNavigate } from 'react-router-dom';
import { HiOutlineTrash } from "react-icons/hi";
import { toast } from 'react-toastify';

function Mypermit() {
  const navigate = useNavigate();
  // EDITED: State for dynamic permits
  const [permits, setPermits] = useState([]);

  useEffect(() => {
    fetchUserPermits();
  }, []);

  const fetchUserPermits = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      };

      const result = await getMyPermitsAPI(reqHeader);
      if (result.status === 200) {
        // Mapping to result.data.data based on your controller
        setPermits(result.data.data);
      }
    }
  };

  const handleDelete = async (id) => {
  const token = sessionStorage.getItem("token");

  const reqHeader = {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json"
  };

  try {
    const result = await deletePermitAPI(id, reqHeader);

    if (result.status === 200) {
      alert("Permit Deleted Successfully");
      setPermits(prev => prev.filter(p => p._id !== id));
    } else {
      alert("Action unauthorized. Check if you are logged in.");
    }
  } catch (err) {
    console.error("Delete Error:", err);
  }
};

  return (
    <div>
      <div className="bg-[#F4F4F4] min-h-screen flex flex-col pt-32">
        <CitizenSidebar />
        <main className="flex-grow max-w-[1400px] mx-auto px-8 lg:px-16 w-full pb-20">
          <header className="mb-20">
            <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">Registry</span>
            <h1 className="text-6xl font-serif italic tracking-tighter mt-4">My Permits</h1>
          </header>

          <div className="grid grid-cols-1 gap-px bg-black/5 border border-black/5">
            {permits.length > 0 ? (
              permits.map((p, i) => (
                <div key={i} className="bg-white p-12 flex flex-col md:flex-row justify-between items-center hover:bg-[#0C0502] hover:text-white transition-all duration-1000 group">
                  <div className="flex flex-col md:flex-row md:items-center gap-12">
                    {/* EDITED: Using propertyId from your schema */}
                    <span className="font-mono text-[10px] text-[#A75020]">{p.propertyId}</span>
                    <div>
                      <h3 className="text-3xl font-serif group-hover:italic transition-all uppercase">{p.title}</h3>
                      <div className="flex gap-4 mt-2">
                        <p className="text-[9px] uppercase tracking-widest text-gray-400">{p.type}</p>
                        <p className="text-[9px] uppercase tracking-widest text-gray-300">|</p>
                        <p className="text-[9px] uppercase tracking-widest text-gray-400">
                          {new Date(p.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-16 mt-8 md:mt-0">
                    <div className="text-right">
                      <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-2">Status</p>
                      <p className={`text-[10px] uppercase tracking-widest font-bold ${p.status === 'Approved' ? 'text-green-600' :
                        p.status === 'Rejected' ? 'text-red-500' : 'text-[#A75020]'
                        }`}>
                        {p.status}
                      </p>
                    </div>

                    {/* View Details Button */}
                    <button className="px-8 py-3 border border-black/10 text-[10px] uppercase tracking-widest group-hover:border-white/20 hover:bg-[#A75020] hover:border-[#A75020] transition-all"
                      onClick={() => navigate(`/citizen/permit-details/${p._id}`, { state: { permit: p } })}
                    >
                      View Details
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="p-3 text-gray-400 hover:text-red-500 transition-colors"
                      title="Withdraw Permit"
                    >
                      <HiOutlineTrash className="text-xl" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-20 text-center">
                <p className="font-serif italic text-gray-400">The registry is currently empty.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Mypermit;