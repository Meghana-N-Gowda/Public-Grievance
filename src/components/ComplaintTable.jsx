import React from "react";
import { useNavigate } from "react-router-dom";

export default function ComplaintTable({ complaints, actions }) {
  const navigate = useNavigate();
  const getStatusStyle = (status) => {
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
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="py-4 px-4 font-semibold text-slate-600 text-xs uppercase tracking-wider">ID</th>
            <th className="py-4 px-4 font-semibold text-slate-600 text-xs uppercase tracking-wider">Subject</th>
            <th className="py-4 px-4 font-semibold text-slate-600 text-xs uppercase tracking-wider">Dept</th>
            <th className="py-4 px-4 font-semibold text-slate-600 text-xs uppercase tracking-wider">Status</th>
            <th className="py-4 px-4 font-semibold text-slate-600 text-xs uppercase tracking-wider">Date</th>
            {actions && <th className="py-4 px-4 font-semibold text-slate-600 text-xs uppercase tracking-wider">Action</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {complaints.map((c) => (
            <tr 
              key={c.complaintId || c.id} 
              onClick={() => navigate(`/complaint/${c.complaintId || c.id}`)}
              className="hover:bg-gray-50 transition-colors group cursor-pointer"
            >
              <td className="py-4 px-4 font-mono text-xs text-blue-600 font-bold">#{c.complaintId || c.id}</td>
              <td className="py-4 px-4 font-bold">
                <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors uppercase text-[12px]">{c.title}</p>
                <p className="text-xs text-slate-500 truncate max-w-[200px]">{c.location}</p>
              </td>
              <td className="py-4 px-4">
                <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded">
                   {c.assigned_department || c.department}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className={`px-2.5 py-1 text-[10px] font-black rounded-full border uppercase tracking-tighter ${getStatusStyle(c.status)}`}>
                  {c.status}
                </span>
              </td>
              <td className="py-4 px-4 text-xs font-medium text-slate-500 tabular-nums">
                {c.date}
              </td>
              {actions && (
                <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                  {actions(c)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
