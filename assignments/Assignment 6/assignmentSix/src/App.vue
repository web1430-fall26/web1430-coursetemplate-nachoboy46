<script setup>
  //import HelloWorld from './components/HelloWorld.vue'
  import {ref} from "vue";
  // import StepIndicator from './StepIndicator.vue';
  import Step1 from './Step1.vue';
  import Step2 from './Step2.vue';
  // import Step3 from './Step3.vue';
  // import ReviewStep from './ReviewStep.vue';
  // import SuccessView from './SuccessView.vue';

  function addStepOneData(data){
    console.log(data);
  }

  function addStepTwoData(data){
    console.log(data);
  }
</script>

<template>
  <Step1 @new-data="addStepOneData"/>
  <Step2 @new-checkboxes="addStepTwoData"/>
</template>

<style>
  body{
    margin: 0;
  }

  #app{
    display:flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
  }

  form{
    width:300px;
    display:flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 50px;
  }
</style>
