# Wireframe data plan

## Wireframes
Included in the wireframes folder

## Data Plan
A normalized data object will look like this: 

{
    savedLocations:
    [{
    name: "Layton",
    state: "Utah",
    country: "United States",
    latitude: 41.06571,
    longitude: -111.97226,
    timezone: "America/Denver"
    }]
}

This is the only data that would need stored. The weather changes so often that it wouldn't make sense to store it, so local storage would consist of just favorited locations, and new weather data would be pulled up each time the user requested it. It would be stored in the format shown above. Loading, Empty, Error, Success, and detail states all exist. An error state would simply display the error at hand, and the other states are shown in detail in the images.