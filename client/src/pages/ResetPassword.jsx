import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function ResetPassword() {
  const { token } = useParams();
  const [valid, setValid] = useState(null); // null = still checking
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [alert, setAlert] = useState(null);
  const [done, setDone] = useState(false);

  // Verify the random string as soon as the page loads
  useEffect(() => {
    axios
      .get(`${API}/reset-password/${token}`)
      .then(() => setValid(true))
      .catch((err) => {
        const text = err.response?.data?.message || 'Invalid link';
        setValid(false);
        setAlert({ type: 'danger', text });
        if (text.includes('expired')) window.alert(text); // expiry alert for the user
      });
  }, [token]);

  // Submit the new password
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      return setAlert({ type: 'warning', text: 'Passwords do not match' });
    }
    try {
      const { data } = await axios.post(`${API}/reset-password/${token}`, { password });
      setAlert({ type: 'success', text: data.message });
      setDone(true);
    } catch (err) {
      const text = err.response?.data?.message || 'Something went wrong';
      setAlert({ type: 'danger', text });
      if (text.includes('expired')) window.alert(text);
    }
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow p-4 w-100" style={{ maxWidth: 420 }}>
        <h3 className="text-center mb-3">
          <i className="bi bi-shield-lock-fill me-2"></i>Reset Password
        </h3>
        {alert && <div className={`alert alert-${alert.type}`}>{alert.text}</div>}
        {valid === null && <p className="text-center">Checking link...</p>}
        {valid && !done && (
          <form onSubmit={handleSubmit}>
            <input
              type="password"
              className="form-control mb-3"
              placeholder="New password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              className="form-control mb-3"
              placeholder="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
            <button className="btn btn-success w-100">Change Password</button>
          </form>
        )}
        {done && (
          <Link to="/login" className="btn btn-primary w-100">Go to Login</Link>
        )}
        {valid === false && (
          <Link to="/forgot-password" className="btn btn-outline-primary w-100">
            Request a new link
          </Link>
        )}
      </div>
    </div>
  );
}
