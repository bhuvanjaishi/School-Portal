import React from 'react';

const Contact = () => {
  return (
    <div className="contact-page">
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family: Arial, sans-serif; }
        .contact-page { background:#f9f9f9; padding:60px 20px; min-height:100vh; }
        .container { width:90%; max-width:1200px; margin:0 auto; }
        h2.section-title { font-size:2rem; color:#1e3a8a; text-align:center; margin-bottom:10px; }
        p.section-subtitle { text-align:center; font-size:1rem; color:#4b5563; margin-bottom:40px; }

        .contact-grid { display:flex; flex-wrap:wrap; gap:40px; justify-content:space-between; }
        .contact-info, .contact-form { flex:1 1 400px; background:white; padding:30px; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.1); }

        .contact-info h3, .contact-form h3 { color:#1e3a8a; margin-bottom:15px; }
        .contact-item { display:flex; gap:15px; margin-bottom:15px; }
        .contact-item-icon { font-size:1.5rem; color:#2563eb; }

        .contact-form form { display:flex; flex-direction:column; gap:15px; }
        .contact-form input, .contact-form textarea { padding:12px 15px; border-radius:8px; border:1px solid #ccc; font-size:1rem; width:100%; }
        .contact-form textarea { resize:none; height:120px; }
        .contact-form button { background:#2563eb; color:white; padding:12px 20px; border:none; border-radius:8px; cursor:pointer; font-size:1rem; transition: background 0.3s; }
        .contact-form button:hover { background:#1e40af; }

        @media(max-width:768px){ .contact-grid { flex-direction:column; } }
      `}</style>

      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">We’d love to hear from you. Reach out for any queries or suggestions.</p>
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h3>Our Contact Information</h3>
            <div className="contact-item">
              <div className="contact-item-icon">📍</div>
              <div>
                <p>Baneshwor, Kathmandu, Nepal</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">📞</div>
              <div>
                <p>+977-1-4781234, 4781235</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">✉️</div>
              <div>
                <p>info@janataschool.edu.np</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">⏰</div>
              <div>
                <p>Sun-Fri: 9:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3>Send Us a Message</h3>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="text" placeholder="Subject" required />
              <textarea placeholder="Your Message" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
