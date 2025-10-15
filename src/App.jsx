import React, { useState } from "react";
import "./App.css";

const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your key

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async (e) => {
    e.preventDefault();
    setError("");
    setWeatherData(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeatherData({
        temperature: data.main.temp,
        humidity: data.main.humidity,
        condition: data.weather[0].main,
        city: data.name,
        country: data.sys.country,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h2>React Weather App</h2>
      <form onSubmit={getWeather}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Get Weather</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weatherData && (
        <div className="weather-info">
          <p>
            <strong>City:</strong> {weatherData.city}, {weatherData.country}
          </p>
          <p>
            <strong>Temperature:</strong> {weatherData.temperature} °C
          </p>
          <p>
            <strong>Humidity:</strong> {weatherData.humidity} %
          </p>
          <p>
            <strong>Condition:</strong> {weatherData.condition}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
