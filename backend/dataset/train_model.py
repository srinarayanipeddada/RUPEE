"""
Optional: trains a scikit-learn regressor on the synthetic dataset to
replace/augment the rule-based scoring_engine.compute_credit_score().

Usage:
    python generate_synthetic_data.py --rows 800
    python train_model.py
"""
import os
import joblib
import pandas as pd
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error

HERE = os.path.dirname(__file__)
DATA_PATH = os.path.join(HERE, 'synthetic_dataset.csv')
MODEL_PATH = os.path.join(HERE, 'credit_score_model.pkl')


def main():
    df = pd.read_csv(DATA_PATH)
    features = ['income', 'expenses', 'savings', 'transaction_count', 'stability_score']
    X = df[features]
    y = df['credit_score']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    model = GradientBoostingRegressor(n_estimators=200, max_depth=3, random_state=42)
    model.fit(X_train, y_train)

    preds = model.predict(X_test)
    mae = mean_absolute_error(y_test, preds)
    print(f"Test MAE: {mae:.2f}")

    joblib.dump(model, MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")


if __name__ == '__main__':
    main()
