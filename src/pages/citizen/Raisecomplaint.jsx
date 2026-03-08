import React, { useState } from 'react'
import CitizenSidebar from '../../components/citizen/CitizenSidebar'
import { toast } from 'react-toastify';
import { raiseComplaintAPI } from '../../services/allAPI';

function Raisecomplaint() {
    // 1. State for form data
    const [complaintData, setComplaintData] = useState({
        title: "",
        description: "",
        category: "Waste Management", // Default matching your enum
        complaintImage: "" // For the file object
    });

    // 2. Handle text/select changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setComplaintData({ ...complaintData, [name]: value });
    };

    // 3. Handle file change
    const handleFileChange = (e) => {
        setComplaintData({ ...complaintData, complaintImage: e.target.files[0] });
    };

    // 4. Submission logic
    const handleDispatch = async (e) => {
        e.preventDefault();
        const { title, description, category, complaintImage } = complaintData;

        if (!title || !description || !category) {
            toast.warning("Please fill the mandatory narrative fields.");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("category", category);
        if (complaintImage) {
            formData.append("imageUrl", complaintImage); // Matches your model field
        }

        const token = sessionStorage.getItem("token");
        if (token) {
            const reqHeader = {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            };

            try {
                const result = await raiseComplaintAPI(formData, reqHeader);
                if (result.status === 201) {
                    alert("Grievance dispatched to the Registry!")
                    toast.success("Grievance dispatched to the Registry.");
                    setComplaintData({ title: "", description: "", category: "Waste Management", complaintImage: "" });
                }
            } catch (err) {
                toast.error("Dispatch failure. Please verify connection.");
            }
        }
    };

    return (
        <div>
            <div className="bg-white min-h-screen pt-32 flex flex-col">
                <CitizenSidebar />
                <main className="flex-grow max-w-[1400px] mx-auto px-8 lg:px-16 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

                        <div className="lg:col-span-5">
                            <h1 className="text-6xl font-serif italic tracking-tighter leading-[0.9]">Report a <br /> City Failure.</h1>
                            <div className="mt-12 h-80 bg-zinc-100 grayscale border border-black/5 relative flex items-center justify-center overflow-hidden">
                                {complaintData.complaintImage ? (
                                    <img 
                                        src={URL.createObjectURL(complaintData.complaintImage)} 
                                        alt="Evidence Preview" 
                                        className="w-full h-full object-cover opacity-50"
                                    />
                                ) : (
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400">Visual Evidence Required</p>
                                )}
                                <div className="w-4 h-4 bg-[#A75020] rounded-full animate-ping absolute"></div>
                            </div>
                        </div>

                        <form className="lg:col-span-7 space-y-16 pb-32" onSubmit={handleDispatch}>
                            <div className="flex flex-col border-b border-black/10 py-2">
                                <label className="text-[9px] uppercase tracking-widest text-[#A75020] font-bold">Issue Title</label>
                                <input 
                                    name="title"
                                    value={complaintData.title}
                                    onChange={handleChange}
                                    type="text" 
                                    placeholder="Brief subject of grievance..." 
                                    className="bg-transparent py-4 outline-none font-serif text-2xl uppercase tracking-tighter"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="flex flex-col border-b border-black/10 py-2">
                                    <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Grievance Class</label>
                                    <select 
                                        name="category"
                                        value={complaintData.category}
                                        onChange={handleChange}
                                        className="bg-transparent py-4 outline-none font-serif text-xl appearance-none cursor-pointer"
                                    >
                                        <option value="Waste Management">Waste Management</option>
                                        <option value="Roads">Roadway Damage</option>
                                        <option value="Electricity">Electricity/Utility</option>
                                        <option value="Water">Water Disruption</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="flex flex-col border-b border-black/10 py-2">
                                    <label className="text-[9px] uppercase tracking-widest text-gray-400">Attach Evidence (Image)</label>
                                    <input 
                                        type="file" 
                                        onChange={handleFileChange}
                                        className="py-4 text-[10px] uppercase font-mono"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col border-b border-black/10 py-2">
                                <label className="text-[9px] uppercase tracking-widest text-gray-400">Detailed Narrative</label>
                                <textarea 
                                    name="description"
                                    value={complaintData.description}
                                    onChange={handleChange}
                                    className="bg-transparent py-4 outline-none font-light text-lg h-32 resize-none italic" 
                                    placeholder="Tell us what occurred..." 
                                />
                            </div>

                            <button type="submit" className="w-full py-6 bg-[#0C0502] text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#A75020] transition-all">
                                Dispatch Report
                            </button>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Raisecomplaint