import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getComplaintDetailsAPI, updateComplaintStatusAPI } from '../../services/allAPI';
import { SERVER_URL } from '../../services/serverURL';
import { toast } from 'react-toastify';

function Complaintaction() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [actionRemarks, setActionRemarks] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchComplaintData();
  }, [id]);

  const fetchComplaintData = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getComplaintDetailsAPI(id, reqHeader);
      if (result.status === 200) {
        const data = result.data.complaint || result.data;
        setComplaint(data);
        setActionRemarks(data.officerRemarks || "");
      }
    } catch (err) {
      toast.error("Failed to load grievance details");
    }
  };

  const handleUpdate = async (newStatus) => {
    if (!actionRemarks.trim()) {
      toast.warning("Please enter action remarks before updating.");
      return;
    }

    setIsSubmitting(true);
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };

    try {
      const result = await updateComplaintStatusAPI(id, { status: newStatus, remarks: actionRemarks }, reqHeader);
      if (result.status === 200) {
        toast.success(`Grievance marked as ${newStatus}`);
        navigate('/officer/assigned-complaints');
      }
    } catch (err) {
      toast.error("Update failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!complaint) return <div className="p-20 font-serif italic text-slate-400">Loading Grievance...</div>;

  return (
    <div className="flex bg-[#F8F9FA] min-h-screen">
      <main className="flex-1 ml-24 p-12">
        {/* Header */}
        <div className="flex justify-between items-start mb-12 border-b border-slate-200 pb-8">
          <div>
            <span className="text-[10px] font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded mb-4 inline-block">
              TICKET: #{complaint._id.slice(-6).toUpperCase()}
            </span>
            <h1 className="text-4xl font-serif italic text-slate-900">{complaint.title}</h1>
            <p className="text-slate-500 mt-2 text-sm">Submitted by: {complaint.citizen?.name} ({complaint.citizen?.email})</p>
          </div>
          <div className="flex gap-3">
            <button
              disabled={isSubmitting}
              onClick={() => handleUpdate('In Progress')}
              className="px-6 py-3 border border-slate-200 text-slate-600 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-all"
            >
              Mark In-Progress
            </button>
            <button
              disabled={isSubmitting}
              onClick={() => handleUpdate('Resolved')}
              className="px-8 py-3 bg-green-700 text-white text-[10px] uppercase tracking-widest font-bold hover:bg-green-800 shadow-lg shadow-green-100 transition-all"
            >
              Mark Resolved
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Evidence/Detail Section */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-8 rounded-xl border border-slate-100">
              <h3 className="text-[11px] uppercase tracking-widest font-bold text-slate-400 mb-4">Grievance Description</h3>
              <p className="text-slate-700 leading-relaxed italic font-serif text-lg">"{complaint.description}"</p>
            </div>

            {complaint.attachment && (
              <div className="bg-white p-4 rounded-xl border border-slate-100">
                <h3 className="text-[11px] uppercase tracking-widest font-bold text-slate-400 mb-4">Evidence Attachment</h3>
                <img
                  src={`${SERVER_URL}/uploads/${complaint.attachment || complaint.image || complaint.evidence}`}
                  alt="Evidence"
                  className="w-full h-auto rounded-lg shadow-sm"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/400?text=No+Image+Found"; }}
                />
              </div>
            )}
          </div>

          {/* Action Form */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 rounded-2xl p-8 text-white sticky top-12">
              <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-8 text-slate-400">Officer Action Report</h3>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase block mb-3">Action Remarks</label>
                  <textarea
                    value={actionRemarks}
                    onChange={(e) => setActionRemarks(e.target.value)}
                    placeholder="Describe the steps taken or the reason for resolution..."
                    className="w-full bg-slate-800 border-none rounded-xl p-6 text-sm italic h-64 focus:ring-1 focus:ring-green-500 outline-none transition-all"
                  />
                </div>

                <div className="p-6 bg-slate-800/50 rounded-xl border border-white/5">
                  <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-tighter">
                    Note: Updating the status will immediately notify the citizen via their dashboard. Ensure all findings are documented.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Complaintaction;