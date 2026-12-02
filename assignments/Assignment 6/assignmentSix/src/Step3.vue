<script setup>
    const availabilities = ref([]);

    const errorMessage = ref("");

    const emit = defineEmits(["next","back"]);

    function validateData(){
        if(availabilities.value.length === 0){
            return false;
        } else {
            return true;
        }
    }

    function submitData(){
        if(!validateData()){
            return;
        }
        emit("next",availabilities.value);
    }

    function goBack(){
        emit("back");
    }

</script>

<template>
    <form id="stepThreeForm" @submit.prevent="submitData">
        <h2>What times are you available?</h2>
        <section class="day-grouping">
            <h3>Mondays</h3>
            <label>
                Monday mornings
                <input type="checkbox" value="mondayMorning" v-model="availabilities">
            </label>
            <label>
                Monday afternoon
                <input type="checkbox" value="mondayAfternoon" v-model="availabilities">
            </label>
            <label>
                Monday evening
                <input type="checkbox" value="mondayEvening" v-model="availabilities">
            </label>
        </section>

        <section class="day-grouping">
            <h3>Tuesdays</h3>
            <label>
                Tuesday mornings
                <input type="checkbox" value="tuesdayMorning" v-model="availabilities">
            </label>
            <label>
                Tuesday afternoon
                <input type="checkbox" value="tuesdayAfternoon" v-model="availabilities">
            </label>
            <label>
                Tuesday evening
                <input type="checkbox" value="tuesdayEvening" v-model="availabilities">
            </label>
        </section>

        <section class="day-grouping">
            <h3>Wednesdays</h3>
            <label>
                Wednesday mornings
                <input type="checkbox" value="wednesdayMorning" v-model="availabilities">
            </label>
            <label>
                Wednesday afternoon
                <input type="checkbox" value="wednesdayAfternoon" v-model="availabilities">
            </label>
            <label>
                Wednesday evening
                <input type="checkbox" value="wednesdayEvening" v-model="availabilities">
            </label>
        </section>

        <section class="day-grouping">
            <h3>Thursdays</h3>
            <label>
                Thursday mornings
                <input type="checkbox" value="thursdayMorning" v-model="availabilities">
            </label>
            <label>
                Thursday afternoon
                <input type="checkbox" value="thursdayAfternoon" v-model="availabilities">
            </label>
            <label>
                Thursday evening
                <input type="checkbox" value="thursdayEvening" v-model="availabilities">
            </label>
        </section>

        <section class="day-grouping">
            <h3>Fridays</h3>
            <label>
                Friday mornings
                <input type="checkbox" value="fridayMorning" v-model="availabilities">
            </label>
            <label>
                Friday afternoon
                <input type="checkbox" value="fridayAfternoon" v-model="availabilities">
            </label>
            <label>
                Friday evening
                <input type="checkbox" value="fridayEvening" v-model="availabilities">
            </label>
            <span>{{ errorMessage }}</span>
        </section>



        <span>{{ errorMessage }}</span>
        <br>
        <button id="stepTwoButton" type="submit">Submit</button>
        <br>
    </form>
    <form id="stepThreeBackForm" @submit.prevent="goBack">
        <button id="stepThreeBackButton" type="submit">Back</button>
    </form>
</template>

<style scoped>
    .day-grouping{
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .day-grouping h3 {
        margin-bottom: 0.5rem;
    }

    .day-grouping label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
</style>