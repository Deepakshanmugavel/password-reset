import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  // Send the email to the server to request a reset link
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);
    try {
      const { data } = await axios.post(`${API}/forgot-password`, { email });
      setAlert({ type: 'success', text: data.message });
    } catch (err) {
      setAlert({ type: 'danger', text: err.response?.data?.message || 'Something went wrong' });
    }
    setLoading(false);
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow p-4 w-100" style={{ maxWidth: 420 }}>
        <h3 className="text-center mb-3">
          <i className="bi bi-key-fill me-2"></i>Forgot Password
        </h3>
        {alert && <div className={`alert alert-${alert.type}`}>{alert.text}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group mb-3">
            <span className="input-group-text"><i className="bi bi-envelope"></i></span>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
        <p className="text-center mt-3 mb-0">
          <Link to="/login">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}
