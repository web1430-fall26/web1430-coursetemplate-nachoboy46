export async function getWorldCoordinatesFromName(locationName, count=10){
    const params = new URLSearchParams({
      name: locationName.trim(),
      count: `${count}`,
      language: "en",
      format: "json"
    });


    
    const url = `https://geocoding-api.open-meteo.com/v1/search?${params}`;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    return data;
}

export async function displayWeather(locationID){

}