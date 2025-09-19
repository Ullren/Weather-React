export class CitiesService {
  readonly localStorageKey = "cityList";

  addCity(value:string): string[] {
    const currentCities = this.getCities();
    const newCities: string[] = [...currentCities, value];
    // console.log(newCities);

    localStorage.setItem(this.localStorageKey, JSON.stringify(newCities));

    return newCities;
  }

  getCities(): string[] {
    const storageJson = localStorage.getItem(this.localStorageKey)
    let cityList: string[] = [];

    if (storageJson) {
      cityList = JSON.parse(storageJson);
    }
    // console.log(cityList);
    
    
    return cityList;
  }
}