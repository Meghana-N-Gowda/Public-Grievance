import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Tag, MapPin, Building2, Landmark, Clock, User, FileText, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { storage } from "../utils/storage";

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const complaints = storage.getComplaints();
  const complaint = complaints.find(c => (c.complaintId || c.id) === id);

  if (!complaint) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-black text-slate-800 mb-4">Complaint Not Found</h2>
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-black shadow-lg hover:bg-blue-700 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Go Back
        </button>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "bg-amber-100 text-amber-700 border-amber-200";
      case "Assigned": return "bg-blue-100 text-blue-700 border-blue-200";
      case "In Progress": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "Resolved": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Rejected": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all group"
        >
          <ArrowLeft className="w-6 h-6 text-slate-600 group-hover:-translate-x-1 transition-transform" />
        </button>
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Complaint Details</h1>
          <p className="text-slate-500 font-bold">Ref ID: {complaint.complaintId || complaint.id}</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        {/* Header Section */}
        <div className="p-8 md:p-12 border-b border-slate-50">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
            <div className="space-y-4 max-w-2xl">
              <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border ${getStatusColor(complaint.status)}`}>
                <Clock className="w-3.5 h-3.5" />
                {complaint.status}
              </div>
              <h2 className="text-4xl font-black text-slate-900 leading-tight">{complaint.title}</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-2xl">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Department</p>
                  <p className="text-lg font-bold text-slate-900">{complaint.department || complaint.assigned_department || 'Unassigned'}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-50 rounded-2xl">
                  <MapPin className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg font-bold text-slate-900">{complaint.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-50 rounded-2xl">
                  <Landmark className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Landmark</p>
                  <p className="text-lg font-bold text-slate-900">{complaint.landmark}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-50 rounded-2xl">
                  <Clock className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Reported Date</p>
                  <p className="text-lg font-bold text-slate-900">{complaint.date}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-50 rounded-2xl">
                  <User className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Created By</p>
                  <p className="text-lg font-bold text-slate-900">{complaint.createdBy}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="p-8 md:p-12 bg-slate-50/30">
          <div className="flex items-center gap-2 mb-6 ml-1">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Official Description</h3>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm mb-8">
            <p className="text-slate-700 font-medium leading-relaxed text-lg whitespace-pre-wrap">
              {complaint.description}
            </p>
          </div>

          {complaint.image && (
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-6 ml-1">
                <ImageIcon className="w-5 h-5 text-blue-600" />
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Visual Evidence</h3>
              </div>
              <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm inline-block">
                <img 
                  src={complaint.image} 
                  alt="Complaint Evidence" 
                  className="max-w-full md:max-w-2xl rounded-2xl shadow-inner cursor-zoom-in hover:opacity-90 transition-opacity"
                  onClick={() => window.open(complaint.image, '_blank')}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
