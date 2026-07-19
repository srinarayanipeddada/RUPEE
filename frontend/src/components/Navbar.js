import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">RUPEE</Link>
      {user ? (
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/assistant">Assistant</Link>
          <Link to="/credit-analysis">Credit Analysis</Link>
          <Link to="/wallet">Smart Wallet</Link>
          <Link to="/analytics">Analytics</Link>
          <button type="button" onClick={handleLogout} className="btn-link" aria-label="Logout">Logout</button>
        </div>
      ) : (
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </nav>
  );
}
