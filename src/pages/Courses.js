import React from 'react';

const Courses = () => {
  const courses = [
    { title: "Web Development Bootcamp", instructor: "Sarah Johnson", students: "2500+", rating: "4.8", duration: "12 weeks", level: "Beginner", description: "Learn HTML, CSS, JavaScript, and modern frameworks to build responsive websites." },
    { title: "Data Science with Python", instructor: "Michael Brown", students: "1800+", rating: "4.7", duration: "10 weeks", level: "Intermediate", description: "Analyze data, build predictive models, and visualize insights using Python." },
    { title: "Mobile App Development", instructor: "Emma Wilson", students: "1200+", rating: "4.6", duration: "14 weeks", level: "Advanced", description: "Create cross-platform mobile apps with Flutter and React Native." },
    { title: "Machine Learning A-Z", instructor: "James Smith", students: "2000+", rating: "4.9", duration: "16 weeks", level: "Advanced", description: "Master supervised and unsupervised learning algorithms with hands-on projects." },
    { title: "UI/UX Design", instructor: "Olivia Lee", students: "900+", rating: "4.5", duration: "8 weeks", level: "Beginner", description: "Learn design principles, wireframing, and prototyping for digital products." },
    { title: "Cybersecurity Fundamentals", instructor: "Daniel Martinez", students: "700+", rating: "4.6", duration: "10 weeks", level: "Intermediate", description: "Understand security protocols, network defense, and ethical hacking basics." },
    { title: "Digital Marketing", instructor: "Sophia Kim", students: "1500+", rating: "4.7", duration: "6 weeks", level: "Beginner", description: "Learn SEO, social media marketing, and online branding strategies." },
    { title: "Cloud Computing", instructor: "Liam Davis", students: "1100+", rating: "4.6", duration: "12 weeks", level: "Intermediate", description: "Gain practical knowledge in AWS, Azure, and cloud deployment." },
    { title: "Artificial Intelligence", instructor: "Isabella Clark", students: "1300+", rating: "4.8", duration: "14 weeks", level: "Advanced", description: "Explore AI concepts, neural networks, and real-world applications." },
    { title: "Java Programming", instructor: "William Scott", students: "1600+", rating: "4.7", duration: "10 weeks", level: "Beginner", description: "Learn Java programming from scratch and develop console and GUI applications." },
    { title: "Photography & Photoshop", instructor: "Mia Thompson", students: "800+", rating: "4.5", duration: "6 weeks", level: "Beginner", description: "Master photography techniques and photo editing with Adobe Photoshop." },
    { title: "Blockchain Essentials", instructor: "Ethan White", students: "900+", rating: "4.6", duration: "8 weeks", level: "Intermediate", description: "Understand blockchain technology, smart contracts, and cryptocurrency basics." }
  ];

  return (
    <div className="courses-page">
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family: Arial, sans-serif; }
        .courses-page { background: #f9f9f9; color: #111; padding-bottom:80px; }
        .container { width: 90%; max-width: 1400px; margin: 0 auto; }

        /* Header */
        .courses-header { text-align:center; padding:100px 0 60px 0; background:#1e40af; color:white; }
        .courses-header h1 { font-size:4rem; margin-bottom:15px; }
        .courses-header p { font-size:1.5rem; opacity:0.8; }

        /* Courses Grid */
        .courses-grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(300px,1fr)); gap:30px; }
        .course-card { background:white; padding:30px; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .course-card:hover { transform: translateY(-10px); }
        .course-title { font-size:1.8rem; color:#1e3a8a; margin-bottom:10px; }
        .course-description { font-size:1.1rem; color:#374151; line-height:1.6; margin-bottom:15px; }
        .course-info { display:flex; flex-wrap:wrap; gap:15px; margin-top:15px; }
        .info-item { display:flex; align-items:center; gap:8px; font-size:1rem; color:#2563eb; font-weight:bold; }
        .info-item span { color:#111; font-weight:normal; }

        @media(max-width:768px){
          .courses-header h1 { font-size:3rem; }
          .courses-header p { font-size:1.2rem; }
        }
      `}</style>

      {/* Header */}
      <section className="courses-header">
        <h1>Our Courses</h1>
        <p>Explore our variety of professional courses designed to help you succeed</p>
      </section>

      {/* Courses Grid */}
      <section className="container">
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <h2 className="course-title">{course.title}</h2>
              <p className="course-description">{course.description}</p>
              <div className="course-info">
                <div className="info-item">Instructor: <span>{course.instructor}</span></div>
                <div className="info-item">Students: <span>{course.students}</span></div>
                <div className="info-item">Rating: <span>{course.rating}</span></div>
                <div className="info-item">Duration: <span>{course.duration}</span></div>
                <div className="info-item">Level: <span>{course.level}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Courses;
