import type { WeaherData } from "../models/weather-data";
import { CityWeatherTableRow } from "./CityWeatherTableRow";
import './CityWeatherTable.css'

export function CityWeatherTable({cityWeatherData}: {cityWeatherData: WeaherData[]}) {

  const cityWeather = cityWeatherData.map((dailyWeatherData) => {
    return <CityWeatherTableRow dailyWeatherData={dailyWeatherData}></CityWeatherTableRow>
  })

  return (
    <div className="city-table">
      {cityWeather}
    </div>
  )
}