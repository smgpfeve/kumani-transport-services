-- migration: 20240803_initial_schema.sql
-- Migration for Kumani Transport Services booking system per goal.md
-- Enable pgcrypto for UUID generation and secret handling
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable row level security
ALTER DATABASE postgres ENABLE ROW LEVEL SECURITY;

-- Business Settings Table
CREATE TABLE business_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  standard_service_price NUMERIC(10,2) NOT NULL DEFAULT 500,
  standard_service_gst NUMERIC(5,2) NOT NULL DEFAULT 10,
  call_out_service_price NUMERIC(10,2) NOT NULL DEFAULT 880,
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 10,
  business_name TEXT NOT NULL,
  business_email TEXT,
  business_phone TEXT,
  business_address TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by TEXT,
  CONSTRAINT pk_business_settings PRIMARY KEY (id)
);

-- Table: bookings
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_reference TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email_address TEXT NOT NULL,
  customer_type TEXT NOT NULL,
  service_required TEXT NOT NULL,
  service_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New',
  property_address TEXT NOT NULL,
  suburb TEXT,
  location TEXT NOT NULL,
  preferred_date DATE,
  preferred_time TEXT,
  tank_size TEXT,
  last_service_date DATE,
  request_type TEXT NOT NULL,
  additional_instructions TEXT,
  contact_method TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  gst_amount NUMERIC(10,2) NOT NULL,
  total_price NUMERIC(10,2) GENERATED ALWAYS AS (price + gst_amount) STORED,
  payment_status BOOLEAN DEFAULT FALSE,
  payment_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  confirmed_date DATE,
  confirmed_time TIME,
  final_price NUMERIC(10,2),
  price_adjustment_reason TEXT,
  remittance_advice_received BOOLEAN DEFAULT FALSE,
  verified_payment_amount NUMERIC(10,2),
  completed_date DATE,
  notes TEXT,
  user_id TEXT,
  CONSTRAINT chk_booking_status CHECK (status IN ('New', 'Confirmed', 'Paid', 'Completed'))
);

-- Table: booking_status_history (for audit)
CREATE TABLE booking_status_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  booking_reference TEXT NOT NULL,
  previous_status TEXT NOT NULL,
  new_status TEXT NOT NULL,
  changed_by UUID,
  change_reason TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT,
  CONSTRAINT chk_status_history CHECK (previous_status IN ('New', 'Confirmed', 'Paid', 'Completed') AND new_status IN ('New', 'Confirmed', 'Paid', 'Completed'))
);

-- Table: enquiries
CREATE TABLE enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email_address TEXT NOT NULL,
  subject TEXT NOT NULL,
  service_of_interest TEXT NOT NULL,
  message TEXT NOT NULL,
  preferred_contact_method TEXT DEFAULT 'Email',
  status TEXT DEFAULT 'New',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: administrators
CREATE TABLE administrators (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'supervisor')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: email_notifications
CREATE TABLE email_notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  enquiry_id UUID REFERENCES enquiries(id) ON DELETE SET NULL,
  notification_type TEXT NOT NULL CHECK (notification_type IN ('booking_submitted', 'booking_confirmed', 'booking_paid', 'booking_completed')),
  recipient TEXT NOT NULL,
  recipient_name TEXT NOT NULL,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  sent_at TIMESTAMPTZ,
  provider_message_id TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  error_message TEXT,
  retry_count INTEGER DEFAULT 0,
  max_retries INTEGER DEFAULT 3,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable row level security policies
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE administrators ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_status_history ENABLE ROW LEVEL SECURITY;

-- Sample RLS policies (will need refinement based on requirements)
-- Users can only view their own bookings (by user_id)
CREATE POLICY "users_view_own_bookings"
  ON bookings FOR SELECT USING (auth.uid() = user_id);

-- Users can create bookings (no restriction on view)
CREATE POLICY "users_create_bookings"
  ON bookings FOR INSERT WITH NO CHECK;

-- Users can update their own bookings
CREATE POLICY "users_update_own_bookings"
  ON bookings FOR UPDATE USING (auth.uid() = user_id);

-- Existing policies for other tables...

-- Sample audit trigger function (PostgreSQL syntax)
CREATE OR REPLACE FUNCTION log_audit_event()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO audit_events(event_type, entity_type, entity_id, user_id, action, details, ip_address, user_agent)
  VALUES (TG_EVENT, TG_TAG, TG_OBJECT::UUID, CURRENT_USER, TG_OP, json_build_object('new', NEW), inet_client_addr(), current_user_agent())
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for auditing
CREATE TRIGGER audit_booking_change
AFTER INSERT OR UPDATE OR DELETE ON bookings
FOR EACH ROW EXECUTE FUNCTION log_audit_event();

-- Add similar triggers for enquiries and other tables as needed

-- Grant usage on sequences
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO authenticated, postgres;

-- Grant all privileges on tables to authenticated role
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO authenticated;