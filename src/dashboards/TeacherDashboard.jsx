import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from "../services/api";
import { 
  LogOut, BookOpen, FileText, Calendar, Mail, Users, Send, Plus
} from 'lucide-react';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('routine');
  const [routine, setRoutine] = useState({});
  const [assignments, setAssignments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [students, setStudents] = useState([]);
  const [showCreateAssignment, setShowCreateAssignment] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);

  const [assignmentForm, setAssignmentForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    totalMarks: 100,
  });

  const [messageForm, setMessageForm] = useState({
    recipient: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [routineRes, assignmentsRes, messagesRes, usersRes] = await Promise.all([
        api.get('/routines/my-routine'),
        api.get('/assignments'),
        api.get('/messages'),
        api.get('/users'),
      ]);

      setRoutine(routineRes.data.data || {});
      setAssignments(assignmentsRes.data.data || []);
      setMessages(messagesRes.data.data || []);

      const studentsList = usersRes.data.data.filter(u => u.role === 'student');
      setStudents(studentsList);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    try {
      await api.post('/assignments', {
        ...assignmentForm,
        students: students.map(s => s._id),
      });
      alert('Assignment created!');
      setShowCreateAssignment(false);
      setAssignmentForm({ title: '', description: '', dueDate: '', totalMarks: 100 });
      fetchData();
    } catch (error) {
      alert('Failed to create assignment');
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    try {
      await api.post('/messages', messageForm);
      alert('Message sent!');
      setShowMessageModal(false);
      setMessageForm({ recipient: '', subject: '', message: '' });
      fetchData();
    } catch (error) {
      alert('Failed to send message');
    }
  };

  const handleGradeSubmission = async (assignmentId, submissionId) => {
    const marks = prompt('Enter marks (out of 100):');
    const feedback = prompt('Enter feedback:');
    if (marks === null) return;

    try {
      await api.put(`/assignments/${assignmentId}/grade/${submissionId}`, {
        marks: parseInt(marks),
        feedback,
      });
      alert('Graded successfully!');
      fetchData();
    } catch (error) {
      alert('Failed to grade');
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
        .teacher-dashboard { max-width:1200px; margin:20px auto; padding:20px; }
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
        .routine-item { padding:10px; background:#f3f4f6; border-radius:6px; margin-bottom:5px; }
        .course-title { font-weight:bold; color:#111827; }
        .assignment-section .top-row, .student-section .top-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; }
        .create-btn, .message-btn { background:#3b82f6; color:#fff; padding:8px 12px; border:none; border-radius:6px; display:flex; align-items:center; gap:6px; cursor:pointer; }
        .assignment-form { margin-bottom:20px; display:flex; flex-direction:column; gap:10px; background:#f9fafb; padding:15px; border-radius:8px; }
        .assignment-form input, .assignment-form textarea, .assignment-form select { padding:8px; border:1px solid #d1d5db; border-radius:6px; width:100%; }
        .submit-btn, .grade-btn, .contact-btn, .send-btn, .cancel-btn { background:#3b82f6; color:#fff; border:none; padding:8px 12px; border-radius:6px; cursor:pointer; margin-top:10px; }
        .grade-btn { background:#10b981; margin-top:5px; }
        .cancel-btn { background:#ef4444; margin-left:10px; }
        .assignment-card, .student-card, .message-card { padding:15px; border:1px solid #e5e7eb; border-radius:8px; margin-bottom:15px; background:#fff; }
        .submission-list { padding-left:10px; margin-top:10px; }
        .submission-item { padding:8px; border-bottom:1px solid #e5e7eb; }
        .student-card { display:flex; justify-content:space-between; align-items:center; }
        .student-card .avatar { background:#3b82f6; color:#fff; width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; margin-right:10px; }
        .modal-overlay { position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; z-index:1000; }
        .modal { background:#fff; padding:20px; border-radius:10px; width:400px; max-width:90%; }
        .modal-buttons { display:flex; justify-content:flex-end; margin-top:15px; gap:10px; }
        .loading { font-size:24px; color:#374151; text-align:center; margin-top:50px; }
      `}</style>

      <div className="teacher-dashboard">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Teacher Dashboard</h1>
            <p>Welcome, {user?.name}!</p>
          </div>
          <button className="logout-btn" onClick={logout}><LogOut size={20} /> Logout</button>
        </header>

        {/* Stats */}
        <div className="stats-box">
          <div className="stat-card"><Calendar size={22} /><h3>Classes</h3><p>{Object.values(routine).flat().length}</p></div>
          <div className="stat-card"><FileText size={22} /><h3>Assignments</h3><p>{assignments.length}</p></div>
          <div className="stat-card"><Users size={22} /><h3>Students</h3><p>{students.length}</p></div>
          <div className="stat-card"><Mail size={22} /><h3>Messages</h3><p>{messages.length}</p></div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div className={activeTab==='routine'?'tab active':'tab'} onClick={()=>setActiveTab('routine')}><BookOpen size={18}/> Routine</div>
          <div className={activeTab==='assignments'?'tab active':'tab'} onClick={()=>setActiveTab('assignments')}><FileText size={18}/> Assignments</div>
          <div className={activeTab==='students'?'tab active':'tab'} onClick={()=>setActiveTab('students')}><Users size={18}/> Students</div>
          <div className={activeTab==='messages'?'tab active':'tab'} onClick={()=>setActiveTab('messages')}><Mail size={18}/> Messages</div>
        </div>

        {/* Content */}
        <div className="tab-content">

          {/* Routine */}
          {activeTab==='routine' && (
            <div className="routine-section">
              {days.map(day => (
                <div key={day} className="routine-day">
                  <h3>{day}</h3>
                  {routine[day]?.length ? routine[day].map((s,i)=>(
                    <div key={i} className="routine-item">
                      <p>{s.startTime} - {s.endTime}</p>
                      <p className="course-title">{s.course?.title}</p>
                      {s.room && <p>Room: {s.room}</p>}
                    </div>
                  )) : <p>No classes</p>}
                </div>
              ))}
            </div>
          )}

          {/* Assignments */}
          {activeTab==='assignments' && (
            <div className="assignment-section">
              <div className="top-row">
                <h2>Assignments</h2>
                <button onClick={()=>setShowCreateAssignment(!showCreateAssignment)} className="create-btn"><Plus size={16}/> Create Assignment</button>
              </div>

              {showCreateAssignment && (
                <form className="assignment-form" onSubmit={handleCreateAssignment}>
                  <label>Title</label>
                  <input type="text" value={assignmentForm.title} onChange={(e)=>setAssignmentForm({...assignmentForm,title:e.target.value})} />
                  <label>Description</label>
                  <textarea rows="3" value={assignmentForm.description} onChange={(e)=>setAssignmentForm({...assignmentForm,description:e.target.value})} />
                  <label>Due Date</label>
                  <input type="date" value={assignmentForm.dueDate} onChange={(e)=>setAssignmentForm({...assignmentForm,dueDate:e.target.value})} />
                  <label>Total Marks</label>
                  <input type="number" value={assignmentForm.totalMarks} onChange={(e)=>setAssignmentForm({...assignmentForm,totalMarks:e.target.value})} />
                  <button type="submit" className="submit-btn">Create</button>
                </form>
              )}

              {assignments.map(a=>(
                <div key={a._id} className="assignment-card">
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                  <p>Due: {new Date(a.dueDate).toLocaleDateString()}</p>
                  <p>Submissions: {a.submissions?.length || 0}</p>
                  {a.submissions?.length>0 && (
                    <div className="submission-list">
                      {a.submissions.map(sub=>(
                        <div key={sub._id} className="submission-item">
                          <p><strong>{sub.student?.name}</strong></p>
                          <p>Submitted: {new Date(sub.submittedAt).toLocaleDateString()}</p>
                          {sub.marks ? <p>Marks: {sub.marks}/{a.totalMarks}</p> :
                            <button className="grade-btn" onClick={()=>handleGradeSubmission(a._id,sub._id)}>Grade</button>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Students */}
          {activeTab==='students' && (
            <div className="student-section">
              <div className="top-row">
                <h2>My Students</h2>
                <button className="message-btn" onClick={()=>setShowMessageModal(true)}><Send size={16}/> Send Message</button>
              </div>
              {students.map(s=>(
                <div key={s._id} className="student-card">
                  <div className="avatar">{s.name.charAt(0)}</div>
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.email}</p>
                  </div>
                  <button className="contact-btn" onClick={()=>{setMessageForm({...messageForm,recipient:s._id}); setShowMessageModal(true);}}>Contact</button>
                </div>
              ))}
            </div>
          )}

          {/* Messages */}
          {activeTab==='messages' && (
            <div className="messages-section">
              {messages.length===0 ? <p>No messages</p> : messages.map(m=>(
                <div key={m._id} className="message-card">
                  <h3>{m.subject}</h3>
                  <p><strong>{m.senderName}</strong></p>
                  <p>{new Date(m.createdAt).toLocaleDateString()}</p>
                  <p>{m.message}</p>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Message Modal */}
        {showMessageModal && (
          <div className="modal-overlay" onClick={()=>setShowMessageModal(false)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <h2>Send Message</h2>
              <form onSubmit={handleSendMessage}>
                <label>To:</label>
                <select value={messageForm.recipient} onChange={e=>setMessageForm({...messageForm,recipient:e.target.value})}>
                  <option value="">Select student</option>
                  {students.map(s=><option key={s._id} value={s._id}>{s.name}</option>)}
                </select>
                <label>Subject:</label>
                <input type="text" value={messageForm.subject} onChange={e=>setMessageForm({...messageForm,subject:e.target.value})} />
                <label>Message:</label>
                <textarea rows="4" value={messageForm.message} onChange={e=>setMessageForm({...messageForm,message:e.target.value})} />
                <div className="modal-buttons">
                  <button type="submit" className="send-btn">Send</button>
                  <button type="button" className="cancel-btn" onClick={()=>setShowMessageModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </>
  );
};

export default TeacherDashboard;
