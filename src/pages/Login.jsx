import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Handshake, LogIn } from "lucide-react";
import { storage } from "../utils/storage";
import { toast } from "react-toastify";
import { toast as sonner } from "sonner";

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    
    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData);
    
    const user = storage.findUser(email, password);
    
    if (user) {
      storage.setCurrentUser(user);
      sonner.success("Login successful");
      const dashMap = {
        citizen: "/user-dashboard",
        sdm: "/sdm-dashboard",
        dept: "/department-dashboard",
        admin: "/admin-dashboard"
      };
      navigate(dashMap[user.role] || "/user-dashboard");
    } else {
      toast.error("Invalid email or password");
      setError("Invalid email address or password. Please try again.");
    }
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
          <p className="text-slate-500 font-medium tracking-tight">Official Citizen Service Gateway</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 p-8 border border-slate-100">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-1 h-6 bg-blue-600 rounded-full" />
            <h2 className="text-xl font-bold text-slate-800">Sign In</h2>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100 animate-in shake duration-300">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium placeholder:text-slate-300"
                placeholder="yours@example.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2 ml-1">
                <label className="block text-sm font-bold text-slate-700">Password</label>
                <Link to="/forgot-password" title="Recover Password" id="forgot_password_link" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 decoration-2">
                  Forgot?
                </Link>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium placeholder:text-slate-300"
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all flex items-center justify-center gap-2 group">
              Get Started
              <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 font-medium text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 font-black hover:underline underline-offset-4 decoration-2">
              Create one now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
