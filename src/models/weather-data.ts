export interface WeaherData {
  date: Date,

  weatherCode: number,
  
  temperatureMin: number,
  temperatureMax: number,
  temperatureUnit: string,

  precipitation: number,
  precipitationUnit: string,

  windSpeed: number,
  windSpeedUnit: string,

  windDirection: number,
  windDirectionUnit: string,
}