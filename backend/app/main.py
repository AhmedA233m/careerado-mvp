from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.scheduler import start_scheduler

from app.routers.auth import router as auth_router
from app.routers.profile import router as profile_router
from app.routers.jobs import router as jobs_router
from app.routers.applications import router as applications_router
from app.routers.company import router as company_router
from app.routers.employer_jobs import router as employer_jobs_router
from app.routers.employer_dashboard import router as employer_dashboard_router
from app.routers.candidate_details import router as candidate_details_router
from app.routers.plans import router as plans_router
from app.routers.subscription import router as subscription_router
from app.routers.webhooks import router as webhook_router


app = FastAPI(
    title="Careerado MVP API",
    version="0.1.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=[
        "*",
    ],
    allow_headers=[
        "*",
    ],
)


app.include_router(
    auth_router,
)

app.include_router(
    profile_router,
)

app.include_router(
    jobs_router,
)

app.include_router(
    applications_router,
)

app.include_router(
    company_router,
)

app.include_router(
    employer_jobs_router
)

app.include_router(
    employer_dashboard_router
)

app.include_router(
    candidate_details_router
)

app.include_router(
    plans_router
)

app.include_router(
    subscription_router
)

app.include_router(
    webhook_router
)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "careerado-mvp-backend",
    }

@app.on_event("startup")
def startup_event():

    start_scheduler()