import { useState } from 'react';
import { z } from 'zod';
import { bookingService } from '../lib/bookingService';

// PNG phone validation: +675 followed by 7-8 digits, or 7-8 digits locally
const PNG_PHONE_REGEX = /^(?:\+675\s?|0?)?(?:7[0-9]{6,7}|8[0-9]{6,7})$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Form validation schema
const bookingSchema = z.object({
  customerName: z.string().min(2, 'Full name is required'),
  phoneNumber: z.string()
    .refine(val => PNG_PHONE_REGEX.test(val.replace(/\s+/g, '')), {
      message: 'Enter a valid PNG phone number (e.g., +675 746 87545 or 746 87545)',
    }),
  emailAddress: z.string().email('Enter a valid email address'),
  customerType: z.enum(['Residential', 'Commercial'], { error: 'Select customer type' }),
  serviceRequired: z.string().min(1, 'Select a service'),
  serviceType: z.enum(['Standard', 'Call-out'], { error: 'Select service type' }),
  propertyAddress: z.string().min(5, 'Property address is required'),
  location: z.string().min(2, 'Suburb or location is required'),
  preferredDate: z.string().refine(val => {
    const date = new Date(val);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  }, 'Service date must not be in the past'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  tankSize: z.string().optional(),
  lastServiceDate: z.string().optional(),
  requestType: z.enum(['Normal', 'Same-day', 'Next-day', 'Emergency', 'After-hours'], { error: 'Select request type' }),
  additionalInstructions: z.string().optional(),
  contactMethod: z.enum(['Phone', 'Email', 'WhatsApp'], { error: 'Select contact method' }),
  privacyConsent: z.literal(true, { error: 'You must accept the Privacy Policy' }),
  termsConsent: z.literal(true, { error: 'You must accept the Terms and Conditions' }),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

// Default values based on goal.md requirements
const DEFAULT_BOOKING_VALUES: Partial<BookingFormData> = {
  serviceType: 'Standard',
  customerType: 'Residential',
  requestType: 'Normal',
  contactMethod: 'Phone',
};

export function useBookingForm() {
  const [formData, setFormData] = useState<Partial<BookingFormData>>(DEFAULT_BOOKING_VALUES);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookingReference, setBookingReference] = useState<string | null>(null);

  const validateField = (name: keyof BookingFormData, value: any) => {
    const fieldSchema = bookingSchema.shape[name];
    try {
      fieldSchema.parse(value);
      setErrors(prev => ({ ...prev, [name]: undefined }));
    } catch (e) {
      if (e instanceof z.ZodError) {
        const message = e.errors[0]?.message || 'Invalid value';
        setErrors(prev => ({ ...prev, [name]: message }));
      }
    }
  };

  const handleChange = (name: keyof BookingFormData, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const validate = (): boolean => {
    try {
      bookingSchema.parse(formData);
      setErrors({});
      return true;
    } catch (e) {
      if (e instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        e.errors.forEach(err => {
          const path = err.path[0] as string;
          newErrors[path] = err.message;
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const getValidationSummary = () => {
    const fieldErrors = Object.entries(errors).filter(([, msg]) => msg !== undefined);
    return {
      isValid: fieldErrors.length === 0,
      errorCount: fieldErrors.length,
      firstError: fieldErrors[0]?.[1] || null,
    };
  };

  const handleSubmit = async (onSuccess?: (reference: string) => void) => {
    setSubmitError(null);
    if (!validate()) {
      return null;
    }
    setSubmitting(true);
    try {
      // Map form data to booking service input
      const bookingData = {
        customer_name: formData.customerName || '',
        phone_number: formData.phoneNumber || '',
        email_address: formData.emailAddress || '',
        customer_type: formData.customerType || 'Residential',
        service_required: formData.serviceRequired || '',
        service_type: formData.serviceType || 'Standard',
        property_address: formData.propertyAddress || '',
        location: formData.location || '',
        preferred_date: formData.preferredDate || '',
        preferred_time: formData.preferredTime || '',
        tank_size: formData.tankSize || undefined,
        last_service_date: formData.lastServiceDate || undefined,
        request_type: formData.requestType || 'Normal',
        additional_instructions: formData.additionalInstructions || undefined,
        contact_method: formData.contactMethod || 'Phone',
        price: 0,
        gst_amount: 0,
        total_price: 0,
        payment_status: false,
      };

      const booking = await bookingService.createBooking(bookingData);
      setBookingReference(booking.booking_reference);
      setSubmitted(true);
      onSuccess?.(booking.booking_reference);
      return booking.booking_reference;
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit booking');
      return null;
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setFormData(DEFAULT_BOOKING_VALUES);
    setErrors({});
    setSubmitting(false);
    setSubmitted(false);
    setSubmitError(null);
    setBookingReference(null);
  };

  const getPriceSummary = () => {
    const serviceType = formData.serviceType || 'Standard';
    const pricing = bookingService.getPricing(serviceType);
    return {
      basePrice: pricing.price,
      gst: pricing.gst,
      total: pricing.total,
      serviceName: serviceType === 'Standard' ? 'Standard Service' : 'Call-Out Service',
    };
  };

  const validationSummary = getValidationSummary();

  return {
    formData,
    errors,
    submitting,
    submitted,
    submitError,
    bookingReference,
    validationSummary,
    handleChange,
    handleSubmit,
    validate,
    reset,
    getPriceSummary,
    isFormValid: validationSummary.isValid,
  };
}