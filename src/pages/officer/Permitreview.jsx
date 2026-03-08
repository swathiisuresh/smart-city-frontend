import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/admin/Sidebar';
import { getPermitDetailsAPI, updatePermitStatusAPI } from '../../services/allAPI';
import { SERVER_URL } from '../../services/serverURL';
import { toast } from 'react-toastify';

function Permitreview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [permit, setPermit] = useState(null);
  const [remarks, setRemarks] = useState("");

  useEffect(() => {
    fetchPermitData();
  }, [id]);

  const fetchPermitData = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getPermitDetailsAPI(id, reqHeader);
      console.log("Full API Response:", result); 

      if (result.status === 200) {
        const actualData = result.data.permit || result.data.data || result.data;

        if (actualData && actualData._id) {
          setPermit(actualData);
          setRemarks(actualData.officerRemarks || actualData.remarks || "");
        } else {
          console.error("Permit data not found in response structure");
        }
      }
    } catch (err) {
      console.error("Error fetching permit:", err);
      toast.error("Failed to fetch permit details");
    }
  };

 const handleStatusUpdate = async (newStatus) => {
    if (newStatus === 'Rejected' && !remarks.trim()) {
        toast.warning("Please provide a reason for rejection in the remarks section.");
        return;
    }

    const token = sessionStorage.getItem("token");
    if (!token) {
        toast.warning("Session expired. Please login again.");
        return;
    }

    const reqHeader = { "Authorization": `Bearer ${token}` };
    
    const updateBody = { 
        status: newStatus, 
        remarks: remarks 
    };

    try {
        const result = await updatePermitStatusAPI(id, updateBody, reqHeader);
        
        if (result.status === 200) {
            if (newStatus === 'Rejected') {
                toast.error(`Permit has been Rejected`);
            } else {
                toast.success(`Permit has been Approved successfully`);
            }
            
            setTimeout(() => {
                navigate('/officer/permit-requests');
            }, 1500);
        } else {
            toast.error(result.response?.data?.message || "Action failed");
        }
    } catch (err) {
        console.error(err);
        toast.error("An error occurred while updating the status");
    }
};

  if (!permit) return <div className="p-20 font-serif italic">Loading Blueprint...</div>;

  return (
    <div className="flex bg-white min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-24 p-12">
        <div className="flex justify-between items-end mb-12 border-b border-black/5 pb-8">
          <div>
            <span className="text-[10px] font-mono text-[#A75020]">
              REVIEW ID: #{permit?._id ? permit._id.slice(-6).toUpperCase() : "LOADING..."}
            </span>
            <h1 className="text-4xl font-serif italic tracking-tighter mt-2">{permit.title}</h1>
            <p className="text-xs text-gray-400 mt-2">Applicant: {permit.citizen?.name}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => handleStatusUpdate('Rejected')}
              className="px-8 py-3 bg-red-800 text-white text-[10px] uppercase tracking-widest font-bold"
            >
              Reject
            </button>
            <button
              onClick={() => handleStatusUpdate('Approved')}
              className="px-8 py-3 bg-[#0C0502] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#A75020] transition-all"
            >
              Approve Permit
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* DOCUMENT PREVIEW */}
          <div className="lg:col-span-7 bg-[#F4F4F4] h-[700px] border border-black/5 overflow-hidden">
            {/* If it's a PDF, we use an iframe or embed */}
            <iframe
              src={`${SERVER_URL}/uploads/${permit.blueprint}#toolbar=0`}
              className="w-full h-full"
              title="Blueprint Preview"
            />
          </div>

          {/* AUDIT CHECKLIST */}
          <div className="lg:col-span-5 space-y-12">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-black pb-4">Verification Checklist</h3>
            <div className="space-y-6">
              {["Zoning Compliance", "Structural Integrity", "Environmental Impact", "Land Deeds"].map((check, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-[#F4F4F4] group hover:bg-white border border-transparent hover:border-black/5 transition-all">
                  <span className="text-sm font-serif">{check}</span>
                  <input type="checkbox" className="accent-[#A75020] w-4 h-4 cursor-pointer" />
                </div>
              ))}
            </div>
            <div className="pt-8">
              <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-4 block">Internal Remarks</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full bg-[#F4F4F4] p-6 text-sm italic font-light outline-none h-40 border border-transparent focus:border-black/10"
                placeholder="Enter findings for record..."
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Permitreview;