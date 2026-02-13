document.getElementById("getWeather").onclick = function() {
    let city = document.getElementById("city").value.trim();

    if(city === "") {
        alert("Please enter a city name");
        return;
    }

    // Dummy weather data
    let temp = Math.floor(Math.random() * 35); // Random temperature
    let conditions = ["Sunny", "Rainy", "Cloudy", "Snowy"];
    let condition = conditions[Math.floor(Math.random() * conditions.length)];

    // Update weather info
    document.getElementById("cityName").innerText = city;

    // Temperature color coding
    document.getElementById("temperature").innerText = "Temperature: " + temp + " °C";
    document.getElementById("temperature").style.color = temp > 30 ? "red" : temp > 20 ? "orange" : "blue";

    // Weather icon + condition
    let icons = {
        "Sunny": "☀️",
        "Rainy": "🌧️",
        "Cloudy": "☁️",
        "Snowy": "❄️"
    };
    document.getElementById("condition").innerText = icons[condition] + " " + condition;

    // Change container background based on weather
    const container = document.querySelector(".container");
    if(condition === "Sunny") {
        container.style.background = "linear-gradient(to top, #fceabb, #f8b500)";
    } else if(condition === "Rainy") {
        container.style.background = "linear-gradient(to top, #a1c4fd, #c2e9fb)";
    } else if(condition === "Cloudy") {
        container.style.background = "linear-gradient(to top, #d7d2cc, #304352)";
    } else if(condition === "Snowy") {
        container.style.background = "linear-gradient(to top, #e0eafc, #cfdef3)";
    } else {
        container.style.background = "linear-gradient(to top, #87ceeb, #f0f8ff)";
    }
};
