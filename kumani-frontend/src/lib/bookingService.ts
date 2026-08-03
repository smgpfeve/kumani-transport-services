import { supabase } from './supabaseClient';
import { Booking, BookingStatus, BookingStatusHistory, EmailNotification, AuditEvent } from './supabaseTypes';

/**
 * Booking Service
 * Manages the complete booking lifecycle: New → Confirmed → Paid → Completed
 */

export const bookingService = {
  /**
   * Create a new booking (starts as New status)
   */
  async createBooking(bookingData: Omit<Booking, 'id' | 'booking_reference' | 'status' | 'total_price' | 'created_at' | 'updated_at'>) {
    // Generate unique booking reference
    const bookingReference = this.generateBookingReference();

    // Calculate pricing based on service type
    const pricing = await this.getPricing(bookingData.service_type);

    const newBooking = {
      ...bookingData,
      booking_reference: bookingReference,
      status: 'New' as BookingStatus,
      price: pricing.price,
      gst_amount: pricing.gst,
      total_price: pricing.total,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('bookings')
      .insert(newBooking)
      .select()
      .single();

    if (error) throw error;

    // Log audit event
    await this.logAuditEvent('booking_created', 'booking', data.id, 'Booking created', {
      booking_reference: data.booking_reference,
      status: data.status,
    });

    // Send booking submitted notification
    await this.sendNotification('booking_submitted', data);

    return data;
  },

  /**
   * Get booking by reference
   */
  async getBookingByReference(reference: string) {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('booking_reference', reference.toUpperCase())
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Update booking status with validation
   */
  async updateBookingStatus(
    bookingId: string,
    newStatus: BookingStatus,
    changedBy: string,
    reason?: string
  ) {
    // Get current booking
    const { data: currentBooking, error: fetchError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', bookingId)
      .single();

    if (fetchError) throw fetchError;

    // Validate status transition
    const validTransitions = {
      'New': ['Confirmed'],
      'Confirmed': ['Paid'],
      'Paid': ['Completed'],
      'Completed': [], // No valid transitions from Completed
    };

    const currentStatus = currentBooking.status;
    const allowedTransitions = validTransitions[currentStatus] || [];

    if (!allowedTransitions.includes(newStatus)) {
      throw new Error(`Invalid status transition from ${currentStatus} to ${newStatus}`);
    }

    // Update booking
    const { data: updatedBooking, error } = await supabase
      .from('bookings')
      .update({
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) throw error;

    // Record status change in history
    await supabase.from('booking_status_history').insert({
      booking_id: bookingId,
      booking_reference: currentBooking.booking_reference,
      previous_status: currentStatus,
      new_status: newStatus,
      changed_by: changedBy,
      change_reason: reason,
      timestamp: new Date().toISOString(),
    });

    // Log audit event
    await this.logAuditEvent('booking_status_changed', 'booking', bookingId, `Status changed from ${currentStatus} to ${newStatus}`, {
      previous_status: currentStatus,
      new_status: newStatus,
      changed_by: changedBy,
      reason,
    });

    // Send notification based on new status
    const notificationTypes = {
      'Confirmed': 'booking_confirmed',
      'Paid': 'booking_paid',
      'Completed': 'booking_completed',
    };

    if (notificationTypes[newStatus]) {
      await this.sendNotification(notificationTypes[newStatus], updatedBooking);
    }

    return updatedBooking;
  },

  /**
   * Verify payment and update status to Paid
   */
  async verifyPayment(bookingId: string, paymentAmount: number, verifiedBy: string) {
    const { data: booking, error: fetchError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', bookingId)
      .single();

    if (fetchError) throw fetchError;

    if (booking.status !== 'Confirmed') {
      throw new Error('Can only verify payment for Confirmed bookings');
    }

    // Update booking as paid
    const { data: updatedBooking, error } = await supabase
      .from('bookings')
      .update({
        status: 'Paid',
        verified_payment_amount: paymentAmount,
        payment_status: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) throw error;

    // Log audit event
    await this.logAuditEvent('payment_verified', 'booking', bookingId, `Payment verified: K${paymentAmount}`, {
      payment_amount: paymentAmount,
      verified_by: verifiedBy,
    });

    // Send payment notification
    await this.sendNotification('booking_paid', updatedBooking);

    return updatedBooking;
  },

  /**
   * Mark booking as completed
   */
  async completeBooking(bookingId: string, completedBy: string) {
    const { data: booking, error: fetchError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', bookingId)
      .single();

    if (fetchError) throw fetchError;

    if (booking.status !== 'Paid') {
      throw new Error('Can only complete a Paid booking');
    }

    const { data: updatedBooking, error } = await supabase
      .from('bookings')
      .update({
        status: 'Completed',
        completed_date: new Date().toISOString().split('T')[0],
        updated_at: new Date().toISOString(),
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) throw error;

    // Log audit event
    await this.logAuditEvent('booking_completed', 'booking', bookingId, 'Booking completed', {
      completed_by: completedBy,
    });

    // Send completion notification
    await this.sendNotification('booking_completed', updatedBooking);

    return updatedBooking;
  },

  /**
   * Generate unique booking reference
   */
  generateBookingReference(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `KUMA-${timestamp}-${random}`;
  },

  /**
   * Get pricing configuration
   */
  async getPricing(serviceType: 'Standard' | 'Call-out') {
    // In production, fetch from business_settings table
    // For now, use hardcoded values per goal.md
    if (serviceType === 'Call-out') {
      return { price: 880, gst: 0, total: 880 };
    }
    return { price: 500, gst: 50, total: 550 };
  },

  /**
   * Log audit event
   */
  async logAuditEvent(
    eventType: AuditEvent['event_type'],
    entityType: AuditEvent['entity_type'],
    entityId: string,
    action: string,
    details?: any
  ) {
    await supabase.from('audit_events').insert({
      event_type: eventType,
      entity_type: entityType,
      entity_id: entityId,
      action,
      details,
      created_at: new Date().toISOString(),
    });
  },

  /**
   * Send email notification
   */
  async sendNotification(
    notificationType: EmailNotification['notification_type'],
    booking: Booking
  ) {
    // In production, this would integrate with Resend or similar email service
    // For now, log to email_notifications table
    await supabase.from('email_notifications').insert({
      booking_id: booking.id,
      notification_type: notificationType,
      recipient: booking.email_address,
      recipient_name: booking.customer_name,
      subject: `Booking ${booking.booking_reference} - ${notificationType}`,
      content: `Your booking ${booking.booking_reference} status has been updated to ${booking.status}.`,
      status: 'pending',
      created_at: new Date().toISOString(),
    });
  },

  /**
   * Get all bookings (for admin dashboard)
   */
  async getAllBookings(filters?: {
    status?: BookingStatus;
    customerType?: 'Residential' | 'Commercial';
    dateFrom?: string;
    dateTo?: string;
  }) {
    let query = supabase.from('bookings').select('*').order('created_at', { ascending: false });

    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.customerType) {
      query = query.eq('customer_type', filters.customerType);
    }
    if (filters?.dateFrom) {
      query = query.gte('created_at', filters.dateFrom);
    }
    if (filters?.dateTo) {
      query = query.lte('created_at', filters.dateTo);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  /**
   * Get booking status history
   */
  async getBookingHistory(bookingId: string) {
    const { data, error } = await supabase
      .from('booking_status_history')
      .select('*')
      .eq('booking_id', bookingId)
      .order('timestamp', { ascending: true });

    if (error) throw error;
    return data;
  },

  /**
   * Get audit history for a booking
   */
  async getAuditHistory(bookingId: string) {
    const { data, error } = await supabase
      .from('audit_events')
      .select('*')
      .eq('entity_id', bookingId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },
};