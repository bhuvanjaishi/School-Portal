import React from 'react';

const Features = () => {
  const features = [
    { icon: "👨‍🏫", title: "Expert Instructors", description: "Learn from industry experts with years of experience." },
    { icon: "💻", title: "Online Learning", description: "Access courses anytime, anywhere with our digital platform." },
    { icon: "📚", title: "Extensive Resources", description: "Get access to comprehensive learning materials and libraries." },
    { icon: "🎯", title: "Career Guidance", description: "Receive support and guidance to achieve your career goals." },
    { icon: "🌟", title: "Personal Development", description: "Focus on holistic growth, including soft skills and leadership." },
    { icon: "🤝", title: "Community Support", description: "Be part of an engaging and supportive student community." },
    { icon: "📝", title: "Practical Projects", description: "Work on real-world projects to gain hands-on experience." },
    { icon: "🏆", title: "Certifications", description: "Earn recognized certificates to boost your career prospects." },
    { icon: "📈", title: "Performance Tracking", description: "Monitor your progress with detailed analytics and reports." },
  ];

  return (
    <div className="features-page">
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family: Arial, sans-serif; }
        .features-page { background:#f9f9f9; padding:60px 20px; min-height:100vh; }
        .container { width:90%; max-width:1200px; margin:0 auto; }
        h2.section-title { font-size:2rem; color:#1e3a8a; text-align:center; margin-bottom:10px; }
        p.section-subtitle { text-align:center; font-size:1rem; color:#4b5563; margin-bottom:40px; }

        .features-grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(250px,1fr)); gap:20px; }
        .feature-card { background:white; padding:30px; border-radius:15px; text-align:center; box-shadow:0 5px 15px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .feature-card:hover { transform: translateY(-10px); }
        .feature-icon { font-size:3rem; margin-bottom:15px; }
        .feature-title { font-size:1.5rem; color:#1e3a8a; margin-bottom:10px; }
        .feature-description { font-size:1rem; color:#374151; line-height:1.5; }
      `}</style>

      <div className="container">
        <h2 className="section-title">Our Features</h2>
        <p className="section-subtitle">Explore the advantages that make our courses unique</p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
