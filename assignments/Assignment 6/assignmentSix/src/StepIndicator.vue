<script setup>
    const props = defineProps({
        currentStep: Number
    });
</script>

<template>
    <span>You are currently on step {{ currentStep }}</span>
</template>