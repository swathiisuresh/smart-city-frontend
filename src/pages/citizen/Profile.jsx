import React, { useEffect, useState } from 'react';
import CitizenSidebar from '../../components/citizen/CitizenSidebar';
import { toast } from 'react-toastify';
import { updateProfileAPI } from '../../services/allAPI';

function Profile() {
  // State for the form and the display
  const [userData, setUserData] = useState({
    username: "", 
    _id: "",
    email: "",
    phone: "",
    address: "",
    postalCode: ""
  });

  // Load data from Session Storage on mount
  useEffect(() => {
  const sessionUser = sessionStorage.getItem("existingUser");
  
  if (sessionUser) {
    const user = JSON.parse(sessionUser);
    console.log("Full User Object:", user); // Check your console to see if it's 'name' or 'username'

    setUserData({
      // This line checks for 'username' first, then 'name', then defaults to empty string
      username: user.username || user.name || "", 
      _id: user._id || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || "",
      postalCode: user.postalCode || ""
    });
  }
}, []);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  // Handle Form Submission
  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = sessionStorage.getItem("token");
    
    // Headers for the API
    const reqHeader = {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    };

    try {
      // 1. Call API
      const result = await updateProfileAPI(userData, reqHeader);
      
      if (result.status === 200) {
        toast.success("Profile System Updated Successfully");
        
        // 2. Update Session Storage so Navbar and other pages see the change
        const existingData = JSON.parse(sessionStorage.getItem("existingUser"));
        const updatedData = { ...existingData, ...result.data };
        sessionStorage.setItem("existingUser", JSON.stringify(updatedData));
        
        // 3. Update local state to refresh the "ID Card" view
        setUserData(updatedData);
      } else {
        toast.error(result.response?.data || "Update Failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Connection Error");
    }
  };

  return (
    <div className="bg-[#F4F4F4] min-h-screen pt-32 flex flex-col">
      <CitizenSidebar />
      
      <main className="flex-grow max-w-[1400px] mx-auto px-8 lg:px-16 w-full pb-32">
        <header className="mb-12">
          <span className="text-[10px] text-[#A75020] font-mono mb-2 block uppercase tracking-widest font-bold">Account Management</span>
          <h1 className="text-4xl font-serif italic tracking-tighter">Citizen Profile</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* ================= LEFT: VIEW CURRENT DETAILS (The ID Card) ================= */}
          <div className="lg:col-span-4">
            <div className="bg-[#0C0502] p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-[8px] uppercase tracking-[0.4em] text-[#A75020] font-bold mb-16">Official Digital Identity</p>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-[8px] uppercase text-white/30 tracking-widest block">Full Name</label>
                    <h2 className="text-3xl font-serif italic tracking-tight">{userData.username || "---"}</h2>
                  </div>

                  <div>
                    <label className="text-[8px] uppercase text-white/30 tracking-widest block">System ID</label>
                    <p className="font-mono text-[10px] text-gray-400">
                        {userData._id ? `CITY-${userData._id.slice(-8).toUpperCase()}` : "UNVERIFIED"}
                    </p>
                  </div>

                  <div className="pt-8 border-t border-white/5">
                    <label className="text-[8px] uppercase text-white/30 tracking-widest block mb-1">Registered Address</label>
                    <p className="text-[11px] leading-relaxed text-gray-300 font-light max-w-[200px]">
                      {userData.address || "No address provided"} <br />
                      {userData.postalCode}
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative detail */}
              <div className="absolute -right-16 -bottom-16 w-48 h-48 border border-white/5 rotate-45"></div>
            </div>
            
            <p className="mt-6 text-[9px] text-gray-400 uppercase tracking-widest leading-relaxed">
              This data is synchronized with city records. Updates may take up to 24 hours to reflect on physical documents.
            </p>
          </div>

          {/* ================= RIGHT: UPDATE FORM ================= */}
          <div className="lg:col-span-8 bg-white p-12 lg:p-16 border border-black/5">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10" onSubmit={handleUpdate}>
              
              <div className="border-b border-black/10 pb-2 focus-within:border-[#A75020] transition-colors">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Legal Name</label>
                <input 
                  type="text"
                  name="username"
                  value={userData.username}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none text-sm font-medium py-1"
                />
              </div>

              <div className="border-b border-black/10 pb-2 opacity-60">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Email (Primary)</label>
                <input 
                  type="email"
                  value={userData.email}
                  readOnly
                  className="w-full bg-transparent outline-none text-sm font-medium py-1 cursor-not-allowed"
                />
              </div>

              <div className="border-b border-black/10 pb-2 focus-within:border-[#A75020] transition-colors">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Contact Number</label>
                <input 
                  type="text"
                  name="phone"
                  value={userData.phone}
                  onChange={handleChange}
                  placeholder="+1 000 000 0000"
                  className="w-full bg-transparent outline-none text-sm font-medium py-1"
                />
              </div>

              <div className="border-b border-black/10 pb-2 focus-within:border-[#A75020] transition-colors">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Postal Code</label>
                <input 
                  type="text"
                  name="postalCode"
                  value={userData.postalCode}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none text-sm font-medium py-1"
                />
              </div>

              <div className="md:col-span-2 border-b border-black/10 pb-2 focus-within:border-[#A75020] transition-colors">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Residential Address</label>
                <input 
                  type="text"
                  name="address"
                  value={userData.address}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none text-sm font-medium py-1"
                />
              </div>

              <div className="md:col-span-2 pt-6">
                <button 
                  type="submit"
                  className="px-12 py-5 bg-[#0C0502] text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#A75020] transition-all duration-500 shadow-xl"
                >
                  Confirm Changes
                </button>
              </div>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Profile;