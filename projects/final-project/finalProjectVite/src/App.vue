<script setup>
  import {ref} from "vue";
  import LocationSearch from './locationSearch.vue';
  import LocationCard from "./locationCard.vue";
  import LocationWeather from "./locationWeather.vue";
  import { normalizeLocation } from "./normalize.js";
  import { getWorldCoordinatesFromName } from './api.js'; 
  import { addLocation, removeLocation, locationIsSaved} from "./state.js";

  const output = ref([]);
  const currentTab = ref("locationWeather");

  function addFavoriteLocation(location){
    location.savedLocation = true;
    addLocation(location);
  }

  function removeFavoriteLocation(location){
    location.savedLocation = false;
    removeLocation(location);
  }

  async function displayLocationCards(name){
    const data = await getWorldCoordinatesFromName(name);
    let normalizedData = [];
    (data.results ?? []).forEach(function(dataPiece){ //[] is in case there is no results
      const location = normalizeLocation(dataPiece);
      location.savedLocation=locationIsSaved(location);
      normalizedData.push(location);
    });
    output.value = normalizedData;
    //output.value = data.results ?? [];
    //output.value.push(...(data.results ?? []));
  }
</script>

<template>
  <nav>
    <button type="button" @click="currentTab = 'locationSearch'">Search</button>
    <button type="button" @click="currentTab = 'locationWeather'">Favorites</button>
  </nav>

  <LocationSearch v-if="currentTab==='locationSearch'" @addFavorite="displayLocationCards"/>
  <section id="dev-output">
    <LocationCard
      v-if="currentTab==='locationSearch'"
      v-for="location in output"
      :key="location.id"
      :location="location"
      @addFavoriteLocation="addFavoriteLocation"
      @removeFavoriteLocation="removeFavoriteLocation"
    />
  </section>

  <LocationWeather
    v-if="currentTab === 'locationWeather'"
    @removeFavoriteLocation="removeFavoriteLocation"
  />

</template>

<style>

</style>