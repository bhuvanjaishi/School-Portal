import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Features from "./pages/Features";
import Contact from './pages/Contact';


import LoginModal from "./pages/LoginModal";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./pages/ProtectedRoute";
import AdminDashboard from "./dashboards/AdminDashboard";
import TeacherDashboard from "./dashboards/TeacherDashboard";
import StudentDashboard from "./dashboards/StudentDashboard";

function RedirectPage() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  switch (user.role) {
    case "admin": return <Navigate to="/admin" replace />;
    case "teacher": return <Navigate to="/teacher" replace />;
    default: return <Navigate to="/student" replace />;
  }
}

// Layout component to conditionally show Navbar/Footer
const Layout = ({ children }) => {
  const location = useLocation();
  // Paths where Navbar/Footer should NOT appear
  const hideNavFooter = ["/admin", "/teacher", "/student", "/dashboard", "/login"];
  const showNavFooter = !hideNavFooter.includes(location.pathname);

  return (
    <>
      {showNavFooter && <Navbar />}
      {children}
      {showNavFooter && <Footer />}
    </>
  );
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/features" element={<Features />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/login" element={<LoginModal show={true} />} />
      <Route path="/redirect" element={<RedirectPage />} />
      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["admin","teacher","student"]}><Dashboard /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/teacher" element={<ProtectedRoute allowedRoles={["teacher"]}><TeacherDashboard /></ProtectedRoute>} />
      <Route path="/student" element={<ProtectedRoute allowedRoles={["student"]}><StudentDashboard /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <AppRoutes />
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
