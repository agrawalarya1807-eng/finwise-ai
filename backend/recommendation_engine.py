from typing import List
from models import FinancialProfile, VitalMetrics, RiskInsight


def detect_risks_and_insights(profile: FinancialProfile, metrics: VitalMetrics) -> List[RiskInsight]:
    """
    Evaluates financial indicators against rule-based heuristic criteria
    to generate prioritized, explainable risk insights and actionable recommendations.
    """
    insights: List[RiskInsight] = []

    # 1. Negative Cash Flow Deficit (CRITICAL)
    if metrics.cash_surplus < 0:
        insights.append(RiskInsight(
            id="negative_cash_flow",
            title="Monthly Cash Flow Deficit",
            severity="CRITICAL",
            explanation=f"You are currently spending ₹{abs(metrics.cash_surplus):,.0f} more each month than your total income.",
            recommendation="Immediately trim discretionary lifestyle spending to balance your monthly budget and stop debt accumulation.",
            why_explanation="A negative cash flow forces you to draw down emergency savings or borrow via credit cards, compounding interest costs rapidly."
        ))

    # 2. High Interest Credit Card Debt (HIGH)
    if profile.credit_card_debt > 0 and profile.credit_card_interest >= 25.0:
        insights.append(RiskInsight(
            id="high_interest_credit_card",
            title="High Interest Credit Card Debt",
            severity="HIGH",
            explanation=f"Your {profile.credit_card_interest:.1f}% APR credit-card balance (₹{profile.credit_card_debt:,.0f}) is currently your most expensive financial liability.",
            recommendation="Direct all available extra cash surplus toward this high-rate card using the Debt Avalanche method.",
            why_explanation=f"At {profile.credit_card_interest:.1f}% APR, finance charges drain substantial capital every month that could otherwise be growing in high-yield savings."
        ))

    # 3. High Credit Utilization (>50%)
    if metrics.credit_utilization > 50.0:
        insights.append(RiskInsight(
            id="high_credit_utilization",
            title="High Credit Utilization",
            severity="HIGH",
            explanation=f"You are currently utilizing {metrics.credit_utilization:.1f}% of your ₹{profile.credit_limit:,.0f} available credit limit.",
            recommendation="Aim to reduce revolving credit card balances below 30% (₹{0.3 * profile.credit_limit:,.0f}) to protect your credit profile.",
            why_explanation="Credit scoring models penalize utilization above 50% heavily as an indicator of potential liquidity stress."
        ))
    elif 30.0 <= metrics.credit_utilization <= 50.0:
        insights.append(RiskInsight(
            id="moderate_credit_utilization",
            title="Moderate Credit Utilization",
            severity="MEDIUM",
            explanation=f"Your credit card utilization is {metrics.credit_utilization:.1f}%, moderately above the recommended 30% ceiling.",
            recommendation="Target paying down credit card balances to bring utilization under 30%.",
            why_explanation="Keeping credit utilization below 30% optimizes your credit score and prevents revolving interest traps."
        ))

    # 4. Weak Emergency Fund
    if metrics.emergency_months < 1.0:
        target_6mo = profile.essential_expenses * 6
        insights.append(RiskInsight(
            id="critical_emergency_fund",
            title="Critical Emergency Buffer Deficit",
            severity="CRITICAL",
            explanation=f"Your current savings cover only {metrics.emergency_months:.1f} months of essential expenses.",
            recommendation=f"Prioritize building at least a 3-month basic safety buffer (Target: ₹{profile.essential_expenses * 3:,.0f}).",
            why_explanation="Having less than 1 month of essential expenses leaves you vulnerable to sudden medical, automotive, or job disruptions."
        ))
    elif metrics.emergency_months < 3.0:
        target_6mo = profile.essential_expenses * 6
        insights.append(RiskInsight(
            id="low_emergency_fund",
            title="Low Emergency Fund Coverage",
            severity="MEDIUM",
            explanation=f"Your liquid savings (₹{profile.current_savings:,.0f}) provide {metrics.emergency_months:.1f} months of emergency runway.",
            recommendation=f"Gradually build your safety reserve toward 6 months of essential expenses (Target: ₹{target_6mo:,.0f}).",
            why_explanation="A 3 to 6-month emergency reserve ensures peace of mind and prevents the need for emergency loans during unexpected life events."
        ))

    # 5. Excessive Spending / High Expense Ratio (>70%)
    if metrics.expense_ratio > 70.0:
        insights.append(RiskInsight(
            id="excessive_spending",
            title="High Monthly Expense Ratio",
            severity="HIGH" if metrics.expense_ratio > 80.0 else "MEDIUM",
            explanation=f"Total living and lifestyle expenses consume {metrics.expense_ratio:.1f}% of your monthly income.",
            recommendation="Look for 10-15% discretionary cuts across subscriptions, dining out, and shopping.",
            why_explanation="When fixed and lifestyle expenses exceed 70% of income, little financial flexibility remains to service debt or invest."
        ))

    # 6. Low Savings Rate (<10%)
    if metrics.savings_rate < 10.0 and metrics.cash_surplus >= 0:
        insights.append(RiskInsight(
            id="low_savings_rate",
            title="Savings Rate Opportunity",
            severity="MEDIUM",
            explanation=f"Your current savings rate is {metrics.savings_rate:.1f}%, below the healthy 15-20% standard.",
            recommendation="Automate recurring transfers to a dedicated savings or SIP account right after salary payday.",
            why_explanation="Systematic savings of 15-20% build wealth predictably through compounding and dollar-cost averaging."
        ))

    # 7. Positive reinforcement if doing great
    if not any(i.severity in ["CRITICAL", "HIGH"] for i in insights):
        if metrics.emergency_months >= 6.0:
            insights.append(RiskInsight(
                id="strong_emergency_buffer",
                title="Strong Emergency Runway",
                severity="POSITIVE",
                explanation=f"You have {metrics.emergency_months:.1f} months of essential expenses safely saved in liquid reserves.",
                recommendation="Maintain this safety net in high-yield liquid instruments.",
                why_explanation="A 6+ month emergency cushion shields your investments from having to be liquidated at unfavorable market prices."
            ))
        if profile.credit_card_debt == 0 and profile.loan_balance == 0:
            insights.append(RiskInsight(
                id="debt_free_status",
                title="100% Debt-Free Position",
                severity="POSITIVE",
                explanation="You carry zero revolving credit card or loan liabilities.",
                recommendation="Channel your strong monthly cash flow into diversified long-term wealth assets.",
                why_explanation="Zero debt burden means 100% of your earnings work directly for your future financial freedom."
            ))

    return insights


def generate_actionable_recommendations(profile: FinancialProfile, metrics: VitalMetrics) -> List[str]:
    """Generates ordered next best moves for the user."""
    actions: List[str] = []

    # Priority 1: Cash Flow stabilization if negative
    if metrics.cash_surplus < 0:
        actions.append(f"Stabilize monthly cash flow by reducing lifestyle spending by ₹{abs(metrics.cash_surplus):,.0f}/month.")

    # Priority 2: High Interest Credit Card Debt
    if profile.credit_card_debt > 0 and profile.credit_card_interest >= 20.0:
        actions.append(f"Attack High-Interest Debt: Redirect available surplus toward your {profile.credit_card_interest:.0f}% APR credit card.")

    # Priority 3: Credit Utilization
    if metrics.credit_utilization > 30.0:
        actions.append(f"Bring credit card utilization below 30% to improve your credit profile.")

    # Priority 4: Lifestyle Spending reduction
    if profile.lifestyle_expenses > 0.25 * profile.income:
        actions.append(f"Reduce Lifestyle Spending: Trim non-essential expenses by ₹3,000–₹5,000/month.")

    # Priority 5: Emergency fund building
    if metrics.emergency_months < 6.0:
        target = profile.essential_expenses * 6
        actions.append(f"Strengthen Emergency Savings: Target ₹{target:,.0f} (6 months of essentials).")

    # Priority 6: Boost Savings Rate
    if metrics.savings_rate < 20.0:
        actions.append(f"Boost Long-Term Savings: Scale monthly savings to 20% of income.")

    if not actions:
        actions.append("Continue maintaining disciplined spending and direct excess cash into diversified investments.")

    return actions
