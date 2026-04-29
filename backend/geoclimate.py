from datetime import datetime

CROP_BURN_STATES = {"Punjab", "Haryana", "Uttar Pradesh", "Delhi"}
INDUSTRIAL_CITIES = {
    "Kanpur", "Ludhiana", "Firozabad", "Bhilai", "Rourkela",
    "Jamshedpur", "Bokaro", "Durgapur", "Asansol", "Korba"
}

def get_geoclimate_explanation(
    city: str, state: str, humidity: float, wind_speed: float, aqi: float
) -> str:
    """Generate a geoclimate-based explanation for current air quality."""
    if aqi <= 50:
        return "Air quality is within healthy limits. Good atmospheric dispersion is helping keep pollutant levels low."

    reasons = []

    # Weather-based explanations
    if humidity > 80 and wind_speed < 3:
        reasons.append(
            "Stagnant atmospheric conditions with high humidity ({:.0f}%) and very low wind speeds ({:.1f} m/s) "
            "are trapping pollutants near ground level, preventing natural dispersal.".format(humidity, wind_speed)
        )
    elif humidity > 70:
        reasons.append(
            "Elevated humidity ({:.0f}%) is contributing to particulate matter formation "
            "through secondary aerosol processes.".format(humidity)
        )
    if wind_speed < 5:
        reasons.append(
            "Low wind speeds ({:.1f} m/s) are reducing the natural ventilation of the area, "
            "allowing pollutants to accumulate.".format(wind_speed)
        )

    # Seasonal factors
    month = datetime.now().month
    if month in (10, 11) and state in CROP_BURN_STATES:
        reasons.append(
            "This is the crop stubble burning season in the Indo-Gangetic Plain. "
            "Agricultural fires in neighboring regions are significantly elevating PM2.5 levels."
        )
    if month in (12, 1, 2) and state in {"Delhi", "Uttar Pradesh", "Bihar", "Haryana", "Punjab"}:
        reasons.append(
            "Winter temperature inversion is creating a low-level atmospheric lid, "
            "trapping pollutants close to the surface and preventing vertical mixing."
        )

    # Local activity
    if city in INDUSTRIAL_CITIES:
        reasons.append(
            "Proximity to heavy industrial zones and manufacturing facilities "
            "is contributing to elevated emission levels."
        )

    if not reasons:
        reasons.append(
            "Current air quality levels are likely influenced by a combination of "
            "vehicular emissions, construction activity, and local meteorological conditions."
        )

    return " ".join(reasons)
