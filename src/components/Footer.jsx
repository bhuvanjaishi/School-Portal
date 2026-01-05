import React from 'react';
import { BookOpen, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <>
      {/* Embedded CSS */}
      <style>{`
        .footer {
          width: 100%;
          background-color: #1e1e2f;
          color: #fff;
          padding: 40px 20px 20px 20px;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
        }

        .footer-section {
          display: flex;
          flex-direction: column;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
        }

        .footer-logo-icon {
          margin-right: 8px;
        }

        .footer-logo-text {
          font-size: 1.5rem;
          font-weight: bold;
        }

        .footer-text {
          font-size: 0.95rem;
          line-height: 1.5;
          color: #ccc;
        }

        .footer-title {
          font-size: 1.1rem;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-link {
          color: #ccc;
          text-decoration: none;
          font-size: 0.95rem;
          margin-bottom: 8px;
          display: block;
          transition: color 0.3s;
        }

        .footer-link:hover {
          color: #4caf50;
        }

        .social-icons {
          display: flex;
          gap: 10px;
          margin-top: 5px;
        }

        .social-icon {
          width: 35px;
          height: 35px;
          background-color: #333;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.3s;
        }

        .social-icon:hover {
          background-color: #4caf50;
        }

        .footer-bottom {
          text-align: center;
          margin-top: 30px;
          font-size: 0.85rem;
          color: #aaa;
        }

        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Footer JSX */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-section">
              <div className="footer-logo">
                <div className="footer-logo-icon">
                  <BookOpen size={24} />
                </div>
                <span className="footer-logo-text">EduMERN</span>
              </div>
              <p className="footer-text">
                Empowering learners worldwide with quality education.
              </p>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home" className="footer-link">Home</a></li>
                <li><a href="#courses" className="footer-link">Courses</a></li>
                <li><a href="#about" className="footer-link">About</a></li>
                <li><a href="#contact" className="footer-link">Contact</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Categories</h3>
              <ul className="footer-links">
                <li><a href="#" className="footer-link">Web Development</a></li>
                <li><a href="#" className="footer-link">Data Science</a></li>
                <li><a href="#" className="footer-link">Design</a></li>
                <li><a href="#" className="footer-link">Marketing</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Follow Us</h3>
              <div className="social-icons">
                <div className="social-icon"><Facebook size={20} /></div>
                <div className="social-icon"><Twitter size={20} /></div>
                <div className="social-icon"><Linkedin size={20} /></div>
                <div className="social-icon"><Instagram size={20} /></div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 EduMERN. All rights reserved. Built with 💚 for learners everywhere.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
