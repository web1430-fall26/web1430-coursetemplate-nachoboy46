<script setup>
    import {computed, ref} from "vue";

    const emits = defineEmits(["next","back"])

    const props = defineProps({
        stepOneData: Object,
        stepTwoData: Array,
        stepThreeData: Array
    });

    const stepTwoReadable = computed(
        function(){
            const selectedInterests = props.stepTwoData;
            const intersetsText = selectedInterests.join(", ");
            return intersetsText;
        }
        
    );

    const stepThreeReadable = computed(
        function () {
            const selectedTimes = props.stepThreeData;
            const timesText = selectedTimes.join(", ");
            return timesText;
        }
    );




    function goBack(){
        emits("back");
    }

    function submitData(){
        emits("next");
    }
</script>

<template>
    <form id="reviewStepForm" @submit.prevent="submitData">
        <h2 tabindex="-1">Does all this information look correct?</h2>

        <span>Name: {{ stepOneData.name }}</span>
        <span>Email: {{ stepOneData.email }}</span>
        <span>Details: {{ stepOneData.details }}</span>

        <span>Interests: {{stepTwoReadable}}</span>

        <span>Available times: {{ stepThreeReadable}}</span>


        <button id="stepOneSubmitButton" type="submit" @submit.prevent="submitData">Submit</button>
        <br>
    </form>
    <form id="reviewStepBackForm" @submit.prevent="goBack">
        <button id="stepOneBackButton" type="submit">Back</button>
    </form>
</template>

<style scoped>
    
</style>