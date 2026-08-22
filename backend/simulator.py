from models import FinancialProfile, SimulationChanges, SimulationScenario, SimulationResponse
import financial_engine
import debt_optimizer


def run_simulation(profile: FinancialProfile, changes: SimulationChanges) -> SimulationResponse:
    """
    Applies hypothetical financial adjustments and recomputes the financial health
    score, debt payoff timelines, annual savings, and cash surplus using identical core formulas.
    """
    # --- BEFORE SCENARIO ---
    before_metrics = financial_engine.calculate_metrics(profile)
    before_score, _, _, _ = financial_engine.calculate_health_score(before_metrics, profile)
    before_debt_plan = debt_optimizer.calculate_debt_plan(profile, extra_monthly_payment=0.0)
    before_annual_savings = profile.monthly_savings * 12.0

    before_scenario = SimulationScenario(
        health_score=before_score,
        savings_rate=before_metrics.savings_rate,
        debt_free_months=before_debt_plan.current_months,
        annual_savings=round(before_annual_savings, 2),
        interest_cost=round(before_debt_plan.current_interest, 2),
        emergency_months=before_metrics.emergency_months,
        cash_surplus=before_metrics.cash_surplus
    )

    # --- AFTER SCENARIO ---
    # Apply adjustments
    new_lifestyle = max(0.0, profile.lifestyle_expenses - changes.reduce_lifestyle_spending)
    new_monthly_savings = profile.monthly_savings + changes.additional_savings

    adjusted_profile = FinancialProfile(
        income=profile.income,
        essential_expenses=profile.essential_expenses,
        lifestyle_expenses=new_lifestyle,
        monthly_savings=new_monthly_savings,
        current_savings=profile.current_savings,
        credit_card_debt=profile.credit_card_debt,
        credit_limit=profile.credit_limit,
        credit_card_interest=profile.credit_card_interest,
        loan_balance=profile.loan_balance,
        loan_interest=profile.loan_interest,
        emi=profile.emi
    )

    after_metrics = financial_engine.calculate_metrics(adjusted_profile)
    after_score, _, _, _ = financial_engine.calculate_health_score(after_metrics, adjusted_profile)
    
    # Extra payment for debt is passed to the avalanche optimizer
    total_extra_debt_payment = changes.extra_debt_payment
    after_debt_plan = debt_optimizer.calculate_debt_plan(
        profile,
        extra_monthly_payment=total_extra_debt_payment
    )
    after_annual_savings = adjusted_profile.monthly_savings * 12.0

    after_scenario = SimulationScenario(
        health_score=after_score,
        savings_rate=after_metrics.savings_rate,
        debt_free_months=after_debt_plan.optimized_months,
        annual_savings=round(after_annual_savings, 2),
        interest_cost=round(after_debt_plan.optimized_interest, 2),
        emergency_months=after_metrics.emergency_months,
        cash_surplus=after_metrics.cash_surplus
    )

    # Calculate improvements
    improvements = {
        "score_gain": after_score - before_score,
        "months_saved": max(0, before_debt_plan.current_months - after_debt_plan.optimized_months),
        "interest_saved": max(0.0, before_debt_plan.current_interest - after_debt_plan.optimized_interest),
        "additional_annual_savings": max(0.0, after_annual_savings - before_annual_savings)
    }

    return SimulationResponse(
        before=before_scenario,
        after=after_scenario,
        improvements=improvements
    )
