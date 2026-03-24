import React, { useState } from "react";
import { Inbox, Clock, CheckCircle2, Building2, ShieldAlert, XCircle } from "lucide-react";
import { storage } from "../utils/storage";
import { toast as sonner } from "sonner";
import ComplaintTable from "../components/ComplaintTable";

export default function DepartmentDashboard() {
  const [complaints, setComplaints] = useState(storage.getComplaints());
  const currentUser = storage.getCurrentUser();
  const userDept = currentUser?.department || "";

  // Filter complaints for THIS department and NOT in Rejected state (unless it's reassigned)
  const myDeptComplaints = complaints.filter(c => {
    const complaintDept = (c.department || "").trim().toLowerCase();
    const assignedDept = (c.assigned_department || "").trim().toLowerCase();
    const currentDept = (userDept || "").trim().toLowerCase();
    
    return currentDept !== "" && (complaintDept === currentDept || assignedDept === currentDept);
  });
  
  const activeTasks = myDeptComplaints.filter(c => ["Assigned", "In Progress"].includes(c.status));
  const resolvedTasks = myDeptComplaints.filter(c => c.status === "Resolved");

  const stats = [
    { name: "New Service Orders", value: activeTasks.filter(c => c.status === "Assigned").length, icon: Inbox, color: "text-amber-600", bg: "bg-amber-100" },
    { name: "Ongoing Operations", value: activeTasks.filter(c => c.status === "In Progress").length, icon: Clock, color: "text-indigo-600", bg: "bg-indigo-100" },
    { name: "Total Completed", value: resolvedTasks.length, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100" },
  ];

  const handleUpdateStatus = (id, newStatus) => {
    let confirmMsg = `Are you sure you want to mark this as ${newStatus}?`;
    if (newStatus === "In Progress") confirmMsg = "Are you sure you want to acknowledge this complaint?";
    
    if (window.confirm(confirmMsg)) {
      storage.updateComplaint(id, { status: newStatus });
      setComplaints(storage.getComplaints());
      
      if (newStatus === "In Progress") sonner.success("Complaint accepted");
      else if (newStatus === "Rejected") sonner.success("Complaint rejected");
      else if (newStatus === "Resolved") sonner.success("Complaint resolved");
    }
  };

  const renderActions = (c) => (
    <div className="flex items-center gap-2">
      {c.status === "Assigned" && (
        <>
          <button 
            onClick={() => handleUpdateStatus(c.complaintId || c.id, "In Progress")}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all active:scale-95"
          >
            Acknowledge
          </button>
          <button 
            onClick={() => handleUpdateStatus(c.complaintId || c.id, "Rejected")}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all active:scale-95 border border-red-100"
          >
            Reject
          </button>
        </>
      )}
      {c.status === "In Progress" && (
        <button 
          onClick={() => handleUpdateStatus(c.complaintId || c.id, "Resolved")}
          className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 shadow-md shadow-emerald-100 transition-all flex items-center gap-2 active:scale-95"
        >
          <CheckCircle2 className="w-3 h-3" />
          Mark Resolved
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-xl text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/10 blur-3xl rounded-full -mr-32 -mt-32" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-blue-500 rounded-lg">
                <Building2 className="w-6 h-6 text-white" />
             </div>
             <span className="text-xl font-black uppercase tracking-[0.2em] text-blue-400">{userDept}</span>
          </div>
          <h1 className="text-3xl font-black mb-2 tracking-tight">Official Department Command</h1>
          <p className="text-slate-400 font-bold text-lg">Process assigned work orders and coordinate resolution workflows.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex items-center gap-6 group hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
            <div className={`p-5 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div>
              <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest leading-none mb-2">{stat.name}</p>
              <h3 className="text-4xl font-black text-slate-900 tabular-nums">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
             <ShieldAlert className="w-6 h-6 text-indigo-600" />
             Work Queue
          </h2>
          <span className="bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tabular-nums">
             {activeTasks.length} Pending Actions
          </span>
        </div>
        
        {activeTasks.length > 0 ? (
          <ComplaintTable complaints={activeTasks} actions={renderActions} />
        ) : (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6 border border-slate-100">
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            </div>
            <p className="text-2xl font-black text-slate-900 mb-2">Zero Pending Operations</p>
            <p className="text-slate-500 font-bold">All department grievances have been processed or resolved.</p>
          </div>
        )}
      </div>
    </div>
  );
}
