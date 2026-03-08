import React, { useEffect, useState } from 'react'
import Sidebar from '../../components/admin/Sidebar'
import { getDepartmentsAPI, addDepartmentAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'

function Managedepartments() {
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newDept, setNewDept] = useState({ name: '', description: '' });

  useEffect(() => { fetchDepts(); }, []);

  const fetchDepts = async () => {
    const token = sessionStorage.getItem("token");
    const result = await getDepartmentsAPI({ "Authorization": `Bearer ${token}` });
    if (result.status === 200) setDepartments(result.data.data);
  };

  const handleAddDept = async () => {
  const { name, description } = newDept;

  if (!name || !description) {
    toast.warning("Please fill all fields");
    return;
  }

  const token = sessionStorage.getItem("token");
  if (token) {
    const reqHeader = {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    };

    try {
      const result = await addDepartmentAPI(newDept, reqHeader);
      console.log(result); 
      
      if (result.status === 201) {
        toast.success("New Bureau Established");
        setShowModal(false);
        fetchDepts(); 
      } else {
        toast.error(result.response.data.message || "Failed to add");
      }
    } catch (err) {
      console.log(err);
    }
  }
};

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-24 p-12 lg:p-20">
        <header className="mb-20 flex justify-between items-end">
          <div>
            <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">Internal Structure</span>
            <h1 className="text-6xl font-serif italic tracking-tighter mt-4">Departments</h1>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="px-10 py-4 bg-[#0C0502] text-white text-[10px] uppercase tracking-widest hover:bg-[#A75020] transition-all duration-500"
          >
            Establish New Bureau
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {departments.map((dept, i) => (
            <div key={i} className="bg-white border-b border-black/10 p-12 group hover:bg-[#0C0502] transition-all duration-700">
              <div className="flex justify-between items-start mb-12">
                <span className="font-mono text-[10px] text-[#A75020]">ID: {dept._id.slice(-5).toUpperCase()}</span>
              </div>
              <h3 className="text-4xl font-serif group-hover:text-white group-hover:italic transition-all duration-500">{dept.name}</h3>
              <p className="mt-4 text-sm text-gray-500 group-hover:text-gray-400 font-light">{dept.description}</p>
              
              <div className="mt-16 flex justify-between items-end">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Status</p>
                  <p className="text-lg font-serif group-hover:text-gray-300">Operational</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-serif group-hover:text-white leading-none">
                    {dept.officerCount || 0}
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-2 font-bold group-hover:text-[#A75020]">Active Personnel</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MINIMALIST MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6">
          <div className="bg-white p-16 max-w-lg w-full">
            <h2 className="text-4xl font-serif italic mb-10">New Bureau</h2>
            <input 
              type="text" placeholder="Department Name" 
              className="w-full border-b border-black py-4 outline-none font-serif text-xl mb-8"
              onChange={(e) => setNewDept({...newDept, name: e.target.value})}
            />
            <textarea 
              placeholder="Operational Description" 
              className="w-full border-b border-black py-4 outline-none font-light text-sm mb-12"
              onChange={(e) => setNewDept({...newDept, description: e.target.value})}
            />
            <div className="flex justify-between items-center">
              <button onClick={() => setShowModal(false)} className="text-[10px] uppercase tracking-widest font-bold">Cancel</button>
              <button onClick={handleAddDept} className="px-10 py-4 bg-[#0C0502] text-white text-[10px] uppercase tracking-widest">Establish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Managedepartments