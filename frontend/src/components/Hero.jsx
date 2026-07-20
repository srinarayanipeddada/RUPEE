import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-content">
        <span className="hero-eyebrow">Financial insights, refined</span>
        <h1>
          Take control of <span className="accent">every rupee</span>
        </h1>
        <p className="hero-sub">
          RUPEE Premium brings your spending, savings, and credit score into one elegant,
          secure dashboard — so you always know where you stand.
        </p>
        <div className="hero-actions">
          <a href="/dashboard" className="btn btn-primary">View Dashboard</a>
          <a href="/analytics" className="btn btn-ghost">Explore Analytics</a>
        </div>
      </div>
    </section>
  );
}
