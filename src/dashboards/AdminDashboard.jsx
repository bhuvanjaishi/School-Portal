import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import {
  LogOut,
  Users,
  Mail,
  BookOpen,
  Send,
  Trash2,
  CheckCircle,
  Edit,
  Plus,
  X,
  Save,
} from "lucide-react";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStudents: 0,
    totalTeachers: 0,
    totalCourses: 0,
    unreadMessages: 0,
  });
  const [messageForm, setMessageForm] = useState({
    recipientRole: "student",
    subject: "",
    message: "",
  });
  
  // User Management States
  const [editingUser, setEditingUser] = useState(null);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [showNewUserForm, setShowNewUserForm] = useState(false);
  
  // Message Management States
  const [editingMessage, setEditingMessage] = useState(null);
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, messagesRes, coursesRes] = await Promise.all([
        api.get("/users"),
        api.get("/messages?all=true"),
        api.get("/courses"),
      ]);

      setUsers(usersRes.data.data);
      setMessages(messagesRes.data.data);
      setCourses(coursesRes.data.data);

      const students = usersRes.data.data.filter((u) => u.role === "student")
        .length;
      const teachers = usersRes.data.data.filter((u) => u.role === "teacher")
        .length;
      const unread = messagesRes.data.data.filter((m) => !m.isRead).length;

      setStats({
        totalUsers: usersRes.data.data.length,
        totalStudents: students,
        totalTeachers: teachers,
        totalCourses: coursesRes.data.data.length,
        unreadMessages: unread,
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // User Management Functions
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/users", newUser);
      alert("User created successfully!");
      setNewUser({
        name: "",
        email: "",
        password: "",
        role: "student",
      });
      setShowNewUserForm(false);
      fetchData();
    } catch (error) {
      alert("Failed to create user");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (userId, updatedData) => {
    try {
      await api.put(`/users/${userId}`, updatedData);
      alert("User updated successfully!");
      setEditingUser(null);
      fetchData();
    } catch (error) {
      alert("Failed to update user");
      console.error(error);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await api.delete(`/users/${userId}`);
        alert("User deleted successfully");
        fetchData();
      } catch (error) {
        alert("Failed to delete user");
      }
    }
  };

  // Message Management Functions
  const handleSendMessage = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/messages/bulk", messageForm);
      alert(`Message sent to all ${messageForm.recipientRole}s!`);
      setMessageForm({ recipientRole: "student", subject: "", message: "" });
      fetchData();
    } catch (error) {
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateMessage = async (messageId, updatedData) => {
    try {
      await api.put(`/messages/${messageId}`, updatedData);
      alert("Message updated successfully!");
      setEditingMessage(null);
      fetchData();
    } catch (error) {
      alert("Failed to update message");
      console.error(error);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        await api.delete(`/messages/${messageId}`);
        alert("Message deleted successfully");
        fetchData();
      } catch (error) {
        alert("Failed to delete message");
      }
    }
  };

  const handleMarkAsRead = async (messageId) => {
    try {
      await api.put(`/messages/${messageId}/read`);
      fetchData();
    } catch (error) {
      console.error("Error marking message as read:", error);
    }
  };

  return (
    <div className="admin-dashboard">
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family: Arial, sans-serif; }
        body, html { height: 100%; }

        .admin-dashboard { display: flex; min-height: 100vh; background:#f5f7fa; }

        /* Sidebar */
        .sidebar {
          width: 220px;
          background: #1e3a8a;
          color: white;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          position: fixed;
          height: 100%;
        }
        .sidebar h2 { text-align:center; padding:20px 0; border-bottom:1px solid rgba(255,255,255,0.2); }
        .sidebar button {
          background:none; border:none; color:white;
          padding:15px 20px; text-align:left; cursor:pointer; width:100%;
          transition:0.3s; font-size:1rem;
        }
        .sidebar button:hover, .sidebar button.active { background:#2563eb; }

        /* Main Content */
        .main-content { margin-left:220px; padding:20px; flex:1; }

        .dashboard-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
        .logout-btn { display:flex; align-items:center; gap:5px; padding:6px 12px; background:#ff4d4f; color:white; border:none; border-radius:5px; cursor:pointer; }

        /* Cards */
        .stats-grid { display:grid; grid-template-columns: repeat(auto-fit, minmax(150px,1fr)); gap:20px; margin-bottom:20px; }
        .card { background:white; padding:15px; border-radius:10px; display:flex; flex-direction:column; align-items:center; box-shadow:0 2px 5px rgba(0,0,0,0.1); }
        .card h3 { margin-top:10px; margin-bottom:5px; }
        .card p { font-size:1.2rem; font-weight:bold; }

        /* Tables */
        .table-wrapper, .messages-wrapper, .send-wrapper, .new-user-form { 
          background:white; padding:20px; border-radius:10px; margin-bottom:20px; overflow-x:auto; 
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        table { width:100%; border-collapse:collapse; }
        th, td { padding:10px; border-bottom:1px solid #ddd; text-align:left; }
        
        /* Buttons */
        .action-buttons { display:flex; gap:5px; }
        .edit-btn { background:#1890ff; border:none; padding:6px 10px; border-radius:5px; cursor:pointer; color:white; }
        .delete-btn { background:#ff4d4f; border:none; padding:6px 10px; border-radius:5px; cursor:pointer; color:white; }
        .mark-read-btn { background:#52c41a; border:none; padding:3px 6px; border-radius:5px; cursor:pointer; margin-left:10px; color:white; }
        .add-btn { display:flex; align-items:center; gap:5px; padding:8px 12px; background:#52c41a; color:white; border:none; border-radius:5px; cursor:pointer; margin-bottom:10px; }
        .save-btn { background:#52c41a; border:none; padding:6px 10px; border-radius:5px; cursor:pointer; color:white; }
        .cancel-btn { background:#8c8c8c; border:none; padding:6px 10px; border-radius:5px; cursor:pointer; color:white; margin-left:5px; }

        /* Forms */
        .form-group { margin-bottom:15px; }
        .form-group label { display:block; margin-bottom:5px; font-weight:bold; }
        .form-group input, .form-group select, .form-group textarea { 
          width:100%; padding:8px; border-radius:5px; border:1px solid #ddd; 
        }
        .form-row { display:flex; gap:10px; }
        .form-row .form-group { flex:1; }

        /* Message Cards */
        .message-card { 
          background:#f8f9fa; padding:15px; margin-bottom:10px; border-radius:8px; 
          border-left:4px solid #1890ff;
        }
        .message-header { 
          display:flex; justify-content:space-between; align-items:center; 
          margin-bottom:10px;
        }
        .message-actions { display:flex; gap:5px; }

        /* Edit Forms */
        .edit-form { background:#f0f7ff; padding:15px; border-radius:8px; margin-top:10px; }
        .edit-message-form { background:#fff7e6; padding:15px; border-radius:8px; margin-bottom:10px; }

        /* Send Message */
        .send-wrapper form { display:flex; flex-direction:column; gap:10px; }
        .send-wrapper input, .send-wrapper textarea, .send-wrapper select { padding:8px; border-radius:5px; border:1px solid #ddd; }
        .send-btn { display:flex; align-items:center; gap:5px; padding:8px 12px; background:#1890ff; color:white; border:none; border-radius:5px; cursor:pointer; }

        /* Responsive */
        @media(max-width:768px){
          .sidebar { position:relative; width:100%; height:auto; display:flex; flex-direction:row; overflow-x:auto; }
          .main-content { margin-left:0; }
          .action-buttons { flex-direction:column; }
        }
      `}</style>

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={activeTab === "teachers" ? "active" : ""}
          onClick={() => setActiveTab("teachers")}
        >
          Manage Teachers
        </button>
        <button
          className={activeTab === "students" ? "active" : ""}
          onClick={() => setActiveTab("students")}
        >
          Manage Students
        </button>
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Manage Users
        </button>
        <button
          className={activeTab === "messages" ? "active" : ""}
          onClick={() => setActiveTab("messages")}
        >
          Messages ({stats.unreadMessages})
        </button>
        <button
          className={activeTab === "send" ? "active" : ""}
          onClick={() => setActiveTab("send")}
        >
          Send Message
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1>Welcome, {user?.name}</h1>
          </div>
          <button className="logout-btn" onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="stats-grid">
            <div className="card"><Users size={24} /><h3>Total Users</h3><p>{stats.totalUsers}</p></div>
            <div className="card"><Users size={24} /><h3>Students</h3><p>{stats.totalStudents}</p></div>
            <div className="card"><Users size={24} /><h3>Teachers</h3><p>{stats.totalTeachers}</p></div>
            <div className="card"><BookOpen size={24} /><h3>Courses</h3><p>{stats.totalCourses}</p></div>
            <div className="card"><Mail size={24} /><h3>Unread Messages</h3><p>{stats.unreadMessages}</p></div>
          </div>
        )}

        {/* Teachers Tab - CRUD Operations */}
        {activeTab === "teachers" && (
          <div className="table-wrapper">
            <button className="add-btn" onClick={() => setShowNewUserForm(true)}>
              <Plus size={18} /> Add New Teacher
            </button>

            {showNewUserForm && (
              <div className="new-user-form">
                <h3>Add New Teacher</h3>
                <form onSubmit={handleCreateUser}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        value={newUser.name}
                        onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Password</label>
                      <input
                        type="password"
                        value={newUser.password}
                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Role</label>
                      <select
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                      >
                        <option value="teacher">Teacher</option>
                        <option value="student">Student</option>
                      </select>
                    </div>
                  </div>
                  <div className="action-buttons">
                    <button type="submit" className="save-btn" disabled={loading}>
                      <Save size={16} /> {loading ? "Creating..." : "Create Teacher"}
                    </button>
                    <button type="button" className="cancel-btn" onClick={() => setShowNewUserForm(false)}>
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <h2>All Teachers</h2>
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {users.filter(u => u.role === "teacher").map(u => (
                  <React.Fragment key={u._id}>
                    <tr>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="edit-btn" onClick={() => setEditingUser(editingUser === u._id ? null : u._id)}>
                            <Edit size={16} />
                          </button>
                          <button className="delete-btn" onClick={() => handleDeleteUser(u._id)}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    
                    {editingUser === u._id && (
                      <tr>
                        <td colSpan="5">
                          <div className="edit-form">
                            <h4>Edit Teacher</h4>
                            <form onSubmit={(e) => {
                              e.preventDefault();
                              const formData = new FormData(e.target);
                              handleUpdateUser(u._id, {
                                name: formData.get('name'),
                                email: formData.get('email'),
                                role: formData.get('role'),
                              });
                            }}>
                              <div className="form-row">
                                <div className="form-group">
                                  <label>Name</label>
                                  <input type="text" name="name" defaultValue={u.name} required />
                                </div>
                                <div className="form-group">
                                  <label>Email</label>
                                  <input type="email" name="email" defaultValue={u.email} required />
                                </div>
                              </div>
                              <div className="form-group">
                                <label>Role</label>
                                <select name="role" defaultValue={u.role}>
                                  <option value="teacher">Teacher</option>
                                  <option value="student">Student</option>
                                </select>
                              </div>
                              <div className="action-buttons">
                                <button type="submit" className="save-btn">
                                  <Save size={16} /> Save Changes
                                </button>
                                <button type="button" className="cancel-btn" onClick={() => setEditingUser(null)}>
                                  <X size={16} /> Cancel
                                </button>
                              </div>
                            </form>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Students Tab - CRUD Operations */}
        {activeTab === "students" && (
          <div className="table-wrapper">
            <button className="add-btn" onClick={() => setShowNewUserForm(true)}>
              <Plus size={18} /> Add New Student
            </button>

            {showNewUserForm && (
              <div className="new-user-form">
                <h3>Add New Student</h3>
                <form onSubmit={handleCreateUser}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        value={newUser.name}
                        onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Password</label>
                      <input
                        type="password"
                        value={newUser.password}
                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Role</label>
                      <select
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                      >
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                      </select>
                    </div>
                  </div>
                  <div className="action-buttons">
                    <button type="submit" className="save-btn" disabled={loading}>
                      <Save size={16} /> {loading ? "Creating..." : "Create Student"}
                    </button>
                    <button type="button" className="cancel-btn" onClick={() => setShowNewUserForm(false)}>
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <h2>All Students</h2>
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {users.filter(u => u.role === "student").map(u => (
                  <React.Fragment key={u._id}>
                    <tr>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="edit-btn" onClick={() => setEditingUser(editingUser === u._id ? null : u._id)}>
                            <Edit size={16} />
                          </button>
                          <button className="delete-btn" onClick={() => handleDeleteUser(u._id)}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    
                    {editingUser === u._id && (
                      <tr>
                        <td colSpan="5">
                          <div className="edit-form">
                            <h4>Edit Student</h4>
                            <form onSubmit={(e) => {
                              e.preventDefault();
                              const formData = new FormData(e.target);
                              handleUpdateUser(u._id, {
                                name: formData.get('name'),
                                email: formData.get('email'),
                                role: formData.get('role'),
                              });
                            }}>
                              <div className="form-row">
                                <div className="form-group">
                                  <label>Name</label>
                                  <input type="text" name="name" defaultValue={u.name} required />
                                </div>
                                <div className="form-group">
                                  <label>Email</label>
                                  <input type="email" name="email" defaultValue={u.email} required />
                                </div>
                              </div>
                              <div className="form-group">
                                <label>Role</label>
                                <select name="role" defaultValue={u.role}>
                                  <option value="student">Student</option>
                                  <option value="teacher">Teacher</option>
                                </select>
                              </div>
                              <div className="action-buttons">
                                <button type="submit" className="save-btn">
                                  <Save size={16} /> Save Changes
                                </button>
                                <button type="button" className="cancel-btn" onClick={() => setEditingUser(null)}>
                                  <X size={16} /> Cancel
                                </button>
                              </div>
                            </form>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Users Tab - All Users CRUD */}
        {activeTab === "users" && (
          <div className="table-wrapper">
            <button className="add-btn" onClick={() => setShowNewUserForm(true)}>
              <Plus size={18} /> Add New User
            </button>

            {showNewUserForm && (
              <div className="new-user-form">
                <h3>Add New User</h3>
                <form onSubmit={handleCreateUser}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        value={newUser.name}
                        onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Password</label>
                      <input
                        type="password"
                        value={newUser.password}
                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Role</label>
                      <select
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                      >
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                      </select>
                    </div>
                  </div>
                  <div className="action-buttons">
                    <button type="submit" className="save-btn" disabled={loading}>
                      <Save size={16} /> {loading ? "Creating..." : "Create User"}
                    </button>
                    <button type="button" className="cancel-btn" onClick={() => setShowNewUserForm(false)}>
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <h2>All Users</h2>
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <React.Fragment key={u._id}>
                    <tr>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="edit-btn" onClick={() => setEditingUser(editingUser === u._id ? null : u._id)}>
                            <Edit size={16} />
                          </button>
                          <button className="delete-btn" onClick={() => handleDeleteUser(u._id)}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    
                    {editingUser === u._id && (
                      <tr>
                        <td colSpan="5">
                          <div className="edit-form">
                            <h4>Edit User</h4>
                            <form onSubmit={(e) => {
                              e.preventDefault();
                              const formData = new FormData(e.target);
                              handleUpdateUser(u._id, {
                                name: formData.get('name'),
                                email: formData.get('email'),
                                role: formData.get('role'),
                              });
                            }}>
                              <div className="form-row">
                                <div className="form-group">
                                  <label>Name</label>
                                  <input type="text" name="name" defaultValue={u.name} required />
                                </div>
                                <div className="form-group">
                                  <label>Email</label>
                                  <input type="email" name="email" defaultValue={u.email} required />
                                </div>
                              </div>
                              <div className="form-group">
                                <label>Role</label>
                                <select name="role" defaultValue={u.role}>
                                  <option value="student">Student</option>
                                  <option value="teacher">Teacher</option>
                                </select>
                              </div>
                              <div className="action-buttons">
                                <button type="submit" className="save-btn">
                                  <Save size={16} /> Save Changes
                                </button>
                                <button type="button" className="cancel-btn" onClick={() => setEditingUser(null)}>
                                  <X size={16} /> Cancel
                                </button>
                              </div>
                            </form>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Messages Tab - CRUD Operations */}
        {activeTab === "messages" && (
          <div className="messages-wrapper">
            <h2>All Messages</h2>
            {messages.map(msg => (
              <React.Fragment key={msg._id}>
                {editingMessage === msg._id ? (
                  <div className="edit-message-form">
                    <h4>Edit Message</h4>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target);
                      handleUpdateMessage(msg._id, {
                        subject: formData.get('subject'),
                        message: formData.get('message'),
                      });
                    }}>
                      <div className="form-group">
                        <label>Subject</label>
                        <input type="text" name="subject" defaultValue={msg.subject} required />
                      </div>
                      <div className="form-group">
                        <label>Message</label>
                        <textarea name="message" rows="4" defaultValue={msg.message} required />
                      </div>
                      <div className="action-buttons">
                        <button type="submit" className="save-btn">
                          <Save size={16} /> Save Changes
                        </button>
                        <button type="button" className="cancel-btn" onClick={() => setEditingMessage(null)}>
                          <X size={16} /> Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="message-card">
                    <div className="message-header">
                      <div>
                        <strong>{msg.senderName}</strong> ({msg.senderEmail})
                        {!msg.isRead && (
                          <button className="mark-read-btn" onClick={() => handleMarkAsRead(msg._id)}>
                            <CheckCircle size={16}/> Mark as Read
                          </button>
                        )}
                      </div>
                      <div className="message-actions">
                        <button className="edit-btn" onClick={() => setEditingMessage(msg._id)}>
                          <Edit size={16} />
                        </button>
                        <button className="delete-btn" onClick={() => handleDeleteMessage(msg._id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div>{new Date(msg.createdAt).toLocaleDateString()}</div>
                    <h4>{msg.subject}</h4>
                    <p>{msg.message}</p>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Send Message */}
        {activeTab === "send" && (
          <div className="send-wrapper">
            <h2>Send Message to Users</h2>
            <form onSubmit={handleSendMessage}>
              <label>Send to:</label>
              <select value={messageForm.recipientRole} onChange={(e)=>setMessageForm({...messageForm, recipientRole:e.target.value})}>
                <option value="student">All Students</option>
                <option value="teacher">All Teachers</option>
              </select>
              <label>Subject:</label>
              <input type="text" value={messageForm.subject} onChange={(e)=>setMessageForm({...messageForm, subject:e.target.value})} placeholder="Enter subject"/>
              <label>Message:</label>
              <textarea rows="6" value={messageForm.message} onChange={(e)=>setMessageForm({...messageForm, message:e.target.value})} placeholder="Enter your message"/>
              <button type="submit" className="send-btn" disabled={loading}>
                {loading ? <> <Send size={16}/> Sending... </> : <> <Send size={16}/> Send Message </>}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;