import { Link } from 'react-router-dom';
import '../styles/globals.css';

export default function About() {
  return (
    <section className="about-page">
      <div className="container">
        <div className="about-content">
          <div className="hero-section">
            <h1>About Kumani Septic Waste Removal</h1>
            <p className="tagline">Professional, Safe, and Reliable Waste Management</p>
          </div>

          <div className="about-bio">
            <p>
              Kumani Septic Waste Removal provides fast, reliable, and affordable septic waste
              removal services across Port Moresby and Central Province. We are committed to
              professional, safe, and hygienic waste disposal, ensuring your home or business
              stays clean and comfortable.
            </p>

            <p>
              Our mission is to deliver exceptional service through experienced professionals,
              specialized equipment, and strict adherence to safety protocols. We understand
              the importance of maintaining clean and hygienic environments for both residential
              and commercial customers.
            </p>

            <p>
              With years of experience serving the Port Moresby community, we have built a
              reputation for reliability, efficiency, and customer satisfaction. Our team is
              trained to handle all aspects of septic waste removal with the highest standards
              of professionalism and care.
            </p>
          </div>
        </div>

        <div className="about-contact">
          <div className="contact-info">
            <p>
              <strong>Primary Contact:</strong> +675 746 87545
            </p>
            <p>
              <strong>Secondary Contact:</strong> +675 762 06607
            </p>
            <p>
              <strong>Email:</strong> kumanitransportservices@gmail.com
            </p>
            <p>
              <strong>Address:</strong>
              Section 236, Lot 70, Dorido Street, June Valley,
              Port Moresby, Papua New Guinea
            </p>
          </div>

          <div className="service-areas">
            <h3>Service Areas</h3>
            <ul>
              <li>Port Moresby</li>
              <li>Central Province</li>
              <li>Surrounding suburbs</li>
            </ul>
          </div>
        </div>

        <div className="back-link">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </section>
  );
}