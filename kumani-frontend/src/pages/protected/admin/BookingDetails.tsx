import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import { Booking, BookingStatus } from '../../lib/supabaseTypes';
import './BookingDetails.css';

export default function BookingDetails() {
  const { id } = useParams<{ id: string }>();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [newStatus, setNewStatus] = useState<string>('');

  useEffect(() => {
    if (id) {
      fetchBooking();
    }
  }, [id]);

  const fetchBooking = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching booking:', error);
    } else {
      setBooking(data);
      setNewStatus(data?.status || '');
    }

    setLoading(false);
  };

  const updateBookingStatus = async () => {
    if (!newStatus || !booking?.id) return;

    const { error } = await supabase
      .from('bookings')
      .update({
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq('id', booking.id);

    if (error) {
      console.error('Error updating booking:', error);
    } else {
      fetchBooking();
    }
  };

  if (loading) {
    return <div className="loading">Loading booking details...</div>;
  }

  if (!booking) {
    return (
      <div className="booking-details-page">
        <h1>Booking Not Found</h1>
        <p>The requested booking could not be found.</p>
        <Link to="/admin/bookings" className="btn btn-primary">
          Back to Bookings List
        </Link>
      </div>
    );
  }

  return (
    <div className="booking-details-page">
      <h1>Booking Details</h1>

      <div className="booking-details-card">
        <div className="card-header">
          <h2>{booking.booking_reference}</h2>
          <span className={`status-badge status-${booking.status.toLowerCase()}`}>
            {booking.status}
          </span>
        </div>

        <div className="card-content">
          <div className="detail-section">
            <h3>Customer Information</h3>
            <p>
              <strong>Name:</strong> {booking.customer_name}
            </p>
            <p>
              <strong>Email:</strong> {booking.email_address}
            </p>
            <p>
              <strong>Phone:</strong> {booking.phone_number}
            </p>
            <p>
              <strong>Customer Type:</strong> {booking.customer_type}
            </p>
          </div>

          <div className="detail-section">
            <h3>Service Details</h3>
            <p>
              <strong>Service Required:</strong> {booking.service_required}
            </p>
            <p>
              <strong>Service Type:</strong> {booking.service_type}
            </p>
            <p>
              <strong>Request Type:</strong> {booking.request_type}
            </p>
            <p>
              <strong>Preferred Date:</strong> {booking.preferred_date}
            </p>
            <p>
              <strong>Preferred Time:</strong> {booking.preferred_time}
            </p>
            <p>
              <strong>Location:</strong> {booking.location}
            </p>
          </div>

          <div className="detail-section">
            <h3>Financial Information</h3>
            <p>
              <strong>Price:</strong> K{booking.price}
            </p>
            <p>
              <strong>GST:</strong> K{booking.gst_amount}
            </p>
            <p>
              <strong>Total:</strong> K{booking.total_price}
            </p>
            <p>
              <strong>Payment Status:</strong> {booking.payment_status ? 'Paid' : 'Unpaid'}
            </p>
          </div>

          <div className="detail-section">
            <h3>Timeline</h3>
            <p>
              <strong>Created:</strong> {booking.created_at}
            </p>
            {booking.confirmed_date && (
              <p>
                <strong>Confirmed:</strong> {booking.confirmed_date} at {booking.confirmed_time}
              </p>
            )}
            {booking.completed_date && (
              <p>
                <strong>Completed:</strong> {booking.completed_date}
              </p>
            )}
          </div>
        </div>

        <div className="card-footer">
          <h3>Update Status</h3>
          <div className="status-update-form">
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="New">New</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Paid">Paid</option>
              <option value="Completed">Completed</option>
            </select>
            <button
              onClick={updateBookingStatus}
              className="btn btn-primary"
              disabled={!newStatus || newStatus === booking.status}
            >
              Update Status
            </button>
          </div>
        </div>
      </div>

      <div className="back-link">
        <Link to="/admin/bookings" className="btn btn-secondary">
          ← Back to Bookings List
        </Link>
      </div>
    </div>
  );
}