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

// Validate required environment variables
if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  throw new Error('Missing Supabase environment variables');
  }

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create Supabase client instance
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase };