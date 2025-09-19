import type { GeoPosition } from "../models/geo-position";

export class GeocodingService {
  async checkCityName(cityName:string): Promise<GeoPosition | null>{
    const myHeaders = new Headers();
    let position: GeoPosition | null = null;

    myHeaders.append("X-Api-Key", "8AITbIH8pAGjX7glcqx97VwNv52MmM");

    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow" as RequestRedirect
    };

    try {
      let racoonResponse = await fetch(`https://reccoon.aronic.hu/api/query?countryCode=HU&placeName=${cityName}&limit=1&geoData=true`, requestOptions)
      
      let result = await racoonResponse.json();

      
      
    } catch (error) {
      console.log(error);
    }
    

    return position;
  }
}