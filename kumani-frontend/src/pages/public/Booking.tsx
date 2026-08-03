import { Form } from 'react-hook-form';
import { Field, FormsProvider } from 'react-hook-form';
import { Link } from 'react-router-dom';
import BookingFormStyles from './Booking.css';

export default function Booking() {
  return (
    <div className="booking-page">
      <BookingFormStyles />
      <div className="container">
        <header className="page-header">
          <h1>Book Your Service</h1>
          <p className="page-description">
            Fill out the form below to request a septic waste removal service.
          </p>
        </header>

        <FormsProvider>
          <Form>
            <Field
              name="customerName"
              type="text"
              placeholder="Your Full Name"
              required
            />
            <Field
              name="phone"
              type="tel"
              placeholder="Your Phone Number (+675)"
              regex="/^[0-9-]+$"
              required
            />
            <Field
              name="email"
              type="email"
              placeholder="Your Email"
              required
            />
            <Field
              name="serviceType"
              type="select"
              placeholder="Service Type"
              options={[
                { label: "Septic Tank Pumping", value: "pumping" },
                { label: "Septic Tank Cleaning", value: "cleaning" },
                { label: "Emergency Service", value: "emergency" }
              ]}
              required
            />
            <Field
              name="propertyAddress"
              type="text"
              placeholder="Property Address"
              required
            />
            <Field
              name="serviceDate"
              type="date"
              placeholder="Service Date"
              required
            />
            <Field
              name="serviceTime"
              type="time"
              placeholder="Preferred Time"
            />
            <Field
              name="tankSize"
              type="number"
              placeholder="Tank Size (litres)"
            />
            <Field
              name="specialInstructions"
              type="textarea"
              placeholder="Any special instructions?"
            />
            <Field
              name="privacyConsent"
              type="checkbox"
              placeholder="I accept privacy policy"
              required
            />
            <Field
              name="termsConsent"
              type="checkbox"
              placeholder="I accept terms"
              required
            />
            <button type="submit" className="btn btn-primary btn-lg">Submit Request</button>
          </Form>
        </FormsProvider>
      </div>
    </div>
  );
}