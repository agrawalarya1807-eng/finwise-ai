import os
import json
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import accuracy_score, roc_auc_score, classification_report
import joblib

# Attempt to load XGBoost safely, fallback gracefully to Scikit-Learn GradientBoosting
HAS_XGB = False
try:
    import xgboost as xgb
    # Test instantiating XGBoost
    _test = xgb.XGBClassifier(n_estimators=1)
    HAS_XGB = True
except Exception as e:
    print(f"Note: XGBoost native runtime unavailable ({e}). Using Scikit-Learn GradientBoostingClassifier.")
    HAS_XGB = False

from generate_data import generate_synthetic_financial_dataset

FEATURE_COLUMNS = [
    "income",
    "essential_expenses",
    "lifestyle_expenses",
    "monthly_savings",
    "current_savings",
    "credit_card_debt",
    "credit_limit",
    "credit_card_interest",
    "loan_balance",
    "loan_interest",
    "emi",
    "savings_rate",
    "expense_ratio",
    "debt_to_income",
    "credit_utilization",
    "emergency_months",
    "cash_surplus_ratio"
]


def train_risk_model(data_path: str = None, model_output_path: str = None):
    cur_dir = os.path.dirname(os.path.abspath(__file__))
    if data_path is None:
        data_path = os.path.join(cur_dir, "synthetic_financial_data.csv")
    if model_output_path is None:
        model_output_path = os.path.join(cur_dir, "financial_risk_model.joblib")

    if not os.path.exists(data_path):
        print("Data file not found. Generating synthetic dataset...")
        df = generate_synthetic_financial_dataset(num_samples=3500, output_path=data_path)
    else:
        df = pd.read_csv(data_path)

    X = df[FEATURE_COLUMNS]
    y = df["financial_stress"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    if HAS_XGB:
        print("Training XGBoost Classifier...")
        model = xgb.XGBClassifier(
            n_estimators=120,
            max_depth=4,
            learning_rate=0.08,
            subsample=0.85,
            colsample_bytree=0.85,
            random_state=42,
            eval_metric="logloss"
        )
        algo_name = "XGBoost"
    else:
        print("Training Scikit-Learn GradientBoostingClassifier...")
        model = GradientBoostingClassifier(
            n_estimators=120,
            max_depth=4,
            learning_rate=0.08,
            subsample=0.85,
            random_state=42
        )
        algo_name = "GradientBoosting (Scikit-Learn)"

    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    y_prob = model.predict_proba(X_test)[:, 1]

    acc = accuracy_score(y_test, y_pred)
    roc = roc_auc_score(y_test, y_prob)

    print(f"\n✅ Model Training Completed Successfully!")
    print(f"Algorithm: {algo_name}")
    print(f"Accuracy: {acc * 100:.2f}% | ROC-AUC: {roc:.4f}")
    print("\nClassification Report:\n", classification_report(y_test, y_pred))

    # Save trained model and metadata
    metadata = {
        "features": FEATURE_COLUMNS,
        "accuracy": round(acc, 4),
        "roc_auc": round(roc, 4),
        "algorithm": algo_name
    }

    joblib.dump({"model": model, "metadata": metadata}, model_output_path)
    print(f"Saved model package to: {model_output_path}")

    # Also save metadata as JSON
    meta_json_path = os.path.join(cur_dir, "model_metadata.json")
    with open(meta_json_path, "w") as f:
        json.dump(metadata, f, indent=2)


if __name__ == "__main__":
    train_risk_model()
