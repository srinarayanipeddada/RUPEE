import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({
    username: '', email: '', password: '', phone_number: '',
    is_small_business: false, business_name: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      const serverError = err.response?.data;
      setError(serverError ? (typeof serverError === 'string' ? serverError : JSON.stringify(serverError)) : 'Registration failed. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Create your RUPEE account</h2>
        {error && <div className="error-banner" role="alert" aria-live="assertive">{error}</div>}
        <label htmlFor="username">Username</label>
        <input
          id="username"
          value={form.username}
          onChange={handleChange('username')}
          required
          autoComplete="username"
          placeholder="Choose a username"
          disabled={submitting}
        />
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          required
          autoComplete="email"
          placeholder="you@example.com"
          disabled={submitting}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={form.password}
          onChange={handleChange('password')}
          required
          minLength={6}
          autoComplete="new-password"
          placeholder="Create a password"
          disabled={submitting}
        />
        <label htmlFor="phone_number">Phone Number</label>
        <input
          id="phone_number"
          type="tel"
          value={form.phone_number}
          onChange={handleChange('phone_number')}
          placeholder="Optional"
          disabled={submitting}
        />
        <label className="checkbox-label">
          <input type="checkbox" checked={form.is_small_business} onChange={handleChange('is_small_business')} disabled={submitting} />
          I'm registering as a small business
        </label>
        {form.is_small_business && (
          <>
            <label htmlFor="business_name">Business Name</label>
            <input
              id="business_name"
              value={form.business_name}
              onChange={handleChange('business_name')}
              placeholder="Enter your business name"
              disabled={submitting}
            />
          </>
        )}
        <button type="submit" className="btn btn-primary" disabled={submitting || !form.username || !form.email || !form.password}>
          {submitting ? 'Registering...' : 'Register'}
        </button>
        <p className="auth-footer">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
