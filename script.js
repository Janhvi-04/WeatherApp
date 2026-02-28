async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "17125b85f3a10c857fbd93c405d0f338"; // Replace with your OpenWeather API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            document.getElementById("weatherResult").innerHTML = 
                "<p>City not found!</p>";
            return;
        }

        const temp = data.main.temp;
        const humidity = data.main.humidity;
        const condition = data.weather[0].main;

        document.getElementById("weatherResult").innerHTML = `
            <p><strong>Temperature:</strong> ${temp} °C</p>
            <p><strong>Weather:</strong> ${condition}</p>
            <p><strong>Humidity:</strong> ${humidity}%</p>
        `;

    } catch (error) {
        document.getElementById("weatherResult").innerHTML = 
            "<p>Error fetching data!</p>";
    }
}
