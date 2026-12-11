<script setup>
    const emit = defineEmits(["addFavoriteLocation","removeFavoriteLocation"]);
    const props = defineProps({
        location:Object
    });

    function addFavoriteLocation(){
        emit("addFavoriteLocation",props.location.id);
    }

    function removeFavoriteLocation(){
        emit("removeFavoriteLocation",props.location.id)
    }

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

        <Form v-if="props.location.savedLocation === false" @submit.prevent="addFavoriteLocation">
            <button type="submit">Add Favorite Location</button>
        </Form>
        <Form v-else-if="props.location.savedLocation === true" @submit.prevent="removeFavoriteLocation">
            <button type="submit">Remove Favorite Location</button>
        </Form>
    </article>
</template>

<style>
    .location-card{
        display: flex;
        flex-direction: column;
        justify-content: center;

        border-radius: 4px;
        border-style: solid;
        border-color: white;

        background-color: blueviolet;

        width: 400px;

        margin: 25px;
    }

    span{
        color:white;
    }
</style>


admin1
: 
"Utah"
admin1_id
: 
5549030
admin2
: 
"Uintah County"
admin2_id
: 
5783919
country
: 
"United States"
country_code
: 
"US"
country_id
: 
6252001
elevation
: 
1624
feature_code
: 
"PPLA2"
id
: 
5784154
latitude
: 
40.45552
longitude
: 
-109.52875
name
: 
"Vernal"
population
: 
11200
postcodes
: 
(2) ['84078', '84079']
timezone
: 
"America/Denver"