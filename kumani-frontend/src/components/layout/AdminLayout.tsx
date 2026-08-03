import { Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import './AdminLayout.css';

export default function AdminLayout() {
  const { user, adminProfile, signOut, isAdmin } = useAuth();

  if (!isAdmin()) {
    return <Outlet />;
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>Kumani Admin</h2>
        </div>

        <nav className="admin-nav">
          <Link to="/admin" className="nav-item">Dashboard</Link>
          <Link to="/admin/bookings" className="nav-item">Bookings</Link>
          <Link to="/admin/enquiries" className="nav-item">Enquiries</Link>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <span>{user?.email}</span>
            <span className="admin-role">{adminProfile?.role}</span>
          </div>
          <button onClick={signOut} className="btn btn-secondary btn-sm">
            Sign Out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}