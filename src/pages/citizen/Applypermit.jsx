import React, { useState, useEffect } from 'react'
import CitizenSidebar from '../../components/citizen/CitizenSidebar'
import { applyPermitAPI } from '../../services/allAPI'
import { useNavigate } from 'react-router-dom'

function Applypermit() {
  const navigate = useNavigate();
  // EDITED: State for form data
  const [permitData, setPermitData] = useState({
    applicantName: "",
    propertyId: "",
    blueprint: "" // This will hold the file object
  });

  // EDITED: Handle file selection
  const handleFileChange = (e) => {
    setPermitData({ ...permitData, blueprint: e.target.files[0] });
  };

  // EDITED: Submission Logic
  const handleSubmission = async (e) => {
    e.preventDefault();
    const { applicantName, propertyId, blueprint } = permitData;

    if (!applicantName || !propertyId || !blueprint) {
      alert("Please complete all fields and upload the blueprint.");
      return;
    }

    // Using FormData for file upload
    const formData = new FormData();
    formData.append("applicantName", applicantName);
    formData.append("propertyId", propertyId);
    formData.append("blueprint", blueprint);

    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "multipart/form-data" // Critical for files
      };

      const result = await applyPermitAPI(formData, reqHeader);
      if (result.status === 200 || result.status === 201) {
        alert("Application submitted to the city registry.");
        navigate('/citizen/dashboard');
      } else {
        alert("Submission error. Please verify file format.");
      }
    }
  };

  return (
    <div>
      <div className="bg-[#F4F4F4] min-h-screen pt-32 flex flex-col">
        <CitizenSidebar/>
        <main className="flex-grow max-w-[1400px] mx-auto px-8 lg:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            
            <div className="lg:col-span-4 border-r border-black/5 pr-12">
              <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">Step 01 / 03</span>
              <h1 className="text-5xl font-serif italic tracking-tighter mt-4 mb-8">Permit <br /> Application</h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 leading-relaxed font-light">
                You are applying for a **Residential Construction Permit**. Please ensure all architectural blueprints are in PDF format.
              </p>
            </div>

            <form className="lg:col-span-8 pb-32 space-y-12" onSubmit={handleSubmission}>
              <section className="space-y-12">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-black pb-4">Personal Identifiers</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="flex flex-col border-b border-black/10 py-2">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400">Full Legal Name</label>
                    {/* EDITED: Added value, name, and onChange */}
                    <input 
                      type="text" 
                      name="applicantName"
                      value={permitData.applicantName}
                      onChange={(e) => setPermitData({...permitData, applicantName: e.target.value})}
                      className="bg-transparent py-2 outline-none font-serif text-lg italic" 
                      placeholder="Julian Seiko" 
                    />
                  </div>
                  <div className="flex flex-col border-b border-black/10 py-2">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400">Property ID (UID)</label>
                    {/* EDITED: Added value, name, and onChange */}
                    <input 
                      type="text" 
                      name="propertyId"
                      value={permitData.propertyId}
                      onChange={(e) => setPermitData({...permitData, propertyId: e.target.value})}
                      className="bg-transparent py-2 outline-none font-mono text-sm" 
                      placeholder="X-9920-B" 
                    />
                  </div>
                </div>
              </section>

              <section className="space-y-8 pt-10">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-black pb-4">Document Submission</h3>
                {/* EDITED: Hidden file input triggered by the div */}
                <label className="block p-16 border-2 border-dashed border-gray-200 text-center hover:border-[#A75020] transition-colors cursor-pointer group">
                  <input 
                    type="file" 
                    className="hidden" 
                    accept=".pdf"
                    onChange={handleFileChange}
                  />
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 group-hover:text-black">
                    {permitData.blueprint ? `Selected: ${permitData.blueprint.name}` : "Drop Blueprints (PDF) Here"}
                  </p>
                </label>
              </section>

              <div className="pt-10 flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-widest text-gray-400 italic">Est. Processing Time: 7-10 Days</span>
                <button type="submit" className="px-12 py-5 bg-[#0C0502] text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#A75020] transition-all">
                  Proceed to Verification
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Applypermit