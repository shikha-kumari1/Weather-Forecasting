async function getWeather() {
  const cityName = document.getElementById("cityInput").value;

  if (cityName === "") {
    alert("Please enter a city name");
    return;
  }

  const apiKey = "e9f53ce26e8323723e8993388be271c1";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod == "404") {
      alert("City not found");
      return;
    }

    document.getElementById("city").innerText = data.name;

    document.getElementById("temp").innerText =
      Math.round(data.main.temp) + "°C";

    document.getElementById("condition").innerText = data.weather[0].main;

    document.getElementById("humidity").innerText = data.main.humidity + "%";

    document.getElementById("wind").innerText = data.wind.speed + " km/h";

    document.getElementById("pressure").innerText = data.main.pressure + " hPa";

    let weather = data.weather[0].main;
    let icon = "☀️";

    switch (weather) {
      case "Clouds":
        icon = "☁️";
        break;

      case "Rain":
        icon = "🌧️";
        break;

      case "Drizzle":
        icon = "🌦️";
        break;

      case "Thunderstorm":
        icon = "⛈️";
        break;

      case "Snow":
        icon = "❄️";
        break;

      case "Mist":
        icon = "🌫️";
        break;

      default:
        icon = "☀️";
    }

    document.getElementById("icon").innerText = icon;
  } catch (error) {
    const response = await fetch(url);
    const data = await response.json();

    console.log("Response:", data);
    console.log("Main:", data.main);
  }
}
