import React, { useEffect, useState } from 'react';
import { getFinancialProfile, updateFinancialProfile, generateCreditScore } from '../api/api';
import CreditGauge from '../components/CreditGauge';
import LoanEligibilityIndicator from '../components/LoanEligibilityIndicator';

export default function CreditAnalysis() {
  const [profile, setProfile] = useState({
    monthly_income: '', monthly_expenses: '', monthly_savings: '',
    transaction_frequency: '', financial_stability_score: 0.5,
  });
  const [score, setScore] = useState(null);
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data } = await getFinancialProfile();
        setProfile(data);
      } catch (err) {
        setError('Unable to load your profile.');
      }
    }
    loadProfile();
  }, []);

  const handleChange = (field) => (e) => {
    setProfile({ ...profile, [field]: e.target.value });
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    try {
      await updateFinancialProfile(profile);
      setMessage('Your financial profile has been saved.');
    } catch (err) {
      setError('Unable to save your profile right now.');
    } finally {
      setSaving(false);
    }
  };

  const runScore = async () => {
    setGenerating(true);
    setError('');
    setMessage('');
    try {
      const { data } = await generateCreditScore();
      setScore(data);
      setMessage('Your alternative credit score has been refreshed.');
    } catch (err) {
      setError('Unable to generate your score at the moment.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="page credit-analysis-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Credit analysis</p>
          <h2>Build a stronger financial profile</h2>
          <p className="page-description">Update your income and spending behavior to get a more accurate alternative credit score.</p>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}
      {message && <div className="success-banner">{message}</div>}

      <div className="two-col">
        <form className="card form-card" onSubmit={saveProfile}>
          <h3>Your Financial Profile</h3>
          <label htmlFor="monthly_income">Monthly Income (₹)</label>
          <input
            id="monthly_income"
            type="number"
            value={profile.monthly_income}
            onChange={handleChange('monthly_income')}
            min="0"
          />
          <label htmlFor="monthly_expenses">Monthly Expenses (₹)</label>
          <input
            id="monthly_expenses"
            type="number"
            value={profile.monthly_expenses}
            onChange={handleChange('monthly_expenses')}
            min="0"
          />
          <label htmlFor="monthly_savings">Monthly Savings (₹)</label>
          <input
            id="monthly_savings"
            type="number"
            value={profile.monthly_savings}
            onChange={handleChange('monthly_savings')}
            min="0"
          />
          <label htmlFor="transaction_frequency">Transactions per Month</label>
          <input
            id="transaction_frequency"
            type="number"
            value={profile.transaction_frequency}
            onChange={handleChange('transaction_frequency')}
            min="0"
          />
          <label htmlFor="financial_stability_score">Financial Stability (0-1)</label>
          <input
            id="financial_stability_score"
            type="number"
            step="0.01"
            min="0"
            max="1"
            value={profile.financial_stability_score}
            onChange={handleChange('financial_stability_score')}
          />
          <button type="submit" className="btn btn-secondary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>

        <div className="card result-card">
          <h3>Alternative Credit Score</h3>
          <button className="btn btn-primary" onClick={runScore} disabled={generating}>
            {generating ? 'Calculating...' : 'Generate / Refresh Score'}
          </button>
          {score ? (
            <>
              <CreditGauge score={score.score} bandLabel={score.band_label} />
              <LoanEligibilityIndicator
                isEligible={score.is_loan_eligible}
                recommendedAmount={score.recommended_loan_amount}
              />
              <p className="risk-level">Risk Level: <strong>{score.risk_level}</strong></p>
            </>
          ) : (
            <p className="card-empty">No credit score generated yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
