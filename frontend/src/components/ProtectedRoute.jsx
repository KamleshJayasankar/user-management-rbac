import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Spinner from './Spinner';
import { useAuth } from '../hooks/useAuth';

// Prevent access to protected pages when the user is not authenticated.
const ProtectedRoute = () => {
  const { token, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Spinner label="Restoring your session..." />;
  }

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
