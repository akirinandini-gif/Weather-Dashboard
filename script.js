
const API_KEY = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

// Search button event
searchBtn.addEventListener("click", () => {
    getWeather();
});

// Press Enter to search
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather();
    }
});

// Fetch weather using async/await
async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        message.textContent = "Please enter a city name!";
        return;
    }

    if (API_KEY === "YOUR_API_KEY") {
        message.textContent = "Please add your OpenWeatherMap API key.";
        return;
    }

    message.textContent = "Loading weather data...";

    searchBtn.disabled = true;

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        // Fetch API request
        const response = await fetch(url);

        // Check HTTP errors
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found!");
            }

            if (response.status === 401) {
                throw new Error("Invalid API key!");
            }

            throw new Error("Unable to fetch weather data.");
        }

        // Convert JSON response
        const data = await response.json();

        // Display weather information
        displayWeather(data);

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        searchBtn.disabled = false;

    }
}

// Display weather data
function displayWeather(data) {

    document.getElementById("city").textContent =
        `${data.name}, ${data.sys.country}`;

    document.getElementById("temperature").textContent =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").textContent =
        data.weather[0].description;

    document.getElementById("humidity").textContent =
        `${data.main.humidity}%`;

    document.getElementById("wind").textContent =
        `${data.wind.speed} m/s`;

    document.getElementById("feels").textContent =
        `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("pressure").textContent =
        `${data.main.pressure} hPa`;

    // Weather icon based on API condition
    const condition = data.weather[0].main;

    const icons = {
        Clear: "☀️",
        Clouds: "☁️",
        Rain: "🌧️",
        Drizzle: "🌦️",
        Thunderstorm: "⛈️",
        Snow: "❄️",
        Mist: "🌫️",
        Haze: "🌫️"
    };

    document.getElementById("weatherIcon").textContent =
        icons[condition] || "🌤️";
}
