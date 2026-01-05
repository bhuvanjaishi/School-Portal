import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  LogOut, BookOpen, FileText, Calendar, Mail, Clock, User
} from 'lucide-react';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('routine');
  const [routine, setRoutine] = useState({});
  const [assignments, setAssignments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [routineRes, assignmentsRes, messagesRes] = await Promise.all([
        api.get('/routines/my-routine'),
        api.get('/assignments'),
        api.get('/messages'),
      ]);

      setRoutine(routineRes.data.data || {});
      setAssignments(assignmentsRes.data.data || []);
      setMessages(messagesRes.data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAssignment = async (assignmentId) => {
    const content = prompt('Enter your assignment submission:');
    if (!content) return;

    try {
      await api.post(`/assignments/${assignmentId}/submit`, { content });
      alert('Assignment submitted successfully!');
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit assignment');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <>
      {/* Inline CSS */}
      <style>{`
        * { box-sizing:border-box; margin:0; padding:0; font-family: 'Segoe UI', sans-serif; }
        body { background:#f4f6f8; color:#333; }
        .student-dashboard { max-width:1200px; margin:20px auto; padding:20px; }
        .dashboard-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
        .dashboard-header h1 { font-size:28px; color:#1f2937; }
        .dashboard-header p { font-size:16px; color:#4b5563; }
        .logout-btn { background:#ef4444; color:#fff; padding:10px 16px; border:none; border-radius:6px; cursor:pointer; display:flex; align-items:center; gap:6px; }
        .stats-box { display:flex; flex-wrap:wrap; gap:20px; margin-bottom:30px; }
        .stat-card { flex:1 1 200px; background:#fff; padding:20px; border-radius:10px; box-shadow:0 2px 8px rgba(0,0,0,0.1); text-align:center; transition:0.3s; }
        .stat-card:hover { transform:translateY(-5px); }
        .stat-card h3 { margin-top:10px; font-size:16px; color:#374151; }
        .stat-card p { margin-top:5px; font-size:20px; font-weight:bold; color:#111827; }
        .tabs { display:flex; gap:10px; margin-bottom:20px; }
        .tab { flex:1; background:#e5e7eb; padding:10px; border-radius:6px; cursor:pointer; display:flex; align-items:center; gap:6px; justify-content:center; transition:0.2s; font-weight:500; }
        .tab.active { background:#3b82f6; color:#fff; }
        .tab-content { background:#fff; padding:20px; border-radius:10px; box-shadow:0 2px 8px rgba(0,0,0,0.05); }
        .routine-day { margin-bottom:15px; }
        .routine-day h3 { font-size:18px; color:#1f2937; margin-bottom:5px; }
        .routine-item { padding:10px; background:#f3f4f6; border-radius:6px; margin-bottom:5px; display:flex; flex-direction:column; gap:3px; }
        .course-title { font-weight:bold; color:#111827; }
        .assignment-section, .messages-section { display:flex; flex-direction:column; gap:15px; }
        .assignment-card, .message-card { padding:15px; border:1px solid #e5e7eb; border-radius:8px; background:#fff; }
        .submit-btn { background:#3b82f6; color:#fff; border:none; padding:8px 12px; border-radius:6px; cursor:pointer; margin-top:10px; }
        .submitted { color:#10b981; font-weight:bold; }
        .loading { font-size:24px; color:#374151; text-align:center; margin-top:50px; }
      `}</style>

      <div className="student-dashboard">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Student Dashboard</h1>
            <p>Welcome, {user?.name}!</p>
          </div>
          <button className="logout-btn" onClick={logout}><LogOut size={20} /> Logout</button>
        </header>

        {/* Stats */}
        <div className="stats-box">
          <div className="stat-card"><Calendar size={22} /><h3>Classes This Week</h3><p>{Object.values(routine).flat().length}</p></div>
          <div className="stat-card"><FileText size={22} /><h3>Assignments</h3><p>{assignments.length}</p></div>
          <div className="stat-card"><Mail size={22} /><h3>Messages</h3><p>{messages.filter(m=>!m.isRead).length}</p></div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div className={activeTab==='routine'?'tab active':'tab'} onClick={()=>setActiveTab('routine')}><BookOpen size={18}/> My Routine</div>
          <div className={activeTab==='assignments'?'tab active':'tab'} onClick={()=>setActiveTab('assignments')}><FileText size={18}/> Assignments</div>
          <div className={activeTab==='messages'?'tab active':'tab'} onClick={()=>setActiveTab('messages')}><Mail size={18}/> Messages</div>
        </div>

        {/* Tab Content */}
        <div className="tab-content">

          {/* Routine */}
          {activeTab==='routine' && (
            <div className="routine-section">
              {days.map(day => (
                <div key={day} className="routine-day">
                  <h3>{day}</h3>
                  {routine[day]?.length ? routine[day].map((s,i)=>(
                    <div key={i} className="routine-item">
                      <p><Clock size={14}/> {s.startTime} - {s.endTime}</p>
                      <p className="course-title">{s.course?.title || 'Course'}</p>
                      <p>{s.room ? `Room: ${s.room}` : ''}</p>
                      <p><User size={14}/> {s.teacher?.name}</p>
                    </div>
                  )) : <p>No classes</p>}
                </div>
              ))}
            </div>
          )}

          {/* Assignments */}
          {activeTab==='assignments' && (
            <div className="assignment-section">
              {assignments.length===0 ? <p>No assignments yet</p> :
                assignments.map(a=>{
                  const mySubmission = a.submissions?.find(sub=>sub.student===user.id);
                  return (
                    <div key={a._id} className="assignment-card">
                      <h3>{a.title}</h3>
                      <p>{a.description}</p>
                      <p><User size={14}/> Teacher: {a.teacherName}</p>
                      <p>Due: {new Date(a.dueDate).toLocaleDateString()}</p>
                      {mySubmission ? (
                        <p className="submitted">✓ Submitted {mySubmission.marks ? ` — Marks: ${mySubmission.marks}/${a.totalMarks}` : ''}</p>
                      ) : (
                        <button className="submit-btn" onClick={()=>handleSubmitAssignment(a._id)}>Submit Assignment</button>
                      )}
                    </div>
                  )
                })
              }
            </div>
          )}

          {/* Messages */}
          {activeTab==='messages' && (
            <div className="messages-section">
              {messages.length===0 ? <p>No messages yet</p> :
                messages.map(m=>(
                  <div key={m._id} className="message-card">
                    <h3>{m.subject}</h3>
                    <p><User size={14}/> {m.senderName}</p>
                    <p>{new Date(m.createdAt).toLocaleDateString()}</p>
                    <p>{m.message}</p>
                  </div>
                ))
              }
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default StudentDashboard;
