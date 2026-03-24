import { useNavigate, Link } from "react-router-dom";
import { 
  FileText, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  ChevronRight 
} from "lucide-react";
import { storage } from "../utils/storage";

export default function UserDashboard() {
  const navigate = useNavigate();
  const currentUser = storage.getCurrentUser() || { name: 'Citizen' };
  const complaints = storage.getComplaints();
  
  // Statistics based on current user
  const userComplaints = complaints.filter(c => c.createdBy === currentUser.name);
  const total = userComplaints.length;
  const resolved = userComplaints.filter(c => c.status === "Resolved").length;
  const pending = userComplaints.filter(c => ["Pending", "Assigned", "In Progress"].includes(c.status)).length;

  const stats = [
    { name: "My Total Reports", value: total, icon: FileText, color: "text-blue-600", bg: "bg-blue-100" },
    { name: "Awaiting Action", value: pending, icon: Clock, color: "text-amber-600", bg: "bg-amber-100" },
    { name: "Successfully Resolved", value: resolved, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 -mr-32 -mt-32" />
        
        <div className="relative">
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
            Welcome back, <span className="text-blue-600">{currentUser.name}</span>
          </h1>
          <p className="text-slate-500 font-bold text-lg max-w-md leading-relaxed">
            Your centralized portal for reporting and tracking public community grievances.
          </p>
        </div>

        <Link to="/raise-complaint" className="w-full md:w-auto">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 h-auto rounded-3xl font-black shadow-xl shadow-blue-200 hover:shadow-blue-300 transition-all flex items-center justify-center gap-3 active:scale-95 group">
            <PlusCircle className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            File New Grievance
          </button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex items-center gap-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 cursor-default group">
            <div className={`p-5 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon className={`w-10 h-10 ${stat.color}`} />
            </div>
            <div>
              <p className="text-slate-500 font-black text-sm uppercase tracking-widest mb-1">{stat.name}</p>
              <h3 className="text-4xl font-black text-slate-900 tabular-nums">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recent Activity</h2>
          <Link to="/my-complaints" className="group flex items-center gap-1 text-blue-600 font-bold hover:gap-2 transition-all">
            Browse complete history
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
        
        {userComplaints.length > 0 ? (
          <div className="space-y-4">
            {userComplaints.slice(0, 3).map((complaint) => (
              <div 
                key={complaint.complaintId || complaint.id} 
                onClick={() => navigate(`/complaint/${complaint.complaintId || complaint.id}`)}
                className="flex justify-between items-center p-6 border border-slate-50 rounded-2xl hover:bg-slate-50 hover:shadow-md cursor-pointer transition-all group"
              >
                 <div className="flex items-start gap-4">
                    <div className={`w-2 h-12 rounded-full mt-1 ${
                      complaint.status === "Resolved" ? "bg-emerald-500" :
                      complaint.status === "Rejected" ? "bg-red-500" : "bg-blue-500"
                    }`} />
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-lg uppercase tracking-tight">{complaint.title}</h4>
                      <p className="text-sm font-bold text-slate-400">#{complaint.complaintId || complaint.id} • {complaint.date}</p>
                    </div>
                 </div>
                 <span className={`px-4 py-1.5 text-xs font-black rounded-full border uppercase tracking-widest ${
                    complaint.status === "Pending" ? "bg-amber-100 text-amber-800 border-amber-200" :
                    complaint.status === "Resolved" ? "bg-emerald-100 text-emerald-800 border-emerald-200" :
                    complaint.status === "Rejected" ? "bg-red-100 text-red-800 border-red-200" :
                    "bg-blue-100 text-blue-800 border-blue-200"
                  }`}>
                    {complaint.status}
                  </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 shadow-inner">
              <FileText className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No Active Grievances</h3>
            <p className="text-slate-500 font-bold mb-8 max-w-xs">You haven't submitted any complaints to the portal yet.</p>
            <Link to="/raise-complaint">
              <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-xl shadow-slate-200">Get Started Now</button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
