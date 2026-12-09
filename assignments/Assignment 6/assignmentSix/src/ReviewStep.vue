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
        <dl>
            <dt>Name</dt>
            <dd>{{ stepOneData.name }}</dd>

            <dt>Email</dt>
            <dd>{{ stepOneData.email }}</dd>

            <dt>Details</dt>
            <dd>{{ stepOneData.details }}</dd>

            <dt>Interests</dt>
            <dd>{{ stepTwoReadable }}</dd>

            <dt>Available times</dt>
            <dd>{{ stepThreeReadable }}</dd>
        </dl>

        <button id="stepOneSubmitButton" type="submit" @submit.prevent="submitData">Confirm registration</button>
        <br>
    </form>
    <form id="reviewStepBackForm" @submit.prevent="goBack">
        <button id="stepOneBackButton" type="submit">Back</button>
    </form>
</template>

<style scoped>
    dt{
        color: white;
    }
</style>