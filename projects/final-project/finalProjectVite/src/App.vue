<script setup>
  import {ref} from "vue";
  import LocationSearch from './locationSearch.vue';
  import LocationCard from "./locationCard.vue";
  import { getWorldCoordinatesFromName } from './api.js'; 

  const output = ref([]);

  async function devButtonFunction(name){
    const data = await getWorldCoordinatesFromName(name);
    output.value = data.results ?? [];
    output.value.push(...(data.results ?? []));
  }
</script>

<template>
  <LocationSearch @testFunction="devButtonFunction"/>
  <section id="dev-output">
    <LocationCard
      v-for="location in output"
      :key="location.id"
      :location="location"
    />
  </section>

</template>
