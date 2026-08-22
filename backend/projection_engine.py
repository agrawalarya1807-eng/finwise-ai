from typing import List
from models import FinancialProfile, ProjectionPoint, ProjectionResponse


def calculate_projection(
    profile: FinancialProfile,
    extra_monthly_savings: float = 5000.0,
    extra_monthly_debt_payment: float = 5000.0
) -> ProjectionResponse:
    """
    Generates a deterministic 12-month financial trajectory comparing
    the Current Path vs the FinWise Optimized Plan.
    """
    months_milestones = [0, 3, 6, 9, 12]
    labels = ["Now", "3 Mo", "6 Mo", "9 Mo", "12 Mo"]
    points: List[ProjectionPoint] = []

    # Initial state
    initial_savings = profile.current_savings
    initial_debt = profile.credit_card_debt + profile.loan_balance

    # Baseline monthly parameters
    base_monthly_savings = profile.monthly_savings
    base_monthly_debt_reduction = profile.emi + (profile.credit_card_debt * 0.05 if profile.credit_card_debt > 0 else 0)

    # Optimized monthly parameters (assuming modest spending optimization)
    opt_monthly_savings = base_monthly_savings + extra_monthly_savings
    opt_monthly_debt_reduction = base_monthly_debt_reduction + extra_monthly_debt_payment

    for m, label in zip(months_milestones, labels):
        # Current trajectory
        curr_savings = initial_savings + (base_monthly_savings * m)
        curr_debt = max(0.0, initial_debt - (base_monthly_debt_reduction * m * 0.85))  # account for interest drag
        curr_net = curr_savings - curr_debt

        # Optimized trajectory
        opt_savings = initial_savings + (opt_monthly_savings * m)
        opt_debt = max(0.0, initial_debt - (opt_monthly_debt_reduction * m * 0.95))  # lower interest drag with avalanche
        opt_net = opt_savings - opt_debt

        points.append(ProjectionPoint(
            month=m,
            label=label,
            current_net_worth=round(curr_net, 2),
            optimized_net_worth=round(opt_net, 2),
            current_debt=round(curr_debt, 2),
            optimized_debt=round(opt_debt, 2),
            current_savings=round(curr_savings, 2),
            optimized_savings=round(opt_savings, 2)
        ))

    net_gain_12m = points[-1].optimized_net_worth - points[-1].current_net_worth

    summary_text = (
        f"By following the FinWise Optimized Plan, your projected net financial position improves by "
        f"₹{net_gain_12m:,.0f} over the next 12 months through accelerated debt reduction and disciplined savings."
    )

    return ProjectionResponse(
        points=points,
        summary_text=summary_text
    )
