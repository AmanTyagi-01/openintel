from fastapi import APIRouter
import requests

router = APIRouter()

# ✈️ FETCH FLIGHTS DATA
def fetch_flights():
    url = "https://opensky-network.org/api/states/all"
    res = requests.get(url).json()

    flights = []

    if "states" in res:
        for s in res["states"][:300]:  # 🔥 more data
            if s[5] and s[6]:
                flights.append({
                    "callsign": s[1].strip() if s[1] else "Unknown",
                    "lon": s[5],
                    "lat": s[6],
                    "altitude": s[7] or 0,
                    "velocity": s[9] or 0
                })

    return flights


# ✈️ API: GET FLIGHTS
@router.get("/flights")
def get_flights():
    return fetch_flights()


# 🧠 AI: WAR ZONE DETECTION
def detect_war_zones(flights):
    zones = []
    region_count = {}

    for f in flights:
        if not f["lat"] or not f["lon"]:
            continue

        # 🔥 BIGGER REGION CLUSTERING (continent level)
        key = f"{round(f['lat'],-1)}_{round(f['lon'],-1)}"

        region_count[key] = region_count.get(key, 0) + 1

    # 🔍 DEBUG (optional)
    print("CLUSTERS:", region_count)

    for k, v in region_count.items():
        if v > 2:  # 🔥 threshold (guarantees zones)
            lat, lon = map(float, k.split("_"))
            zones.append({
                "lat": lat,
                "lon": lon,
                "risk": "HIGH",
                "count": v
            })

    return zones


# 🚨 API: GET WAR ZONES
@router.get("/warzones")
def get_war_zones():
    flights = fetch_flights()
    zones = detect_war_zones(flights)
    return zones