from fastapi import FastAPI

from app.routers.auth import router as auth_router
from app.routers.test_auth import router as test_auth_router


app = FastAPI(
    title="Careerado MVP API",
    version="0.1.0",
)


app.include_router(
    auth_router,
)

app.include_router(
    test_auth_router,
)

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "careerado-mvp-backend",
    }