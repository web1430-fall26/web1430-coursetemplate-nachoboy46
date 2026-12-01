<script setup>
  //import HelloWorld from './components/HelloWorld.vue'
  import {ref} from "vue";
  // import StepIndicator from './StepIndicator.vue';
  import Step1 from './Step1.vue';
  import Step2 from './Step2.vue';
  // import Step3 from './Step3.vue';
  // import ReviewStep from './ReviewStep.vue';
  // import SuccessView from './SuccessView.vue';

  const stepOneErrorMessage = ref("");
  const stepTwoErrorMessage = ref("");
  const stepThreeErrorMessage = ref("");

  let stepOneValid = false;
  let stepTwoValid = false;
  let stepThreeValid = false;

  function addStepOneData(data){
    console.log("step one");
    if(typeof(data) === "string"){
      stepOneErrorMessage.value=data;
    } else {
      stepOneErrorMessage.value="";
      stepOneValid=true;
    }
  }

  function addStepTwoData(data){
    console.log("step two");
    if(typeof(data) === "string"){
      stepTwoErrorMessage.value=data;
    } else {
      if(stepOneValid){
        stepTwoErrorMessage.value="";
        stepOneValid=true;
      } else {
        stepTwoErrorMessage.value="Please fill out your personal information first"
      }
    }
  }
</script>

<template>
  <Step1 @new-data="addStepOneData" @error="addStepOneData"/>
  <span class="error-message">{{ stepOneErrorMessage }}</span>
  <Step2 @new-checkboxes="addStepTwoData" @error="addStepTwoData"/>
  <span class="error-message">{{ stepTwoErrorMessage }}</span>

  <span class="error-message">{{ stepThreeErrorMessage }}</span>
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
  }
  
  .error-message{
    color:red;
    margin-bottom:50px;
  }
</style>
