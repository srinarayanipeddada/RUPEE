import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form.username, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid username or password. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login to RUPEE</h2>
        {error && <div className="error-banner" role="alert" aria-live="assertive">{error}</div>}
        <label htmlFor="username">Username</label>
        <input
          id="username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
          autoComplete="username"
          placeholder="Enter your username"
          disabled={submitting}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          autoComplete="current-password"
          placeholder="Enter your password"
          disabled={submitting}
        />
        <button type="submit" className="btn btn-primary" disabled={submitting || !form.username || !form.password}>
          {submitting ? 'Signing In...' : 'Login'}
        </button>
        <p className="auth-footer">No account? <Link to="/register">Register here</Link></p>
      </form>
    </div>
  );
}
