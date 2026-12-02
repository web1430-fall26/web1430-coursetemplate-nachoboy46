<script setup>
    import {ref} from "vue";
    const currentStep = ref(0);

</script>

<template>
    <span>You are currently on step {{ currentStep }}</span>
</template>