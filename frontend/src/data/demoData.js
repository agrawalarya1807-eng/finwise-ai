/**
 * Demo Profile — Meet Riya (Prompt specified profile)
 * 
 * Income: ₹80,000
 * Essential Expenses: ₹30,000 (Rent, groceries, utilities)
 * Lifestyle Expenses: ₹18,000 (Dining, shopping, subscriptions)
 * Monthly Savings: ₹8,000 (10% savings rate)
 * Current Savings: ₹90,000 (3 months emergency buffer)
 * Credit Card Debt: ₹60,000 @ 36% APR (Credit limit: ₹1,00,000, Utilization: 60%)
 * Personal Loan: ₹1,20,000 @ 14% APR (Monthly EMI: ₹12,000)
 */
export const RIYA_DEMO_PROFILE = {
  income: 80000,
  essential_expenses: 30000,
  lifestyle_expenses: 18000,
  monthly_savings: 8000,
  current_savings: 90000,
  credit_card_debt: 60000,
  credit_limit: 100000,
  credit_card_interest: 36,
  loan_balance: 120000,
  loan_interest: 14,
  emi: 12000
};

export const BLANK_PROFILE = {
  income: "",
  essential_expenses: "",
  lifestyle_expenses: "",
  monthly_savings: "",
  current_savings: "",
  credit_card_debt: "",
  credit_limit: "",
  credit_card_interest: "",
  loan_balance: "",
  loan_interest: "",
  emi: ""
};

export const DEMO_STORY = {
  name: "Riya",
  role: "Software Professional",
  story: "Riya earns ₹80,000/month. She saves ₹8,000/mo, but carries ₹60k in 36% APR credit card debt and ₹1.2L in a personal loan. FinWise AI diagnoses her 58/100 score, prioritizes her debt avalanche to save ₹10,200+, simulates a habit tweak to reach a 72 score in 9 months, and answers questions with grounded RAG intelligence."
};
