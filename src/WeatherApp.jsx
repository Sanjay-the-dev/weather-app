import React, { useState,useEffect } from "react";
import clear_sky from "./assets/clear-sky.png";
import clouds from "./assets/cloud.png";
import rain from "./assets/heavy-rain.png";
import heavy_rain from "./assets/heavy-rain.png";
import thunderstorm from "./assets/thunder.png";
import wind from "./assets/wind.png";
import temprature from "./assets/temperature.png";
import humidity from "./assets/humidity.png";
import haze from "./assets/haze.png";
import sun_cloud from "./assets/sun_cloud.png"


const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState();
  const [error, setError] = useState("");
  const [weather_img, setWeather_img] = useState();

  const API_KEY = "fa92c3208b1ffc76efdef339be779aab"; 

  const fetchWeather = async () => {
    if (!city) return;

    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };
  // 👉 update weather_img whenever weather changes
  useEffect(() => {
    if (!weather) return;

    let weathericon = weather.weather[0].description;
    console.log(weathericon);
  switch (weathericon) {

    case 'clear sky':
      setWeather_img(clear_sky);
      break;

    case 'overcast clouds':
      setWeather_img(clouds);
      break;

    case 'scattered clouds':
      setWeather_img(thunderstorm);
      break;

    case 'broken clouds':
      setWeather_img(clouds);
      break;

    case 'rain' :
      setWeather_img(heavy_rain);
      break;
    case 'light rain' :
      setWeather_img(rain);
      break;

    case 'thunderstorm' :
      setWeather_img(thunderstorm);
      break;
    
    case 'mist' :
      setWeather_img(haze);
      break;

    case 'snow':
      setWeather_img(haze);
      break;

    default:
      setWeather_img(haze);
      break;
    

  }
}, [weather]);


  return (
    <div className="container">
      <h1> <img src={sun_cloud} alt="" /> Weather App</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="input"
        />
        <button type="submit" className="btn">
          Search
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <ul style={{ listStyleType: "none" }}>
            <li><h2>{weather.name}, {weather.sys.country}</h2></li>

            <li><img src={temprature} alt="" className="info-img" /> <p>Temperature: {weather.main.temp} °C</p></li>
            <li><img src={humidity} alt="" className="info-img" /><p>Humidity: {weather.main.humidity} %</p></li>
            <li><img src={wind} alt="" className="info-img" /><p>Wind: {weather.wind.speed} m/s</p></li>
          </ul>
          <p> <img src={weather_img} alt=""  className="weather-img"/> {/* ☁️ Condition: {weather.weather[0].icon} */}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
