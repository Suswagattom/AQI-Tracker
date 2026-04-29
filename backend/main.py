import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import AnalyzeRequest, AnalyzeResponse
from health_engine import get_health_advice
from geoclimate import get_geoclimate_explanation
from policy_lookup import get_policies

app = FastAPI(title="AQI Globe Tracker API", version="1.0.0")

# CORS for frontend dev server and production
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        os.getenv("FRONTEND_URL", ""),
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "aqi-globe-tracker-api"}


@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze(req: AnalyzeRequest):
    health_advice, severity = get_health_advice(req.aqi)

    geoclimate_explanation = get_geoclimate_explanation(
        city=req.city,
        state=req.state,
        humidity=req.humidity,
        wind_speed=req.wind_speed,
        aqi=req.aqi,
    )

    policies = get_policies(req.state, req.aqi)

    return AnalyzeResponse(
        health_advice=health_advice,
        geoclimate_explanation=geoclimate_explanation,
        policies=policies,
        severity=severity,
    )
