from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.scan_routes import router

from app.core.database import (
    engine,
    Base
)

from app.models import finding
from app.models import scan


app = FastAPI(
    title="Automated API Security Assessment Framework",
    version="1.0.0",
    description="Professional API Security Testing Framework"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://127.0.0.1:3002",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(
            Base.metadata.create_all
        )


@app.get("/")
async def root():
    return {
        "message": "API Security Framework Running"
    }