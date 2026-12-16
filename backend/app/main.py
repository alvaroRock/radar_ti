from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.assets import router as assets_router


app = FastAPI(
    title="Radar TI API",
    description="API de gestión y monitoreo de riesgos tecnológicos",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    assets_router,
    prefix="/api/v1"
)


@app.get("/")
def root():
    return {
        "application": "Radar TI",
        "status": "running",
        "version": "0.1.0"
    }


@app.get("/api/v1/health")
def health():
    return {
        "status": "healthy",
        "service": "radar-backend"
    }