<script setup>
  import {ref} from "vue";
  import LocationSearch from './locationSearch.vue';
  import LocationCard from "./locationCard.vue";
  import LocationWeather from "./locationWeather.vue";
  import Loader from "./loader.vue";
  import { normalizeLocation } from "./normalize.js";
  import { getWorldCoordinatesFromName } from './api.js'; 
  import { addLocation, removeLocation, locationIsSaved} from "./state.js";

  const output = ref([]);
  const searchLoading = ref(false);
  const searchError = ref("");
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
    output.value = [];
    searchLoading.value = true;
    searchError.value = "";

    try {
      const data = await getWorldCoordinatesFromName(name);
      let normalizedData = [];
      (data.results ?? []).forEach(function(dataPiece){ //[] is in case there is no results
        const location = normalizeLocation(dataPiece);
        location.savedLocation=locationIsSaved(location);
        normalizedData.push(location);
      });
      output.value = normalizedData;
    } catch (error) {
      output.value = [];
      searchError.value = String(error);
    }
    searchLoading.value = false;
  }
</script>

<template>
  <nav role="tablist">
    <button type="button" role="tab" :aria-selected="currentTab === 'locationSearch'" @click="currentTab = 'locationSearch'">Search</button>
    <button type="button" role="tab" :aria-selected="currentTab === 'locationWeather'" @click="currentTab = 'locationWeather'">Favorites</button>
  </nav>

  <LocationSearch v-if="currentTab==='locationSearch'" @addFavorite="displayLocationCards"/>
  <Loader v-if="currentTab==='locationSearch' && searchLoading"/>
  <p v-if="searchError">{{ searchError }}</p>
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
  button{
        width:200px;
        height:80px;
        border-radius: 4px;
        border-style: solid;
        border-color:white;
        background-color:blue;
    }

  nav button[aria-selected="true"]{
    background-color:darkred;
  }

  input{
    width:300px;
    height:50px;
  }
</style>