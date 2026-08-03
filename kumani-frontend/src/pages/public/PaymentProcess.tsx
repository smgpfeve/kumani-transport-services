import { Link } from 'react-router-dom';
import PaymentProcessStyles from './PaymentProcess.css';

export default function PaymentProcess() {
  return (
    <div className="payment-process-page">
      <PaymentProcessStyles />
      <div className="container">
        <header className="page-header">
          <h1>Secure Payment Process</h1>
          <p className="page-description">
            Follow these steps to complete your payment securely.
          </p>
        </header>

        <div className="payment-steps">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Submit Booking Request</h3>
            <p>Fill out our booking form with your service requirements. You will receive a booking reference immediately.</p>
          </div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Wait for Review</h3>
            <p>Our staff will review your booking request and contact you to confirm availability and service details.</p>
          </div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Receive Confirmation</h3>
            <p>You will receive a confirmation email with your final price and banking details.</p>
          </div>
          <div className="step-card">
            <div className="step-number">4</div>
            <h3>Make Payment</h3>
            <p>
              Use mobile banking or internet banking to complete your payment.
              <strong>Important:</strong> Use your booking reference as the payment description.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">5</div>
            <h3>Email Receipt</h3>
            <p>Email a screenshot of your payment or remittance advice to kumanitransportservices@gmail.com</p>
            <p>
              <Link to="mailto:kumanitransportservices@gmail.com?subject=Payment%20Receipt">
                Click here to email receipt
              </Link>
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">6</div>
            <h3>Payment Verification</h3>
            <p>Our staff will verify your payment and update your booking status to Paid.</p>
          </div>
          <div className="step-card">
            <div className="step-number">7</div>
            <h3>Service Scheduled</h3>
            <p>You will receive a Paid notification with service details. Your service is now confirmed.</p>
          </div>
        </div>

        <div className="payment-security">
          <h2>Payment Security</h2>
          <ul>
            <li>We accept payments via mobile banking and internet banking only</li>
            <li>Banking details are sent only to confirmed bookings via secure email</li>
            <li>Never share banking passwords, PINs, or one-time passwords</li>
            <li>Always verify payment amounts before sending money</li>
          </ul>
        </div>

        <div className="back-link">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}