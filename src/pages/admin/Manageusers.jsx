import React, { useEffect, useState } from 'react'
import Sidebar from '../../components/admin/Sidebar'
import { getAllUsersAPI, getDepartmentsAPI, updateUserDepartmentAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'
import { HiOutlineSearch, HiOutlineFilter } from 'react-icons/hi'

function Manageusers() {
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  
  // search and filter
  const [searchKey, setSearchKey] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    
    const [userRes, deptRes] = await Promise.all([
      getAllUsersAPI(reqHeader),
      getDepartmentsAPI(reqHeader)
    ]);

    if (userRes.status === 200) setUsers(userRes.data.data);
    if (deptRes.status === 200) setDepartments(deptRes.data.data);
  };

  const handleDeptChange = async (userId, deptId) => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    
    try {
      const result = await updateUserDepartmentAPI(userId, { departmentId: deptId }, reqHeader);
      if (result.status === 200) {
        toast.success("Officer re-assigned successfully");
        setUsers(prevUsers => 
          prevUsers.map(user => 
            user._id === userId ? { ...user, department: result.data.data.department } : user
          )
        );
      }
    } catch (err) {
      console.error("Dept Update Error:", err);
      toast.error("Failed to update department");
    }
  };

  // filter
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchKey.toLowerCase()) || 
      user.email.toLowerCase().includes(searchKey.toLowerCase());
    
    const matchesRole = filterRole === "all" || user.role === filterRole;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-24 p-12 lg:p-20">
        
        <header className="mb-12">
          <h1 className="text-6xl font-serif tracking-tighter italic">Directory</h1>
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#A75020] font-bold mt-4">Verified Citizen & Officer Registry</p>
        </header>

        {/* SEARCH AND FILTER UI */}
        <div className="flex flex-col md:flex-row gap-8 mb-12 items-end">
          <div className="relative flex-1 max-w-md">
            <HiOutlineSearch className="absolute left-0 bottom-3 text-gray-400" />
            <input 
              type="text" 
              placeholder="SEARCH BY NAME OR EMAIL..."
              className="w-full bg-transparent border-b border-black/10 py-2 pl-8 text-[10px] tracking-widest outline-none focus:border-[#A75020] transition-colors"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4 border-b border-black/10 py-2">
            <HiOutlineFilter className="text-gray-400 text-sm" />
            <select 
              className="bg-transparent text-[10px] tracking-widest uppercase outline-none cursor-pointer"
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="citizen">Citizens</option>
              <option value="officer">Officers</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.3em] text-gray-400 border-b border-black">
                <th className="py-6 text-left">Identity Profile</th>
                <th className="py-6 text-left">Role / Department</th>
                <th className="py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u) => (
                  <tr key={u._id} className="group hover:bg-white transition-all">
                    <td className="py-10">
                      <p className="text-xl font-serif">{u.name}</p>
                      <p className="text-[9px] font-mono text-gray-400 mt-1 uppercase">{u.email}</p>
                    </td>
                    
                    <td className="py-10">
                      <span className={`text-[9px] uppercase font-bold px-2 py-1 border ${u.role === 'officer' ? 'border-[#A75020] text-[#A75020]' : 'text-gray-400'}`}>
                        {u.role}
                      </span>
                      
                      {u.role === 'officer' && (
                        <div className="mt-4">
                          <select 
                            className="bg-transparent text-[10px] uppercase tracking-widest border-b border-black/10 outline-none focus:border-[#A75020] pb-1"
                            value={u.department?._id || ""}
                            onChange={(e) => handleDeptChange(u._id, e.target.value)}
                          >
                            <option value="">Unassigned</option>
                            {departments.map(d => (
                              <option key={d._id} value={d._id}>{d.name}</option>
                            ))}
                          </select>
                        </div>
                      )}
                    </td>

                    <td className="py-10 text-right">
                      <button className="text-[10px] uppercase font-bold tracking-widest hover:italic text-red-600">
                         {u.status === 'Blocked' ? 'Unblock' : 'Block Access'}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="py-20 text-center text-[10px] uppercase tracking-widest text-gray-400 italic">
                    No matches found in the registry
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Manageusers;