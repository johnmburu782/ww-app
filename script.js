const apiKey = "13b6374d1ba61c31a2301663a5f44ba4";

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = `Temperature: ${data.main.temp} °C`;
        document.getElementById("desc").innerText = `Weather: ${data.weather[0].description}`;
        document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `Wind: ${data.wind.speed} km/h`;
    } catch (error) {
        alert("City not found or there was an issue fetching weather data.");
        console.error(error);
    }
}
