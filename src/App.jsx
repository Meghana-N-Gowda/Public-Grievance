import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MasterLayout from "./layouts/MasterLayout";
import { storage } from "./utils/storage";
import { ToastContainer } from "react-toastify";
import { Toaster } from "sonner";
import "react-toastify/dist/ReactToastify.css";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import UserDashboard from "./pages/UserDashboard";
import RaiseComplaint from "./pages/RaiseComplaint";
import MyComplaints from "./pages/MyComplaints";
import SDMDashboard from "./pages/SDMDashboard";
import DepartmentDashboard from "./pages/DepartmentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ComplaintDetails from "./pages/ComplaintDetails";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const currentUser = storage.getCurrentUser();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Redirect to their respective dashboard if they try to access something unauthorized
    const defaultDash = {
      citizen: "/user-dashboard",
      sdm: "/sdm-dashboard",
      dept: "/department-dashboard",
      admin: "/admin-dashboard"
    };
    return <Navigate to={defaultDash[currentUser.role]} replace />;
  }

  return <MasterLayout>{children}</MasterLayout>;
};

function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Global Protected Routes */}
        <Route path="/complaint/:id" element={
          <ProtectedRoute><ComplaintDetails /></ProtectedRoute>
        } />
        
        {/* Citizen Routes */}
        <Route path="/user-dashboard" element={
          <ProtectedRoute allowedRoles={['citizen']}><UserDashboard /></ProtectedRoute>
        } />
        <Route path="/raise-complaint" element={
          <ProtectedRoute allowedRoles={['citizen']}><RaiseComplaint /></ProtectedRoute>
        } />
        <Route path="/my-complaints" element={
          <ProtectedRoute allowedRoles={['citizen']}><MyComplaints /></ProtectedRoute>
        } />

        {/* SDM Routes */}
        <Route path="/sdm-dashboard" element={
          <ProtectedRoute allowedRoles={['sdm']}><SDMDashboard /></ProtectedRoute>
        } />

        {/* Dept Routes */}
        <Route path="/department-dashboard" element={
          <ProtectedRoute allowedRoles={['dept']}><DepartmentDashboard /></ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin-dashboard" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>
        } />
        
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
