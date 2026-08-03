import { Link } from 'react-router-dom';
import EnquiryStyles from './Enquiry.css';

export default function Enquiry() {
  return (
    <div className="enquiry-page">
      <EnquiryStyles />
      <div className="container">
        <header className="page-header">
          <h1>Make an Enquiry</h1>
          <p className="page-description">
            Have questions or need more information? Fill out the form below and we'll get back to you shortly.
          </p>
        </header>

        <div className="enquiry-form">
          <form>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              required
              className="form-control"
            />
            <input
              type="tel"
              name="phone"
              placeholder="+675 746 87545"
              pattern="/[0-9]{6,15}/"
              placeholder="Your Phone Number"
              required
              className="form-control"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="form-control"
            />
            <select name="subject" required className="form-control">
              <option value="">Select Subject Content</option>
              <option>Service Enquiry</option>
              <option>Pricing Inquiry</option>
              <option>Partnership Request</option>
              <option>General Feedback</option>
            </select>
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="form-control"
            />
            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg">Submit Inquiry</button>
              <Link to="/contact" className="btn btn-secondary btn-lg">Back to Contact</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}