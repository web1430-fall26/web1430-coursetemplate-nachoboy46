<script setup>
    import {ref} from "vue";

    const props = defineProps({
        savedData: Object
    });

    const nameInput = ref(props.savedData.name ?? "");
    const emailInput = ref(props.savedData.email ?? "");
    const detailsInput = ref(props.savedData.details ?? "");

    const nameError = ref("");
    const emailError = ref("");
    const detailsError = ref("");

    const emit = defineEmits(["next","back"]);

    

    function validateData(){
        if(nameInput.value.trim().length === 0){ 
            nameError.value = "Name cannot be empty";
            return false;
        } else {
            nameError.value = "";
        }
        if(emailInput.value.trim().length === 0){
            emailError.value = "Email cannot be empty";
            return false;
        }
        if(!emailInput.value.includes("@") || !emailInput.value.includes(".")){
            emailError.value = "Invalid email";
            return false;
        } else {
            emailError.value = "";
        }
        if(detailsInput.value.trim().length === 0){
            detailsError.value = "Details cannot be empty";
            return false;
        } else {
            detailsError.value = "";
        }
        return true;
    }

    function submitData(){
        if(!validateData()){
            return;
        }

        emit("next",{
            name:nameInput.value,
            email:emailInput.value,
            details:detailsInput.value
        });
    }

    function goBack(){
        emit("back");
    }
</script>

<template>
    <form id="stepOneForm" @submit.prevent="submitData">
        <h2 tabindex="-1">Personal Information</h2>
        <span>test</span>
        <label for="nameInput">Enter your name</label>
        <input id="nameInput" type="text" v-model="nameInput" placeholder="Full name" :aria-invalid="nameError ? 'true' : 'false'" :aria-describedby="nameError ? 'nameError' : undefined">
        <span id="nameError" class="error-message">{{ nameError }}</span>
        <label for="emailInput">Enter your email</label>
        <input id="emailInput" type="text" v-model="emailInput" placeholder="example@mail.com" :aria-invalid="emailError ? 'true' : 'false'" :aria-describedby="emailError ? 'emailError' : undefined">
        <span id="emailError" class="error-message">{{ emailError }}</span>
        <label for="detailsInput">What're some things we should know about you?</label>
        <input id="detailsInput" type="text" v-model="detailsInput" placeholder="details" :aria-invalid="detailsError ? 'true' : 'false'" :aria-describedby="detailsError ? 'detailsError' : undefined">
        <span id="detailsError" class="error-message">{{ detailsError }}</span>
        
        <br>
        <button id="stepOneSubmitButton" type="submit">Submit</button>
        <br>
    </form>
    <form id="stepOneBackForm" @submit.prevent="goBack">
        <button id="stepOneBackButton" type="submit">Back</button>
    </form>
</template>

<style scoped>
    .error-message{
        color:red;
        margin-bottom:50px;
    }
</style>