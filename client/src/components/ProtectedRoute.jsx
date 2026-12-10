import { Navigate } from 'react-router-dom';

// Only lets logged-in users (with a token) open the page
export default function ProtectedRoute({ children }) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
}
