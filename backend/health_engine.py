def get_health_advice(aqi: float) -> tuple[str, str]:
    """Map AQI value to health advice string and severity label."""
    if aqi <= 50:
        return (
            "Air quality is great. Perfect for outdoor exercise!",
            "good"
        )
    elif aqi <= 100:
        return (
            "Moderate air. Sensitive groups should reduce heavy outdoor work.",
            "moderate"
        )
    elif aqi <= 150:
        return (
            "Unhealthy for sensitive groups. Wear a basic mask if outside.",
            "unhealthy_sensitive"
        )
    elif aqi <= 200:
        return (
            "Unhealthy. N95 masks recommended. Avoid long outdoor stays.",
            "unhealthy"
        )
    else:
        return (
            "Hazardous. Stay indoors. Use an air purifier. "
            "Local administration may implement emergency traffic/construction bans (GRAP).",
            "hazardous"
        )
