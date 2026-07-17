"""
Alternative Credit Score Engine
--------------------------------
Rule-based + weighted scoring model that converts verified financial
transaction signals into a 0-1000 alternative credit score, mirroring
what a trained ML model (e.g. gradient boosted trees) would output.

This module is written so the rule-based logic can be swapped for a
scikit-learn model later (see `train_model.py` in dataset/) without
changing the public interface: `compute_credit_score(...)`.
"""
from dataclasses import dataclass


@dataclass
class ScoreResult:
    score: int
    risk_level: str
    is_loan_eligible: bool
    recommended_loan_amount: float


# Weights sum to 1.0 — tuned so that income-to-expense ratio and savings
# behavior dominate, since these best proxy repayment capacity for users
# without traditional credit histories.
WEIGHTS = {
    'income_expense_ratio': 0.30,
    'savings_rate': 0.25,
    'transaction_frequency': 0.15,
    'stability': 0.20,
    'income_level': 0.10,
}


def _normalize(value, min_val, max_val):
    if max_val == min_val:
        return 0.5
    return max(0.0, min(1.0, (value - min_val) / (max_val - min_val)))


def compute_credit_score(income, expenses, savings, transaction_frequency, stability_score):
    """
    Compute an alternative credit score (0-1000).

    Args:
        income: monthly income (float/Decimal)
        expenses: monthly expenses (float/Decimal)
        savings: monthly savings (float/Decimal)
        transaction_frequency: number of transactions/month (int)
        stability_score: 0-1 float representing income/expense consistency

    Returns:
        ScoreResult
    """
    income = float(income or 0)
    expenses = float(expenses or 0)
    savings = float(savings or 0)
    transaction_frequency = int(transaction_frequency or 0)
    stability_score = float(stability_score or 0)

    # 1. Income-to-expense ratio (higher is better, capped at 3x)
    ratio = income / expenses if expenses > 0 else 3.0
    ratio_score = _normalize(min(ratio, 3.0), 0, 3.0)

    # 2. Savings rate = savings / income
    savings_rate = savings / income if income > 0 else 0
    savings_score = _normalize(min(savings_rate, 0.6), 0, 0.6)

    # 3. Transaction frequency (proxy for active, healthy financial behavior)
    freq_score = _normalize(min(transaction_frequency, 60), 0, 60)

    # 4. Stability score already normalized 0-1
    stability_norm = max(0.0, min(1.0, stability_score))

    # 5. Absolute income level (helps differentiate very low-income users)
    income_score = _normalize(min(income, 100000), 0, 100000)

    composite = (
        WEIGHTS['income_expense_ratio'] * ratio_score +
        WEIGHTS['savings_rate'] * savings_score +
        WEIGHTS['transaction_frequency'] * freq_score +
        WEIGHTS['stability'] * stability_norm +
        WEIGHTS['income_level'] * income_score
    )

    score = int(round(composite * 1000))
    score = max(0, min(1000, score))

    if score >= 750:
        risk_level = 'low'
    elif score >= 500:
        risk_level = 'medium'
    else:
        risk_level = 'high'

    is_eligible = score >= 500 and ratio >= 1.1

    if is_eligible:
        # Recommended loan amount: function of disposable income and risk band
        disposable = max(income - expenses, 0)
        multiplier = {'low': 12, 'medium': 6}.get(risk_level, 0)
        recommended_loan_amount = round(disposable * multiplier, 2)
    else:
        recommended_loan_amount = 0.0

    return ScoreResult(
        score=score,
        risk_level=risk_level,
        is_loan_eligible=is_eligible,
        recommended_loan_amount=recommended_loan_amount,
    )


def score_band_label(score):
    """Maps numeric score to a UI label for the gauge component."""
    if score >= 750:
        return 'Excellent'
    if score >= 600:
        return 'Good'
    if score >= 450:
        return 'Fair'
    return 'Poor'
