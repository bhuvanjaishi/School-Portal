import React from "react";
import { useAuth } from "../context/AuthContext";

import AdminDashboard from "../dashboards/AdminDashboard";
import StudentDashboard from "../dashboards/StudentDashboard";
import TeacherDashboard from "../dashboards/TeacherDashboard";


const Dashboard = () => {
  const { user } = useAuth();

  const renderDashboard = () => {
    switch (user?.role) {
      case "admin":
        return <AdminDashboard />;

      case "student":
        return <StudentDashboard />;

      case "teacher":
        return <TeacherDashboard />;

      default:
        return (
          <div className="invalid-role">
            Invalid user role
          </div>
        );
    }
  };

  return <div className="dashboard-container">{renderDashboard()}</div>;
};

export default Dashboard;
