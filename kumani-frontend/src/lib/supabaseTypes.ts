/**
 * Supabase Client Setup
 *
 * This file provides the Supabase client instance and TypeScript interfaces
 * for the Kumani Transport Services booking system.
 *
 * Environment Variables Required:
 * - VITE_SUPABASE_URL: Your Supabase project URL
 * - VITE_SUPABASE_ANON_KEY: Your Supabase anon key
 */

import { createClient } from '@supabase/supabase-js';

/**
 * Create Supabase client instance
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Supabase Types for Kumani Transport Services
 */
export type BookingStatus = 'New' | 'Confirmed' | 'Paid' | 'Completed';

export interface Booking {
  id?: string;
  booking_reference: string;
  customer_name: string;
  phone_number: string;
  email_address: string;
  customer_type: 'Residential' | 'Commercial';
  service_required: string;
  service_type: 'Standard' | 'Call-out';
  status: BookingStatus;
  property_address: string;
  suburb?: string;
  location: string;
  preferred_date?: string;
  preferred_time?: string;
  tank_size?: string;
  last_service_date?: string;
  request_type: 'Normal' | 'Same-day' | 'Next-day' | 'Emergency' | 'After-hours';
  additional_instructions?: string;
  contact_method: 'Phone' | 'Email' | 'WhatsApp';
  price: number;
  gst_amount: number;
  total_price: number;
  payment_status: boolean;
  payment_reference?: string;
  created_at?: string;
  updated_at?: string;
  confirmed_date?: string;
  confirmed_time?: string;
  final_price?: number;
  price_adjustment_reason?: string;
  remittance_advice_received?: boolean;
  verified_payment_amount?: number;
  completed_date?: string;
  notes?: string;
  user_id?: string;
}

export interface BookingStatusHistory {
  id?: string;
  booking_id?: string;
  booking_reference?: string;
  previous_status?: BookingStatus;
  new_status?: BookingStatus;
  changed_by?: string;
  change_reason?: string;
  timestamp?: string;
  notes?: string;
}

export interface Enquiry {
  id?: string;
  full_name?: string;
  phone_number?: string;
  email_address?: string;
  subject?: string;
  service_of_interest?: string;
  message?: string;
  preferred_contact_method?: 'Email' | 'Phone' | 'WhatsApp';
  status?: 'New' | 'Contacted' | 'Converted' | 'Closed';
  created_at?: string;
  updated_at?: string;
}

export interface Administrator {
  id?: string;
  user_id?: string;
  role?: 'admin' | 'supervisor';
  name?: string;
  email?: string;
  phone?: string;
  is_active?: boolean;
  created_at?: string;
}

export interface EmailNotification {
  id?: string;
  booking_id?: string;
  enquiry_id?: string;
  notification_type: 'booking_submitted' | 'booking_confirmed' | 'booking_paid' | 'booking_completed';
  recipient?: string;
  recipient_name?: string;
  subject?: string;
  content?: string;
  sent_at?: string;
  provider_message_id?: string;
  status: 'pending' | 'sent' | 'failed';
  error_message?: string;
  retry_count?: number;
  max_retries?: number;
  created_at?: string;
}

export interface AuditEvent {
  id?: string;
  event_type: 'booking_created' | 'booking_updated' | 'booking_status_changed' | 'payment_verified' | 'enquiry_submitted';
  entity_type: 'booking' | 'enquiry' | 'administrator';
  entity_id?: string;
  user_id?: string;
  action: string;
  details?: any;
  ip_address?: string;
  user_agent?: string;
  created_at?: string;
}

export interface BusinessSettings {
  id?: string;
  standard_service_price: number;
  standard_service_gst: number;
  call_out_service_price: number;
  gst_rate: number;
  business_name: string;
  business_email: string;
  business_phone: string;
  business_address: string;
  updated_at?: string;
  updated_by?: string;
}