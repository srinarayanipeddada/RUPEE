"""
Generates a synthetic dataset (500-1000 records) of financial profiles
for training/validating the alternative credit score model, and for
seeding demo data in the app.

Usage:
    python generate_synthetic_data.py --rows 800 --out synthetic_dataset.csv
"""
import argparse
import csv
import random
import sys
import os

sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from creditscore.scoring_engine import compute_credit_score  # noqa: E402


def generate_row(rng):
    # Income skewed toward lower-middle income brackets (typical of
    # underserved/thin-file segments), long tail toward higher incomes.
    income = round(rng.lognormvariate(9.8, 0.6), 2)   # roughly ₹8k - ₹80k+
    income = max(5000, min(income, 200000))

    expense_ratio = rng.uniform(0.4, 1.15)
    expenses = round(income * expense_ratio, 2)

    savings = max(0, round(income - expenses, 2)) * rng.uniform(0.3, 1.0)
    savings = round(savings, 2)

    transaction_count = rng.randint(2, 60)
    stability_score = round(rng.betavariate(2, 2), 3)  # 0-1, bell-shaped

    result = compute_credit_score(
        income=income,
        expenses=expenses,
        savings=savings,
        transaction_frequency=transaction_count,
        stability_score=stability_score,
    )

    return {
        'income': income,
        'expenses': expenses,
        'savings': savings,
        'transaction_count': transaction_count,
        'stability_score': stability_score,
        'credit_score': result.score,
        'risk_level': result.risk_level,
        'loan_eligible': result.is_loan_eligible,
        'recommended_loan_amount': result.recommended_loan_amount,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--rows', type=int, default=800)
    parser.add_argument('--out', type=str, default='synthetic_dataset.csv')
    parser.add_argument('--seed', type=int, default=42)
    args = parser.parse_args()

    rng = random.Random(args.seed)
    fieldnames = ['income', 'expenses', 'savings', 'transaction_count',
                  'stability_score', 'credit_score', 'risk_level',
                  'loan_eligible', 'recommended_loan_amount']

    out_path = os.path.join(os.path.dirname(__file__), args.out)
    with open(out_path, 'w', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for _ in range(args.rows):
            writer.writerow(generate_row(rng))

    print(f"Wrote {args.rows} rows to {out_path}")


if __name__ == '__main__':
    main()
