<script setup>
    import { getAllSaved } from './state';
    import LocationCard from './locationCard.vue';
    import {ref} from "vue";

    const output = ref([])

    async function showSavedLocations(savedLocations){
        let normalizedData = [];
        (data.results ?? []).forEach(function(dataPiece){ //[] is in case there is no results
        const location = normalizeLocation(dataPiece);
        location.savedLocation=locationIsSaved(location);
        normalizedData.push(location);
        });
        output.value = normalizedData;
    }

</script>



<template>
    <LocationCard
      v-if="currentTab==='locationWeather'"
      v-for="location in output"
      :key="location.id"
      :location="location"
      @addFavoriteLocation="addFavoriteLocation"
      @removeFavoriteLocation="removeFavoriteLocation"
    />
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
