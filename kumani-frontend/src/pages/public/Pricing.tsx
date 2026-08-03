import { Link } from 'react-router-dom';
import PricingStyles from './Pricing.css';

export default function Pricing() {
  return (
    <div className="pricing-page">
      <PricingStyles />
      <div className="container">
        <header className="page-header">
          <h1>Service Pricing</h1>
          <p className="page-description">
            Transparent pricing with no hidden fees. All prices are inclusive of GST.
          </p>
        </header>

        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-header">
              <h2>Standard Service</h2>
              <div className="price">
                <span className="amount">K550</span>
                <span className="period">/service</span>
              </div>
            </div>
            <div className="pricing-body">
              <ul>
                <li>Base service: K500</li>
                <li>GST (10%): K50</li>
                <li>Complete service with GST</li>
                <li>Residential and commercial available</li>
              </ul>
              <p className="note">Additional charges may apply based on tank size, location, and access requirements.</p>
            </div>
            <div className="pricing-footer">
              <Link to="/booking" className="btn btn-primary btn-lg">Book Standard Service</Link>
            </div>
          </div>

          <div className="pricing-card featured">
            <div className="pricing-badge">Most Popular</div>
            <div className="pricing-header">
              <h2>Call-Out Service</h2>
              <div className="price">
                <span className="amount">K880</span>
                <span className="period">/complete</span>
              </div>
            </div>
            <div className="pricing-body">
              <ul>
                <li>Complete service including call-out fee</li>
                <li>Tax inclusive pricing</li>
                <li>Full service guarantee</li>
                <li>Emergency service available</li>
              </ul>
              <p className="note">K880 is the complete call-out price. Do not add K550 to K880.</p>
            </div>
            <div className="pricing-footer">
              <Link to="/booking" className="btn btn-primary btn-lg">Book Call-Out Service</Link>
            </div>
          </div>
        </div>

        <div className="additional-charges">
          <h3>Additional Charges May Apply</h3>
          <ul>
            <li>Remote locations and travel distance</li>
            <li>Large tank sizes requiring extra equipment</li>
            <li>Difficult site access</li>
            <li>Commercial requirements and additional labor</li>
            <li>Additional equipment needed for specific jobs</li>
            <li>Work outside the agreed scope of service</li>
          </ul>
        </div>

        <div className="pricing-note">
          <h4>Pricing Information</h4>
          <p>
            Pricing is based on standard conditions. Final agreed prices are determined during the service visit after assessing actual requirements.
            Authorised staff can adjust final agreed prices before confirming a booking. Price adjustments are recorded in the audit history.
          </p>
        </div>
      </div>
    </div>
  );
}