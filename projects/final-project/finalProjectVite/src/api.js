export async function getWorldCoordinatesFromName(locationName, count=10){
    const params = new URLSearchParams({
      name: locationName.trim(),
      count: `${count}`,
      language: "en",
      format: "json"
    });

    try{
        const url = `https://geocoding-api.open-meteo.com/v1/search?${params}`;

        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Error: Search failed: (HTTP ${response.status})`);
        }

        const data = await response.json();

        console.log(data);

        return data;
    } catch (error){
        throw new Error(`Error in getting location: ${error}`);
    }
    
}

export async function displayWeather(latitude,longitude){
    const params = new URLSearchParams({
        latitude: latitude,
        longitude: longitude,
        current: "temperature_2m",
        temperature_unit: "fahrenheit",
        timezone: "auto",
        daily: "precipitation_probability_max"
    });
    const url = `https://api.open-meteo.com/v1/forecast?${params}`
    
    try {
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Failed to fetch weather, reponse.ok is false. (HTTP ${response.status}).`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error(`Error getting weather: ${error}`);
    }
}