import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { adminProfile } = useAuth();
  const [stats, setStats] = useState({
    totalBookings: 0,
    newBookings: 0,
    confirmedBookings: 0,
    paidBookings: 0,
    completedBookings: 0,
    totalEnquiries: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const { data: bookings } = await supabase.from('bookings').select('*');
      const { data: enquiries } = await supabase.from('enquiries').select('*');

      if (bookings) {
        setStats({
          totalBookings: bookings.length,
          newBookings: bookings.filter((b) => b.status === 'New').length,
          confirmedBookings: bookings.filter((b) => b.status === 'Confirmed').length,
          paidBookings: bookings.filter((b) => b.status === 'Paid').length,
          completedBookings: bookings.filter((b) => b.status === 'Completed').length,
          totalEnquiries: enquiries?.length || 0,
        });
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome back, {adminProfile?.name || 'Administrator'}</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p className="stat-number">{stats.totalBookings}</p>
          <Link to="/admin/bookings" className="stat-link">View All</Link>
        </div>

        <div className="stat-card">
          <h3>New Bookings</h3>
          <p className="stat-number">{stats.newBookings}</p>
          <Link to="/admin/bookings?status=New" className="stat-link">Review</Link>
        </div>

        <div className="stat-card">
          <h3>Confirmed</h3>
          <p className="stat-number">{stats.confirmedBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Paid</h3>
          <p className="stat-number">{stats.paidBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">{stats.completedBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Enquiries</h3>
          <p className="stat-number">{stats.totalEnquiries}</p>
          <Link to="/admin/enquiries" className="stat-link">View All</Link>
        </div>
      </div>
    </div>
  );
}