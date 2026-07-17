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

  const loadAll = () => {
    getWallet().then((res) => setWallet(res.data)).catch(() => {});
    getSavingsGoals().then((res) => setGoals(res.data)).catch(() => {});
    getSavingRecommendation().then((res) => setRecommendation(res.data)).catch(() => {});
  };

  useEffect(loadAll, []);

  const addGoal = async (e) => {
    e.preventDefault();
    await createSavingsGoal(newGoal);
    setNewGoal({ title: '', target_amount: '', current_amount: 0, target_date: '' });
    loadAll();
  };

  const bumpProgress = async (goal, amount) => {
    await updateSavingsGoal(goal.id, { ...goal, current_amount: Number(goal.current_amount) + amount });
    loadAll();
  };

  const removeGoal = async (id) => {
    await deleteSavingsGoal(id);
    loadAll();
  };

  return (
    <div className="page wallet-page">
      <h2>Smart Wallet</h2>

      <div className="wallet-summary card">
        {wallet ? (
          <>
            <div>Balance: <strong>₹{Number(wallet.balance).toLocaleString('en-IN')}</strong></div>
            <div>Monthly Savings: <strong>₹{Number(wallet.monthly_savings).toLocaleString('en-IN')}</strong></div>
          </>
        ) : <p>Loading wallet...</p>}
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
          {goals.map((g) => (
            <div key={g.id} className="goal-card">
              <h4>{g.title}</h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${Math.min(g.progress_percent, 100)}%` }} />
              </div>
              <p>₹{Number(g.current_amount).toLocaleString('en-IN')} / ₹{Number(g.target_amount).toLocaleString('en-IN')} ({g.progress_percent}%)</p>
              <div className="goal-actions">
                <button className="btn btn-sm btn-secondary" onClick={() => bumpProgress(g, 500)}>+ ₹500</button>
                <button className="btn btn-sm btn-danger" onClick={() => removeGoal(g.id)}>Delete</button>
              </div>
            </div>
          ))}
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
          <button type="submit" className="btn btn-primary">Add Goal</button>
        </form>
      </div>
    </div>
  );
}
