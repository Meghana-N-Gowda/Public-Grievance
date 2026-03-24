import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Handshake, UserPlus, Check, X, ShieldCheck } from "lucide-react";
import { storage } from "../utils/storage";
import { validatePassword } from "../utils/validation";
import { toast } from "react-toastify";
import { toast as sonner } from "sonner";

export default function Register() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { isValid: isPasswordSecure, results: passwordRequirements } = validatePassword(password);

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    
    if (!isPasswordSecure) {
      setError("Please ensure your password meets all security requirements.");
      return;
    }

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    const newUser = {
      ...data,
      role: 'citizen'
    };
    
    const users = storage.getUsers();
    if (users.find(u => u.email === newUser.email)) {
      toast.error("This email address is already registered.");
      setError("This email address is already registered.");
      return;
    }
    
    storage.saveUser(newUser);
    storage.setCurrentUser(newUser);
    
    sonner.success("Registration successful!");
    navigate("/user-dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-geist">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      <div className="max-w-md w-full relative">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-200 mb-4">
            <Handshake className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Public Grievance Portal</h1>
          <p className="text-slate-500 font-medium tracking-tight border-b-2 border-blue-500 inline-block pb-1">Create your citizen account</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 p-8 border border-slate-100">
          <form className="space-y-5" onSubmit={handleRegister}>
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-2xl text-xs font-bold border border-red-100 animate-in fade-in slide-in-from-top-2">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1 flex items-center gap-2">
                Password
                {isPasswordSecure && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-5 py-4 rounded-2xl border transition-all font-medium focus:outline-none focus:ring-4 ${
                  password ? (isPasswordSecure ? 'border-emerald-200 focus:ring-emerald-500/10 focus:border-emerald-500' : 'border-amber-200 focus:ring-amber-500/10 focus:border-amber-500') : 'border-slate-200 focus:ring-blue-500/10 focus:border-blue-500'
                }`}
                placeholder="••••••••"
              />
              
              {/* Password Requirement List */}
              <div className="mt-4 grid grid-cols-1 gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Security Standards</p>
                {passwordRequirements.map((req, idx) => {
                  const met = req.met;
                  return (
                    <div key={idx} className="flex items-center gap-4">
                      {met ? (
                        <Check className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <X className="w-3 h-3 text-slate-300" />
                      )}
                      <span className={`text-[11px] font-bold ${met ? 'text-emerald-700' : 'text-slate-500'}`}>
                        {req.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button 
              type="submit" 
              className={`w-full py-4 rounded-2xl font-black shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 group mt-6 ${
                isPasswordSecure 
                ? 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-blue-300' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              Finalize Account
              <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 font-medium text-sm">
            Access existing record?{" "}
            <Link to="/login" className="text-blue-600 font-black hover:underline underline-offset-4 decoration-2">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

