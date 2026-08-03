import { useState } from 'react';
import BookingStatusStyles from './BookingStatus.css';

export default function BookingStatus() {
  const [bookingRef, setBookingRef] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'searching' | 'found' | 'error'>('idle');
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingRef || !emailOrPhone) return;

    setStatus('searching');

    // Simulate API call - replace with Supabase integration
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // This would be replaced with actual API call to backend
      setStatus('found');
      setBookingDetails({
        reference: bookingRef.toUpperCase(),
        service: 'Standard Septic Tank Pumping',
        status: 'New',
        date: 'Pending confirmation',
        location: 'Port Moresby',
      });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="booking-status-page">
      <BookingStatusStyles />
      <div className="container">
        <header className="page-header">
          <h1>Booking Status Lookup</h1>
          <p className="page-description">
            Enter your booking reference and email or phone number to check your booking status.
          </p>
        </header>

        {status === 'idle' && (
          <div className="status-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="bookingRef">Booking Reference</label>
                <input
                  type="text"
                  id="bookingRef"
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="Enter your booking reference"
                  required
                  maxLength={16}
                />
              </div>
              <div className="form-group">
                <label htmlFor="emailOrPhone">Email or Phone Number</label>
                <input
                  type="text"
                  id="emailOrPhone"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="Email or phone number (+675)"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg">Check Status</button>
            </form>
          </div>
        )}

        {status === 'searching' && (
          <div className="status-searching">
            <p>Searching for your booking...</p>
          </div>
        )}

        {status === 'found' && bookingDetails && (
          <div className="status-result">
            <h2>Booking Details</h2>
            <table className="booking-table">
              <tbody>
                <tr>
                  <th>Reference</th>
                  <td>{bookingDetails.reference}</td>
                </tr>
                <tr>
                  <th>Service</th>
                  <td>{bookingDetails.service}</td>
                </tr>
                <tr>
                  <th>Status</th>
                  <td>
                    <span className={`badge badge-${bookingDetails.status.toLowerCase()}`}>
                      {bookingDetails.status}
                    </span>
                  </td>
                </tr>
                <tr>
                  <th>Requested Date</th>
                  <td>{bookingDetails.date}</td>
                </tr>
                <tr>
                  <th>Location</th>
                  <td>{bookingDetails.location}</td>
                </tr>
              </tbody>
            </table>
            <div className="status-progress">
              <p>Progress: New → Confirmed → Paid → Completed</p>
              <p>Current stage: {bookingDetails.status} (awaiting staff review)</p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="status-error">
            <p>No booking found with that reference. Please check your details and try again.</p>
            <button
              className="btn btn-secondary btn-lg"
              onClick={() => { setStatus('idle'); setBookingRef(''); setEmailOrPhone(''); }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="help-links">
          <p>Need help? <a href="tel:+67574687545">+675 746 87545</a> or <a href="mailto:kumanitransportservices@gmail.com">email us</a></p>
        </div>
      </div>
    </div>
  );
}