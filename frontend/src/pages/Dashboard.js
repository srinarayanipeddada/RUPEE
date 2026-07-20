import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getLatestCreditScore, getFinancialProfile, getWallet } from '../api/api';
import CreditGauge from '../components/CreditGauge';

export default function Dashboard() {
  const { user } = useAuth();
  const [score, setScore] = useState(null);
  const [profile, setProfile] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      setError('');
      try {
        const [scoreRes, profileRes, walletRes] = await Promise.all([
          getLatestCreditScore(),
          getFinancialProfile(),
          getWallet(),
        ]);
        setScore(scoreRes.data);
        setProfile(profileRes.data);
        setWallet(walletRes.data);
      } catch (err) {
        setError('Unable to load dashboard data. Please refresh.');
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h2>{user?.username}, your financial dashboard</h2>
          <p className="page-description">Track credit, spending, and savings at a glance with personalized insights.</p>
        </div>
      </div>

      {loading && <div className="loading-screen">Loading dashboard...</div>}
      {error && <div className="error-banner">{error}</div>}

      {!loading && (
        <div className="dashboard-grid">
          <div className="card">
            <div className="card-header">
              <h3>Credit Score</h3>
              <span className="badge">Premium</span>
            </div>
            {score ? (
              <CreditGauge score={score.score} bandLabel={score.band_label} />
            ) : (
              <div className="card-empty">
                <p>No score available yet.</p>
                <Link to="/credit-analysis" className="btn btn-secondary btn-sm">Generate one</Link>
              </div>
            )}
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Financial Snapshot</h3>
              <span className="badge badge-soft">Insights</span>
            </div>
            {profile ? (
              <ul className="stat-list">
                <li>Monthly Income: ₹{Number(profile.monthly_income).toLocaleString('en-IN')}</li>
                <li>Monthly Expenses: ₹{Number(profile.monthly_expenses).toLocaleString('en-IN')}</li>
                <li>Monthly Savings: ₹{Number(profile.monthly_savings).toLocaleString('en-IN')}</li>
                <li>Transactions/Month: {profile.transaction_frequency}</li>
              </ul>
            ) : (
              <p>Profile details are unavailable.</p>
            )}
            <Link to="/credit-analysis" className="btn btn-secondary btn-sm">Update Profile</Link>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Smart Wallet</h3>
              <span className="badge badge-soft">Money</span>
            </div>
            {wallet ? (
              <ul className="stat-list">
                <li>Balance: ₹{Number(wallet.balance).toLocaleString('en-IN')}</li>
                <li>Monthly Savings: ₹{Number(wallet.monthly_savings).toLocaleString('en-IN')}</li>
              </ul>
            ) : (
              <p>Wallet information is unavailable.</p>
            )}
            <Link to="/wallet" className="btn btn-secondary btn-sm">Open Wallet</Link>
          </div>

          <div className="card quick-links">
            <h3>Quick Actions</h3>
            <Link to="/assistant" className="btn btn-primary btn-sm">Ask AI Assistant</Link>
            <Link to="/analytics" className="btn btn-primary btn-sm">View Analytics</Link>
          </div>
        </div>
      )}
    </div>
  );
}
