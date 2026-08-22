from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any

from models import (
    FinancialProfile,
    AnalysisResponse,
    DebtPlanResponse,
    SimulationInput,
    SimulationResponse,
    ProjectionResponse,
    RiskPredictionResponse,
    AdvisorRequest,
    AdvisorResponse,
)
import financial_engine
import recommendation_engine
import debt_optimizer
import simulator
import projection_engine
from ml.predictor import predict_financial_stress
from rag.advisor import generate_advisor_response

app = FastAPI(
    title="FinWise AI - Financial Health & Debt Management Engine",
    description="AI-powered Financial Health, Debt Optimization, Risk Prediction, and Grounded Advisory API.",
    version="1.0.0"
)

# CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for local hackathon demo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "FinWise AI API",
        "version": "1.0.0"
    }


@app.post("/analyze", response_model=AnalysisResponse)
def analyze_financial_health(profile: FinancialProfile):
    try:
        metrics = financial_engine.calculate_metrics(profile)
        score, status, score_breakdown, explanation = financial_engine.calculate_health_score(metrics, profile)
        summary = financial_engine.calculate_summary(profile)
        risks = recommendation_engine.detect_risks_and_insights(profile, metrics)
        recommendations = recommendation_engine.generate_actionable_recommendations(profile, metrics)

        return AnalysisResponse(
            health_score=score,
            status=status,
            score_breakdown=score_breakdown,
            metrics=metrics,
            summary=summary,
            risks=risks,
            recommendations=recommendations,
            score_explanation=explanation
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Financial analysis error: {str(e)}")


@app.post("/predict-risk", response_model=RiskPredictionResponse)
def predict_risk(profile: FinancialProfile):
    try:
        return predict_financial_stress(profile)
    except Exception as e:
        return RiskPredictionResponse(
            available=False,
            risk_probability=50.0,
            risk_level="Moderate",
            risk_factors=["Model inference unavailable"]
        )


@app.post("/debt-plan", response_model=DebtPlanResponse)
def get_debt_plan(profile: FinancialProfile, extra_payment: float = 5000.0):
    try:
        return debt_optimizer.calculate_debt_plan(profile, extra_monthly_payment=extra_payment)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Debt optimization error: {str(e)}")


@app.post("/simulate", response_model=SimulationResponse)
def simulate_changes(input_data: SimulationInput):
    try:
        return simulator.run_simulation(input_data.financial_profile, input_data.changes)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Simulation error: {str(e)}")


@app.post("/project", response_model=ProjectionResponse)
def project_trajectory(profile: FinancialProfile):
    try:
        return projection_engine.calculate_projection(profile)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Projection error: {str(e)}")


@app.post("/advisor", response_model=AdvisorResponse)
def consult_advisor(request: AdvisorRequest):
    try:
        return generate_advisor_response(
            question=request.question,
            profile=request.financial_profile,
            analysis_cache=request.analysis
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Advisor error: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
