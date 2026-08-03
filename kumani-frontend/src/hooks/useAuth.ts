import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Administrator } from '../lib/supabaseTypes';

/**
 * Authentication hook for Kumani Transport Services
 * Manages user authentication state using Supabase Auth
 */
export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [adminProfile, setAdminProfile] = useState<Administrator | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const getSession = async () => {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        setUser(session.user);
        await fetchAdminProfile(session.user.id);
      }

      setLoading(false);
    };

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);

        if (session?.user) {
          await fetchAdminProfile(session.user.id);
        } else {
          setAdminProfile(null);
        }

        setLoading(false);
      }
    );

    getSession();

    return () => subscription.unsubscribe();
  }, []);

  // Fetch admin profile from database
  const fetchAdminProfile = async (userId: string) => {
    try {
      const { data, error: fetchError } = await supabase
        .from('administrators')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .single();

      if (fetchError) {
        // User is not an admin
        setAdminProfile(null);
      } else {
        setAdminProfile(data);
      }
    } catch (err) {
      setAdminProfile(null);
    }
  };

  // Sign in with email and password
  const signIn = async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      if (data.user) {
        await fetchAdminProfile(data.user.id);
        // Check if user is admin
        const profile = await getAdminProfile(data.user.id);
        if (!profile) {
          // User is not an admin, sign them out
          await supabase.auth.signOut();
          throw new Error('Access denied. Administrator privileges required.');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
      setAdminProfile(null);
    } catch (err: any) {
      setError(err.message || 'Failed to sign out');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Check if user is admin
  const isAdmin = () => {
    return !!adminProfile && adminProfile.is_active;
  };

  // Get admin role
  const getRole = () => {
    return adminProfile?.role || null;
  };

  return {
    user,
    adminProfile,
    loading,
    error,
    signIn,
    signOut,
    isAdmin,
    getRole,
    isAuthenticated: !!user && !!adminProfile,
  };
}

// Helper to get admin profile directly (for server-side checks)
async function getAdminProfile(userId: string): Promise<Administrator | null> {
  const { data, error } = await supabase
    .from('administrators')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .single();

  if (error) return null;
  return data;
}