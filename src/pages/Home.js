import React, { useState, useEffect } from 'react';

const Home = () => {
  const [currentTime, setCurrentTime] = useState('');
  const [userName, setUserName] = useState('Rajesh Sharma');

  const [upcomingEvents, setUpcomingEvents] = useState([
    { id: 1, title: 'Parent-Teacher Meeting', date: '2023-10-15', time: '10:00 AM' },
    { id: 2, title: 'Annual Sports Day', date: '2023-10-20', time: '9:00 AM' },
    { id: 3, title: 'Science Exhibition', date: '2023-10-25', time: '11:00 AM' },
  ]);
  
  const [quickLinks, setQuickLinks] = useState([
    { id: 1, title: 'Timetable', icon: '📅', path: '/timetable' },
    { id: 2, title: 'Assignments', icon: '📚', path: '/assignments' },
    { id: 3, title: 'Grades', icon: '📊', path: '/grades' },
    { id: 4, title: 'Attendance', icon: '✓', path: '/attendance' },
    { id: 5, title: 'Library', icon: '📖', path: '/library' },
    { id: 6, title: 'Calendar', icon: '🗓️', path: '/calendar' },
  ]);
  
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'School Reopens', content: 'School will reopen on November 1st after Diwali break.', date: '2023-10-10' },
    { id: 2, title: 'Exam Schedule', content: 'Terminal exam schedule has been published. Check the notice board.', date: '2023-10-08' },
    { id: 3, title: 'Fee Submission', content: 'Last date for fee submission is October 20th.', date: '2023-10-05' },
  ]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      setCurrentTime(now.toLocaleDateString('en-NP', options));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      {/* CSS */}
      <style>{`
        /* Base Reset */
        * { margin:0; padding:0; box-sizing:border-box; font-family:'Inter', sans-serif; }
        body, html, .home-container { width:100%; min-height:100%; background:#f0f4f8; }

        /* Header */
        .home-header {
          display:flex; justify-content:space-between; align-items:center;
           background:#1e3a8a; color:white;
          margin-bottom: 50;
          position:sticky; top:0; z-index:100; box-shadow:0 4px 8px rgba(0,0,0,0.1);
        }
        .school-name { font-size:1.8rem; font-weight:700; }
        .school-motto { font-size:0.9rem; opacity:0.85; margin-top:4px; }
        .user-info { display:flex; align-items:center; gap:15px; }
        .user-avatar {
          width:50px; height:50px; border-radius:50%; background:#2563eb;
          display:flex; justify-content:center; align-items:center;
          font-weight:700; color:white; font-size:1.2rem; box-shadow:0 2px 6px rgba(0,0,0,0.2);
        }
        .user-details h3 { font-size:1rem; font-weight:600; }
        .current-time { font-size:0.8rem; opacity:0.8; }

        /* Main Container */
        .home-main { padding:30px 40px; display:flex; flex-direction:column; gap:40px; }

        /* Hero Section */
        .hero-section {
          display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center;
          background:linear-gradient(135deg, #2563eb, #1e3a8a);
          padding:30px; border-radius:15px; color:white;
          box-shadow:0 8px 20px rgba(0,0,0,0.08); position:relative; overflow:hidden;
        }
        .hero-section::after {
          content:""; position:absolute; width:200px; height:200px; border-radius:50%;
          background:rgba(255,255,255,0.1); top:-50px; right:-50px;
        }
        .hero-content { flex:1 1 400px; z-index:1; }
        .hero-content h2 { font-size:2.5rem; margin-bottom:12px; }
        .hero-content p { font-size:1.1rem; margin-bottom:20px; line-height:1.5; }
        .cta-button {
          background:white; color:#1e3a8a; padding:14px 28px; border-radius:10px; border:none;
          font-weight:700; cursor:pointer; transition:0.3s;
        }
        .cta-button:hover { background:#f3f4f6; color:#1e3a8a; transform:translateY(-3px); }

        /* Quick Links */
        .quick-links-section .section-title { font-size:1.8rem; color:#1e3a8a; margin-bottom:20px; }
        .quick-links-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:20px; }
        .quick-link-card {
          background:white; padding:20px; border-radius:15px; text-align:center;
          box-shadow:0 6px 18px rgba(0,0,0,0.05); transition:0.3s;
        }
        .quick-link-card:hover { transform:translateY(-5px); box-shadow:0 8px 24px rgba(0,0,0,0.08); }
        .link-icon { font-size:2rem; margin-bottom:10px; }

        /* Stats Section */
        .stats-section { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:20px; }
        .stat-card {
          background:white; padding:25px; border-radius:15px; display:flex; align-items:center; gap:15px;
          box-shadow:0 6px 20px rgba(0,0,0,0.06); transition:0.3s;
        }
        .stat-card:hover { transform:translateY(-3px); box-shadow:0 8px 24px rgba(0,0,0,0.09); }
        .stat-icon { font-size:2.5rem; }
        .stat-info h3 { font-size:1.1rem; color:#1f2937; margin-bottom:5px; }
        .stat-value { font-size:1.8rem; font-weight:700; color:#1e3a8a; }
        .stat-desc { font-size:0.85rem; opacity:0.7; }

        /* Announcements & Events */
        .content-row { display:flex; gap:20px; flex-wrap:wrap; }
        .announcements-section, .events-section {
          background:white; padding:25px; border-radius:15px; flex:1 1 300px;
          box-shadow:0 6px 20px rgba(0,0,0,0.05); transition:0.3s;
        }
        .announcements-section:hover, .events-section:hover { transform:translateY(-3px); }
        .section-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
        .view-all-btn {
          background:#1e40af; color:white; border:none; padding:8px 16px; border-radius:8px;
          cursor:pointer; font-size:0.85rem; transition:0.3s;
        }
        .view-all-btn:hover { background:#2563eb; }
        .announcements-list, .events-list { display:flex; flex-direction:column; gap:15px; }
        .announcement-card, .event-card {
          display:flex; gap:15px; padding:15px; border-radius:12px; background:#f9fafb;
          transition:0.3s; cursor:pointer;
        }
        .announcement-card:hover, .event-card:hover { background:#e0f2fe; }
        .announcement-date, .event-date {
          text-align:center; background:#1e40af; color:white; border-radius:10px;
          padding:12px 10px; width:70px; flex-shrink:0;
        }
        .announcement-date .date-day, .event-date .event-day { font-weight:700; font-size:1.3rem; }
        .announcement-date .date-month, .event-date .event-month { font-size:0.9rem; }
        .announcement-content, .event-details { flex:1; }

        /* Schedule */
        .schedule-section {
          background:white; padding:25px; border-radius:15px;
          box-shadow:0 6px 20px rgba(0,0,0,0.05);
        }
        .schedule-table { display:flex; flex-direction:column; }
        .schedule-row { display:grid; grid-template-columns:1fr 2fr 2fr 1fr; padding:12px 16px; border-bottom:1px solid #e5e7eb; transition:0.3s; }
        .schedule-row.header { background:#1e40af; color:white; font-weight:700; border-radius:10px; }
        .schedule-row:not(.header):hover { background:#f3f4f6; }

        /* Responsive */
        @media (max-width:768px){
          .hero-section{flex-direction:column;align-items:flex-start;}
          .hero-content{text-align:center;width:100%;}
          .hero-image{margin-top:20px;}
          .content-row{flex-direction:column;}
        }
      `}</style>

      {/* Header */}
      <header className="home-header">
        <div className="logo-section">
          <h1 className="school-name">Shree Janata Secondary School</h1>
          <p className="school-motto">Knowledge • Character • Service</p>
        </div>
        <div className="user-info">
          <div className="user-avatar">RS</div>
          <div className="user-details">
            <h3>Welcome, {userName}</h3>
            <p className="current-time">{currentTime}</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="home-main">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h2>Your Learning Journey Starts Here</h2>
            <p>Access all your academic resources, track progress, and stay updated with school activities.</p>
            <button className="cta-button">View Today's Classes</button>
          </div>
        </section>

        {/* Quick Links */}
        <section className="quick-links-section">
          <h2 className="section-title">Quick Access</h2>
          <div className="quick-links-grid">
            {quickLinks.map(link => (
              <div key={link.id} className="quick-link-card">
                <div className="link-icon">{link.icon}</div>
                <h3>{link.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="stats-section">
          <div className="stat-card"><div className="stat-icon">📅</div><div className="stat-info"><h3>Today's Classes</h3><p className="stat-value">5</p><p className="stat-desc">Subjects for today</p></div></div>
          <div className="stat-card"><div className="stat-icon">📝</div><div className="stat-info"><h3>Pending Assignments</h3><p className="stat-value">3</p><p className="stat-desc">Need submission</p></div></div>
          <div className="stat-card"><div className="stat-icon">📊</div><div className="stat-info"><h3>Average Grade</h3><p className="stat-value">A-</p><p className="stat-desc">Current term</p></div></div>
          <div className="stat-card"><div className="stat-icon">✓</div><div className="stat-info"><h3>Attendance</h3><p className="stat-value">94%</p><p className="stat-desc">This month</p></div></div>
        </section>

        {/* Announcements & Events */}
        <div className="content-row">
          <section className="announcements-section">
            <div className="section-header"><h2 className="section-title">Latest Announcements</h2><button className="view-all-btn">View All</button></div>
            <div className="announcements-list">
              {announcements.map(a => (
                <div key={a.id} className="announcement-card">
                  <div className="announcement-date">
                    <span className="date-day">{new Date(a.date).getDate()}</span>
                    <span className="date-month">{new Date(a.date).toLocaleString('default', { month:'short' })}</span>
                  </div>
                  <div className="announcement-content">
                    <h3>{a.title}</h3>
                    <p>{a.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="events-section">
            <div className="section-header"><h2 className="section-title">Upcoming Events</h2><button className="view-all-btn">View Calendar</button></div>
            <div className="events-list">
              {upcomingEvents.map(e => (
                <div key={e.id} className="event-card">
                  <div className="event-date">
                    <span className="event-day">{new Date(e.date).getDate()}</span>
                    <span className="event-month">{new Date(e.date).toLocaleString('default', { month:'short' })}</span>
                  </div>
                  <div className="event-details">
                    <h3>{e.title}</h3>
                    <p className="event-time">⏰ {e.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Schedule */}
        <section className="schedule-section">
          <h2 className="section-title">Today's Schedule</h2>
          <div className="schedule-table">
            <div className="schedule-row header">
              <div>Time</div><div>Subject</div><div>Teacher</div><div>Room</div>
            </div>
            <div className="schedule-row"><div>9:00 - 9:45</div><div>Mathematics</div><div>Mr. K.C.</div><div>Room 201</div></div>
            <div className="schedule-row"><div>9:45 - 10:30</div><div>Science</div><div>Ms. P. Sharma</div><div>Lab 3</div></div>
            <div className="schedule-row"><div>10:45 - 11:30</div><div>English</div><div>Mrs. R. Khanal</div><div>Room 105</div></div>
            <div className="schedule-row"><div>11:30 - 12:15</div><div>Nepali</div><div>Mr. B. Thapa</div><div>Room 105</div></div>
            <div className="schedule-row"><div>1:00 - 1:45</div><div>Computer Science</div><div>Mr. S. Maharjan</div><div>Lab 1</div></div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
