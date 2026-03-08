import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  HiOutlineUser, 
  HiOutlineClipboardList, 
  HiOutlineExclamation, 
  HiOutlineBell,
  HiOutlinePlusCircle,
  HiOutlineChartBar,
  HiOutlineChatAlt2
} from "react-icons/hi";

const CitizenSidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Overview", path: "/citizen/dashboard", icon: HiOutlineChartBar },
    { name: "My Permits", path: "/citizen/my-permits", icon: HiOutlineClipboardList },
    { name: "My Grievances", path: "/citizen/my-complaints", icon: HiOutlineExclamation },
    { name: "New Application", path: "/citizen/apply-permit", icon: HiOutlinePlusCircle },
    { name: "Raise Complaint", path: "/citizen/raise-complaint", icon: HiOutlineChatAlt2 },
    { name: "Notifications", path: "/citizen/notifications", icon: HiOutlineBell },
    { name: "Profile", path: "/citizen/profile", icon: HiOutlineUser },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-24 bg-white border-r border-black/5 flex flex-col items-center py-10 z-[60]">
      {/* BRAND EMBLEM */}
      <Link to="/" className="mb-16">
        <div className="w-10 h-10 border border-[#A75020] rotate-45 flex items-center justify-center transition-transform hover:rotate-90 duration-700">
          <span className="text-[#0C0502] text-[10px] -rotate-45 font-serif font-bold italic">S</span>
        </div>
      </Link>

      {/* NAVIGATION */}
      <nav className="flex-grow w-full space-y-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className="group relative flex flex-col items-center py-4 transition-all duration-500"
            >
              {/* Refined Active Indicator */}
              {isActive && (
                <div className="absolute right-0 top-1/4 bottom-1/4 w-[2px] bg-[#A75020]" />
              )}

              <item.icon 
                className={`text-xl transition-all duration-500 ${
                  isActive ? "text-[#A75020]" : "text-gray-400 group-hover:text-black"
                }`} 
              />
              
              {/* Tooltip (Elegant Editorial Style) */}
              <span className="absolute left-24 bg-white text-[#0C0502] text-[9px] uppercase tracking-[0.3em] px-5 py-3 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-500 whitespace-nowrap border border-black/5 shadow-2xl z-[70]">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* USER INITIALS & VERSION */}
      <div className="mt-auto flex flex-col items-center gap-8">
        <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center cursor-pointer hover:border-[#A75020] transition-colors duration-500 group">
          <span className="text-[9px] text-gray-400 font-bold group-hover:text-[#A75020]">JS</span>
        </div>
        <div className="h-20 w-[1px] bg-gradient-to-b from-black/5 to-transparent"></div>
      </div>
    </aside>
  );
};

export default CitizenSidebar;