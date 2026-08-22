import requests
import json
import time

BASE_URL = "http://localhost:8000"

RIYA_PROFILE = {
    "income": 80000,
    "essential_expenses": 30000,
    "lifestyle_expenses": 18000,
    "current_savings": 90000,
    "monthly_savings": 8000,
    "credit_card_debt": 60000,
    "credit_limit": 100000,
    "credit_card_interest": 36,
    "loan_balance": 120000,
    "loan_interest": 14,
    "emi": 12000
}


def run_tests():
    print("Testing FinWise AI Endpoints...")

    # 1. Health
    res = requests.get(f"{BASE_URL}/health")
    assert res.status_code == 200, f"Health check failed: {res.text}"
    print("✅ /health passed:", res.json())

    # 2. Analyze
    res = requests.post(f"{BASE_URL}/analyze", json=RIYA_PROFILE)
    assert res.status_code == 200, f"Analyze failed: {res.text}"
    data = res.json()
    print(f"✅ /analyze passed: Health Score = {data['health_score']}, Status = {data['status']}")
    print(f"   Breakdown: {data['score_breakdown']}")
    
    bd = data["score_breakdown"]
    expected_sum = bd["savings"] + bd["debt"] + bd["emergency"] + bd["spending"] + bd["credit"]
    assert data["health_score"] == expected_sum, f"Expected {expected_sum}, got {data['health_score']}"
    assert data["status"] == "Needs Attention"
    assert data["metrics"]["credit_utilization"] == 60.0
    assert data["metrics"]["emergency_months"] == 3.0
    assert data["metrics"]["cash_surplus"] == 20000.0

    # 3. Predict Risk (ML)
    res = requests.post(f"{BASE_URL}/predict-risk", json=RIYA_PROFILE)
    assert res.status_code == 200, f"Predict Risk failed: {res.text}"
    ml_data = res.json()
    print(f"✅ /predict-risk passed: Stress Probability = {ml_data['risk_probability']}%, Level = {ml_data['risk_level']}")

    # 4. Debt Plan
    res = requests.post(f"{BASE_URL}/debt-plan?extra_payment=5000", json=RIYA_PROFILE)
    assert res.status_code == 200, f"Debt Plan failed: {res.text}"
    debt_data = res.json()
    print(f"✅ /debt-plan passed: Strategy = {debt_data['strategy']}, Saved = ₹{debt_data['interest_saved']:,.0f}, Months = {debt_data['current_months']} -> {debt_data['optimized_months']}")

    # 5. Simulate
    sim_input = {
        "financial_profile": RIYA_PROFILE,
        "changes": {
            "reduce_lifestyle_spending": 5000,
            "extra_debt_payment": 5000,
            "additional_savings": 0
        }
    }
    res = requests.post(f"{BASE_URL}/simulate", json=sim_input)
    assert res.status_code == 200, f"Simulate failed: {res.text}"
    sim_data = res.json()
    print(f"✅ /simulate passed: Score Jump = {sim_data['before']['health_score']} -> {sim_data['after']['health_score']}, Debt Months = {sim_data['before']['debt_free_months']} -> {sim_data['after']['debt_free_months']}")

    # 6. Project
    res = requests.post(f"{BASE_URL}/project", json=RIYA_PROFILE)
    assert res.status_code == 200, f"Project failed: {res.text}"
    proj_data = res.json()
    print(f"✅ /project passed: {len(proj_data['points'])} milestones generated")

    # 7. AI Advisor
    adv_input = {
        "question": "Why should Riya pay her credit card before her personal loan?",
        "financial_profile": RIYA_PROFILE,
        "analysis": data
    }
    res = requests.post(f"{BASE_URL}/advisor", json=adv_input)
    assert res.status_code == 200, f"Advisor failed: {res.text}"
    adv_data = res.json()
    print(f"✅ /advisor passed! Sources: {adv_data['sources']}")
    print(f"   Advisor Answer Preview: {adv_data['answer'][:160]}...")

    print("\n🎉 ALL 7 ENDPOINTS PASSED FLAWLESSLY!")


if __name__ == "__main__":
    run_tests()
