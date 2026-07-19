echo "# RUPEE" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/srinarayanipeddada/RUPEE.git
git push -u origin main.\venv\Scripts\python.exe manage.py runserver# RUPEE — AI-Powered Alternative Credit Assessment Platform

RUPEE evaluates financial health and repayment capacity using verified
transaction data (income, expenses, savings, transaction frequency,
stability) instead of relying solely on traditional credit bureau scores.

## Folder structure

```
RUPEE/
├── backend/                 Django REST Framework API
│   ├── rupee_backend/       Project settings, urls, wsgi/asgi
│   ├── accounts/            Custom User, FinancialProfile, Transaction, JWT auth
│   ├── creditscore/         Alternative credit scoring engine + API
│   ├── wallet/               Smart Wallet: balance, savings goals, AI tips
│   ├── analytics/            Dashboard aggregation endpoints
│   ├── assistant/            NLP financial assistant (intent + LLM fallback)
│   ├── dataset/               Synthetic dataset generator + optional ML trainer
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/                 React SPA
    ├── public/
    └── src/
        ├── api/               Axios client + JWT refresh interceptor
        ├── context/           AuthContext (login/register/logout)
        ├── components/        Navbar, ProtectedRoute, CreditGauge, LoanEligibilityIndicator
        ├── pages/             Home, Login, Register, Dashboard, NLPAssistant,
        │                      CreditAnalysis, SmartWallet, FinancialAnalytics
        └── styles/global.css
```

## Backend setup

```bash
cd backend
python -m venv venv && source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                                  # then edit DB creds / API keys
# For local development, use SQLite by default
# set USE_SQLITE=True in .env and leave DATABASE_URL commented out
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Optional: generate the synthetic dataset (500-1000 rows) and train a
scikit-learn model to replace the rule-based scoring engine:

```bash
cd dataset
python generate_synthetic_data.py --rows 800
python train_model.py
```

## Frontend setup

```bash
cd frontend
npm install
cp .env.example .env       # set REACT_APP_API_BASE_URL if backend isn't on https://www.rupee-ai.com/api
# For local development, uncomment the local backend URL in frontend/.env
npm start
```

The app runs at http://localhost:3000 and talks to the API at
https://www.rupee-ai.com/api by default.

## Getting a real www URL (deployment)

This build is pre-configured for two free hosts — swap in others (Railway,
Fly.io, Netlify, AWS) the same way, since it's just env vars.

**1. Backend → Render.com** (`backend/render.yaml` + `Procfile` already set up)
1. Push this repo to GitHub.
2. On Render: New → Blueprint → select the repo → it reads `backend/render.yaml`
   and provisions a web service + free database automatically.
3. Render gives you a URL like `https://rupee-backend.onrender.com`.
4. Update `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` env vars on Render once
   you know your frontend's final URL (step below).

**2. Frontend → Vercel** (`frontend/vercel.json` already set up)
1. On Vercel: New Project → import the same repo → set **Root Directory** to `frontend`.
2. Add an environment variable `REACT_APP_API_BASE_URL` = `https://www.rupee-ai.com/api`.
3. Deploy → Vercel gives you `https://rupee-app.vercel.app` (or add your own
domain, e.g. `www.rupee-ai.com`, under Project Settings → Domains).

**3. Custom domain setup**
- In Vercel, add `www.rupee-ai.com` as a custom domain for the frontend project.
- In Vercel, set the environment variable `REACT_APP_API_BASE_URL=https://www.rupee-ai.com/api`.
- On your DNS provider, add the records Vercel provides for `www.rupee-ai.com`.
- In Render, keep your backend service URL and update `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` to include `https://www.rupee-ai.com`.
- The current `frontend/vercel.json` rewrite sends `/api/*` requests to `https://rupee-backend.onrender.com/api/*` so the frontend can be served from `www.rupee-ai.com`.

**4. Close the loop:**
- Confirm Vercel is serving `https://www.rupee-ai.com`.
- Confirm Render backend is still available at `https://rupee-backend.onrender.com`.
- Ensure Render env vars include `CORS_ALLOWED_ORIGINS=https://www.rupee-ai.com` and `CSRF_TRUSTED_ORIGINS=https://www.rupee-ai.com`.
- Redeploy both services if you change environment values.

Free tiers on Render and Vercel may sleep when idle, so the first request after inactivity can take ~30s to wake up.

## Key API endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/auth/register/` | POST | Create account, returns JWT |
| `/api/auth/login/` | POST | JWT login |
| `/api/auth/me/` | GET | Current user |
| `/api/auth/profile/` | GET/PUT | Financial profile (income, expenses, savings...) |
| `/api/auth/transactions/` | GET/POST | Verified transactions |
| `/api/credit/generate/` | POST | Compute & store a new alternative credit score |
| `/api/credit/latest/` | GET | Latest score, risk level, loan eligibility |
| `/api/credit/history/` | GET | Score history for charts |
| `/api/wallet/` | GET/PUT | Wallet balance & monthly savings |
| `/api/wallet/goals/` | GET/POST | Savings goals |
| `/api/wallet/recommendation/` | GET | AI saving tip |
| `/api/analytics/dashboard/` | GET | Income/expense/savings trends + score history |
| `/api/assistant/chat/` | POST | NLP assistant (`{ "message": "..." }`) |

## Credit scoring logic

`backend/creditscore/scoring_engine.py` implements a transparent, weighted
rule-based model (income-to-expense ratio 30%, savings rate 25%, stability
20%, transaction frequency 15%, income level 10%) producing a 0-1000 score,
a risk band (low/medium/high), loan eligibility, and a recommended loan
amount. It's isolated behind `compute_credit_score()` so it can be swapped
for the trained scikit-learn model in `dataset/train_model.py` without
touching the API layer.
