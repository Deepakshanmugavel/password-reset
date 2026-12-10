import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Fetch the logged-in user with the Bearer token
  useEffect(() => {
    axios
      .get(`${API}/me`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      .then((res) => setUser(res.data.user))
      .catch(() => logout());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow p-4 w-100 text-center" style={{ maxWidth: 420 }}>
        <h3 className="mb-3">
          <i className="bi bi-person-circle me-2"></i>Dashboard
        </h3>
        {user ? (
          <>
            <p className="mb-1">Welcome, <strong>{user.name}</strong></p>
            <p className="text-muted">{user.email}</p>
          </>
        ) : (
          <p>Loading...</p>
        )}
        <button className="btn btn-outline-danger" onClick={logout}>
          <i className="bi bi-box-arrow-right me-1"></i>Logout
        </button>
      </div>
    </div>
  );
}
