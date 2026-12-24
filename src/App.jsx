import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [weatherData, setWeatherData] = useState({});

  const getWeather = async (event) => {
    event.preventDefault();

    const city = event.target.children[0].value;

    const response = await axios(
        `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${city}`
    );

    setWeatherData(response.data.current);
  };

  return (
    <div className="weather-app">
      <div className="weather-container">
        <h1>Weather<span>App</span></h1>

        <p className="subtitle">
          Discover the weather.
        </p>

        <form onSubmit={getWeather}>
          <input
            type="text"
            placeholder="Enter city name"
            required
          />

          <button>Check weather</button>
        </form>

        {weatherData?.condition && (
          <div className="weather-info">
            <img
              src={weatherData?.condition?.icon}
              alt="Weather"
            />

            <h2>{weatherData?.temp_c}°<span>C</span></h2>

            <p className="condition">
              {weatherData?.condition?.text}
            </p>

            <div className="weather-details">
              <p>Feels Like <span>{weatherData?.feelslike_c}°C</span></p>

              <p>Humidity <span>{weatherData?.humidity}%</span></p>

              <p>Wind Speed <span>{weatherData?.wind_kph} km/h</span></p>

              <p>Pressure <span>{weatherData?.pressure_mb} mb</span></p>

              <p>Visibility <span>{weatherData?.vis_km} km</span></p>
            </div>
          </div>
        )}
      </div>

      <p className="footer">WEATHER • REAL TIME • EVERYWHERE</p>
    </div>
  );
}

export default App;