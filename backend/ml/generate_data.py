import os
import random
import pandas as pd
import numpy as np


def generate_synthetic_financial_dataset(num_samples: int = 3000, output_path: str = "synthetic_financial_data.csv") -> pd.DataFrame:
    """
    Generates a synthetic financial dataset with realistic combinations of income,
    debt, savings, expense distributions, and realistic financial stress labels.
    
    NOTE: This is a synthetic dataset generated with controlled heuristic parameters
    and random variation for educational machine-learning demonstration purposes.
    """
    np.random.seed(42)
    random.seed(42)

    records = []

    for _ in range(num_samples):
        # Monthly Income (Log-normal distribution around ₹50k - ₹1.5L)
        income = round(float(np.random.lognormal(mean=11.2, sigma=0.5)), -2)
        income = max(20000.0, min(income, 500000.0))

        # Spending splits
        essential_pct = np.random.uniform(0.25, 0.60)
        essential_expenses = round(income * essential_pct, -2)

        lifestyle_pct = np.random.uniform(0.10, 0.45)
        lifestyle_expenses = round(income * lifestyle_pct, -2)

        # Monthly savings
        savings_pct = max(0.0, 1.0 - essential_pct - lifestyle_pct - np.random.uniform(0.0, 0.15))
        monthly_savings = round(income * savings_pct, -2)

        # Current liquid savings (multiplier of monthly essentials + variation)
        emergency_mult = np.random.exponential(scale=3.5)
        current_savings = round(max(5000.0, essential_expenses * emergency_mult), -2)

        # Credit card & Limits
        has_credit_card = np.random.rand() > 0.15
        if has_credit_card:
            credit_limit = round(income * np.random.uniform(1.0, 3.5), -3)
            # Utilization varies
            util_pct = np.random.beta(a=1.5, b=2.5)  # right-skewed
            credit_card_debt = round(credit_limit * util_pct, -2)
            credit_card_interest = round(np.random.uniform(24.0, 42.0), 1)
        else:
            credit_limit = 0.0
            credit_card_debt = 0.0
            credit_card_interest = 0.0

        # Loans & EMI
        has_loan = np.random.rand() > 0.35
        if has_loan:
            loan_balance = round(income * np.random.uniform(1.0, 6.0), -3)
            loan_interest = round(np.random.uniform(9.0, 18.0), 1)
            emi = round(income * np.random.uniform(0.10, 0.35), -2)
        else:
            loan_balance = 0.0
            loan_interest = 0.0
            emi = 0.0

        # Derived metrics
        savings_rate = (monthly_savings / income) * 100.0
        expense_ratio = ((essential_expenses + lifestyle_expenses) / income) * 100.0
        debt_to_income = (emi / income) * 100.0
        credit_utilization = (credit_card_debt / credit_limit * 100.0) if credit_limit > 0 else 0.0
        emergency_months = (current_savings / essential_expenses) if essential_expenses > 0 else 0.0
        cash_surplus = income - essential_expenses - lifestyle_expenses - emi
        cash_surplus_ratio = cash_surplus / income

        # Stress Score Heuristic with noise
        stress_score = 0.0
        if credit_utilization > 50.0:
            stress_score += 2.5
        elif credit_utilization > 30.0:
            stress_score += 1.0

        if credit_card_debt > 20000 and credit_card_interest >= 30.0:
            stress_score += 2.0

        if emergency_months < 1.5:
            stress_score += 2.5
        elif emergency_months < 3.0:
            stress_score += 1.2

        if debt_to_income > 35.0:
            stress_score += 2.5
        elif debt_to_income > 20.0:
            stress_score += 1.0

        if expense_ratio > 80.0:
            stress_score += 2.5
        elif expense_ratio > 70.0:
            stress_score += 1.2

        if savings_rate < 5.0:
            stress_score += 1.5

        if cash_surplus < 0:
            stress_score += 3.0

        # Add Gaussian random perturbation
        stress_score += np.random.normal(0, 0.5)

        # Binary label: 1 = Financial Stress / High Risk, 0 = Healthy
        financial_stress = 1 if stress_score >= 4.0 else 0

        records.append({
            "income": income,
            "essential_expenses": essential_expenses,
            "lifestyle_expenses": lifestyle_expenses,
            "monthly_savings": monthly_savings,
            "current_savings": current_savings,
            "credit_card_debt": credit_card_debt,
            "credit_limit": credit_limit,
            "credit_card_interest": credit_card_interest,
            "loan_balance": loan_balance,
            "loan_interest": loan_interest,
            "emi": emi,
            "savings_rate": round(savings_rate, 2),
            "expense_ratio": round(expense_ratio, 2),
            "debt_to_income": round(debt_to_income, 2),
            "credit_utilization": round(credit_utilization, 2),
            "emergency_months": round(emergency_months, 2),
            "cash_surplus_ratio": round(cash_surplus_ratio, 4),
            "financial_stress": financial_stress
        })

    df = pd.DataFrame(records)
    df.to_csv(output_path, index=False)
    print(f"Generated synthetic dataset with {len(df)} rows. Saved to {output_path}")
    return df


if __name__ == "__main__":
    cur_dir = os.path.dirname(os.path.abspath(__file__))
    out_file = os.path.join(cur_dir, "synthetic_financial_data.csv")
    generate_synthetic_financial_dataset(output_path=out_file)
