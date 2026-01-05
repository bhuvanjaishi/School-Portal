import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import LoginModal from '../pages/LoginModal';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const location = useLocation();

  // Scroll to top when navigating
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <style>{`
        /* Navbar Styles */
        .navbar {
          width: 100%;
          background-color: #1e1e2f;
          padding: 15px 20px;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 1000;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo { display: flex; align-items: center; cursor:pointer; }
        .logo-icon { margin-right: 10px; }
        .logo-text { color: #fff; font-size: 1.5rem; font-weight: bold; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 60px;
        }
        .nav-link {
          color: #fff;
          text-decoration: none;
          font-size: 1rem;
          transition: color 0.3s;
        }
        .nav-link:hover, .nav-link.active {
          color: #4caf50;
        }

        .login-btn {
          background-color: #4caf50;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 1rem;
          transition: background-color 0.3s;
        }
        .login-btn:hover { background-color: #45a049; }

        .menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: white;
        }

        /* Mobile Menu */
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 15px;
          margin-top: 10px;
          background-color: #1e1e2f;
          padding: 15px 20px;
          border-radius: 8px;
        }
        .mobile-link {
          color: #fff;
          text-decoration: none;
          font-size: 1rem;
          transition: color 0.3s;
        }
        .mobile-link:hover { color: #4caf50; }
        .login-btn.mobile { width: 100%; text-align: center; }

        /* Responsive */
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .menu-btn { display: block; }
          .mobile-menu.active { display: flex; }
        }
      `}</style>

      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={handleLinkClick}>
            <div className="logo-icon">
              <BookOpen color="white" size={24} />
            </div>
            <span className="logo-text">School Portal</span>
          </div>

          {/* Desktop Links */}
          <div className="nav-links">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              onClick={handleLinkClick}
            >Home</Link>
            <Link 
              to="/about" 
              className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
              onClick={handleLinkClick}
            >About</Link>
            <Link 
              to="/courses" 
              className={`nav-link ${location.pathname === '/courses' ? 'active' : ''}`}
              onClick={handleLinkClick}
            >Courses</Link>
            <Link 
              to="/features" 
              className={`nav-link ${location.pathname === '/features' ? 'active' : ''}`}
              onClick={handleLinkClick}
            >Features</Link>
            <Link 
              to="/contact" 
              className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
              onClick={handleLinkClick}
            >Contact</Link>
            <button 
              onClick={() => setShowLoginModal(true)}
              className="login-btn"
            >
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu active">
            <Link to="/" className="mobile-link" onClick={handleLinkClick}>Home</Link>
            <Link to="/about" className="mobile-link" onClick={handleLinkClick}>About</Link>
            <Link to="/courses" className="mobile-link" onClick={handleLinkClick}>Courses</Link>
            <Link to="/features" className="mobile-link" onClick={handleLinkClick}>Features</Link>
            <Link to="/contact" className="mobile-link" onClick={handleLinkClick}>Contact</Link>
            <button 
              onClick={() => setShowLoginModal(true)}
              className="login-btn mobile"
            >
              Login
            </button>
          </div>
        )}
      </nav>

      <LoginModal show={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  );
};

export default Navbar;
