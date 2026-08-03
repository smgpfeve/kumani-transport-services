import { Link } from 'react-router-dom';
import ContactStyles from './Contact.css';

export default function Contact() {
  return (
    <div className="contact-page">
      <ContactStyles />
      <div className="container">
        <header className="page-header">
          <h1>Contact Us</h1>
          <p className="page-description">
            Reach us via phone, WhatsApp, or email for all your septic waste removal needs.
          </p>
        </header>

        <div className="contact-grid">
          <div className="contact-item">
            <h3>📞 Phone</h3>
            <p>Primary: +675 746 87545</p>
            <p>Secondary: +675 762 06607</p>
          </div>
          <div className="contact-item">
            <h3>✈️ WhatsApp</h3>
            <p>+675 746 87545 (Primary)</p>
            <p>+675 762 06607 (Emergency)</p>
          </div>
          <div className="contact-item">
            <h3>📧 Email</h3>
            <p>kumanitransportservices@gmail.com</p>
          </div>
          <div className="contact-item">
            <h3>📍 Location</h3>
            <p>Section 236, Lot 70, Dorido Street, June Valley, Port Moresby</p>
          </div>
          <div className="contact-item">
            <h3>📍 Google Maps</h3>
            <p>🔗 <a href="/">View Map</a></p>
          </div>
        </div>

        <div className="form-container">
          <h2>Enquiry Form</h2>
          <p>Don't see what you need? Fill out our enquiry form:</p>
          <form>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="tel" name="phone" placeholder="Your Phone (+675)" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea name="message" placeholder="Your Message"></textarea>
            <button type="submit" className="btn btn-primary btn-lg">Send Enquiry</button>
          </form>
        </div>
      </div>
    </div>
  );
}