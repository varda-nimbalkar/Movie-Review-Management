import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from "../../hooks/useAuth";
import { Loader2 } from 'lucide-react';

/**
 * ProtectedRoute component - Wraps routes that require authentication
 * Redirects to login if user is not authenticated
 */
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Check if user is authenticated
  if (!isAuthenticated()) {
    // Redirect to login page, but save the attempted location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if route requires admin privileges
  if (requireAdmin && !isAdmin()) {
    // Redirect to home if user is not admin
    return <Navigate to="/" replace />;
  }

  // User is authenticated (and admin if required), render the protected content
  return children;
};

export default ProtectedRoute;
