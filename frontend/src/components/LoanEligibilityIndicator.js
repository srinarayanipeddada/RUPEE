import React from 'react';

export default function LoanEligibilityIndicator({ isEligible, recommendedAmount }) {
  return (
    <div className={`loan-indicator ${isEligible ? 'eligible' : 'not-eligible'}`}>
      <div className="loan-status">
        {isEligible ? '✅ Eligible for a Loan' : '⛔ Not Eligible Yet'}
      </div>
      {isEligible && (
        <div className="loan-amount">
          Recommended: ₹{Number(recommendedAmount).toLocaleString('en-IN')}
        </div>
      )}
    </div>
  );
}
