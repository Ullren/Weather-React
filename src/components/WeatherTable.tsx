import type { WeaherData } from "../models/weather-data"
import { CityWeatherTable } from "./CityWeatherTable";
import "./WeatherTable.css"

export function WeatherTable({weather}: {weather: {city: string, cityWeather:WeaherData[]}[]}) {

  const cityWeathers = weather.map((cityWeatherData) => {
    return (
      <div className="weather-table-row">
        <div>{cityWeatherData.city}</div>
        <CityWeatherTable cityWeatherData={cityWeatherData.cityWeather}></CityWeatherTable>
      </div>
    );
  })

  // console.log(cityWeathers);
  

  return (
    <div className="weather-table">
      {cityWeathers}
    </div>
  )
}