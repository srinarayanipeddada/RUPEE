import React from 'react';

export default function AnalyticsPreview({ topCategory, totalSavings }) {
  const tips = [
    {
      title: 'Top spending area',
      body: topCategory
        ? `${topCategory.name} leads your spending at ₹${topCategory.value.toLocaleString('en-IN')}. Consider setting a monthly cap.`
        : 'Add transactions to see where your money goes.',
      tone: 'warn',
    },
    {
      title: 'Savings momentum',
      body: totalSavings > 0
        ? `You've saved ₹${totalSavings.toLocaleString('en-IN')} across tracked months. Keep the streak alive.`
        : 'Set a savings goal to start building momentum.',
      tone: 'good',
    },
    {
      title: 'Credit health',
      body: 'Pay bills on time and keep credit utilization under 30% to push your score higher.',
      tone: 'info',
    },
  ];

  return (
    <div className="preview-grid">
      {tips.map((t) => (
        <div className={`preview-card tone-${t.tone}`} key={t.title}>
          <h3>{t.title}</h3>
          <p>{t.body}</p>
        </div>
      ))}
    </div>
  );
}
