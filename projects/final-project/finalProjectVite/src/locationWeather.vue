<script setup>
    import { getAllSaved } from './state.js';
    import LocationCard from './locationCard.vue';
    import {ref} from "vue";

    const emit = defineEmits(["removeFavoriteLocation"]);
    const savedLocations = ref([]);
    const allSavedLocations = getAllSaved();

    for (let i = 0; i < allSavedLocations.length; i++) {
        const location = allSavedLocations[i];
        if (location && location.id) {
            savedLocations.value.push(location);
        }
    }

    function removeFavoriteLocation(location) {
        emit("removeFavoriteLocation", location);

        savedLocations.value = savedLocations.value.filter(function (savedLocation) {
            return savedLocation.id !== location.id; //removes if id matches
        });
    }

</script>



<template>
    <section id="favorite-locations">
      <h2>Favorite Locations</h2>
      <span v-if="savedLocations.length ===0">Try saving some locations first</span>
      <LocationCard
      v-for="location in savedLocations"
      :key="location.id"
      :location="location"
      @removeFavoriteLocation="removeFavoriteLocation"
    />
    </section>
</template>

<style>
    .location-card{
        display: flex;
        flex-direction: column;
        justify-content: top;
        align-items: center;
        border-radius: 4px;
        border-style: solid;
        border-color: white;
        gap: 3px;

        background-color: blueviolet;

        width: 400px;

        margin: 25px;
        padding: 8px;
    }

    span{
        color:white;
    }

    .location-card form{
        display:flex;
        justify-content:center;
        align-items:center;
        width:100%;
    }

    .location-button{
        width:200px;
        height:80px;
        border-radius: 4px;
        border-style: solid;
        border-color:white;
        background-color:blue;
    }
</style>
