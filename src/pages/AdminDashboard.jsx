import React, { useState } from "react";
import { 
  UserPlus, 
  Users, 
  Settings, 
  Database,
  BarChart3,
  ShieldCheck,
  Building2,
  Trash2,
  Check,
  X
} from "lucide-react";
import { storage } from "../utils/storage";
import { toast } from "react-toastify";
import { toast as sonner } from "sonner";
import { validatePassword } from "../utils/validation";
import ComplaintTable from "../components/ComplaintTable";

export default function AdminDashboard() {
  const [users, setUsers] = useState(storage.getUsers());
  const complaints = storage.getComplaints();
  const [activeTab, setActiveTab] = useState("overview");
  const [provisioningPassword, setProvisioningPassword] = useState("");

  const { isValid: isProvisionPasswordSecure, results: passResults } = validatePassword(provisioningPassword);
  
  const stats = [
    { name: "Total Users", value: users.length, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Active Grievances", value: complaints.length, icon: Database, color: "text-amber-600", bg: "bg-amber-50" },
    { name: "Official Accounts", value: users.filter(u => u.role !== 'citizen').length, icon: ShieldCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { name: "System Stability", value: "98%", icon: BarChart3, color: "text-indigo-600", bg: "bg-indigo-50" },
  ];


  const handleCreateUser = (e) => {
    e.preventDefault();
    
    if (!isProvisionPasswordSecure) {
      toast.error("Password must meet security standards.");
      return;
    }

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Check if user already exists
    if (users.find(u => u.email === data.email)) {
      toast.error("Email already in system.");
      return;
    }

    storage.saveUser(data);
    setUsers(storage.getUsers());
    setProvisioningPassword("");
    e.target.reset();
    sonner.success("New official account provisioned successfully!");
  };

  const deleteUser = (email) => {
    if (window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      const updated = users.filter(u => u.email !== email);
      localStorage.setItem('grievance_users', JSON.stringify(updated));
      setUsers(updated);
      sonner.success("User deleted successfully");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-slate-50 rounded-full blur-3xl opacity-60 -mr-40 -mt-40" />
        <div className="relative">
          <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight flex items-center gap-3 uppercase">
             <Settings className="w-8 h-8 text-slate-900" />
             System Administration
          </h1>
          <p className="text-slate-500 font-bold text-lg leading-relaxed">System-wide control panel for user provisioning and grievance oversight.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.name} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm group hover:border-blue-200 transition-all">
             <div className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                <s.icon className={`w-6 h-6 ${s.color}`} />
             </div>
             <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest leading-none mb-1">{s.name}</p>
             <h4 className="text-2xl font-black text-slate-800">{s.value}</h4>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
         {["overview", "users", "provisioning"].map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
               activeTab === tab ? "bg-slate-900 text-white shadow-xl" : "bg-white text-slate-400 hover:text-slate-600 border border-slate-100"
             }`}
           >
             {tab}
           </button>
         ))}
      </div>

      <div className="grid grid-cols-1 gap-8 animate-in slide-in-from-bottom-4 duration-500">
        
        {activeTab === "overview" && (
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
             <div className="p-8 border-b border-slate-50 font-black text-slate-900 text-xl tracking-tight uppercase">Recent Global Activity</div>
             <ComplaintTable complaints={complaints.slice(0, 10)} />
          </div>
        )}

        {activeTab === "users" && (
           <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-8 border-b border-slate-50 font-black text-slate-900 text-xl tracking-tight uppercase">Platform User Access Control</div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                      <th className="py-4 px-8">Name</th>
                      <th className="py-4 px-8">Email</th>
                      <th className="py-4 px-8">System Role</th>
                      <th className="py-4 px-8">Context</th>
                      <th className="py-4 px-8">Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {users.map(u => (
                      <tr key={u.email} className="hover:bg-slate-50/30 transition-colors">
                        <td className="py-4 px-8 font-black text-slate-700">{u.name}</td>
                        <td className="py-4 px-8 text-slate-500 font-medium">{u.email}</td>
                        <td className="py-4 px-8">
                          <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-tighter ${
                            u.role === 'admin' ? "bg-red-100 text-red-700" :
                            u.role === 'sdm' ? "bg-blue-100 text-blue-700" :
                            u.role === 'dept' ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-600"
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-4 px-8 font-bold text-slate-400 text-xs italic">{u.department || "-"}</td>
                        <td className="py-4 px-8">
                           {u.role !== 'admin' && (
                             <button 
                               onClick={() => deleteUser(u.email)}
                               className="p-2 text-red-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                             >
                               <Trash2 className="w-4 h-4" />
                             </button>
                           )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </div>
        )}

        {activeTab === "provisioning" && (
          <div className="max-w-2xl bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-10">
            <h3 className="text-2xl font-black text-slate-900 mb-8 tracking-tight flex items-center gap-3">
              <UserPlus className="w-6 h-6 text-blue-600" />
              Provision Official Account
            </h3>
            <form className="space-y-6" onSubmit={handleCreateUser}>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Full Identity</label>
                <input name="name" type="text" required className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-100 transition-all font-bold text-slate-700" placeholder="e.g. Inspector R. Sharma" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Secure Email</label>
                <input name="email" type="email" required className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-100 transition-all font-bold text-slate-700" placeholder="official@govt.in" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Access Level</label>
                  <select name="role" className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-white font-bold text-slate-700 h-[60px]">
                    <option value="sdm">SDM (Regional Oversight)</option>
                    <option value="dept">Dept (Field Authority)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Dept Sector</label>
                  <select name="department" className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-white font-bold text-slate-700 h-[60px]">
                    <option value="">NONE (SDM)</option>
                    <option value="BBMP">BBMP</option>
                    <option value="BWSSB">BWSSB</option>
                    <option value="BESCOM">BESCOM</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Assigned Password</label>
                <input 
                  name="password" 
                  type="password" 
                  required 
                  value={provisioningPassword}
                  onChange={(e) => setProvisioningPassword(e.target.value)}
                  className={`w-full px-6 py-4 rounded-2xl border transition-all font-bold text-slate-700 ${
                    provisioningPassword ? (isProvisionPasswordSecure ? 'border-emerald-200 focus:ring-emerald-500/10' : 'border-amber-200 focus:ring-amber-500/10') : 'border-slate-200 focus:ring-blue-100'
                  }`} 
                  placeholder="Official Password" 
                />
                
                {/* Embedded Validation */}
                <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 grid grid-cols-2 gap-2">
                  {passResults.map((req, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      {req.met ? <Check className="w-3 h-3 text-emerald-500" /> : <X className="w-3 h-3 text-slate-300" />}
                      <span className={`text-[10px] font-bold ${req.met ? 'text-emerald-700' : 'text-slate-400'}`}>{req.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                className={`w-full py-5 rounded-3xl font-black shadow-xl transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs ${
                  isProvisionPasswordSecure ? 'bg-slate-900 text-white hover:bg-blue-600' : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                Issue Access Credentials
                <ShieldCheck className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
