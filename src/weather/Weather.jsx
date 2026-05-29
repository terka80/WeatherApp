import "./weather.css";
import searchIcon from "../assets/search.png";
import cloudIcon from "../assets/cloud.png";
import rainIcon from "../assets/rain.png";
import snowIcon from "../assets/snow.png";
import clearIcon from "../assets/clear.png";
import humidity_icon from "../assets/humidity.png";
import WindIcon from "../assets/wind.png";
import drizzleIcon from "../assets/drizzle.png";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);
  const allIcons = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": cloudIcon,
    "03n": cloudIcon,
    "04d": drizzleIcon,
    "04n": drizzleIcon,
    "09d": rainIcon,    "09n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,
  };

  const search = async (city) => {
    if (!city?.trim()) {
      toast.error("Set a city name first");
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "City not found");
        setWeatherData(false);
        return;
      }

      const icon = allIcons[data.weather[0].icon] || clearIcon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      setWeatherData(false);
      toast.error("Error fetching data");
    }
  };

  return (
    <div className="weather">
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="search" />
        <img
          src={searchIcon}
          alt=""
          onClick={() => search(inputRef.current.value)}
        />
      </div>
      {weatherData ? (
        <>
          <img src={weatherData.icon} alt="" className="weather_icon" />
          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>
          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="" />
              <div className="">
                <p>{weatherData.humidity} %</p>
                <span>humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={WindIcon} alt="" />
              <div className="">
                <p>{weatherData.windSpeed} Km/h</p>
                <span>wind speed </span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Weather;
