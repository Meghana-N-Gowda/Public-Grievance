import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Menu, X } from "lucide-react";

export default function MasterLayout({ children }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-geist">
      <Navbar />
      
      <div className="flex flex-1 relative">
        <Sidebar isOpen={isSidebarOpen} toggleMobile={toggleSidebar} />
        
        <main className="flex-1 lg:ml-64 p-4 md:p-8 pt-24 lg:pt-24 animate-in fade-in duration-500">
          <div className="lg:hidden fixed top-3 right-4 z-[60]">
             <button 
               onClick={toggleSidebar}
               className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm"
             >
               {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
             </button>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
