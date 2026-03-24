import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, Image as ImageIcon, MapPin, Building2, Landmark, Tag, FileText, CheckCircle2, XCircle } from "lucide-react";
import { storage } from "../utils/storage";
import { toast as sonner } from "sonner";

export default function RaiseComplaint() {
  const navigate = useNavigate();
  const currentUser = storage.getCurrentUser();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        sonner.error("Image too large. Please select a photo under 2MB.");
        e.target.value = null;
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Slight delay to simulate processing
    setTimeout(() => {
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);
      
      const newComplaint = {
        title: data.title,
        department: data.department,
        location: data.location,
        landmark: data.landmark,
        description: data.description,
        image: image,
        createdBy: currentUser?.name || 'Anonymous',
      };
      
      storage.saveComplaint(newComplaint);
      setLoading(false);
      sonner.success("Complaint submitted successfully");
      navigate("/my-complaints");
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">File a Public Grievance</h1>
        <p className="text-slate-500 font-bold text-lg max-w-xl mx-auto">Provide essential details about the issue. Our team and selected departments will review it promptly.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Title */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-2 ml-1">
              <Tag className="w-4 h-4 text-blue-500" />
              Complaint Title
            </label>
            <input
              name="title"
              required
              className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800"
              placeholder="e.g. Street light not working on Main Road"
            />
          </div>

          {/* Department */}
          <div>
            <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-2 ml-1">
              <Building2 className="w-4 h-4 text-blue-500" />
              Target Department
            </label>
            <select
              name="department"
              className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-700 cursor-pointer"
            >
              <option value="BBMP">BBMP (Civic Infrastructure)</option>
              <option value="BWSSB">BWSSB (Water Supply)</option>
              <option value="BESCOM">BESCOM (Electricity)</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-2 ml-1">
              <MapPin className="w-4 h-4 text-blue-500" />
              Specific Location
            </label>
            <input
              name="location"
              required
              className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800"
              placeholder="Area Name, Block, Street"
            />
          </div>

          {/* Landmark */}
          <div>
            <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-2 ml-1">
              <Landmark className="w-4 h-4 text-blue-500" />
              Nearby Landmark
            </label>
            <input
              name="landmark"
              required
              className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800"
              placeholder="e.g. Near Metro Station"
            />
          </div>

          {/* Image Upload UI */}
          <div>
            <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-2 ml-1">
              <ImageIcon className="w-4 h-4 text-blue-500" />
              Visual Evidence (Optional)
            </label>
            <div className="relative group">
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className={`w-full px-6 py-4 rounded-2xl border-2 border-dashed transition-all flex items-center justify-center gap-2 font-bold italic ${
                image ? 'border-emerald-400 bg-emerald-50 text-emerald-600' : 'border-slate-200 group-hover:border-blue-400 group-hover:bg-blue-50 text-slate-400'
              }`}>
                {image ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Photo Attached
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-5 h-5" />
                    Select Photo
                  </>
                )}
              </div>
            </div>
            {image && (
              <div className="mt-4 relative inline-block">
                <img src={image} alt="Preview" className="w-24 h-24 object-cover rounded-xl border-2 border-slate-100 shadow-sm" />
                <button 
                  onClick={() => setImage("")}
                  className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full shadow-md hover:bg-red-600 transition-all"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-2 ml-1">
            <FileText className="w-4 h-4 text-blue-500" />
            Detailed Description
          </label>
          <textarea
            name="description"
            rows="5"
            required
            className="w-full px-6 py-4 rounded-3xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800 resize-none"
            placeholder="Please describe the issue in detail..."
          ></textarea>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className={`flex items-center gap-3 px-12 py-5 rounded-[2rem] font-black text-lg shadow-xl transition-all active:scale-95 ${
              loading 
              ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none" 
              : "bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700 hover:shadow-blue-300"
            }`}
          >
            {loading ? "Processing Report..." : "Submit Grievance"}
            <Send className={`w-5 h-5 ${loading ? "animate-pulse" : "group-hover:translate-x-1"}`} />
          </button>
        </div>
      </form>
    </div>
  );
}
