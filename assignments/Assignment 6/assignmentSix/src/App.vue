<script setup>
  //import HelloWorld from './components/HelloWorld.vue'
  import {ref} from "vue";
  // import StepIndicator from './StepIndicator.vue';
  import Step1 from './Step1.vue';
  import Step2 from './Step2.vue';
  import Step3 from './Step3.vue';
  import ReviewStep from './ReviewStep.vue';
  import SuccessView from './SuccessView.vue';

  // const stepOneErrorMessage = ref("");
  // const stepTwoErrorMessage = ref("");
  // const stepThreeErrorMessage = ref("");

  // let stepOneValid = false;
  // let stepTwoValid = false;
  // let stepThreeValid = false;

  // function addStepOneData(data){
  //   console.log("step one");
  //   if(typeof(data) === "string"){
  //     stepOneErrorMessage.value=data;
  //   } else {
  //     stepOneErrorMessage.value="";
  //     stepOneValid=true;
  //   }
  // }

  // function addStepTwoData(data){
  //   console.log("step two");
  //   if(typeof(data) === "string"){
  //     stepTwoErrorMessage.value=data;
  //   } else {
  //     if(stepOneValid){
  //       stepTwoErrorMessage.value="";
  //       stepOneValid=true;
  //     } else {
  //       stepTwoErrorMessage.value="Please fill out your personal information first"
  //     }
  //   }
  // }

  const currentStep = ref(1);
  const appData = ref([{},[],[]]);

  function nextStep(data){
    //if(data){
      appData.value[currentStep.value-1]=data;
      currentStep.value++;
    //}
  }

  function backStep(){
    if (currentStep.value > 1){
      currentStep.value--;
    }
  }

  function restart(){
    appData.value = ([{},[],[]]);
    currentStep.value = 1;
  }
</script>

<template>
  <Step1 v-if="currentStep === 1" @next="nextStep" @back="backStep"
    :savedData="appData[0]"/>
  <Step2 v-else-if="currentStep === 2" @next="nextStep" @back="backStep"
    :savedData="appData[1]"/>
  <Step3 v-else-if="currentStep === 3" @next="nextStep" @back="backStep"
    :savedData="appData[2]"/>
  <ReviewStep v-else-if="currentStep === 4" @next="nextStep" @back="backStep"
    :stepOneData="appData[0]"
    :stepTwoData="appData[1]"
    :stepThreeData="appData[2]"/>
  <SuccessView v-else-if="currentStep===5" @next="restart"
  :stepOneData="appData[0]"/>
  
  
  <!-- <Step1 @new-data="addStepOneData" @error="addStepOneData"/>
  <span class="error-message">{{ stepOneErrorMessage }}</span>
  <Step2 @new-checkboxes="addStepTwoData" @error="addStepTwoData"/>
  <span class="error-message">{{ stepTwoErrorMessage }}</span>

  <span class="error-message">{{ stepThreeErrorMessage }}</span> -->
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
  

</style>
