<script setup>
    import {ref} from "vue";

    const interests = ref([]);

    const errorMessage = ref("");

    const emit = defineEmits(["next","back"]);
    

    function validateData(){
        if(interests.value.length === 0){
            return false;
        } else {
            return true;
        }
    }

    function submitData(){
        if(!validateData()){
            return;
        }
        emit("next",interests.value);
    }

    function goBack(){
        emit("back");
    }
</script>

<template>
    <form id="stepTwoForm" @submit.prevent="submitData">
        <h2>What are your interests?</h2>
        <label>
            <input type="checkbox" value="poetry" v-model="interests">
            Poetry
        </label>
        <label>
            <input type="checkbox" value="mtg" v-model="interests">
            Magic the Gathering
        </label>
        <label>
            <input type="checkbox" value="wrestling" v-model="interests">
            Wrestling
        </label>
        <label>
            <input type="checkbox" value="lotr" v-model="interests">
            Lord of the Rings
        </label>
        <label>
            <input type="checkbox" value="DND" v-model="interests">
            Dungeons and Dragons
        </label>
        <label>
            <input type="checkbox" value="cybersecurity" v-model="interests">
            Cybersecurity
        </label>
        <span>{{ errorMessage }}</span>
        <br>
        <button id="stepTwoButton" type="submit">Submit</button>
        <br>
    </form>
    <form id="stepTwoBackForm" @submit.prevent="goBack">
        <button id="stepTwoBackButton" type="submit">Back</button>
    </form>
</template>