import React, { useState } from "react";
import { ListChecks, AlertCircle, Inbox, Building2, UserCheck, RefreshCw } from "lucide-react";
import { storage } from "../utils/storage";
import { toast as sonner } from "sonner";
import ComplaintTable from "../components/ComplaintTable";

export default function SDMDashboard() {
  const [complaints, setComplaints] = useState(storage.getComplaints());
  const [activeTab, setActiveTab] = useState("unassigned");

  const unassigned = complaints.filter(c => c.status === "Pending");
  const rejected = complaints.filter(c => c.status === "Rejected");
  const all = complaints;

  const stats = [
    { name: "Require Review", value: unassigned.length, color: "text-amber-600", bg: "bg-amber-100", icon: AlertCircle },
    { name: "Rejected Reports", value: rejected.length, color: "text-red-600", bg: "bg-red-100", icon: RefreshCw },
    { name: "Total Lifecycle", value: all.length, color: "text-blue-600", bg: "bg-blue-100", icon: ListChecks },
  ];

  const handleAssign = (id, dept) => {
    if (window.confirm("Are you sure you want to assign this complaint?")) {
      storage.updateComplaint(id, { status: "Assigned", assigned_department: dept, department: dept });
      setComplaints(storage.getComplaints());
      sonner.success("Complaint assigned successfully");
    }
  };

  const renderActions = (complaint) => {
    if (complaint.status === "Pending" || complaint.status === "Rejected") {
      return (
        <div className="flex items-center gap-2">
          <select 
            className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            onChange={(e) => handleAssign(complaint.complaintId || complaint.id, e.target.value)}
            defaultValue=""
          >
            <option value="" disabled>Assign To...</option>
            <option value="BBMP">BBMP</option>
            <option value="BWSSB">BWSSB</option>
            <option value="BESCOM">BESCOM</option>
          </select>
        </div>
      );
    }
    return <span className="text-[10px] font-black text-slate-400 uppercase italic">In workflow</span>;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-40 -mr-40 -mt-40" />
        <div className="relative">
          <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight flex items-center gap-3">
             <UserCheck className="w-8 h-8 text-blue-600" />
             SDM Task Hub
          </h1>
          <p className="text-slate-500 font-bold text-lg">Review citizen reports and assign them to the correct administrative departments.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex items-center gap-6 group hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
            <div className={`p-4 rounded-2xl ${stat.bg} group-hover:rotate-12 transition-transform`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{stat.name}</p>
              <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex bg-slate-50/50 p-2 border-b border-slate-100">
           {["unassigned", "rejected", "all"].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`flex-1 py-4 px-6 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                 activeTab === tab 
                 ? "bg-white shadow-md text-blue-600" 
                 : "text-slate-400 hover:text-slate-600 hover:bg-white/50"
               }`}
             >
               {tab}
             </button>
           ))}
        </div>

        <div className="p-2">
          {activeTab === "unassigned" && (
            unassigned.length > 0 ? <ComplaintTable complaints={unassigned} actions={renderActions} /> : <NoTasks />
          )}
          {activeTab === "rejected" && (
            rejected.length > 0 ? <ComplaintTable complaints={rejected} actions={renderActions} /> : <NoTasks />
          )}
          {activeTab === "all" && (
             all.length > 0 ? <ComplaintTable complaints={all} actions={renderActions} /> : <NoTasks />
          )}
        </div>
      </div>
    </div>
  );
}

const NoTasks = () => (
  <div className="text-center py-20 bg-white">
     <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4 border border-slate-100">
       <Inbox className="w-6 h-6 text-slate-300" />
     </div>
     <p className="text-slate-900 font-black text-lg">No reports found in this queue.</p>
     <p className="text-slate-400 font-bold text-sm">System is currently up to date.</p>
  </div>
);
