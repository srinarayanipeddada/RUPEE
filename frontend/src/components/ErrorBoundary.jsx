import React from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page error-page">
          <div className="card" style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
            <h2>Something went wrong</h2>
            <p>We hit an unexpected issue while loading the page. Try refreshing or return to the homepage.</p>
            <Link to="/" className="btn btn-primary">Go Home</Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
