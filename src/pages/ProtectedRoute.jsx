import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  // Show loading UI
  if (loading) {
    return (
      <div className="loading-screen">
        Loading...
      </div>
    );
  }

  // If not logged in, redirect to home where login modal exists
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // If user role NOT allowed, redirect
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // Authorized → render component
  return children;
};

export default ProtectedRoute;
