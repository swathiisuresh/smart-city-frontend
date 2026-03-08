import React, { useEffect, useState } from 'react'
import { HiOutlineArrowRight, HiOutlineSparkles, HiCheckCircle } from "react-icons/hi";
import CitizenSidebar from '../../components/citizen/CitizenSidebar';
import { getMyPermitsAPI, createStripeSessionAPI } from '../../services/allAPI'; 
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function Citizendashborad() {
  const [username, setUsername] = useState("");
  const [userPermits, setUserPermits] = useState([]);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("existingUser")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"));
      setUsername(user.username || user.name);
      setIsPremium(user.isPremium || false); 
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      const result = await getMyPermitsAPI(reqHeader);
      if (result.status === 200 && result.data.data) {
        setUserPermits(result.data.data);
      }
    }
  };

  // payment
  const handleSubscription = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };

    try {
      const result = await createStripeSessionAPI(reqHeader);
      
      if (result.status === 200 && result.data.url) {
        window.location.href = result.data.url;
      }
    } catch (err) {
      console.error("Stripe Error:", err);
      toast.error("Payment system unavailable");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F4F4F4]">
      <CitizenSidebar />

      <div className="flex-1 ml-20 lg:ml-24 flex flex-col pt-32">
        <main className="flex-grow px-8 lg:px-16 pb-24">
          <div className="max-w-[1400px] mx-auto">

            <header className="mb-20 flex justify-between items-end">
              <div>
                <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">Citizen Portal</span>
                <h1 className="text-6xl font-serif italic tracking-tighter mt-4">
                  Welcome, {username || "Citizen"}
                </h1>
              </div>
              {isPremium && (
                <div className="flex items-center gap-2 bg-[#A75020]/10 px-4 py-2 border border-[#A75020]/20">
                  <HiCheckCircle className="text-[#A75020]" />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A75020]">Pro Member</span>
                </div>
              )}
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* LEFT COLUMN: ACTIONS */}
              <div className="lg:col-span-4 space-y-4">
                <Link to="/citizen/apply-permit" className="block">
                  <div className="bg-[#0C0502] p-10 text-white hover:bg-[#A75020] transition-all duration-700 group cursor-pointer">
                    <p className="text-[10px] tracking-widest uppercase mb-12 opacity-60">Action 01</p>
                    <h3 className="text-3xl font-serif mb-6 italic">Apply for <br /> a New Permit</h3>
                    <HiOutlineArrowRight className="text-2xl group-hover:translate-x-4 transition-transform" />
                  </div>
                </Link>

                {/* PREMIUM ALERTS CARD */}
                {!isPremium ? (
                  <div 
                    onClick={handleSubscription}
                    className="bg-[#A75020] p-10 text-white hover:bg-[#0C0502] transition-all duration-700 group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-12">
                      <p className="text-[10px] tracking-widest uppercase opacity-60">Action 02</p>
                      <HiOutlineSparkles className="text-xl animate-pulse" />
                    </div>
                    <h3 className="text-3xl font-serif mb-2 italic">Premium <br /> Alerts</h3>
                    <p className="text-[10px] uppercase tracking-wider mb-6 opacity-80">Real-time SMS & Priority Processing</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold">$12/Year</span>
                      <HiOutlineArrowRight className="text-xl group-hover:translate-x-4 transition-transform" />
                    </div>
                  </div>
                ) : (
                  <div className="bg-white p-10 border border-black/5 opacity-50 cursor-default">
                     <p className="text-[10px] tracking-widest uppercase mb-12 text-[#A75020]">Active Service</p>
                     <h3 className="text-3xl font-serif mb-6 italic text-gray-400">Alerts <br /> Enabled</h3>
                  </div>
                )}

                <Link to="/citizen/raise-complaint" className="block">
                  <div className="bg-white p-10 border border-black/5 hover:border-[#A75020] transition-all duration-700 group cursor-pointer">
                    <p className="text-[10px] tracking-widest uppercase mb-12 text-[#A75020]">Action 03</p>
                    <h3 className="text-3xl font-serif mb-6 italic">Report a <br /> City Grievance</h3>
                    <HiOutlineArrowRight className="text-2xl group-hover:translate-x-4 transition-transform" />
                  </div>
                </Link>
              </div>

              {/* RIGHT COLUMN: ACTIVITY */}
              <div className="lg:col-span-8 bg-white p-12 border border-black/5">
                <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-black pb-6 mb-10">Current Activity</h3>
                <div className="space-y-12">
                  {userPermits.length > 0 ? (
                    userPermits.map((item, i) => (
                      <div key={i} className="flex flex-col md:flex-row md:items-center justify-between group">
                        <div>
                          <span className="text-[10px] font-mono text-[#A75020] mb-2 block">{item.propertyId}</span>
                          <h4 className="text-2xl font-serif group-hover:italic transition-all">{item.title}</h4>
                        </div>
                        <div className="text-right mt-4 md:mt-0">
                          <span className="text-[10px] uppercase tracking-widest border border-black/10 px-4 py-1">{item.status}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 italic">No applications found.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Citizendashborad;