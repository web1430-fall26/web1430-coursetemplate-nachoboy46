<script setup>
    import {computed, ref} from "vue";

    const emits = defineEmits(["next","back"])

    const props = defineProps({
        stepOneData: Object,
        stepTwoData: Array,
        stepThreeData: Array
    });

    const stepTwoReadable = computed(
        
    )


    function goBack(){
        emits("back");
    }

    function submitData(){
        emits("next");
    }
</script>

<template>
    <form id="reviewStepForm" @submit.prevent="submitData">
        <h2>Does all this information look correct?</h2>

        <span>Name: {{ stepOneData.name }}</span>
        <span>Email: {{ stepOneData.email }}</span>
        <span>Details: {{ stepOneData.details }}</span>

        <span>Interests: {{stepTwoData }}</span>

        <span>Available times: {{ stepThreeData}}</span>


        <button id="stepOneSubmitButton" type="submit" @submit.prevent="submitData">Submit</button>
        <br>
    </form>
    <form id="reviewStepBackForm" @submit.prevent="goBack">
        <button id="stepOneBackButton" type="submit">Back</button>
    </form>
</template>

<style scoped>
    
</style>