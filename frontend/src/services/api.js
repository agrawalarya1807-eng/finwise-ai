const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

/**
 * Checks backend health status
 */
export async function checkHealth() {
  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    if (!res.ok) throw new Error("Health check failed");
    return await res.json();
  } catch (err) {
    console.error("Health check error:", err);
    return { status: "offline", error: err.message };
  }
}

/**
 * Core Financial Analysis (Tier 1)
 */
export async function analyzeFinances(profile) {
  const payload = sanitizeProfile(profile);
  const res = await fetch(`${API_BASE_URL}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || "Failed to analyze financial profile");
  }

  return await res.json();
}

/**
 * Machine Learning Financial Stress Prediction (Tier 3)
 */
export async function predictRisk(profile) {
  try {
    const payload = sanitizeProfile(profile);
    const res = await fetch(`${API_BASE_URL}/predict-risk`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error("ML Risk prediction request failed");
    return await res.json();
  } catch (err) {
    console.warn("ML Risk API fallback:", err);
    return {
      available: false,
      risk_probability: 50.0,
      risk_level: "Moderate",
      risk_factors: ["ML model offline, showing default benchmark"],
      disclaimer: "This estimate complements the Financial Health Score."
    };
  }
}

/**
 * Debt Avalanche Strategy Plan (Tier 2)
 */
export async function getDebtPlan(profile, extraPayment = 5000) {
  const payload = sanitizeProfile(profile);
  const url = `${API_BASE_URL}/debt-plan?extra_payment=${encodeURIComponent(extraPayment)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || "Failed to generate debt optimization plan");
  }

  return await res.json();
}

/**
 * What-If Financial Simulator (Tier 2)
 */
export async function simulateChanges(profile, changes) {
  const payload = {
    financial_profile: sanitizeProfile(profile),
    changes: {
      reduce_lifestyle_spending: Number(changes.reduce_lifestyle_spending || 0),
      extra_debt_payment: Number(changes.extra_debt_payment || 0),
      additional_savings: Number(changes.additional_savings || 0)
    }
  };

  const res = await fetch(`${API_BASE_URL}/simulate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || "Failed to run financial simulation");
  }

  return await res.json();
}

/**
 * 12-Month Net Worth & Trajectory Projection (Tier 2)
 */
export async function getProjections(profile) {
  const payload = sanitizeProfile(profile);
  const res = await fetch(`${API_BASE_URL}/project`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || "Failed to calculate trajectory projection");
  }

  return await res.json();
}

/**
 * Grounded RAG AI Financial Advisor (Tier 4)
 */
export async function consultAdvisor(question, profile, analysis = null) {
  try {
    const payload = {
      question,
      financial_profile: sanitizeProfile(profile),
      analysis: analysis || null
    };

    const res = await fetch(`${API_BASE_URL}/advisor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || "AI Advisor response failed");
    }

    return await res.json();
  } catch (err) {
    console.error("AI Advisor error:", err);
    // Return grounded fallback directly
    return {
      answer: `### Advisor Note\n\nI was unable to connect to the live AI service (${err.message}). However, based on your current score, prioritizing high-interest credit card debt (36% APR) and maintaining an emergency buffer of at least 3 months are your key financial priorities.`,
      retrieved_contexts: [],
      sources: ["System Diagnostics"]
    };
  }
}

/**
 * Helper to ensure numeric types are sent cleanly
 */
function sanitizeProfile(profile) {
  return {
    income: Number(profile.income || 0),
    essential_expenses: Number(profile.essential_expenses || 0),
    lifestyle_expenses: Number(profile.lifestyle_expenses || 0),
    monthly_savings: Number(profile.monthly_savings || 0),
    current_savings: Number(profile.current_savings || 0),
    credit_card_debt: Number(profile.credit_card_debt || 0),
    credit_limit: Number(profile.credit_limit || 0),
    credit_card_interest: Number(profile.credit_card_interest || 0),
    loan_balance: Number(profile.loan_balance || 0),
    loan_interest: Number(profile.loan_interest || 0),
    emi: Number(profile.emi || 0)
  };
}
