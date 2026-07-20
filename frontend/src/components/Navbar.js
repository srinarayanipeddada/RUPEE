import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const activeClass = ({ isActive }) => (isActive ? 'active-link' : '');

  return (
    <nav className="navbar">
      <Link to="/" className="brand">RUPEE</Link>
      {user ? (
        <div className="nav-links">
          <NavLink to="/dashboard" className={activeClass}>Dashboard</NavLink>
          <NavLink to="/assistant" className={activeClass}>Assistant</NavLink>
          <NavLink to="/credit-analysis" className={activeClass}>Credit Analysis</NavLink>
          <NavLink to="/wallet" className={activeClass}>Smart Wallet</NavLink>
          <NavLink to="/analytics" className={activeClass}>Analytics</NavLink>
          <button type="button" onClick={handleLogout} className="btn btn-link" aria-label="Logout">Logout</button>
        </div>
      ) : (
        <div className="nav-links">
          <NavLink to="/login" className={activeClass}>Login</NavLink>
          <NavLink to="/register" className={activeClass}>Register</NavLink>
        </div>
      )}
    </nav>
  );
}
