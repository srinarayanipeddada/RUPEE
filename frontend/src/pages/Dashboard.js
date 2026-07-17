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

  useEffect(() => {
    getLatestCreditScore().then((res) => setScore(res.data)).catch(() => setScore(null));
    getFinancialProfile().then((res) => setProfile(res.data)).catch(() => {});
    getWallet().then((res) => setWallet(res.data)).catch(() => {});
  }, []);

  return (
    <div className="page dashboard-page">
      <h2>Welcome back, {user?.username} 👋</h2>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Credit Score</h3>
          {score ? (
            <CreditGauge score={score.score} bandLabel={score.band_label} />
          ) : (
            <p>No score yet. <Link to="/credit-analysis">Generate one</Link></p>
          )}
        </div>

        <div className="card">
          <h3>Financial Snapshot</h3>
          {profile ? (
            <ul className="stat-list">
              <li>Monthly Income: ₹{Number(profile.monthly_income).toLocaleString('en-IN')}</li>
              <li>Monthly Expenses: ₹{Number(profile.monthly_expenses).toLocaleString('en-IN')}</li>
              <li>Monthly Savings: ₹{Number(profile.monthly_savings).toLocaleString('en-IN')}</li>
              <li>Transactions/Month: {profile.transaction_frequency}</li>
            </ul>
          ) : <p>Loading...</p>}
          <Link to="/credit-analysis" className="btn btn-secondary btn-sm">Update Profile</Link>
        </div>

        <div className="card">
          <h3>Smart Wallet</h3>
          {wallet ? (
            <ul className="stat-list">
              <li>Balance: ₹{Number(wallet.balance).toLocaleString('en-IN')}</li>
              <li>Monthly Savings: ₹{Number(wallet.monthly_savings).toLocaleString('en-IN')}</li>
            </ul>
          ) : <p>Loading...</p>}
          <Link to="/wallet" className="btn btn-secondary btn-sm">Open Wallet</Link>
        </div>

        <div className="card quick-links">
          <h3>Quick Actions</h3>
          <Link to="/assistant" className="btn btn-primary btn-sm">Ask the AI Assistant</Link>
          <Link to="/analytics" className="btn btn-primary btn-sm">View Analytics</Link>
        </div>
      </div>
    </div>
  );
}
