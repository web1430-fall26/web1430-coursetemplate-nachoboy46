<script setup>
    import {reactive} from "vue";

    const clubs = reactive([]);

    const emit = defineEmits(["new-checkboxes"])

    function validateData(){
        if(clubs.length === 0){
            return false;
        } else {
            return true;
        }
    }

    function submitData(){
        if(!validateData()){
            return;
        }

        emit("new-checkboxes",clubs);
    }
</script>

<template>
    <form id="stepTwoForm" @submit.prevent="submitData">
        <label>
            <input type="checkbox" value="poetry" v-model="clubs">
            Poetry club
        </label>
        <label>
            <input type="checkbox" value="mtg" v-model="clubs">
            Magic the Gathering club
        </label>
        <label>
            <input type="checkbox" value="wrestling" v-model="clubs">
            Wrestling club
        </label>
        <label>
            <input type="checkbox" value="lotr" v-model="clubs">
            Lord of the Rings club
        </label>
        <label>
            <input type="checkbox" value="DND" v-model="clubs">
            Dungeons and Dragons club
        </label>
        <label>
            <input type="checkbox" value="cybersecurity" v-model="clubs">
            Cybersecurity club
        </label>
        <button id="stepTwoButton" type="submit">Submit</button>
    </form>
</template>