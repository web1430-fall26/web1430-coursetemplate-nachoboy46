<script setup>
    const props = defineProps({
        stepOneData: Object,
    });

    const emit = defineEmits(["next"]);

    function restart(){
        emit("next");
    }

</script>

<template>
    <h2 tabindex="-1">Registration Complete</h2>

    <span>Thank you for registering with us, {{ stepOneData.name }}</span>

    <form id="successViewForm" @submit.prevent="restart">
        <button id="restartButton" type="submit">New Registration</button>
    </form>
</template>

<style scoped>

</style>