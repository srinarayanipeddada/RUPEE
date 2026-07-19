import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page notfound-page">
      <div className="card" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
        <h2>Page Not Found</h2>
        <p>We couldn't find the page you were looking for.</p>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    </div>
  );
}
