# Nirmalyam Insurance

Premium insurance & financial advisory website for **Nirmalyam Insurance** (Alathur, Palakkad, Kerala).

- **Frontend:** Next.js 16 · TypeScript · Tailwind CSS · Framer Motion (Vercel-ready)
- **Backend:** Django · Django REST Framework · JWT · PostgreSQL (Render-ready)

## Quick start — Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Demo dashboards (UI with sample data):

- Customer: [http://localhost:3000/login](http://localhost:3000/login) → redirects to `/dashboard`
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin)



## Quick start — Backend

Requires Python 3.11+ and PostgreSQL (SQLite works for local demo via default `DATABASE_URL`).

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API base: `http://127.0.0.1:8000/api/`

### Key endpoints


| Area                 | Path                                                                             |
| -------------------- | -------------------------------------------------------------------------------- |
| Auth                 | `POST /api/auth/token/`, `POST /api/accounts/register/`, `GET /api/accounts/me/` |
| Policies / Claims    | `/api/insurance/policies/`, `/api/insurance/claims/`                             |
| Leads / Appointments | `/api/insurance/leads/`, `/api/insurance/appointments/`                          |
| Service requests     | `/api/services/requests/`                                                        |
| Content              | `/api/content/blogs/`, `/api/content/faqs/`, `/api/content/testimonials/`        |




## Brand


| Token     | Value                           |
| --------- | ------------------------------- |
| Primary   | `#0B3C6D`                       |
| Secondary | `#16A34A`                       |
| Accent    | `#F59E0B`                       |
| Fonts     | Poppins (display), Inter (body) |




## Site features

- Premium homepage (hero, services, partners, calculators preview, claims timeline, testimonials, FAQ, blog, contact)
- Interactive calculators (health, vehicle, life, EMI, eligibility)
- AI insurance assistant + WhatsApp float
- Dark mode, search, SEO (`sitemap.xml`, `robots.txt`)
- Customer dashboard (policies, renewals, claims, docs, loans, passport, PAN, payments, tickets)
- Admin analytics dashboard with role-oriented modules
- Partner brands shown for **advisory comparison only** (not ownership/affiliation)

## Auth (JWT + Google)

1. Create an OAuth **Web client** in [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials)
2. Authorized JavaScript origins: `http://localhost:3000` (add production domain later)
3. Put the **same Client ID** in both env files:
   - `frontend/.env.local` → `NEXT_PUBLIC_GOOGLE_CLIENT_ID=....apps.googleusercontent.com`
   - `backend/.env` → `GOOGLE_CLIENT_ID=....apps.googleusercontent.com`
4. Restart Next.js and Django, then open `/login`

API: `POST /api/accounts/google/` with `{ "credential": "<google_id_token>" }`

## Deploy

- **Frontend (Vercel):** set root to `frontend`, add env from `.env.example`
- **Backend (Render):** use `render.yaml` or point a Web Service at `backend/` with `Procfile`

## Contact

- **Phone:** +91 62381 55582  
- **Location:** Alathur, Palakkad, Kerala, India  
- **Tagline:** Your Trusted Insurance & Financial Advisory Partner

