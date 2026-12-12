<script setup>
    import {ref} from "vue";

    const citySearchValue = ref("");
    const stateSearchValue = ref("");
    const regionSearchValue = ref("");
    const countrySearchValue = ref("");



    const emit = defineEmits(["addFavorite"]);
    const prop = defineProps({
        devOutput:Object
    });

    function addFavorite(){
        const searchSelection = [
            citySearchValue.value.trim(),
            stateSearchValue.value.trim(),
            regionSearchValue.value.trim(),
            countrySearchValue.value.trim()
        ].filter(Boolean).join(", ")
        emit("addFavorite", searchSelection);
        citySearchValue.value = "";
        stateSearchValue.value = "";
        regionSearchValue.value = "";
        countrySearchValue.value = "";
    }


</script>


<template>
    <form id="devForm" @submit.prevent="addFavorite">
        <input v-model="citySearchValue" type="text" id="dev-city-input" placeholder="e.g. Las Vegas">
        <input v-model="stateSearchValue" type="text" id="dev-state-input" placeholder="e.g. Nevada">
        <input v-model="regionSearchValue" type="text" id="dev-region-input" placeholder="e.g. Clark">
        <input v-model="countrySearchValue" type="text" id="dev-country-input" placeholder="e.g. United States">
        <button class="dev-button" type="submit">Search</button>
    </form>
    
</template>

<style>
    form{
        display: flex;
        justify-content: center;
        flex-direction:column;
        width: 150px;
    }
</style>