import React, { useEffect, useState } from 'react';
import { HiOutlineClipboardCheck, HiOutlineShieldExclamation, HiOutlineArrowRight, HiOutlineBell} from "react-icons/hi";
import { useNavigate } from 'react-router-dom';
import { getOfficerTasksAPI, getOfficerNotificationsAPI, markNotificationReadAPI } from '../../services/allAPI';

function Officerdashboard() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ permits: 0, complaints: 0 });
  const [officerName, setOfficerName] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("existingUser"));
    setOfficerName(user?.name || "Officer");
    fetchStatistics();
    // fetchNotifications();
  }, []);

  const fetchStatistics = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getOfficerTasksAPI(reqHeader);
      if (result.status === 200) {
        setCounts({
          complaints: result.data.complaints.length,
          permits: result.data.permits.length
        });
      }
    } catch (err) { console.error(err); }
  };

  const fetchNotifications = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getOfficerNotificationsAPI(reqHeader);
      if (result.status === 200) {
        setNotifications(result.data);
      }
    } catch (err) { console.error("Error fetching notifications", err); }
  };

  const handleMarkAsRead = async (id) => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      await markNotificationReadAPI(id, reqHeader);
      fetchNotifications();
    } catch (err) { console.error(err); }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen transition-colors duration-500">
      <main className="flex-1 ml-24 p-16">
        <header className="mb-16 flex justify-between items-start">

          <div className="text-right">
            <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">Active Duty — {officerName}</span>
            <h1 className="text-6xl font-serif italic tracking-tighter mt-4 ">Officer Overview</h1>
          </div>

          <div className="relative mt-6">
            <button 
              onClick={() => setShowNotif(!showNotif)}
              className="p-4 bg-white border border-black/5  hover:bg-[#0C0502] dark:hover:bg-[#A75020] hover:text-white transition-all duration-300 relative group"
            >
              <HiOutlineBell className={`text-2xl ${unreadCount > 0 ? "animate-pulse" : ""}`} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#A75020] text-white text-[9px] w-5 h-5 flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotif && (
              <div className="absolute right-0 mt-4 w-80 bg-white shadow-2xl border border-black/5  z-50 animate-in fade-in zoom-in-95 duration-200">
                <div className="p-4 bg-gray-50 dark:bg-zinc-800 border-b border-black/5 dark:border-white/10 flex justify-between items-center">
                  <span className="text-[9px] uppercase tracking-widest font-bold dark:text-gray-300">Assignments</span>
                  <button onClick={() => setShowNotif(false)} className="text-[9px] uppercase tracking-tighter opacity-50 dark:text-white">Close</button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div 
                        key={notif._id} 
                        onClick={() => handleMarkAsRead(notif._id)}
                        className={`p-6 border-b border-black/5 cursor-pointer hover:bg-gray-50 transition-colors ${!notif.isRead ? "border-l-4 border-l-[#A75020]" : "opacity-40"}`}
                      >
                        <p className="text-xs leading-relaxed">{notif.message}</p>
                        <span className="text-[8px] text-gray-400 uppercase mt-2 block">{new Date(notif.createdAt).toLocaleDateString()}</span>
                      </div>
                    ))
                  ) : (
                    <p className="p-10 text-center text-xs text-gray-400 italic">No task alerts.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 mb-16">
          
          {/* PERMITS CARD */}
          <div 
            onClick={() => navigate('/officer/permit-requests')} 
            className="bg-white p-12 hover:bg-[#0C0502] hover:text-white transition-all duration-700 group cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <HiOutlineClipboardCheck className="text-3xl text-[#A75020]" />
              <span className="text-5xl font-serif">{counts.permits.toString().padStart(2, '0')}</span>
            </div>
            <h3 className="text-sm uppercase tracking-[0.3em] mt-12 font-bold">Pending Permits</h3>
            <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] uppercase tracking-widest">Review Blueprints</span>
              <HiOutlineArrowRight />
            </div>
          </div>

          {/* COMPLAINTS CARD */}
          <div 
            onClick={() => navigate('/officer/assigned-complaints')} 
            className="bg-white p-12 hover:bg-[#0C0502] hover:text-white transition-all duration-700 group cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <HiOutlineShieldExclamation className="text-3xl text-[#A75020]" />
              <span className="text-5xl font-serif">{counts.complaints.toString().padStart(2, '0')}</span>
            </div>
            <h3 className="text-sm uppercase tracking-[0.3em] mt-12 font-bold">Assigned Grievances</h3>
            <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] uppercase tracking-widest">Field Action</span>
              <HiOutlineArrowRight />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
export default Officerdashboard;