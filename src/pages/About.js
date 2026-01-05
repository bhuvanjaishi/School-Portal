import React from 'react';

const About = () => {
  const schoolInfo = {
    name: "Shree Janata Secondary School",
    motto: "ज्ञान, चरित्र, सेवा",
    englishMotto: "Knowledge, Character, Service",
    established: "1995",
    location: "Kathmandu, Nepal",
    principal: "Dr. Anil Kumar Sharma",
    description: "Shree Janata Secondary School, established in 1995, is a premier educational institution committed to providing quality education that nurtures holistic development. We believe in creating an environment where every student can discover their potential and excel in their chosen path."
  };

  const values = [
    { title: "Academic Excellence", description: "We strive for highest academic standards through innovative teaching methods.", icon: "🎓" },
    { title: "Character Building", description: "Developing moral values and ethical behavior in every student.", icon: "💖" },
    { title: "Holistic Development", description: "Focusing on physical, emotional, and intellectual growth.", icon: "🌟" },
    { title: "Community Service", description: "Instilling sense of responsibility towards society and environment.", icon: "🤝" },
    { title: "Leadership Development", description: "Encouraging leadership skills and teamwork.", icon: "🌱" },
    { title: "Environmental Awareness", description: "Promoting sustainability and care for the environment.", icon: "🌍" }
  ];

  return (
    <div className="about-page">
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family: 'Inter', sans-serif; }
        .about-page { background: #f0f4f8; color: #111; }
        .container { width: 90%; max-width: 1400px; margin: 0 auto; }

        /* Hero Section */
        .about-hero { background: linear-gradient(135deg, #1e3a8a, #2563eb); color: white; padding: 120px 0; text-align:center; position: relative; overflow:hidden; }
        .hero-content h1 { font-size:4rem; margin-bottom: 20px; font-weight:700; letter-spacing:1px; }
        .school-tagline { font-size:1.8rem; opacity:0.9; margin-bottom:10px; }
        .school-tagline-en { font-size:1.4rem; opacity:0.8; margin-bottom:30px; font-style:italic; }
        .hero-stats { display: flex; justify-content:center; gap:60px; margin-top:40px; flex-wrap:wrap; }
        .stat-item { text-align:center; transition: transform 0.3s; }
        .stat-item:hover { transform: translateY(-5px); }
        .stat-number { font-size:2.8rem; font-weight:700; display:block; color:#ffeb3b; }
        .stat-label { font-size:1.2rem; opacity:0.8; }

        /* Intro Section */
        .intro-section { padding:100px 0; background:#f9fafb; }
        .intro-grid { display:flex; gap:50px; flex-wrap:wrap; align-items:center; }
        .intro-text { flex:1 1 500px; }
        .intro-text h2 { font-size:3rem; color:#1e3a8a; margin-bottom:20px; }
        .intro-description { font-size:1.15rem; color:#374151; line-height:1.8; margin-bottom:30px; }
        .principal-info { margin-top:20px; }
        .principal-quote h4 { font-size:1.6rem; color:#2563eb; margin-bottom:10px; }
        .principal-quote p { font-size:1rem; line-height:1.6; color:#4b5563; }
        .principal-name { font-weight:600; margin-top:10px; font-size:1.1rem; color:#111; }

        .intro-image { flex:1 1 500px; position:relative; }
        .image-placeholder { background:#e0f2fe; height:400px; border-radius:20px; position:relative; display:flex; justify-content:center; align-items:center; box-shadow:0 10px 25px rgba(0,0,0,0.1); }
        .floating-shapes { position:absolute; display:flex; gap:25px; top:20px; left:20px; }
        .shape { font-size:3rem; animation: float 4s ease-in-out infinite; transition: transform 0.3s; }
        .shape:hover { transform: scale(1.2); }
        @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-20px);} }

        /* Values Section */
        .values-section { padding:100px 0; }
        .section-title { font-size:2.5rem; text-align:center; color:#1e3a8a; margin-bottom:10px; }
        .section-subtitle { font-size:1.2rem; text-align:center; color:#6b7280; margin-bottom:50px; }
        .values-grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(250px,1fr)); gap:30px; }
        .value-card { background:white; padding:35px 25px; border-radius:20px; text-align:center; box-shadow:0 8px 20px rgba(0,0,0,0.1); transition: transform 0.3s, box-shadow 0.3s; cursor:pointer; }
        .value-card:hover { transform: translateY(-8px); box-shadow:0 12px 30px rgba(0,0,0,0.15); }
        .value-icon { font-size:3.2rem; margin-bottom:15px; }
        .value-card h3 { font-size:1.5rem; margin-bottom:12px; color:#1e3a8a; }
        .value-card p { font-size:1.1rem; line-height:1.7; color:#374151; }

        /* Responsive */
        @media(max-width:1024px){
          .intro-grid { flex-direction:column; }
          .intro-text h2 { font-size:2.5rem; }
        }
        @media(max-width:768px){
          .about-hero { padding:80px 20px; }
          .hero-content h1 { font-size:3rem; }
          .school-tagline { font-size:1.4rem; }
          .school-tagline-en { font-size:1.2rem; }
          .hero-stats { gap:30px; }
          .values-grid { grid-template-columns:1fr; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>About Our School</h1>
          <p className="school-tagline">{schoolInfo.motto}</p>
          <p className="school-tagline-en">{schoolInfo.englishMotto}</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">{schoolInfo.established}</span>
              <span className="stat-label">Established</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">A+</span>
              <span className="stat-label">Grade</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">ISO</span>
              <span className="stat-label">Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-text">
              <h2>Welcome to {schoolInfo.name}</h2>
              <p className="intro-description">{schoolInfo.description}</p>
              <div className="principal-info">
                <div className="principal-quote">
                  <h4>Principal's Message</h4>
                  <p>"Education is not just about academic excellence but about building character and creating responsible citizens."</p>
                  <div className="principal-name">- {schoolInfo.principal}</div>
                </div>
              </div>
            </div>
            <div className="intro-image">
              <div className="image-placeholder">
                <div className="floating-shapes">
                  {values.map((v, i) => (
                    <div className="shape" key={i}>{v.icon}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-subtitle">Principles that guide our educational philosophy</p>
          <div className="values-grid">
            {values.map((value, index) => (
              <div className="value-card" key={index}>
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
