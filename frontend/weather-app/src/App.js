import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [city, setCity] = useState('London');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const weatherResponse = await fetch(`http://127.0.0.1:8000/api/weather/?city=${cityName}`);
      const weatherData = await weatherResponse.json();
      setWeather(weatherData);

      const forecastResponse = await fetch(`http://127.0.0.1:8000/api/forecast/?city=${cityName}`);
      const forecastData = await forecastResponse.json();
      setForecast(forecastData);
    } catch (err) {
      setError('Failed to fetch weather data');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Weather App</h1>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
          />
          <button type="submit" className="search-button">Search</button>
        </form>
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}
        {weather && (
          <div className="weather-card">
            <h2>Current Weather in {weather.city}</h2>
            <div className="weather-main">
              <img src={`http://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt={weather.description} />
              <div className="temperature">
                <div className="temp">{weather.temperature}°C</div>
                <div className="description">{weather.description}</div>
              </div>
            </div>
            <div className="weather-details">
              <div className="detail">
                <div className="label">Humidity</div>
                <div className="value">{weather.humidity}%</div>
              </div>
              <div className="detail">
                <div className="label">Wind Speed</div>
                <div className="value">{weather.wind_speed} m/s</div>
              </div>
            </div>
          </div>
        )}
        {forecast.length > 0 && (
          <div className="forecast">
            <h3>5-Day Forecast</h3>
            <div className="forecast-cards">
              {forecast.map((day, index) => (
                <div key={index} className="forecast-card">
                  <div className="forecast-date">{day.date}</div>
                  <img src={`http://openweathermap.org/img/wn/${day.icon}@2x.png`} alt={day.description} />
                  <div className="forecast-temp">{day.temperature}°C</div>
                  <div className="forecast-desc">{day.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
