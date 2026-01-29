import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const GuestRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (isAuthenticated) {
    // If user data is invalid or role is missing, clear auth and show login
    if (!user || !user.role) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return children;
    }

    if (user.role === 'admin') {
      return <Navigate to="/admin" replace />;
    } else if (user.role === 'user') {
      return <Navigate to="/dashboard" replace />;
    } else {
      // Invalid role - clear auth and show login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return children;
    }
  }

  return children;
};

export default GuestRoute;
