import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  HiOutlineViewGrid, 
  HiOutlineTicket, 
  HiOutlineOfficeBuilding, 
  HiOutlineUsers, 
  HiOutlineDocumentReport, 
  HiOutlineCog,
  HiOutlineExclamationCircle
} from "react-icons/hi";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Overview", path: "/admin/dashboard", icon: HiOutlineViewGrid },
    { name: "Permit Types", path: "/admin/permits", icon: HiOutlineTicket },
    { name: "Grievances", path: "/admin/complaint-categories", icon: HiOutlineExclamationCircle },
    { name: "Departments", path: "/admin/departments", icon: HiOutlineOfficeBuilding },
    { name: "Citizens", path: "/admin/users", icon: HiOutlineUsers },
    { name: "Analytics", path: "/admin/reports", icon: HiOutlineDocumentReport },
    { name: "System", path: "/admin/settings", icon: HiOutlineCog },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-24 bg-[#0C0502] flex flex-col items-center py-10 z-50 border-r border-white/5">
      {/* BRAND LOGO */}
      <div className="mb-16">
        <div className="w-10 h-10 border border-[#A75020] rotate-45 flex items-center justify-center transition-transform hover:rotate-90 duration-700">
          <span className="text-white text-xs -rotate-45 font-serif font-bold">S</span>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-grow w-full space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className="group relative flex flex-col items-center py-4 transition-all duration-500"
            >
              {/* Active Indicator Line */}
              {isActive && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#A75020]" />
              )}

              <item.icon 
                className={`text-xl transition-all duration-500 ${
                  isActive ? "text-[#A75020]" : "text-gray-500 group-hover:text-white"
                }`} 
              />
              
              {/* Tooltip Label (Seiko Style) */}
              <span className="absolute left-24 bg-[#0C0502] text-[#F4F4F4] text-[9px] uppercase tracking-[0.3em] px-4 py-2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 whitespace-nowrap border border-white/10 z-[60]">
                {item.name}
              </span>

              {/* Minimal Dot for Active State */}
              <div className={`mt-2 w-1 h-1 rounded-full transition-all ${
                isActive ? "bg-[#A75020]" : "bg-transparent"
              }`} />
            </Link>
          );
        })}
      </nav>

      {/* BOTTOM ACTION: ADMIN INITIALS */}
      <div className="mt-auto pt-10 border-t border-white/10 w-full flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center cursor-pointer hover:bg-[#A75020] transition-colors duration-500">
          <span className="text-[10px] text-white font-bold tracking-tighter uppercase">AD</span>
        </div>
        <p className="rotate-90 origin-center text-[8px] text-zinc-600 uppercase tracking-[0.4em] mt-12 whitespace-nowrap">
          v2.0 — 2026
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;