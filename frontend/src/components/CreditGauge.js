import React from 'react';

/**
 * Simple SVG semicircle gauge for the 0-1000 credit score.
 * Bands: Poor (<450), Fair (450-599), Good (600-749), Excellent (750+)
 */
export default function CreditGauge({ score = 0, bandLabel = '' }) {
  const pct = Math.max(0, Math.min(1, score / 1000));
  const angle = pct * 180; // 0-180 degrees across the semicircle
  const radius = 90;
  const cx = 100;
  const cy = 100;
  const rad = (Math.PI / 180) * (180 - angle);
  const needleX = cx + radius * Math.cos(rad);
  const needleY = cy - radius * Math.sin(rad);

  const bandColor = { Poor: '#e05252', Fair: '#e0a952', Good: '#7bc96f', Excellent: '#2f9e44' }[bandLabel] || '#7bc96f';

  return (
    <div className="credit-gauge">
      <svg viewBox="0 0 200 120" width="220" height="140">
        <path d="M10,100 A90,90 0 0,1 190,100" fill="none" stroke="#e05252" strokeWidth="14" strokeDasharray="70,300" />
        <path d="M10,100 A90,90 0 0,1 190,100" fill="none" stroke="#e0a952" strokeWidth="14" strokeDasharray="70,300" strokeDashoffset="-70" />
        <path d="M10,100 A90,90 0 0,1 190,100" fill="none" stroke="#7bc96f" strokeWidth="14" strokeDasharray="70,300" strokeDashoffset="-140" />
        <path d="M10,100 A90,90 0 0,1 190,100" fill="none" stroke="#2f9e44" strokeWidth="14" strokeDasharray="70,300" strokeDashoffset="-210" />
        <line x1={cx} y1={cy} x2={needleX} y2={needleY} stroke="#222" strokeWidth="3" />
        <circle cx={cx} cy={cy} r="5" fill="#222" />
      </svg>
      <div className="gauge-label" style={{ color: bandColor }}>
        <span className="gauge-score">{score}</span>
        <span className="gauge-band">{bandLabel}</span>
      </div>
    </div>
  );
}
