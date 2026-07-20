import React, { useEffect, useState } from 'react';
import {
  getWallet, getSavingsGoals, createSavingsGoal,
  updateSavingsGoal, deleteSavingsGoal, getSavingRecommendation,
} from '../api/api';

export default function SmartWallet() {
  const [wallet, setWallet] = useState(null);
  const [goals, setGoals] = useState([]);
  const [recommendation, setRecommendation] = useState(null);
  const [newGoal, setNewGoal] = useState({ title: '', target_amount: '', current_amount: 0, target_date: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [walletRes, goalsRes, recommendationRes] = await Promise.all([
        getWallet(),
        getSavingsGoals(),
        getSavingRecommendation(),
      ]);
      setWallet(walletRes.data);
      setGoals(goalsRes.data);
      setRecommendation(recommendationRes.data);
    } catch (err) {
      setError('Unable to load wallet data right now. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const addGoal = async (e) => {
    e.preventDefault();
    if (!newGoal.title.trim() || !newGoal.target_amount) {
      setError('Please enter a goal title and target amount.');
      return;
    }

    setSaving(true);
    try {
      setError('');
      await createSavingsGoal({
        ...newGoal,
        target_amount: Number(newGoal.target_amount),
        current_amount: Number(newGoal.current_amount),
      });
      setNewGoal({ title: '', target_amount: '', current_amount: 0, target_date: '' });
      await loadAll();
    } catch (err) {
      setError('Could not save the savings goal right now.');
    } finally {
      setSaving(false);
    }
  };

  const bumpProgress = async (goal, amount) => {
    try {
      await updateSavingsGoal(goal.id, {
        ...goal,
        current_amount: Number(goal.current_amount) + amount,
      });
      await loadAll();
    } catch (err) {
      setError('Unable to update the goal progress at the moment.');
    }
  };

  const removeGoal = async (id) => {
    try {
      await deleteSavingsGoal(id);
      await loadAll();
    } catch (err) {
      setError('Unable to delete the savings goal at the moment.');
    }
  };

  return (
    <div className="page wallet-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Smart Wallet</p>
          <h2>Manage your savings and goals like a premium user</h2>
          <p className="page-description">Set goals, track progress, and get intelligent saving suggestions from RUPEE.</p>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="wallet-summary card">
        {loading ? (
          <p>Loading wallet...</p>
        ) : wallet ? (
          <>
            <div>Balance: <strong>₹{Number(wallet.balance).toLocaleString('en-IN')}</strong></div>
            <div>Monthly Savings: <strong>₹{Number(wallet.monthly_savings).toLocaleString('en-IN')}</strong></div>
          </>
        ) : (
          <p>Wallet data is unavailable right now.</p>
        )}
      </div>

      {recommendation && (
        <div className="card recommendation-card">
          <h3>AI Saving Recommendation</h3>
          <p>{recommendation.tip}</p>
          {recommendation.suggested_monthly_saving > 0 && (
            <p>Suggested monthly saving: <strong>₹{Number(recommendation.suggested_monthly_saving).toLocaleString('en-IN')}</strong></p>
          )}
        </div>
      )}

      <div className="card">
        <h3>Savings Goals</h3>
        <div className="goals-grid">
          {goals.length ? goals.map((g) => {
            const progressPercent = Number.isFinite(Number(g.progress_percent))
              ? Math.min(100, Math.max(0, Number(g.progress_percent)))
              : g.target_amount
                ? Math.min(100, Math.max(0, Math.round((Number(g.current_amount) / Number(g.target_amount)) * 100)))
                : 0;

            return (
              <div key={g.id} className="goal-card">
                <h4>{g.title}</h4>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
                </div>
                <p>
                  ₹{Number(g.current_amount).toLocaleString('en-IN')} / ₹{Number(g.target_amount).toLocaleString('en-IN')} ({progressPercent}%)
                </p>
                <div className="goal-actions">
                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => bumpProgress(g, 500)}>+ ₹500</button>
                  <button type="button" className="btn btn-sm btn-danger" onClick={() => removeGoal(g.id)}>Delete</button>
                </div>
              </div>
            );
          }) : (
            <div className="card card-empty">
              <p>No savings goals yet. Add one to start tracking your progress.</p>
            </div>
          )}
        </div>

        <form className="goal-form" onSubmit={addGoal}>
          <input
            placeholder="Goal title" value={newGoal.title}
            onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })} required
          />
          <input
            type="number" placeholder="Target amount" value={newGoal.target_amount}
            onChange={(e) => setNewGoal({ ...newGoal, target_amount: e.target.value })} required
          />
          <input
            type="date" value={newGoal.target_date}
            onChange={(e) => setNewGoal({ ...newGoal, target_date: e.target.value })}
          />
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving goal...' : 'Add Goal'}
          </button>
        </form>
      </div>
    </div>
  );
}
