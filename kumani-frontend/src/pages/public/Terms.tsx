import { Link } from 'react-router-dom';
import TermsStyles from './Terms.css';

export default function Terms() {
  return (
    <div className="terms-page">
      <TermsStyles />
      <div className="container">
        <header className="page-header">
          <h1>Terms and Conditions</h1>
          <p className="page-description">
            These terms govern your use of Kumani Septic Waste Removal services and website.
          </p>
        </header>

        <section className="policy-section">
          <h2>Acceptance of Terms</h2>
          <p>By using our website or booking services, you agree to these terms and conditions.</p>
        </section>

        <section className="policy-section">
          <h2>Services</h2>
          <p>We provide septic waste removal services including pumping, cleaning, and emergency services across Port Moresby and Central Province.</p>
          <ul>
            <li>Services are subject to availability and scheduling</li>
            <li>We reserve the right to modify or discontinue services</li>
            <li>Additional charges may apply for special circumstances</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>Booking Process</h2>
          <ol>
            <li>Submit booking request through our website or contact methods</li>
            <li>We review and confirm availability</li>
            <li>You receive confirmation with service details</li>
            <li>Payment is made via mobile/internet banking</li>
            <li>Service is performed on scheduled date</li>
          </ol>
        </section>

        <section className="policy-section">
          <h2>Pricing and Payment</h2>
          <ul>
            <li>Standard service: K500 + K50 GST = K550 total</li>
            <li>Call-out service: K880 tax inclusive</li>
            <li>Additional charges may apply based on location, tank size, access</li>
            <li>Payment must be made before service confirmation</li>
            <li>Use booking reference as payment description</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>Cancellation and Rescheduling</h2>
          <p>Please provide at least 24 hours notice for cancellations or rescheduling. Emergency cancellations may be subject to fees.</p>
        </section>

        <section className="policy-section">
          <h2>Liability</h2>
          <p>We are not responsible for damages beyond our direct control. Our liability is limited to the service fee paid.</p>
        </section>

        <section className="policy-section">
          <h2>Governing Law</h2>
          <p>These terms are governed by the laws of Papua New Guinea.</p>
        </section>

        <div className="back-link">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}