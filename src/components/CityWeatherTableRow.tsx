import type { WeaherData } from "../models/weather-data";
import './CityWeatherTableRow.css'

export function CityWeatherTableRow({dailyWeatherData}: {dailyWeatherData: WeaherData}) {
  return (
    <div className="city-table-row">
      <div>{dailyWeatherData.date.getDate()}</div>
      <div>{`${dailyWeatherData.temperatureMin}${dailyWeatherData.temperatureUnit}-${dailyWeatherData.temperatureMax}${dailyWeatherData.temperatureUnit}`}</div>
      <div>{`${dailyWeatherData.precipitation}${dailyWeatherData.precipitationUnit}`}</div>
      <div>{`${dailyWeatherData.windSpeed}${dailyWeatherData.windSpeedUnit}`}</div>
      <div>{`${dailyWeatherData.windDirection}${dailyWeatherData.windDirectionUnit}`}</div>
    </div>
  )
}