import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page home-page">
      <section className="hero">
        <h1>RUPEE</h1>
        <p className="tagline">Your AI-Powered Financial Companion for Fair Credit Access</p>
        <p className="hero-desc">
          RUPEE evaluates your real financial behavior — income, expenses, savings,
          and transaction activity — to build an alternative credit score for people
          without a traditional credit history, so you can access loans on merit,
          not just paperwork.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary">Get Started</Link>
          <Link to="/login" className="btn btn-secondary">Login</Link>
        </div>
      </section>

      <section className="features-grid">
        <div className="feature-card">
          <h3>💬 NLP Assistant</h3>
          <p>Ask "Am I eligible for a loan?" in plain language and get instant answers.</p>
        </div>
        <div className="feature-card">
          <h3>📊 Alternative Credit Score</h3>
          <p>A 0-1000 score built from verified transactions, not just bureau data.</p>
        </div>
        <div className="feature-card">
          <h3>👛 Smart Wallet</h3>
          <p>Track savings goals and get AI-powered recommendations.</p>
        </div>
        <div className="feature-card">
          <h3>📈 Financial Analytics</h3>
          <p>Visualize income, expenses, and savings trends over time.</p>
        </div>
      </section>
    </div>
  );
}
