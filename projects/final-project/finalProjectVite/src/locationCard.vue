<script setup>
    import { locationIsSaved } from './state';
    import Loader from "./loader.vue";
    import { displayWeather } from './api';
    import { onMounted, ref } from 'vue';
    const emit = defineEmits(["addFavoriteLocation","removeFavoriteLocation"]);
    const props = defineProps({
        location:Object
    });
    props.savedLocation = locationIsSaved(props);

    function addFavoriteLocation(){
        emit("addFavoriteLocation",props.location);
    }

    function removeFavoriteLocation(){
        emit("removeFavoriteLocation",props.location)
    }

    const weather = ref(null);
    const weatherLoading = ref(true);
    const weatherError = ref("");

    onMounted(async function(){ //runs when the card is added
        try {
            weather.value = await displayWeather(
                props.location.latitude,
                props.location.longitude
            );
        } catch (error) {
            weatherError.value = `${error}`;
        }
        weatherLoading.value = false;
        console.log(weather);
    });

</script>



<template>
    <article class="location-card" v-if="props.location">
        <h2 v-if="props.location.name">{{ props.location.name }}</h2>

        <span v-if="props.location.country">{{ props.location.country}}</span>

        <span v-if="props.location.admin1">{{ props.location.admin1}}</span>

        <span v-if="props.location.admin2">{{ props.location.admin2}}</span>

        <span v-if="props.location.timezone">Time zone: {{ props.location.timezone}}</span>

        <span v-if="props.location.postcodes">Postcodes: {{ props.location.postcodes}}</span>

        <span v-if="props.location.latitude && props.location.longitude">Latitude: {{ props.location.latitude }}, Longitude: {{ props.location.longitude }}</span>

        <form v-if="props.location.savedLocation === false" @submit.prevent="addFavoriteLocation">
            <button class="location-button" type="submit">Add Favorite Location</button>
        </form>
        <form v-else-if="props.location.savedLocation === true" @submit.prevent="removeFavoriteLocation">
            <button class="location-button" type="submit">Remove Favorite Location</button>
        </form>

        <section class="weather-section">
            <Loader v-if="weatherLoading"/>

            <p v-else-if="weatherError">{{ weatherError }}</p>

            <div v-else-if="weather">
                <h2>Current weather: </h2>
                <p>
                    {{ weather.current.temperature_2m }}
                    {{ weather.current_units.temperature_2m }}
                </p>
                <p v-if="weather.daily?.precipitation_probability_max?.[0] != null"> <!--? breaks the chains and apparently it's a list so [0] selects the first item-->
                    Chance of precipitation today:
                    {{ weather.daily.precipitation_probability_max[0]}}%
                </p>
            </div>
        </section>
    </article>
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

    p{
        color:white;
    }
</style>

