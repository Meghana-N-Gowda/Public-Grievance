import { useNavigate } from "react-router-dom";
import { Clock, MapPin, Tag, Building2, ChevronRight } from "lucide-react";

export default function ComplaintCard({ complaint }) {
  const navigate = useNavigate();
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "bg-amber-100 text-amber-800 border-amber-200";
      case "Assigned": return "bg-blue-100 text-blue-800 border-blue-200";
      case "In Progress": return "bg-indigo-100 text-indigo-800 border-indigo-200";
      case "Resolved": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Rejected": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <div 
      onClick={() => navigate(`/complaint/${complaint.complaintId || complaint.id}`)}
      className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between h-full group hover:shadow-2xl hover:shadow-blue-100 transition-all duration-500 border-transparent hover:border-blue-100 cursor-pointer"
    >
      <div>
        <div className="flex justify-between items-center mb-6">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">#{complaint.complaintId || complaint.id}</span>
          <span className={`px-4 py-1 text-[10px] font-black rounded-full border uppercase tracking-widest ${getStatusColor(complaint.status)}`}>
            {complaint.status}
          </span>
        </div>
        
        <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight group-hover:text-blue-600 transition-colors leading-tight">
          {complaint.title}
        </h3>
        
        <p className="text-slate-500 font-bold text-sm line-clamp-2 mb-6 leading-relaxed">
          {complaint.description}
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-slate-400">
             <MapPin className="w-4 h-4" />
             <span className="text-xs font-bold truncate">{complaint.location}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
             <Building2 className="w-4 h-4" />
             <span className="text-xs font-black uppercase tracking-wider">{complaint.department}</span>
          </div>
        </div>
      </div>

      <div className="pt-8 mt-8 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <Clock className="w-4 h-4 text-slate-300" />
           <span className="text-xs font-bold text-slate-400 tabular-nums">{complaint.date}</span>
        </div>
        <button className="p-2 bg-slate-50 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:translate-x-1">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
