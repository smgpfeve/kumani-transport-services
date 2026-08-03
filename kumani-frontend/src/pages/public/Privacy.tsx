import { Link } from 'react-router-dom';
import PrivacyStyles from './Privacy.css';

export default function Privacy() {
  return (
    <div className="privacy-page">
      <PrivacyStyles />
      <div className="container">
        <header className="page-header">
          <h1>Privacy Policy</h1>
          <p className="page-description">
            This privacy policy explains how Kumani Septic Waste Removal collects, uses, and protects your information.
          </p>
        </header>

        <section className="policy-section">
          <h2>Information We Collect</h2>
          <p>We collect information you provide directly to us when you book services, make enquiries, or contact us.</p>
          <ul>
            <li>Name, phone number, email address</li>
            <li>Property address and service details</li>
            <li>Payment information (processed securely by third parties)</li>
            <li>Communication preferences</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>How We Use Your Information</h2>
          <ul>
            <li>To provide and confirm booking services</li>
            <li>To communicate with you about your bookings</li>
            <li>To send service notifications and updates</li>
            <li>To improve our services</li>
            <li>For legal and regulatory compliance</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>Information Sharing</h2>
          <p>We do not sell your personal information. We may share data with:</p>
          <ul>
            <li>Service providers who assist with bookings and communications</li>
            <li>Legal authorities when required by law</li>
            <li>Payment processors for transaction completion</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>Data Security</h2>
          <p>We implement appropriate security measures to protect your information against unauthorized access, alteration, disclosure, or destruction.</p>
        </section>

        <section className="policy-section">
          <h2>Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal information. Contact us at kumanitransportservices@gmail.com to exercise these rights.</p>
        </section>

        <section className="policy-section">
          <h2>Contact Us</h2>
          <p>For privacy concerns, contact us at:</p>
          <ul>
            <li>Email: kumanitransportservices@gmail.com</li>
            <li>Phone: +675 746 87545</li>
          </ul>
        </section>

        <div className="back-link">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}