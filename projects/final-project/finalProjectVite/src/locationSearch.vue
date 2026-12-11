<script setup>
    import {ref} from "vue";

    const searchValue = ref("");


    const emit = defineEmits(["testFunction"]);
    const prop = defineProps({
        devOutput:Object
    });

    function emitTest(){
        emit("testFunction", searchValue.value);
    }


</script>


<template>
    <form id="devForm" @submit.prevent="emitTest">
        <input v-model="searchValue" type="text" id="dev-input" placeholder="Enter the dev input please">
        <button class="dev-button" type="submit">Run da function</button>
        <ul v-if="devOutput?.results">
            <li v-for="place in devOutput.results" :key="place.id">
                {{ place.name }} — {{ place.latitude }}, {{ place.longitude }}
            </li>
        </ul>
    </form>
    
</template>

<style>
    form{
        display: flex;
        justify-content: center;
        flex-direction: column;
        width: 150px;
    }
</style>