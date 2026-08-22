import os
import pandas as pd
import numpy as np
import joblib
from typing import Tuple, List, Dict, Any
from models import FinancialProfile, RiskPredictionResponse

cur_dir = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(cur_dir, "financial_risk_model.joblib")

_model_cache = None


def load_model():
    global _model_cache
    if _model_cache is not None:
        return _model_cache

    if os.path.exists(MODEL_PATH):
        try:
            package = joblib.load(MODEL_PATH)
            _model_cache = package
            return _model_cache
        except Exception as e:
            print(f"Warning: Could not load trained ML model: {e}")
            return None
    return None


def extract_features(profile: FinancialProfile) -> pd.DataFrame:
    income = float(profile.income)
    essential = float(profile.essential_expenses)
    lifestyle = float(profile.lifestyle_expenses)
    savings = float(profile.monthly_savings)
    curr_savings = float(profile.current_savings)
    cc_debt = float(profile.credit_card_debt)
    cc_limit = float(profile.credit_limit)
    cc_apr = float(profile.credit_card_interest)
    loan_bal = float(profile.loan_balance)
    loan_apr = float(profile.loan_interest)
    emi = float(profile.emi)

    savings_rate = (savings / income * 100.0) if income > 0 else 0.0
    expense_ratio = ((essential + lifestyle) / income * 100.0) if income > 0 else 0.0
    debt_to_income = (emi / income * 100.0) if income > 0 else 0.0
    credit_util = (cc_debt / cc_limit * 100.0) if cc_limit > 0 else (0.0 if cc_debt == 0 else 100.0)
    emergency_months = (curr_savings / essential) if essential > 0 else (12.0 if curr_savings > 0 else 0.0)
    cash_surplus = income - essential - lifestyle - emi
    cash_surplus_ratio = cash_surplus / income if income > 0 else 0.0

    data = {
        "income": [income],
        "essential_expenses": [essential],
        "lifestyle_expenses": [lifestyle],
        "monthly_savings": [savings],
        "current_savings": [curr_savings],
        "credit_card_debt": [cc_debt],
        "credit_limit": [cc_limit],
        "credit_card_interest": [cc_apr],
        "loan_balance": [loan_bal],
        "loan_interest": [loan_apr],
        "emi": [emi],
        "savings_rate": [round(savings_rate, 2)],
        "expense_ratio": [round(expense_ratio, 2)],
        "debt_to_income": [round(debt_to_income, 2)],
        "credit_utilization": [round(credit_util, 2)],
        "emergency_months": [round(emergency_months, 2)],
        "cash_surplus_ratio": [round(cash_surplus_ratio, 4)]
    }
    return pd.DataFrame(data)


def identify_contributing_factors(profile: FinancialProfile) -> List[str]:
    factors = []
    if profile.credit_limit > 0 and (profile.credit_card_debt / profile.credit_limit) > 0.5:
        factors.append("Revolving credit card utilization exceeds 50%")
    if profile.credit_card_debt > 0 and profile.credit_card_interest >= 30:
        factors.append(f"High interest {profile.credit_card_interest}% APR on credit balance")
    if profile.essential_expenses > 0 and (profile.current_savings / profile.essential_expenses) < 3.0:
        factors.append("Liquid emergency runway under 3 months")
    if profile.income > 0 and (profile.emi / profile.income) > 0.20:
        factors.append("Monthly loan EMI obligations consume over 20% of income")
    if profile.income > 0 and (profile.monthly_savings / profile.income) < 0.10:
        factors.append("Monthly savings rate is below 10%")
    return factors


def predict_financial_stress(profile: FinancialProfile) -> RiskPredictionResponse:
    factors = identify_contributing_factors(profile)
    package = load_model()

    if package is not None and "model" in package:
        try:
            model = package["model"]
            features_df = extract_features(profile)
            probs = model.predict_proba(features_df)[0]
            stress_prob = float(probs[1] * 100.0)
        except Exception as e:
            print(f"Inference error: {e}, using probabilistic fallback")
            stress_prob = calculate_heuristic_probability(profile)
    else:
        stress_prob = calculate_heuristic_probability(profile)

    stress_prob = round(max(5.0, min(95.0, stress_prob)), 1)

    if stress_prob <= 30.0:
        level = "Low"
    elif stress_prob <= 60.0:
        level = "Moderate"
    elif stress_prob <= 80.0:
        level = "High"
    else:
        level = "Very High"

    return RiskPredictionResponse(
        available=True,
        risk_probability=stress_prob,
        risk_level=level,
        risk_factors=factors,
        disclaimer="This ML estimate complements — rather than replaces — the transparent Financial Health Score."
    )


def calculate_heuristic_probability(profile: FinancialProfile) -> float:
    """Deterministic probabilistic fallback ensuring 100% API uptime."""
    prob = 20.0
    if profile.credit_limit > 0:
        util = (profile.credit_card_debt / profile.credit_limit) * 100.0
        if util > 50.0:
            prob += 25.0
        elif util > 30.0:
            prob += 10.0

    if profile.credit_card_debt > 0 and profile.credit_card_interest >= 25.0:
        prob += 18.0

    if profile.essential_expenses > 0:
        em = profile.current_savings / profile.essential_expenses
        if em < 3.0:
            prob += 15.0

    if profile.income > 0:
        dti = (profile.emi / profile.income) * 100.0
        if dti > 30.0:
            prob += 15.0
        elif dti > 15.0:
            prob += 8.0

        sr = (profile.monthly_savings / profile.income) * 100.0
        if sr < 10.0:
            prob += 10.0

    return min(95.0, prob)
