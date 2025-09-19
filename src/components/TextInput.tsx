import { useState } from 'react'
import { GeocodingService } from '../services/geocoding.service';

export function TextInput({onStoreClick}: {onStoreClick: (param: string) => void}) {
  const [inputValue, setInputValue] = useState("")
  const racoon = new GeocodingService;

  var isButtonDisabled: boolean = false;

  async function onInputChange(value: string) {
    // let position = await racoon.checkCityName(value)

    // isButtonDisabled = (position == null);

    setInputValue(value);
  }

  return (
    <>
      <input type="text" value={inputValue} onChange={(event)=>onInputChange(event.target.value)}></input>
      <button onClick={()=>onStoreClick(inputValue)} disabled={isButtonDisabled}>Store</button>
    </>
  );
}