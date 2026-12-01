<script setup>
    import {ref} from "vue";

    const nameInput = ref("");
    const emailInput = ref("");
    const detailsInput = ref("");

    const emit = defineEmits(["new-data","error"]);

    function validateData(){
        if(nameInput.value.trim().length === 0){
            emit("error","Name cannot be empty");
            return false;
        }
        if(emailInput.value.trim().length === 0){
            emit("error","Email cannot be empty");
            return false;
        }
        if(!emailInput.value.includes("@") || !emailInput.value.includes(".")){
            emit("error","Invalid email");
            return false;
        }
        if(detailsInput.value.trim().length === 0){
            emit("error","Details cannot be empty");
            return false;
        }
        return true;
    }

    function submitData(){
        if(!validateData()){
            return;
        }

        emit("new-data",{
            name:nameInput.value,
            email:emailInput.value,
            details:detailsInput.value
        });
    }
</script>

<template>
    <form id="stepOneForm" @submit.prevent="submitData">
        <h2>Personal Information</h2>
        <label for="nameInput">Enter your name</label>
        <input id="nameInput" type="text" v-model="nameInput" placeholder="Full name?">
        <label for="emailInput">Enter your email</label>
        <input id="emailInput" type="text" v-model="emailInput">
        <label for="detailsInput">What're some things we should know about you?</label>
        <input id="detailsInput" type="text" v-model="detailsInput" placeholder="details">
        <br>
        <button id="stepOneButton" type="submit">Submit</button>
    </form>
</template>

<style scoped>
    
</style>