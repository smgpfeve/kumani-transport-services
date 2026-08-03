import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * AuthGuard component
 * Protects routes that require admin authentication
 * Redirects unauthenticated users to the login page
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { loading, isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin()) {
    // Redirect to login, preserving the current location
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}