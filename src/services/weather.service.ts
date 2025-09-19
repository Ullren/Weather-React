import type { WeaherData } from "../models/weather-data";
import responseData from "./weatherdata.json";

export class WeatherService {
  async getWeather(lat: number, lon: number): Promise<WeaherData[]> {
    let weaherData: WeaherData[] = [];

    // const responseData = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_direction_10m_dominant`);
    
    for (let i = 0; i < 7; i++) {
      weaherData.push({
        date: new Date(responseData.daily.time[i]),
        
        weatherCode: responseData.daily.weather_code[i],
        
        precipitation: responseData.daily.precipitation_sum[i],
        precipitationUnit: responseData.daily_units.precipitation_sum,

        temperatureMax: responseData.daily.temperature_2m_max[i],
        temperatureMin: responseData.daily.temperature_2m_min[i],
        temperatureUnit: responseData.daily_units.temperature_2m_max,

        windDirection: responseData.daily.wind_direction_10m_dominant[i],
        windDirectionUnit: responseData.daily_units.wind_direction_10m_dominant,

        windSpeed: responseData.daily.wind_speed_10m_max[i],
        windSpeedUnit: responseData.daily_units.wind_speed_10m_max
      })
    }

    return weaherData;
  }

  getBunchedWeather(cities: [lat: number,lon: number][]) {
    // cities.forEach((city)=>{
    //   this.getWeather(city[0],city[1])
    // })
  }
}