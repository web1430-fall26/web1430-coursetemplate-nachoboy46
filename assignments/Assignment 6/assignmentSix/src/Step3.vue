<script setup>
    import { ref } from "vue";

    const props = defineProps({
        savedData: Array
    });

    const availabilities = ref([...props.savedData]); // ... important once again don't remove ammon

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
            errorMessage.value = "Please select at least one option";
            return;
        }
        errorMessage.value = "";
        emit("next",availabilities.value);
    }

    function goBack(){
        emit("back");
    }

</script>

<template>
    <form id="stepThreeForm" @submit.prevent="submitData">
        <h2 tabindex="-1">What times are you available?</h2>
        <fieldset
            @keydown.enter.prevent
            id="availabilityGroup"
            :aria-invalid="errorMessage ? 'true' : 'false'"
            :aria-describedby="errorMessage ? 'availabilityError' : undefined"
        >
            <legend>Select at least one item</legend>

            <section class="day-grouping">
                <h3>Mondays</h3>
                <label>
                    Monday mornings
                    <input type="checkbox" value="Monday Morning" v-model="availabilities">
                </label>
                <label>
                    Monday afternoon
                    <input type="checkbox" value="Monday Afternoon" v-model="availabilities">
                </label>
                <label>
                    Monday evening
                    <input type="checkbox" value="Monday Evening" v-model="availabilities">
                </label>
            </section>

            <section class="day-grouping">
                <h3>Tuesdays</h3>
                <label>
                    Tuesday mornings
                    <input type="checkbox" value="Tuesday Morning" v-model="availabilities">
                </label>
                <label>
                    Tuesday afternoon
                    <input type="checkbox" value="Tuesday Afternoon" v-model="availabilities">
                </label>
                <label>
                    Tuesday evening
                    <input type="checkbox" value="Tuesday Evening" v-model="availabilities">
                </label>
            </section>

            <section class="day-grouping">
                <h3>Wednesdays</h3>
                <label>
                    Wednesday mornings
                    <input type="checkbox" value="Wednesday Morning" v-model="availabilities">
                </label>
                <label>
                    Wednesday afternoon
                    <input type="checkbox" value="Wednesday Afternoon" v-model="availabilities">
                </label>
                <label>
                    Wednesday evening
                    <input type="checkbox" value="Wednesday Evening" v-model="availabilities">
                </label>
            </section>

            <section class="day-grouping">
                <h3>Thursdays</h3>
                <label>
                    Thursday mornings
                    <input type="checkbox" value="Thursday Morning" v-model="availabilities">
                </label>
                <label>
                    Thursday afternoon
                    <input type="checkbox" value="Thursday Afternoon" v-model="availabilities">
                </label>
                <label>
                    Thursday evening
                    <input type="checkbox" value="Thursday Evening" v-model="availabilities">
                </label>
            </section>

            <section class="day-grouping">
                <h3>Fridays</h3>
                <label>
                    Friday mornings
                    <input type="checkbox" value="Friday Morning" v-model="availabilities">
                </label>
                <label>
                    Friday afternoon
                    <input type="checkbox" value="Friday Afternoon" v-model="availabilities">
                </label>
                <label>
                    Friday evening
                    <input type="checkbox" value="Friday Evening" v-model="availabilities">
                </label>
            </section>
        </fieldset>


        <span id="availabilityError" class="error-message">{{ errorMessage }}</span>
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

    .error-message{
        color:red;
        margin-bottom:50px;
    }
</style>