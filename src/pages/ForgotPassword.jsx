import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Handshake, KeyRound, ArrowLeft, CheckCircle2 } from "lucide-react";
import { storage } from "../utils/storage";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState(1); // 1: Email, 2: New Password, 3: Success
  const [error, setError] = useState("");

  const handleVerifyEmail = (e) => {
    e.preventDefault();
    setError("");
    const user = storage.findUserByEmail(email);
    if (user) {
      setStep(2);
    } else {
      setError("No account found with this email address.");
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setError("");
    
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const success = storage.resetPassword(email, newPassword);
    if (success) {
      setStep(3);
    } else {
      setError("Something went wrong. Please try again.");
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
            <h2 className="text-xl font-bold text-slate-800">
              {step === 1 ? "Forgot Password" : step === 2 ? "Reset Password" : "Password Reset"}
            </h2>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100 animate-in shake duration-300">
              {error}
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleVerifyEmail} className="space-y-6">
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Enter your registered email address and we'll help you reset your password.
              </p>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium placeholder:text-slate-300"
                  placeholder="yours@example.com"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all flex items-center justify-center gap-2 group"
              >
                Verify Email
                <KeyRound className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Set a strong new password for your account.
              </p>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium placeholder:text-slate-300"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium placeholder:text-slate-300"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all flex items-center justify-center gap-2 group"
              >
                Reset Password
                <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="text-center space-y-6">
              <div className="mx-auto w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <p className="text-slate-900 font-bold text-lg">Password Reset Successfully!</p>
              <p className="text-slate-500 text-sm font-medium">
                You can now log in to your account with your new password.
              </p>
              <Link
                to="/login"
                className="w-full py-4 bg-slate-900 hover:bg-black text-white rounded-2xl font-black shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-2"
              >
                Back to Sign In
                <ArrowLeft className="w-5 h-5 translate-x-1 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </div>
          )}

          {step !== 3 && (
            <div className="mt-8 pt-8 border-t border-slate-100">
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 text-slate-500 font-bold text-sm hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Sign In
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
