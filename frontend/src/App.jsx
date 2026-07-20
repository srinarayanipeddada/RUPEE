import React, { Suspense, lazy } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';

const Home = lazy(() => import('./pages/Home.js'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Analytics = lazy(() => import('./components/AnalyticsPreview.jsx'));

function Nav() {
  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="brand-mark">₹</span>
        <span className="brand-name">RUPEE <em>Premium</em></span>
      </div>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
        <NavLink to="/analytics" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Analytics</NavLink>
      </div>
    </nav>
  );
}

function Loading() {
  return <div className="page-loading"><div className="spinner" /></div>;
}

export default function App() {
  return (
    <div className="app-shell">
      <Nav />
      <main className="main">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
