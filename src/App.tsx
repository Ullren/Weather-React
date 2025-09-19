import { useEffect, useState } from 'react'
import './App.css'
import {TextInput} from './components/TextInput.tsx'
import { CitiesService } from './services/cities.service.ts';
import type { WeaherData } from './models/weather-data.ts';
import { WeatherService } from './services/weather.service.ts';
import { WeatherTable } from './components/WeatherTable.tsx';

function App() {
  useEffect(()=>{
    const fetchWeathers = async () => await fetchAllWeather()
    fetchWeathers();
  }, []);

  const [storageList, setStorageList] = useState([] as Array<string>);

  const citiesService = new CitiesService;
  const weatherService = new WeatherService;

  let allWeatherData: {city: string, cityWeather:WeaherData[]}[] = [];

  async function fetchAllWeather() {
    const cities = citiesService.getCities();

    const cityWeather = await weatherService.getWeather(0,0);
    
    allWeatherData = [];
    cities.map((city)=>{
      allWeatherData.push({city, cityWeather});
    });

    await setStorageList(cities);
    // console.log(storageList);
    
    // localStorage.clear()
  }

  // console.log(storageList);

  async function handleStoreClick(value: string) {
    const newCities: string[] = citiesService.addCity(value);

    // -------------------------------------- Geocode pos
    const cityWeather = await weatherService.getWeather(0,0);

    allWeatherData.push({city: value, cityWeather})
    // console.log(allWeatherData);
    

    await setStorageList(newCities);
    // console.log(storageList);
    
  }

  return (
    <>
      <TextInput onStoreClick={handleStoreClick}/>
      {/* <TextList listItems={storageList}/> */}
      <WeatherTable weather={allWeatherData}></WeatherTable>
    </>
  )
}

export default App
