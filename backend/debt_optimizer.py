from typing import List, Dict, Tuple
from models import FinancialProfile, DebtItem, DebtPlanResponse


def calculate_debt_plan(profile: FinancialProfile, extra_monthly_payment: float = 5000.0) -> DebtPlanResponse:
    """
    Simulates Debt Avalanche optimization strategy.
    Prioritizes debts with highest APR first to minimize total interest paid.
    """
    debts = []
    
    if profile.credit_card_debt > 0:
        # Standard credit card minimum payment: ~5% of balance, minimum ₹1,500
        min_cc = max(1500.0, profile.credit_card_debt * 0.05)
        debts.append({
            "name": "Credit Card",
            "balance": float(profile.credit_card_debt),
            "interest": float(profile.credit_card_interest if profile.credit_card_interest > 0 else 36.0),
            "min_payment": min_cc
        })
        
    if profile.loan_balance > 0:
        min_loan = float(profile.emi if profile.emi > 0 else profile.loan_balance * 0.05)
        debts.append({
            "name": "Personal Loan",
            "balance": float(profile.loan_balance),
            "interest": float(profile.loan_interest if profile.loan_interest > 0 else 14.0),
            "min_payment": min_loan
        })

    # Zero debt case
    if not debts:
        return DebtPlanResponse(
            strategy="Debt-Free",
            is_debt_free=True,
            priority=[],
            current_months=0,
            optimized_months=0,
            current_interest=0.0,
            optimized_interest=0.0,
            interest_saved=0.0,
            message="You're Debt-Free! 🎉 Your next focus can be strengthening your emergency fund and increasing long-term savings."
        )

    # Sort debts by APR descending (Debt Avalanche)
    debts_sorted = sorted(debts, key=lambda d: d["interest"], reverse=True)
    priority_list = [
        DebtItem(
            name=d["name"],
            balance=round(d["balance"], 2),
            interest=round(d["interest"], 2),
            min_payment=round(d["min_payment"], 2),
            priority=i + 1
        )
        for i, d in enumerate(debts_sorted)
    ]

    # 1. Simulate Current / Baseline Strategy
    current_months, current_interest = simulate_payoff(
        debts=debts_sorted,
        extra_payment=0.0,
        strategy="baseline"
    )

    # 2. Simulate Optimized Avalanche Strategy with extra payment
    optimized_months, optimized_interest = simulate_payoff(
        debts=debts_sorted,
        extra_payment=extra_monthly_payment,
        strategy="avalanche"
    )

    interest_saved = max(0.0, current_interest - optimized_interest)

    return DebtPlanResponse(
        strategy="Debt Avalanche",
        is_debt_free=False,
        priority=priority_list,
        current_months=int(current_months),
        optimized_months=int(optimized_months),
        current_interest=round(current_interest, 2),
        optimized_interest=round(optimized_interest, 2),
        interest_saved=round(interest_saved, 2),
        message=f"By prioritizing your highest-interest debt first and allocating an extra ₹{extra_monthly_payment:,.0f}/mo, you will save ₹{interest_saved:,.0f} in interest and become debt-free {current_months - optimized_months} months earlier!"
    )


def simulate_payoff(debts: List[Dict], extra_payment: float = 0.0, strategy: str = "avalanche") -> Tuple[int, float]:
    """
    Simulates monthly amortisation loop for debt repayment.
    Returns: (months_to_debt_free, total_interest_paid)
    """
    # Deep copy debt state
    current_debts = [
        {
            "name": d["name"],
            "balance": float(d["balance"]),
            "interest": float(d["interest"]),
            "min_payment": float(d["min_payment"])
        }
        for d in debts
    ]
    
    # Sort for avalanche
    if strategy == "avalanche":
        current_debts = sorted(current_debts, key=lambda x: x["interest"], reverse=True)

    months = 0
    total_interest = 0.0
    max_months = 180  # 15 years safeguard

    while any(d["balance"] > 0.01 for d in current_debts) and months < max_months:
        months += 1
        
        # Step 1: Accrue monthly interest on each active debt
        for d in current_debts:
            if d["balance"] > 0:
                monthly_rate = (d["interest"] / 100.0) / 12.0
                interest_charge = d["balance"] * monthly_rate
                total_interest += interest_charge
                d["balance"] += interest_charge

        # Step 2: Apply required minimum payments
        available_extra = extra_payment
        for d in current_debts:
            if d["balance"] > 0:
                payment = min(d["min_payment"], d["balance"])
                d["balance"] -= payment

        # Step 3: Direct extra payment + rolled over payments to target debt
        for d in current_debts:
            if d["balance"] > 0 and available_extra > 0:
                extra_applied = min(available_extra, d["balance"])
                d["balance"] -= extra_applied
                available_extra -= extra_applied

    return max(1, months), total_interest
