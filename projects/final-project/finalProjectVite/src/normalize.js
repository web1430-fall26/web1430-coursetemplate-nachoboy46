export function normalizeLocation(location){
    return {
        id:location.id,
        name:location.name,
        country:location.country,
        admin1:location.admin1,
        admin2:location.admin2,
        timezone:location.timezone,
        postcodes:location.postcodes,
        latitude:location.latitude,
        longitude:location.longitude,
        savedLocation:false
    }
}