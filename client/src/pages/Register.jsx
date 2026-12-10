import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Create the account, then send the user to the login page
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);
    try {
      const { data } = await axios.post(`${API}/register`, form);
      setAlert({ type: 'success', text: data.message });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setAlert({ type: 'danger', text: err.response?.data?.message || 'Something went wrong' });
    }
    setLoading(false);
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow p-4 w-100" style={{ maxWidth: 420 }}>
        <h3 className="text-center mb-3">
          <i className="bi bi-person-plus-fill me-2"></i>Register
        </h3>
        {alert && <div className={`alert alert-${alert.type}`}>{alert.text}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group mb-3">
            <span className="input-group-text"><i className="bi bi-person"></i></span>
            <input name="name" className="form-control" placeholder="Name" onChange={handleChange} required />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text"><i className="bi bi-envelope"></i></span>
            <input name="email" type="email" className="form-control" placeholder="Email" onChange={handleChange} required />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text"><i className="bi bi-lock"></i></span>
            <input name="password" type="password" className="form-control" placeholder="Password (min 6 characters)" minLength={6} onChange={handleChange} required />
          </div>
          <button className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>
        <p className="text-center mt-3 mb-0">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
