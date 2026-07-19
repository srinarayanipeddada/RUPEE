import React, { useEffect, useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { getDashboardAnalytics, getLatestCreditScore } from '../api/api';
import LoanEligibilityIndicator from '../components/LoanEligibilityIndicator';

function mergeTrends(income, expenses, savings) {
  const months = new Set([
    ...income.map((r) => r.month),
    ...expenses.map((r) => r.month),
    ...savings.map((r) => r.month),
  ]);
  return Array.from(months).sort().map((month) => ({
    month,
    income: income.find((r) => r.month === month)?.total || 0,
    expenses: expenses.find((r) => r.month === month)?.total || 0,
    savings: savings.find((r) => r.month === month)?.total || 0,
  }));
}

export default function FinancialAnalytics() {
  const [data, setData] = useState(null);
  const [latestScore, setLatestScore] = useState(null);

  useEffect(() => {
    getDashboardAnalytics().then((res) => setData(res.data)).catch(() => {});
    getLatestCreditScore().then((res) => setLatestScore(res.data)).catch(() => {});
  }, []);

  const trend = React.useMemo(
    () => (data ? mergeTrends(data.income_trend, data.expenses_trend, data.savings_trend) : []),
    [data],
  );

  if (!data) return <div className="page">Loading analytics...</div>;

  return (
    <div className="page analytics-page">
      <h2>Financial Analytics Dashboard</h2>

      {latestScore && (
        <div className="card">
          <LoanEligibilityIndicator
            isEligible={latestScore.is_loan_eligible}
            recommendedAmount={latestScore.recommended_loan_amount}
          />
        </div>
      )}

      <div className="card chart-card">
        <h3>Income vs Expenses vs Savings</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="#2f9e44" />
            <Line type="monotone" dataKey="expenses" stroke="#e05252" />
            <Line type="monotone" dataKey="savings" stroke="#4263eb" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card chart-card">
        <h3>Credit Score History</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.credit_score_history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 1000]} />
            <Tooltip />
            <Bar dataKey="score" fill="#4263eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
