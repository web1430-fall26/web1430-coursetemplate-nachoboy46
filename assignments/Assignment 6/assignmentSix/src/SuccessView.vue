<script setup>
    import {ref} from "vue";

    const nameInput = ref("");
    const emailInput = ref("");
    const detailsInput = ref("");

    const errorMessage = ref("");

    const props = defineProps({
        stepOneData: Object,
        stepTwoData: Array,
        stepThreeData: Array
    });

    const emit = defineEmits(["next","back"]);

    function goBack(){
        emit("back");
    }
</script>

<template>
    <form id="successStepForm" @submit.prevent="submitData">

    <span>Name: {{ stepOneData.name }}</span>
    <span>Email: {{ stepOneData.email }}</span>
    <span>Details: {{ stepOneData.details }}</span>

    <span>Interests: {{stepTwoData }}</span>

    <span>Available times: {{ stepThreeData}}</span>

    </form>
    <form id="successViewBackForm" @submit.prevent="goBack">
        <button id="stepOneBackButton" type="submit">Back</button>
    </form>
</template>

<style scoped>
    
</style>