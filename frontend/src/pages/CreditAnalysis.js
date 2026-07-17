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

  useEffect(() => {
    getFinancialProfile().then((res) => setProfile(res.data)).catch(() => {});
  }, []);

  const handleChange = (field) => (e) => {
    setProfile({ ...profile, [field]: e.target.value });
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateFinancialProfile(profile);
    } finally {
      setSaving(false);
    }
  };

  const runScore = async () => {
    setGenerating(true);
    try {
      const { data } = await generateCreditScore();
      setScore(data);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="page credit-analysis-page">
      <h2>Credit Analysis</h2>

      <div className="two-col">
        <form className="card form-card" onSubmit={saveProfile}>
          <h3>Your Financial Profile</h3>
          <label>Monthly Income (₹)</label>
          <input type="number" value={profile.monthly_income} onChange={handleChange('monthly_income')} />
          <label>Monthly Expenses (₹)</label>
          <input type="number" value={profile.monthly_expenses} onChange={handleChange('monthly_expenses')} />
          <label>Monthly Savings (₹)</label>
          <input type="number" value={profile.monthly_savings} onChange={handleChange('monthly_savings')} />
          <label>Transactions per Month</label>
          <input type="number" value={profile.transaction_frequency} onChange={handleChange('transaction_frequency')} />
          <label>Financial Stability (0-1)</label>
          <input
            type="number" step="0.01" min="0" max="1"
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
          {score && (
            <>
              <CreditGauge score={score.score} bandLabel={score.band_label} />
              <LoanEligibilityIndicator
                isEligible={score.is_loan_eligible}
                recommendedAmount={score.recommended_loan_amount}
              />
              <p className="risk-level">Risk Level: <strong>{score.risk_level}</strong></p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
