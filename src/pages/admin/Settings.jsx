import React, { useState, useEffect } from 'react';
import { HiOutlineShieldCheck, HiOutlineBell, HiOutlineColorSwatch } from "react-icons/hi";
import Sidebar from '../../components/admin/Sidebar';
import { toast } from 'react-toastify';
import { updateSystemSettingsAPI, getSystemSettingsAPI } from '../../services/allAPI';

function Settings() {
  const [activeTab, setActiveTab] = useState('Identity');
  const [isSaving, setIsSaving] = useState(false);

  // 1. State for all settings
  const [config, setConfig] = useState({
    accentColor: "#A75020",
    notifyPermit: true,
    notifyGrievance: true,
    notifyUser: false,
    siteName: "City Management Portal"
  });

  // 2. Fetch existing settings on load
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getSystemSettingsAPI(reqHeader);
      if (result.status === 200 && result.data) {
        setConfig(result.data);
      }
    } catch (err) {
      console.error("Error loading settings", err);
    }
  };

  // 3. Handle Toggle for Notifications
  const handleToggle = async (key) => {
    const updatedConfig = { ...config, [key]: !config[key] };
    setConfig(updatedConfig);
    saveSettings(updatedConfig); // Auto-save on toggle
  };

  // 4. Save to Backend
  const saveSettings = async (dataToSave) => {
    setIsSaving(true);
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await updateSystemSettingsAPI(dataToSave, reqHeader);
      if (result.status === 200) {
        toast.success("System preferences updated");
      }
    } catch (err) {
      toast.error("Failed to persist changes");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-24 p-12 lg:p-20">
        <header className="mb-20">
          <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">System Configuration</span>
          <h1 className="text-6xl font-serif italic tracking-tighter mt-4">Core Settings</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* LEFT COLUMN: NAVIGATION TABS */}
          <div className="lg:col-span-3 space-y-10">
            <nav className="flex flex-col space-y-6">
              {['Identity', 'Notifications', 'Security'].map((tab) => (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`text-left text-[11px] uppercase tracking-[0.3em] font-bold pb-2 border-b transition-all duration-500 ${
                    activeTab === tab ? "border-[#A75020] text-[#0C0502]" : "border-transparent text-gray-400 hover:text-black"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
            <div className="pt-10 border-t border-black/5">
              <p className="text-[10px] text-gray-400 uppercase leading-loose tracking-widest">
                Platform Engine: v2.0.4<br />
                Last Deployment: 24.01.2026
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: SETTINGS FORMS */}
          <div className="lg:col-span-9 space-y-24">
            
            {/* SECTION 1: IDENTITY */}
            {activeTab === 'Identity' && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center gap-4 mb-10">
                  <HiOutlineColorSwatch className="text-[#A75020] text-xl" />
                  <h2 className="text-2xl font-serif italic">Brand Identity</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-12 border border-black/5">
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">City Seal / Logo</label>
                    <div className="h-32 w-32 border-2 border-dashed border-gray-200 flex items-center justify-center group hover:border-[#A75020] transition-colors cursor-pointer">
                      <span className="text-[9px] uppercase tracking-widest text-gray-400 group-hover:text-[#A75020]">Upload SVG</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Accent Palette</label>
                    <div className="flex gap-4 items-center">
                      {/* Current Accent Display */}
                      <div 
                        className="w-10 h-10 rounded-full border border-black/10 shadow-inner" 
                        style={{ backgroundColor: config.accentColor }}
                      ></div>
                      {/* Color Input */}
                      <input 
                        type="color"
                        value={config.accentColor}
                        onChange={(e) => setConfig({...config, accentColor: e.target.value})}
                        onBlur={() => saveSettings(config)}
                        className="w-8 h-8 rounded-full border-none cursor-pointer bg-transparent"
                      />
                      <span className="text-[10px] font-mono text-gray-400">{config.accentColor.toUpperCase()}</span>
                    </div>
                    <p className="text-[9px] text-gray-400 italic">Changing this affects buttons and highlights across the dashboard.</p>
                  </div>
                </div>
              </section>
            )}

            {/* SECTION 2: NOTIFICATIONS */}
            {activeTab === 'Notifications' && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center gap-4 mb-10">
                  <HiOutlineBell className="text-[#A75020] text-xl" />
                  <h2 className="text-2xl font-serif italic">Automated Triggers</h2>
                </div>
                <div className="space-y-px bg-black/5 border border-black/5">
                  {[
                    { title: "Permit Status Updates", key: "notifyPermit", desc: "Notify citizens via SMS and Email on approval/rejection." },
                    { title: "Grievance Escalation", key: "notifyGrievance", desc: "Alert Department Head if an issue is unresolved for 48 hours." },
                    { title: "New User Verification", key: "notifyUser", desc: "Admin notification for pending document reviews." }
                  ].map((item, i) => (
                    <div key={i} className="bg-white p-8 flex justify-between items-center group">
                      <div className="max-w-md">
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-2">{item.title}</h4>
                        <p className="text-sm text-gray-500 font-light">{item.desc}</p>
                      </div>
                      
                      {/* FUNCTIONAL TOGGLE SWITCH */}
                      <div 
                        onClick={() => handleToggle(item.key)}
                        className={`w-12 h-6 rounded-full relative cursor-pointer transition-all duration-300 ${
                          config[item.key] ? "bg-[#A75020]" : "bg-gray-200"
                        }`}
                      >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all duration-300 ${
                          config[item.key] ? "left-7" : "left-1"
                        }`}></div>
                      </div>

                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SECTION 3: SECURITY (DANGER ZONE) */}
            {activeTab === 'Security' && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center gap-4 mb-6">
                  <HiOutlineShieldCheck className="text-red-800 text-xl" />
                  <h2 className="text-2xl font-serif italic text-red-800">Security Override</h2>
                </div>
                <div className="bg-red-50/50 p-10 border border-red-100 flex justify-between items-center">
                  <p className="text-xs text-red-800/60 uppercase tracking-widest font-bold leading-relaxed">
                    Purge archived grievance data <br /> older than 5 years.
                  </p>
                  <button 
                    onClick={() => { if(window.confirm("Purge all old data?")) toast.error("Purge executed.") }}
                    className="px-8 py-3 bg-red-800 text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-red-900 transition-all"
                  >
                    Execute Purge
                  </button>
                </div>
              </section>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;