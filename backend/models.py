from pydantic import BaseModel
from typing import List, Optional

class AnalyzeRequest(BaseModel):
    city: str
    state: str
    lat: float
    lon: float
    aqi: float
    pm25: float = 0
    pm10: float = 0
    humidity: float = 50
    wind_speed: float = 5

class AnalyzeResponse(BaseModel):
    health_advice: str
    geoclimate_explanation: str
    policies: List[str]
    severity: str
