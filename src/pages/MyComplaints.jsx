import React, { useState } from "react";
import { Search, Filter, Inbox } from "lucide-react";
import { storage } from "../utils/storage";
import ComplaintTable from "../components/ComplaintTable";

export default function MyComplaints() {
  const currentUser = storage.getCurrentUser();
  const complaints = storage.getComplaints();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const userComplaints = complaints.filter(c => c.createdBy === currentUser?.name);

  const filteredComplaints = userComplaints.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         c.complaintId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">My Reported Grievances</h1>
          <p className="text-slate-500 font-bold">Track the progress of your submitted reports in real-time.</p>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between bg-slate-50/30">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input 
              type="text"
              placeholder="Search by ID or title..."
              className="w-full pl-12 pr-6 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-700 placeholder:text-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
             <Filter className="text-slate-400 w-5 h-5" />
             <select 
               className="px-6 py-3.5 rounded-2xl border border-slate-200 bg-white font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 cursor-pointer"
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
             >
               <option value="All">All Statuses</option>
               <option value="Pending">Pending</option>
               <option value="Assigned">Assigned</option>
               <option value="In Progress">In Progress</option>
               <option value="Resolved">Resolved</option>
               <option value="Rejected">Rejected</option>
             </select>
          </div>
        </div>

        {filteredComplaints.length > 0 ? (
          <ComplaintTable complaints={filteredComplaints} />
        ) : (
          <div className="text-center py-20">
             <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-inner">
               <Inbox className="w-8 h-8 text-slate-300" />
             </div>
             <p className="text-slate-900 font-black text-xl mb-1">No matching reports</p>
             <p className="text-slate-500 font-bold">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
