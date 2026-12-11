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

export function addLocations(object){
    loadLocations();
    //locations.set(object.)
}