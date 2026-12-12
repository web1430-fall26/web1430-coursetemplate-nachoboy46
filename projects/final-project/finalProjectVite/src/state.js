let locations = new Map();

function loadLocations(){
    const savedLocations = localStorage.getItem("locations");
    if(savedLocations){
        locations = new Map(JSON.parse(savedLocations));
    } else {
        locations = new Map();
    }
}

function saveLocations(){
    const storedLocations = JSON.stringify(Array.from(locations.entries()));
    localStorage.setItem("locations",storedLocations);
}

export function addLocation(object){
    loadLocations();
    locations.set(object.id,object);
    saveLocations();
}

export function removeLocation(object){
    loadLocations();
    locations.delete(object.id)
    saveLocations();
}

export function locationIsSaved(object){
    loadLocations();
    if(locations.has(object.id)){
        return true;
    } else {
        return false;
    }
}

export function getAllSaved(){
    loadLocations();
    return Array.from(locations.values()); //making a fresh array
}