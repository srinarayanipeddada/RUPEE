import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <strong>RUPEE Premium</strong>
          <p>Powerful financial insights with secure, intelligent credit solutions.</p>
        </div>
        <div className="footer-links">
          <a href="/" aria-label="Home">Home</a>
          <a href="/dashboard" aria-label="Dashboard">Dashboard</a>
          <a href="/analytics" aria-label="Analytics">Analytics</a>
        </div>
      </div>
    </footer>
  );
}
