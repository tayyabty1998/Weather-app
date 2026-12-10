const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");
const content = document.getElementById("weather-content");

async function loadWeather(city = "Lahore") {
    loading.hidden = false;
    errorBox.hidden = true;
    content.hidden = true;

    try {
        const response = await fetch(`/api/weather?q=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to load weather.");
        }

        document.getElementById("location").textContent =
            `${data.city}, ${data.country}`;
        document.getElementById("temperature").textContent =
            `${Math.round(data.temperature)}°`;
        document.getElementById("description").textContent = data.description;
        document.getElementById("feels-like").textContent =
            `Feels like ${Math.round(data.feels_like)}°C`;
        document.getElementById("humidity").textContent =
            `${data.humidity}%`;
        document.getElementById("wind").textContent =
            `${data.wind_kph} km/h ${data.wind_direction}`;
        document.getElementById("pressure").textContent =
            `${data.pressure_mb} mb`;
        document.getElementById("visibility").textContent =
            `${data.visibility_km} km`;

        const icon = document.getElementById("weather-icon");
        icon.src = `https:${data.icon}`;
        icon.alt = data.description;

        const localDate = new Date(data.local_time.replace(" ", "T"));
        document.getElementById("date").textContent =
            localDate.toLocaleString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
            });

        loading.hidden = true;
        content.hidden = false;
    } catch (error) {
        loading.hidden = true;
        errorBox.textContent = error.message;
        errorBox.hidden = false;
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        loadWeather(city);
    }
});

loadWeather();
