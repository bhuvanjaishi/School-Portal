import React, { useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginModal = ({ show, onClose }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      let result;
      if (isSignup) {
        result = await signup(
          formData.name,
          formData.email,
          formData.password,
          formData.role
        );
        if (result.success) {
          setSuccessMessage("Signup successful! Please login now.");
          setFormData({ name: "", email: "", password: "", role: "student" });
          setIsSignup(false);
        } else setError(result.message);
      } else {
        result = await login(formData.email, formData.password);
        if (!result.success) setError(result.message);
        else onClose();
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <>
      {/* Embedded CSS */}
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        .modal {
          background: #fff;
          width: 400px;
          max-width: 90%;
          border-radius: 12px;
          padding: 30px 25px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.2);
          position: relative;
          animation: fadeIn 0.3s ease-in-out;
          font-family: 'Arial', sans-serif;
        }
        .close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          background: none;
          border: none;
          cursor: pointer;
        }
        h2 {
          margin-top: 0;
          margin-bottom: 8px;
          font-size: 1.6rem;
          color: #333;
        }
        p {
          margin-top: 0;
          margin-bottom: 20px;
          color: #666;
          font-size: 0.95rem;
        }
        .error {
          color: #ff4d4f;
          margin-bottom: 10px;
          font-weight: 500;
        }
        .success {
          color: #52c41a;
          margin-bottom: 10px;
          font-weight: 500;
        }
        form label {
          display: block;
          margin-bottom: 5px;
          margin-top: 10px;
          font-weight: 500;
          color: #333;
        }
        form input, form select {
          width: 100%;
          padding: 10px 12px;
          margin-bottom: 5px;
          border: 1px solid #ccc;
          border-radius: 8px;
          outline: none;
          font-size: 0.95rem;
        }
        form input:focus, form select:focus {
          border-color: #40a9ff;
          box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
        }
        .extra-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          font-size: 0.9rem;
        }
        .forgot-btn {
          background: none;
          border: none;
          color: #1890ff;
          cursor: pointer;
        }
        button[type="submit"] {
          width: 100%;
          padding: 12px;
          background-color: #1890ff;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 10px;
        }
        button[type="submit"]:hover {
          background-color: #40a9ff;
        }
        button[type="submit"]:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .toggle-text {
          margin-top: 15px;
          text-align: center;
          font-size: 0.9rem;
        }
        .toggle-link {
          background: none;
          border: none;
          color: #1890ff;
          cursor: pointer;
          font-weight: 500;
          margin-left: 5px;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Modal */}
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={onClose}>
            <X size={22} />
          </button>
          <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
          <p>{isSignup ? "Join EduMERN today" : "Login to continue learning"}</p>

          {error && <div className="error">{error}</div>}
          {successMessage && <div className="success">{successMessage}</div>}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <>
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <label>I am a:</label>
                <select name="role" value={formData.role} onChange={handleChange}>
                     <option value="admin">Admin</option>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
               
                </select>
              </>
            )}

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            {!isSignup && (
              <div className="extra-options">
                <label><input type="checkbox" /> Remember me</label>
                <button type="button" className="forgot-btn">Forgot password?</button>
              </div>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Please wait..." : isSignup ? "Sign Up" : "Login"}
            </button>
          </form>

          <div className="toggle-text">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <button
              className="toggle-link"
              onClick={() => { setIsSignup(!isSignup); setError(""); setSuccessMessage(""); }}
            >
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginModal;
