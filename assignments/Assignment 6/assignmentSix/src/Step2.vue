<script setup>
    import {ref} from "vue";

    const props = defineProps({
        savedData: Array
    });

    const interests = ref([...props.savedData]); //... imporant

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
            errorMessage.value = "Please select at least one choice";
            return;
        }
        errorMessage.value = "";
        emit("next",interests.value);
    }

    function goBack(){
        emit("back");
    }
</script>

<template>
    <form id="stepTwoForm" @submit.prevent="submitData">
        <h2 tabindex="-1">What are your interests?</h2>
        <fieldset
            id="interestsGroup"
            @keydown.enter.prevent
            :aria-invalid="errorMessage ? 'true' : 'false'"
            :aria-describedby="errorMessage ? 'interestsError' : undefined"
        >
            <legend>Select at least one item</legend>
            <label>
                <input type="checkbox" value="Poetry" v-model="interests">
                Poetry
            </label>
            <label>
                <input type="checkbox" value="Magic the Gathering" v-model="interests">
                Magic the Gathering
            </label>
            <label>
                <input type="checkbox" value="Wrestling" v-model="interests">
                Wrestling
            </label>
            <label>
                <input type="checkbox" value="Lord of the Rings" v-model="interests">
                Lord of the Rings
            </label>
            <label>
                <input type="checkbox" value="Dungeons and Dragons" v-model="interests">
                Dungeons and Dragons
            </label>
            <label>
                <input type="checkbox" value="Cybersecurity" v-model="interests">
                Cybersecurity
            </label>
        </fieldset>
        <span id="interestsError" class = "error-message">{{ errorMessage }}</span>
        <br>
        <button id="stepTwoButton" type="submit">Submit</button>
        <br>
    </form>
    <form id="stepTwoBackForm" @submit.prevent="goBack">
        <button id="stepTwoBackButton" type="submit">Back</button>
    </form>
</template>

<style scoped>
    .error-message{
        color:red;
        margin-bottom:50px;
    }
</style>
