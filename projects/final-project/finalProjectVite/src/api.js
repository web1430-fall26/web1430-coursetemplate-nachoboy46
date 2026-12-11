
export async function getWorldCoordinatesFromName(locationName){
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${locationName}&count=10&language=en&format=json`;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    return data;
}