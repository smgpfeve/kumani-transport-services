import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookingForm } from '../hooks/useBookingForm';

export default function Booking() {
  const {
    formData,
    errors,
    submitting,
    submitted,
    submitError,
    bookingReference,
    reset,
    isFormValid,
    getPriceSummary,
    handleChange,
    handleSubmit,
    setSubmitted,
  } = useBookingForm();

  const handleBookingSuccess = async () => {
    const ref = await handleSubmit();
    if (ref) {
      setSubmitted(true);
    }
  };

  const priceSummary = getPriceSummary();

  const whatsappSummary = `Kumani Septic Waste Removal%0A%0ABooking Reference: ${bookingReference}%0AService: ${priceSummary.serviceName}%0ATotal: K${priceSummary.total}%0AThank you for your booking request.%0AStatus: New (awaiting review)`;
  const whatsappLink = `https://wa.me/67574687545?text=${encodeURIComponent(whatsappSummary)}`;

  const printSummary = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head><title>Booking Confirmation - ${bookingReference}</title></head>
          <body>
            <h1>Kumani Septic Waste Removal</h1>
            <h2>Booking Confirmation</h2>
            <p><strong>Reference:</strong> ${bookingReference || 'Pending'}</p>
            <p><strong>Customer:</strong> ${formData.customerName || ''}</p>
            <p><strong>Service:</strong> ${priceSummary.serviceName}</p>
            <p><strong>Total:</strong> K${priceSummary.total}</p>
            <p><strong>Status:</strong> New (awaiting staff review)</p>
            <p>Please retain this reference for future enquiries.</p>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Book Your Service</h1>
          <p className="page-description">
            Fill in your details and submit a booking request. Our team will review and confirm your booking.
          </p>
        </div>

        {submitError && (
          <div className="error-message">
            {submitError || 'Failed to submit booking. Please try again.'}
          </div>
        )}

        {!submitted ? (
          <form onSubmit={(e) => { e.preventDefault(); handleBookingSuccess(); }}>
            <div className="form-section">
              <h2>Your Details</h2>

              <div className="form-group">
                <label htmlFor="customerName">Full Name *</label>
                <input
                  type="text"
                  id="customerName"
                  value={formData.customerName || ''}
                  onChange={(e) => handleChange('customerName', e.target.value)}
                  className={errors.customerName ? 'invalid-input' : ''}
                />
                {errors.customerName && <div className="field-error">{errors.customerName}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number *</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  value={formData.phoneNumber || ''}
                  onChange={(e) => handleChange('phoneNumber', e.target.value)}
                  className={errors.phoneNumber ? 'invalid-input' : ''}
                />
                {errors.phoneNumber && <div className="field-error">{errors.phoneNumber}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="emailAddress">Email Address *</label>
                <input
                  type="email"
                  id="emailAddress"
                  value={formData.emailAddress || ''}
                  onChange={(e) => handleChange('emailAddress', e.target.value)}
                  className={errors.emailAddress ? 'invalid-input' : ''}
                />
                {errors.emailAddress && <div className="field-error">{errors.emailAddress}</div>}
              </div>
            </div>

            <div className="form-section">
              <h2>Service Details</h2>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="customerType">Customer Type *</label>
                  <select
                    id="customerType"
                    value={formData.customerType || 'Residential'}
                    onChange={(e) => handleChange('customerType', e.target.value)}
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="serviceRequired">Service Required *</label>
                  <select
                    id="serviceRequired"
                    value={formData.serviceRequired || ''}
                    onChange={(e) => handleChange('serviceRequired', e.target.value)}
                    className={errors.serviceRequired ? 'invalid-input' : ''}
                  >
                    <option value="">Select a service</option>
                    <option value="pumping">Septic Tank Pumping</option>
                    <option value="cleaning">Septic Tank Cleaning</option>
                    <option value="waste-removal">Waste Collection and Removal</option>
                    <option value="residential">Residential Servicing</option>
                    <option value="commercial">Commercial Servicing</option>
                    <option value="emergency">Emergency Removal</option>
                    <option value="after-hours">After-hours Service</option>
                    <option value="scheduled">Scheduled Maintenance</option>
                    <option value="one-off">One-off Servicing</option>
                    <option value="recurring">Recurring Servicing</option>
                  </select>
                  {errors.serviceRequired && <div className="field-error">{errors.serviceRequired}</div>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="serviceType">Service Type *</label>
                  <select
                    id="serviceType"
                    value={formData.serviceType || 'Standard'}
                    onChange={(e) => handleChange('serviceType', e.target.value)}
                    className={errors.serviceType ? 'invalid-input' : ''}
                  >
                    <option value="Standard">Standard Service (K550)</option>
                    <option value="Call-out">Call-out Service (K880)</option>
                  </select>
                  {errors.serviceType && <div className="field-error">{errors.serviceType}</div>}
                </div>

                <div className="form-group">
                  <label htmlFor="requestType">Request Type *</label>
                  <select
                    id="requestType"
                    value={formData.requestType || 'Normal'}
                    onChange={(e) => handleChange('requestType', e.target.value)}
                  >
                    <option value="Normal">Normal</option>
                    <option value="Same-day">Same-day</option>
                    <option value="Next-day">Next-day</option>
                    <option value="Emergency">Emergency</option>
                    <option value="After-hours">After-hours</option>
                  </select>
                </div>
              </div>

              <div className="price-summary">
                <h3>Price Summary</h3>
                <p>Base Price: K{priceSummary.basePrice}</p>
                <p>GST: K{priceSummary.gst}</p>
                <p>Total (tax inclusive): K{priceSummary.total}</p>
                <p className="service-name">{priceSummary.serviceName}</p>
              </div>
            </div>

            <div className="form-section">
              <h2>Location Details</h2>

              <div className="form-group">
                <label htmlFor="propertyAddress">Property Address *</label>
                <input
                  type="text"
                  id="propertyAddress"
                  value={formData.propertyAddress || ''}
                  onChange={(e) => handleChange('propertyAddress', e.target.value)}
                  className={errors.propertyAddress ? 'invalid-input' : ''}
                />
                {errors.propertyAddress && <div className="field-error">{errors.propertyAddress}</div>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="location">Suburb / Location *</label>
                  <input
                    type="text"
                    id="location"
                    value={formData.location || ''}
                    onChange={(e) => handleChange('location', e.target.value)}
                    className={errors.location ? 'invalid-input' : ''}
                  />
                  {errors.location && <div className="field-error">{errors.location}</div>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Schedule</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="preferredDate">Preferred Date *</label>
                  <input
                    type="date"
                    id="preferredDate"
                    value={formData.preferredDate || ''}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    className={errors.preferredDate ? 'invalid-input' : ''}
                  />
                  {errors.preferredDate && <div className="field-error">{errors.preferredDate}</div>}
                </div>

                <div className="form-group">
                  <label htmlFor="preferredTime">Preferred Time *</label>
                  <input
                    type="time"
                    id="preferredTime"
                    value={formData.preferredTime || ''}
                    onChange={(e) => handleChange('preferredTime', e.target.value)}
                    className={errors.preferredTime ? 'invalid-input' : ''}
                  />
                  {errors.preferredTime && <div className="field-error">{errors.preferredTime}</div>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="tankSize">Tank Size (if known)</label>
                  <input
                    type="text"
                    id="tankSize"
                    value={formData.tankSize || ''}
                    onChange={(e) => handleChange('tankSize', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastServiceDate">Last Service Date</label>
                  <input
                    type="date"
                    id="lastServiceDate"
                    value={formData.lastServiceDate || ''}
                    onChange={(e) => handleChange('lastServiceDate', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Additional Information</h2>
              <div className="form-group">
                <label htmlFor="contactMethod">Preferred Contact Method *</label>
                <select
                  id="contactMethod"
                  value={formData.contactMethod || 'Phone'}
                  onChange={(e) => handleChange('contactMethod', e.target.value)}
                >
                  <option value="Phone">Phone</option>
                  <option value="Email">Email</option>
                  <option value="WhatsApp">WhatsApp</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="additionalInstructions">Additional Instructions</label>
                <textarea
                  id="additionalInstructions"
                  rows={4}
                  value={formData.additionalInstructions || ''}
                  onChange={(e) => handleChange('additionalInstructions', e.target.value)}
                  placeholder="Any special instructions or access notes..."
                />
              </div>
            </div>

            <div className="form-section consent-section">
              <div className="form-group checkbox-group">
                <input
                  type="checkbox"
                  id="privacyConsent"
                  checked={!!formData.privacyConsent}
                  onChange={(e) => handleChange('privacyConsent', e.target.checked)}
                  className={errors.privacyConsent ? 'invalid-input' : ''}
                />
                <label htmlFor="privacyConsent">
                  I accept the <Link to="/privacy">Privacy Policy</Link> *
                </label>
                {errors.privacyConsent && <div className="field-error">{errors.privacyConsent}</div>}
              </div>

              <div className="form-group checkbox-group">
                <input
                  type="checkbox"
                  id="termsConsent"
                  checked={!!formData.termsConsent}
                  onChange={(e) => handleChange('termsConsent', e.target.checked)}
                  className={errors.termsConsent ? 'invalid-input' : ''}
                />
                <label htmlFor="termsConsent">
                  I accept the <Link to="/terms">Terms and Conditions</Link> *
                </label>
                {errors.termsConsent && <div className="field-error">{errors.termsConsent}</div>}
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={submitting || !isFormValid}
              >
                {submitting ? 'Submitting...' : 'Submit Booking Request'}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={reset}
              >
                Reset
              </button>
            </div>
          </form>
        ) : (
          <div className="booking-success">
            <h2>Your booking request has been submitted!</h2>
            <div className="success-content">
              <div className="reference-display">
                <h3>Booking Reference</h3>
                <p className="reference-number">{bookingReference || 'Generated on submission'}</p>
              </div>
              <div className="status-display">
                <p><strong>Status:</strong> New</p>
                <p>Your booking request has been submitted and is awaiting review by our staff.</p>
              </div>
              <div className="next-steps">
                <h3>You should retain this booking reference</h3>
                <ul>
                  <li>Use it to check your booking status</li>
                  <li>For payment and service details</li>
                </ul>
              </div>
              <div className="success-actions">
                <Link to="/booking-status" className="btn btn-primary btn-lg">
                  Check Booking Status
                </Link>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
                  Share on WhatsApp
                </a>
                <button onClick={printSummary} className="btn btn-secondary btn-lg">
                  Print Summary
                </button>
              </div>
              <div className="back-link">
                <Link to="/">← Back to Home</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}