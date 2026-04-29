POLICY_DB = {
    "Delhi": [
        "GRAP (Graded Response Action Plan) — staged restrictions on construction, vehicles, and industry based on AQI severity.",
        "Odd-Even vehicle rationing scheme may be activated during severe pollution episodes.",
        "NCAP target: 40% reduction in PM2.5/PM10 by 2026 vs 2017 baseline.",
    ],
    "Haryana": [
        "HSPCB industrial emission monitoring and compliance checks.",
        "Crop residue burning penalties under the Air (Prevention & Control of Pollution) Act.",
        "NCAP target: 40% PM reduction in non-attainment cities.",
    ],
    "Punjab": [
        "In-situ crop residue management subsidies through CRM scheme.",
        "Bio-decomposer spraying program for stubble management.",
        "NCAP non-attainment city action plans for Ludhiana, Jalandhar, Amritsar.",
    ],
    "Uttar Pradesh": [
        "UPPCB city-specific action plans for 17 non-attainment cities.",
        "Electric vehicle policy and green corridor development.",
        "NCAP target: 40% reduction in particulate matter levels.",
    ],
    "Maharashtra": [
        "MPCB emission standards enforcement for industries in MIDC zones.",
        "Mumbai clean air action plan with focus on vehicular and construction emissions.",
        "NCAP non-attainment city plans for Mumbai, Pune, Nashik, Nagpur.",
    ],
    "Karnataka": [
        "KSPCB industrial emission monitoring in Peenya and Bidadi industrial areas.",
        "Bangalore Metropolitan clean air action plan.",
        "Green mobility initiatives and EV adoption push.",
    ],
    "Tamil Nadu": [
        "TNPCB industrial zone monitoring in Manali and Ennore areas.",
        "Chennai clean air action plan under NCAP.",
        "BS-VI vehicle emission compliance enforcement.",
    ],
    "United States": [
        "Clean Air Act (CAA) — federal law regulating air emissions from stationary and mobile sources.",
        "EPA National Ambient Air Quality Standards (NAAQS) enforcement.",
        "State Implementation Plans (SIPs) for non-attainment areas.",
    ],
    "China": [
        "Three-Year Action Plan for Winning the Blue Sky War.",
        "Strict industrial emission caps in Jing-Jin-Ji (Beijing-Tianjin-Hebei) region.",
        "Aggressive EV adoption targets and subsidies.",
    ],
    "United Kingdom": [
        "Clean Air Strategy 2019 — comprehensive plan to reduce emissions across all sectors.",
        "Ultra Low Emission Zone (ULEZ) expansion in London.",
        "Environment Act 2021 — legally binding targets for fine particulate matter.",
    ],
    "India": [
        "National Clean Air Programme (NCAP) — targeting 40% reduction in PM levels by 2026.",
        "BS-VI vehicular emission standards mandatory nationwide.",
        "Graded Response Action Plan (GRAP) activated during severe pollution episodes.",
    ],
    "Brazil": [
        "PRONAR (National Air Quality Control Program) standards.",
        "PROCONVE (Vehicle Air Pollution Control Program) strict vehicle emission limits.",
        "IBAMA monitoring of industrial and deforestation-related emissions.",
    ],
    "Australia": [
        "National Environment Protection (Ambient Air Quality) Measure (AAQ NEPM).",
        "State-level EPA regulations for industrial emissions.",
        "Vehicle emission standards aligned with Euro norms.",
    ],
    "Germany": [
        "Federal Immission Control Act (BImSchG).",
        "Low Emission Zones (Umweltzonen) in major cities requiring green stickers.",
        "EU Air Quality Directive compliance and monitoring.",
    ],
    "Japan": [
        "Air Pollution Control Act — strict emission standards for soot, smoke, and VOCs.",
        "Automobile NOx and PM Law regulating specific vehicle emissions in urban areas.",
        "Continuous ambient air quality monitoring network (Sorarmame).",
    ],
    "France": [
        "Plan National de Réduction des Émissions de Polluants Atmosphériques (PREPA).",
        "Crit'Air vignette system for vehicle access restrictions in cities.",
        "Loi d'Orientation des Mobilités (LOM) promoting clean transport.",
    ]
}

DEFAULT_POLICIES = [
    "World Health Organization (WHO) Air Quality Guidelines.",
    "Local EPA or Ministry of Environment ambient air quality monitoring.",
    "National vehicular emission standards and industrial compliance.",
]

def get_policies(state: str, aqi: float) -> list[str]:
    """Return applicable government policies based on state and AQI level."""
    policies = POLICY_DB.get(state, DEFAULT_POLICIES)

    if aqi > 200 and state == "Delhi":
        policies = [
            "GRAP Stage III/IV ACTIVATED — ban on non-essential construction, "
            "entry restrictions on non-BS-VI diesel trucks, school closures possible."
        ] + policies

    return policies[:4]
