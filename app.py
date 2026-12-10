import os

import requests
from flask import Flask, jsonify, render_template, request

API_KEY = os.getenv("WEATHER_API_KEY") or "24d27792345943bbae993828260512"

WEATHER_URL = "https://api.weatherapi.com/v1/current.json"

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/weather")
def weather():
    city = request.args.get("q", "Lahore").strip()
    if not city:
        return jsonify({"error": "Please enter a city name."}), 400
    if not API_KEY:
        return jsonify({"error": "Weather API key is not configured."}), 500

    try:
        response = requests.get(
            WEATHER_URL,
            params={"key": API_KEY, "q": city},
            timeout=10,
        )
    except requests.RequestException:
        return jsonify({"error": "Unable to reach the weather service."}), 502

    if response.status_code != 200:
        payload = response.json()
        message = payload.get("error", {}).get("message", "Unable to find weather.")
        return jsonify({"error": message}), response.status_code

    payload = response.json()
    location = payload["location"]
    current = payload["current"]
    return jsonify(
        {
            "city": location["name"],
            "country": location["country"],
            "region": location["region"],
            "local_time": location["localtime"],
            "temperature": current["temp_c"],
            "feels_like": current["feelslike_c"],
            "humidity": current["humidity"],
            "description": current["condition"]["text"],
            "icon": current["condition"]["icon"],
            "wind_kph": current["wind_kph"],
            "wind_direction": current["wind_dir"],
            "pressure_mb": current["pressure_mb"],
            "visibility_km": current["vis_km"],
            "uv": current["uv"],
        }
    )


if __name__ == "__main__":
    # app.run(debug=True)
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)