from typing import Tuple, Dict
from models import FinancialProfile, VitalMetrics, ScoreBreakdown, FinancialSummary


def calculate_metrics(profile: FinancialProfile) -> VitalMetrics:
    """Calculates vital financial metrics from the user's financial profile."""
    # Savings Rate: monthly_savings / income * 100
    savings_rate = (profile.monthly_savings / profile.income * 100.0) if profile.income > 0 else 0.0

    # Expense Ratio: (essential + lifestyle) / income * 100
    total_expenses = profile.essential_expenses + profile.lifestyle_expenses
    expense_ratio = (total_expenses / profile.income * 100.0) if profile.income > 0 else 0.0

    # EMI Burden (Debt to Income): emi / income * 100
    debt_to_income = (profile.emi / profile.income * 100.0) if profile.income > 0 else 0.0

    # Credit Utilization: credit_card_debt / credit_limit * 100
    if profile.credit_limit > 0:
        credit_utilization = (profile.credit_card_debt / profile.credit_limit * 100.0)
    else:
        credit_utilization = 0.0 if profile.credit_card_debt == 0 else 100.0

    # Emergency Fund Coverage: current_savings / essential_expenses (in months)
    if profile.essential_expenses > 0:
        emergency_months = profile.current_savings / profile.essential_expenses
    else:
        emergency_months = 12.0 if profile.current_savings > 0 else 0.0

    # Monthly Cash Surplus: income - essentials - lifestyle - emi
    cash_surplus = profile.income - profile.essential_expenses - profile.lifestyle_expenses - profile.emi

    return VitalMetrics(
        savings_rate=round(savings_rate, 2),
        expense_ratio=round(expense_ratio, 2),
        debt_to_income=round(debt_to_income, 2),
        credit_utilization=round(credit_utilization, 2),
        emergency_months=round(emergency_months, 2),
        cash_surplus=round(cash_surplus, 2)
    )


def calculate_health_score(metrics: VitalMetrics, profile: FinancialProfile) -> Tuple[int, str, ScoreBreakdown, str]:
    """
    Computes a transparent 100-point Financial Health Score.
    Breakdown:
      - Savings Rate: 25 pts
      - Debt Burden: 25 pts
      - Emergency Fund: 20 pts
      - Spending Behaviour: 15 pts
      - Credit Utilization: 15 pts
    """
    # 1. Savings Rate (25 pts)
    sr = metrics.savings_rate
    if sr >= 25.0:
        savings_pts = 25
    elif sr >= 20.0:
        savings_pts = 22
    elif sr >= 15.0:
        savings_pts = 18
    elif sr >= 10.0:
        savings_pts = 13
    elif sr >= 5.0:
        savings_pts = 7
    else:
        savings_pts = 2

    # 2. Debt Burden (25 pts)
    total_debt = profile.credit_card_debt + profile.loan_balance
    dti = metrics.debt_to_income
    if total_debt == 0 and profile.emi == 0:
        debt_pts = 25
    elif dti < 10.0:
        debt_pts = 25
    elif dti < 20.0:
        debt_pts = 22
    elif dti < 30.0:
        debt_pts = 17
    elif dti < 40.0:
        debt_pts = 10
    else:
        debt_pts = 4

    # 3. Emergency Fund (20 pts)
    em = metrics.emergency_months
    if em >= 6.0:
        emergency_pts = 20
    elif em >= 3.0:
        emergency_pts = 16
    elif em >= 1.0:
        emergency_pts = 8
    else:
        emergency_pts = 2

    # 4. Spending Behaviour / Expense Ratio (15 pts)
    er = metrics.expense_ratio
    if er < 50.0:
        spending_pts = 15
    elif er < 60.0:
        spending_pts = 12
    elif er < 70.0:
        spending_pts = 8
    elif er < 80.0:
        spending_pts = 4
    else:
        spending_pts = 1

    # 5. Credit Utilization (15 pts)
    cu = metrics.credit_utilization
    if profile.credit_card_debt == 0:
        credit_pts = 15
    elif cu < 20.0:
        credit_pts = 15
    elif cu < 30.0:
        credit_pts = 13
    elif cu < 50.0:
        credit_pts = 9
    elif cu < 70.0:
        credit_pts = 5
    else:
        credit_pts = 2

    total_score = savings_pts + debt_pts + emergency_pts + spending_pts + credit_pts

    # Classification
    if total_score >= 80:
        status = "Excellent"
        explanation = "Your finances are in outstanding shape with disciplined savings, low debt burden, and healthy emergency reserves."
    elif total_score >= 65:
        status = "Good"
        explanation = "Your financial position is sound with solid fundamentals, though there is room to optimize high-cost debt or boost savings."
    elif total_score >= 45:
        status = "Needs Attention"
        explanation = "Your finances are stable in some areas, but high-cost debt and low savings flexibility are limiting your financial health."
    else:
        status = "Critical"
        explanation = "Your financial health requires urgent intervention due to heavy debt burdens, low emergency buffers, or cash flow deficits."

    breakdown = ScoreBreakdown(
        savings=savings_pts,
        debt=debt_pts,
        emergency=emergency_pts,
        spending=spending_pts,
        credit=credit_pts
    )

    return total_score, status, breakdown, explanation


def calculate_summary(profile: FinancialProfile) -> FinancialSummary:
    """Calculates top-level monthly summary figures."""
    total_expenses = profile.essential_expenses + profile.lifestyle_expenses
    total_debt = profile.credit_card_debt + profile.loan_balance
    return FinancialSummary(
        income=round(profile.income, 2),
        expenses=round(total_expenses, 2),
        monthly_savings=round(profile.monthly_savings, 2),
        total_debt=round(total_debt, 2)
    )
