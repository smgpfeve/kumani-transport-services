import { Link } from 'react-router-dom';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <>
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Header */}
      <header className="site-header">
        <div className="container header-content">
          <Link to="/" className: #/ className="logo-link">
            <img src="#" alt="Kumani Septic Waste Removal" className="logo" />
          </Link>
          <nav className="desktop-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About Us</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/pricing" className="nav-link">Pricing</Link>
            <Link to="/booking" className="nav-link">Book Now</Link>
            <Link to="/enquiry" className="nav-link">Enquiry</Link>
            <Link to="/gallery" className="nav-link">Gallery</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>
          {/* Emergency access & WhatsApp floating buttons would go here */}
        </div>
      </header>

      {/* Main content area */}
      <main id="main-content" className="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-content">
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>
              <a href="tel:+67574687545" className="footer-link">+675 746 87545</a>
            </p>
            <p>
              <a href="tel:+67576206607" className="footer-link">+675 762 06607</a>
            </p>
            <p>
              <a href="mailto:kumanitransportservices@gmail.com" className="footer-link">
                kumanitransportservices@gmail.com
              </a>
            </p>
          </div>
          <div className="footer-section">
            <h4>Location</h4>
            <p>Section 236, Lot 70, Dorido Street, June Valley</p>
            <p>Port Moresby and Central Province, Papua New Guinea</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <a href="https://www.facebook.com/profile.php?id=61579736204997&sk=about"
               target="_blank" rel="noopener noreferrer" className="footer-link">
              Facebook
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Kumani Septic Waste Removal. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}