# FinWise AI — Explainable Financial Intelligence System

> **Your Money. Understood. Optimized. Future-Ready.**

FinWise AI is a complete, polished, responsive full-stack **AI-Powered Financial Health and Debt Management Advisor** built for hackathon demonstration.

---

## 1. Problem & Product Philosophy

Most personal finance applications answer a backward-looking question:
> *"Where did my money go?"*

**FinWise AI** transforms this into a forward-looking, actionable question:
> **"What is wrong with my finances, what should I do about it, and what happens if I follow that advice?"**

The user experience follows a 5-stage explainable journey:

$$\text{DIAGNOSE} \longrightarrow \text{EXPLAIN} \longrightarrow \text{PRESCRIBE} \longrightarrow \text{SIMULATE} \longrightarrow \text{IMPROVE}$$

1. **DIAGNOSE**: Analyze complete cash flow, liabilities, liquid reserves, and revolving debt exposure.
2. **EXPLAIN**: Reveal exactly why financial health is strong or weak through a transparent 100-point score breakdown.
3. **PRESCRIBE**: Generate a mathematically optimal debt payoff strategy using the **Debt Avalanche** method.
4. **SIMULATE**: Test discretionary spending reductions and extra debt payments with real-time what-if recalculation.
5. **IMPROVE**: Showcase measurable before-and-after score jumps, timeline accelerations, and interest savings.

---

## 2. Technical Architecture

FinWise AI implements a **5-Layer Hybrid Financial Intelligence Architecture**:

```text
                                  FINWISE AI
                                       │
                      ┌────────────────┴────────────────┐
                      ▼                                 ▼
              FRONTEND (React + Vite)           BACKEND (FastAPI)
              • Tailwind CSS (Fintech tokens)   • Pydantic validation
              • Recharts (Donut, Line)          • Python modular engines
              • Lucide React Icons              • Uvicorn async server
                      │                                 │
                      └────────────────┬────────────────┘
                                       │
                      ┌────────────────┴────────────────┐
                      ▼                                 ▼
             FINANCIAL ENGINE                   AI / ML LAYER
             • Deterministic Health Score       • XGBoost Classifier (ML)
             • Heuristic Risk Detector          • Synthetic Dataset (3,500 profiles)
             • Avalanche Debt Optimizer         • Vector Knowledge Index
             • What-If Simulator                • Grounded RAG AI Coach
             • 12-Month Projection Engine       • Gemini / OpenAI integration
```

### Layer Breakdown
- **Layer 1 — Deterministic Financial Intelligence**: Pure Python mathematical calculations for Savings Rate, EMI Burden, Credit Utilization, Emergency Runway, Cash Surplus, and the 100-Point Health Score.
- **Layer 2 — Optimization & Simulation**: Debt Avalanche amortization algorithms and real-time What-If habit scenario modeling.
- **Layer 3 — Machine Learning**: XGBoost binary classifier (92.5% accuracy, 0.984 ROC-AUC) trained on synthetic financial profiles to predict financial stress probability.
- **Layer 4 — Knowledge Intelligence**: Semantic vector indexing of curated educational guidance on emergency funds, credit utilization, budgeting, and debt management.
- **Layer 5 — Generative AI / RAG**: Grounded AI assistant that translates pre-verified engine calculations and domain knowledge into plain-English conversational advice with zero mathematical hallucinations.

---

## 3. Key Features

- **100-Point Financial Health Score**: Evaluated across 5 transparent pillars (Savings Rate: 25 pts, Debt Burden: 25 pts, Emergency Buffer: 20 pts, Expense Ratio: 15 pts, Credit Utilization: 15 pts).
- **Interactive Score Explainability**: Inspect exactly where points were lost and identify the highest-leverage growth opportunities.
- **Summary & Vital Signs Cards**: Real-time tracking of Income, Expenses, Savings, Total Liabilities, and 5 core financial vital signs with Indian Rupee formatting (`₹`).
- **Where Your Money Goes (Donut Chart)**: Recharts visualization of monthly cash outflows and remaining surplus.
- **Automated Rule Engine Insights**: Prioritized risk detection flags (High-Interest Debt, Credit Utilization > 50%, Emergency Fund Deficit, Negative Cash Flow) with expandable *"Why this recommendation?"* explainers.
- **AI Financial Risk Assessment**: XGBoost machine learning estimate with transparent feature drivers and clear complementary positioning.
- **Smart Debt Optimizer (Debt Avalanche)**: Prioritizes highest-APR liabilities first (e.g. 36% Credit Card before 14% Personal Loan), highlighting total interest saved and accelerated payoff dates. Handles zero-debt profiles gracefully.
- **What-If Habit Simulator**: Interactive sliders to model lifestyle spending reductions, extra debt repayments, and additional monthly savings.
- **Before vs. Optimized Scorecard**: High-impact side-by-side comparison table showing score jumps (58 → 72), debt-free acceleration (14 mo → 9 mo), and interest savings (₹31.2k → ₹21k).
- **12-Month Trajectory Projection**: Recharts line chart mapping net worth trajectory for Current Path vs FinWise Plan.
- **Personalized Action Plan**: Ranked, interactive next-best-moves checklist with tangible impact indicators.
- **Grounded RAG AI Assistant**: Conversational AI coach with clickable prompt chips (*"Can I afford a ₹70,000 phone?"*, *"Why pay credit card before personal loan?"*) answering strictly using verified engine calculations and retrieved domain context.

---

## 4. Multi-Tier Graceful Degradation (Hackathon Resilience)

| Tier | Component | Status & Fallback Strategy |
| :--- | :--- | :--- |
| **Tier 1 (Core)** | Financial Form, Health Score, Vital Signs, Smart Insights | 100% Deterministic Python, offline capable |
| **Tier 2 (Optimization)** | Debt Avalanche, What-If Simulator, 12-Month Projections | 100% Deterministic Python, instant recalculation |
| **Tier 3 (ML)** | XGBoost Financial Stress Model | Loads trained artifact; falls back to probabilistic heuristic |
| **Tier 4 (RAG / AI)** | Grounded AI Coach | Uses Gemini / OpenAI if API key set; falls back to deterministic expert synthesis |

---

## 5. Quick Start Guide

### Prerequisites
- Python 3.9+
- Node.js 18+ and npm

### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# (Optional) Set your API key for live Gemini/OpenAI generation in backend/.env
export GEMINI_API_KEY="your_gemini_api_key"

# Train the ML model and build the RAG knowledge index
python ml/train_model.py
python rag/build_index.py

# Launch FastAPI server
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### Running Backend Automated Tests
```bash
cd backend
source venv/bin/activate
python test_all_endpoints.py
```

---

## 6. Hackathon 90-Second Demo Script ("Meet Riya")

1. **Step 1 — Load Profile**: Click the **"Use Demo Profile (Riya)"** button.
   - Income: ₹80,000/mo
   - Expenses: ₹30,000 (Essentials) + ₹18,000 (Lifestyle)
   - Savings: ₹8,000/mo (₹90,000 current liquid reserves)
   - Liabilities: ₹60,000 @ 36% APR Credit Card (₹1,00,000 limit) + ₹1,20,000 @ 14% APR Loan (₹12,000 EMI)
2. **Step 2 — Diagnose**: Click **"Analyze My Finances"**. Observe the rotating diagnostic progress indicator and enter the dashboard.
3. **Step 3 — Explain**: Point to the **58 / 100 Health Score (Needs Attention)**. Expand the pillar breakdown to show that high credit utilization (60%) and 10% savings rate are the primary point drains.
4. **Step 4 — ML Risk Assessment**: Highlight the **AI Financial Risk Assessment** (XGBoost model predicting high financial stress risk due to 36% APR debt and high utilization).
5. **Step 5 — Prescribe**: Scroll to the **Smart Debt Strategy**. Explain the Debt Avalanche strategy: attacking the 36% credit card first saves **₹10,200+ in interest** and clears debt **5 months earlier**.
6. **Step 6 — Simulate**: Move the **Reduce Lifestyle Spending** slider by ₹5,000 and **Extra Debt Payment** by ₹5,000 (or click *Riya's Fast-Track*).
7. **Step 7 — Improve**: Observe the **Before vs. Optimized Trajectory**:
   - Score: **58 → 72 (+14 pts)**
   - Debt-Free: **14 months → 9 months**
   - Interest: **₹31,200 → ₹21,000**
   - Annual Savings: **₹96,000 → ₹1,56,000**
8. **Step 8 — Grounded RAG Assistant**: In *Ask FinWise AI*, click *"Why should Riya pay her credit card before her personal loan?"* or *"Can I afford a ₹70,000 phone?"*. Watch the assistant provide a grounded, practical explanation using verified numbers and domain principles.

---

## 7. Disclaimer

*FinWise AI is an educational prototype built for hackathon evaluation. Its outputs are calculated estimates based on user-provided inputs and established financial planning heuristics, and should not be construed as regulated professional financial, legal, or investment advice.*
