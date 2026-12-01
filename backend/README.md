# AE Projects — FastAPI Backend

Backend API for **ABHYSHIV Engineering & Projects Pvt. Ltd.** (`aeprojects.in`), handling customer enquiry validation, PostgreSQL persistence, rate limiting, and optional post-commit email notifications.

## Endpoints

| Method | Path | Purpose | Access |
|---|---|---|---|
| `GET` | `/` | API identity | Public |
| `GET` | `/api/v1/health` | Liveness and database connectivity check | Public |
| `POST` | `/api/v1/enquiries` | Validate and store customer enquiry | Public (rate-limited) |

No public endpoints exist to read or list stored enquiries.

## Local Setup (Windows PowerShell)

```powershell
cd backend
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\pip.exe install -r requirements.txt
Copy-Item .env.example .env
```

Edit `.env` with your local PostgreSQL connection string (`DATABASE_URL=postgresql+psycopg://USER:PASSWORD@localhost:5432/aeprojects`) and run Alembic migrations:

```powershell
.\.venv\Scripts\alembic.exe upgrade head
.\.venv\Scripts\uvicorn.exe app.main:app --reload
```

Local URLs (when `APP_ENV != production`):
- API root: `http://127.0.0.1:8000/`
- Swagger UI: `http://127.0.0.1:8000/docs`
- Health check: `http://127.0.0.1:8000/api/v1/health`

## Running Tests

```powershell
cd backend
.\.venv\Scripts\pytest.exe -v
```

## Production Notes

- **Migrations:** Run `alembic upgrade head` as a controlled release step before starting the ASGI server (`uvicorn app.main:app --host 0.0.0.0 --port $PORT`).
- **CORS:** Set `FRONTEND_ORIGINS` to exact origins (e.g. `https://aeprojects.in,https://www.aeprojects.in`). Never use `*` in production.
- **Rate Limiting:** The included sliding-window limiter is in-memory for single-instance deployments. Use a Redis-backed limiter when running multiple worker processes or instances.
- **Email Notifications:** `EMAIL_ENABLED=false` by default. Wire `_dispatch_provider_message` in `app/services/email_service.py` once an approved email provider and verified sender domain (`SPF`/`DKIM`/`DMARC`) are configured.
- **Backups:** Rely on managed PostgreSQL automated backups and test restore procedures before go-live.
