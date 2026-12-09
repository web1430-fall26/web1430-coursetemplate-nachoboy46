<script setup>
    const props = defineProps({
        currentStep: Number,
        totalSteps: Number
    });
</script>

<template>
    <span aria-label="Form progress">Step {{currentStep}} of {{totalSteps}}</span>
</template>