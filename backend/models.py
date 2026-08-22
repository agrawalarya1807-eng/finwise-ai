from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any


class FinancialProfile(BaseModel):
    income: float = Field(..., ge=0, description="Monthly Gross Income in INR")
    essential_expenses: float = Field(..., ge=0, description="Essential living expenses (rent, groceries, utilities)")
    lifestyle_expenses: float = Field(..., ge=0, description="Discretionary/lifestyle spending")
    monthly_savings: float = Field(..., ge=0, description="Amount saved each month")
    current_savings: float = Field(..., ge=0, description="Total current liquid savings")
    credit_card_debt: float = Field(0.0, ge=0, description="Revolving credit card debt")
    credit_limit: float = Field(0.0, ge=0, description="Total credit limit across cards")
    credit_card_interest: float = Field(0.0, ge=0, description="Credit card APR percentage")
    loan_balance: float = Field(0.0, ge=0, description="Outstanding balance on loans")
    loan_interest: float = Field(0.0, ge=0, description="Loan APR percentage")
    emi: float = Field(0.0, ge=0, description="Total monthly loan EMI payment")


class ScoreBreakdown(BaseModel):
    savings: int = Field(..., ge=0, le=25, description="Score for savings rate (max 25)")
    debt: int = Field(..., ge=0, le=25, description="Score for debt burden (max 25)")
    emergency: int = Field(..., ge=0, le=20, description="Score for emergency fund (max 20)")
    spending: int = Field(..., ge=0, le=15, description="Score for expense ratio (max 15)")
    credit: int = Field(..., ge=0, le=15, description="Score for credit utilization (max 15)")
    max_scores: Dict[str, int] = {
        "savings": 25,
        "debt": 25,
        "emergency": 20,
        "spending": 15,
        "credit": 15
    }


class VitalMetrics(BaseModel):
    savings_rate: float
    expense_ratio: float
    debt_to_income: float
    credit_utilization: float
    emergency_months: float
    cash_surplus: float


class FinancialSummary(BaseModel):
    income: float
    expenses: float
    monthly_savings: float
    total_debt: float


class RiskInsight(BaseModel):
    id: str
    title: str
    severity: str  # "CRITICAL", "HIGH", "MEDIUM", "LOW", "POSITIVE"
    explanation: str
    recommendation: str
    why_explanation: str


class AnalysisResponse(BaseModel):
    health_score: int
    status: str  # "Excellent", "Good", "Needs Attention", "Critical"
    score_breakdown: ScoreBreakdown
    metrics: VitalMetrics
    summary: FinancialSummary
    risks: List[RiskInsight]
    recommendations: List[str]
    score_explanation: str


class DebtItem(BaseModel):
    name: str
    balance: float
    interest: float
    min_payment: float
    priority: int


class DebtPlanResponse(BaseModel):
    strategy: str = "Debt Avalanche"
    is_debt_free: bool = False
    priority: List[DebtItem]
    current_months: int
    optimized_months: int
    current_interest: float
    optimized_interest: float
    interest_saved: float
    message: Optional[str] = None


class SimulationChanges(BaseModel):
    reduce_lifestyle_spending: float = Field(0.0, ge=0)
    extra_debt_payment: float = Field(0.0, ge=0)
    additional_savings: float = Field(0.0, ge=0)


class SimulationInput(BaseModel):
    financial_profile: FinancialProfile
    changes: SimulationChanges


class SimulationScenario(BaseModel):
    health_score: int
    savings_rate: float
    debt_free_months: int
    annual_savings: float
    interest_cost: float
    emergency_months: float
    cash_surplus: float


class SimulationResponse(BaseModel):
    before: SimulationScenario
    after: SimulationScenario
    improvements: Dict[str, Any]


class ProjectionPoint(BaseModel):
    month: int
    label: str
    current_net_worth: float
    optimized_net_worth: float
    current_debt: float
    optimized_debt: float
    current_savings: float
    optimized_savings: float


class ProjectionResponse(BaseModel):
    points: List[ProjectionPoint]
    summary_text: str


class RiskPredictionResponse(BaseModel):
    available: bool = True
    risk_probability: float
    risk_level: str  # "Low", "Moderate", "High", "Very High"
    risk_factors: List[str] = []
    disclaimer: str = "This ML estimate complements — rather than replaces — the transparent Financial Health Score."


class AdvisorRequest(BaseModel):
    question: str
    financial_profile: FinancialProfile
    analysis: Optional[Dict[str, Any]] = None


class AdvisorResponse(BaseModel):
    answer: str
    retrieved_contexts: List[str] = []
    metrics_used: Dict[str, Any] = {}
    sources: List[str] = []
