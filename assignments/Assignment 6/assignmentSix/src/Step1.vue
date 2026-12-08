<script setup>
    import {ref} from "vue";

    const props = defineProps({
        savedData: Object
    });

    const nameInput = ref(props.savedData.name ?? "");
    const emailInput = ref(props.savedData.email ?? "");
    const detailsInput = ref(props.savedData.details ?? "");

    const errorMessage = ref("");

    const emit = defineEmits(["next","back"]);

    

    function validateData(){
        if(nameInput.value.trim().length === 0){
            errorMessage.value = "Name cannot be empty";
            return false;
        }
        if(emailInput.value.trim().length === 0){
            errorMessage.value = "Email cannot be empty";
            return false;
        }
        if(!emailInput.value.includes("@") || !emailInput.value.includes(".")){
            errorMessage.value = "Invalid email";
            return false;
        }
        if(detailsInput.value.trim().length === 0){
            errorMessage.value = "Details cannot be empty";
            return false;
        }
        return true;
    }

    function submitData(){
        if(!validateData()){
            return;
        }

        errorMessage.value="";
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
        <label for="nameInput">Enter your name</label>
        <input id="nameInput" type="text" v-model="nameInput" placeholder="Full name">
        <label for="emailInput">Enter your email</label>
        <input id="emailInput" type="text" v-model="emailInput" placeholder="example@mail.com">
        <label for="detailsInput">What're some things we should know about you?</label>
        <input id="detailsInput" type="text" v-model="detailsInput" placeholder="details">
        <span class="error-message">{{ errorMessage }}</span>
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