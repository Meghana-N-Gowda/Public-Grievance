import React from "react";
import { Link } from "react-router-dom";
import { Handshake } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-100 h-16 flex items-center px-6 fixed top-0 left-0 right-0 z-[60]">
      <Link to="/" className="flex items-center gap-2">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Handshake className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
          Public Grievance Portal
        </span>
      </Link>
    </nav>
  );
}