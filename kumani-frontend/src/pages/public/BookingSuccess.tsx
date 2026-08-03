import { Button } from '@mantine/core';
import { Link } from 'react-router-dom';

export default function BookingSuccess() {
  return (
    <div className="booking-success-page">
      <div className="container">
        <div className="success-content">
          <h1>Booking Submitted Successfully!</h1>
          <p>Thank you for your booking request. Our team will review it and contact you shortly.</p>
          <p>
            Booking Reference: <strong>REF-XXXX</strong>
          </p>
          <button onClick={() => window.location.href = '/'} className="btn btn-primary btn-lg">
            Continue to Home
          </button>
        </div>
      </div>
    </div>
  );
}