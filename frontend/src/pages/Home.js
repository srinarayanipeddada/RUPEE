import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page home-page">
      <section className="hero premium-hero">
        <div className="hero-copy">
          <span className="eyebrow">RUPEE Premium</span>
          <h1>Financial confidence powered by AI</h1>
          <p className="tagline">Your smart financial companion for credit access, savings optimization and premium insights.</p>
          <p className="hero-desc">
            RUPEE evaluates your real financial behavior — income, expenses, savings,
            and transaction activity — to build a modern alternative credit score
            so you can access loans on merit, not just paperwork.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">Try Premium</Link>
            <Link to="/login" className="btn btn-secondary">Sign In</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-card">
            <p className="visual-label">Credit Score</p>
            <strong className="visual-value">760</strong>
            <p className="visual-subtitle">Excellent financial health</p>
          </div>
        </div>
      </section>

      <section className="features-grid">
        <div className="feature-card">
          <h3>💬 NLP Assistant</h3>
          <p>Ask plain-language financial questions and get instant expert answers.</p>
        </div>
        <div className="feature-card">
          <h3>📊 Alternative Credit Score</h3>
          <p>AI-powered score built from real transaction and savings behavior.</p>
        </div>
        <div className="feature-card">
          <h3>👛 Smart Wallet</h3>
          <p>Set goals, monitor progress, and save smarter every month.</p>
        </div>
        <div className="feature-card">
          <h3>📈 Analytics</h3>
          <p>Track trends, forecast spending, and stay ahead of your financial goals.</p>
        </div>
      </section>
    </div>
  );
}
