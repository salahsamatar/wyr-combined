<script setup>
import { ref, onMounted } from 'vue'
import { getRandomQuestion } from './services/wyrService'

// reactive data for the question and answers
const wyrQuestion = ref('')
const wyrAnswer1  = ref('')
const wyrAnswer2  = ref('')

// null instead of '' so both radio buttons arent selected on load
const choice  = ref(null)
const message = ref('')

// runs when the page first loads, grabs a question from the api
onMounted(async () => {
  await loadQuestion()
})

// fetches a new question and resets the form
async function loadQuestion() {
  choice.value  = null
  message.value = ''
  const data = await getRandomQuestion()
  wyrQuestion.value = data.question
  wyrAnswer1.value  = data.answer1
  wyrAnswer2.value  = data.answer2
}

// shows which answer the user picked
function submitChoice() {
  if (!choice.value) {
    message.value = 'Please pick an answer!'
    return
  }
  message.value = `You chose: ${choice.value}`
}
</script>

<template>
  <div class="container mt-4">
    <h1>Would You Rather?</h1>
    <h3>{{ wyrQuestion }}</h3>

    <!-- v-model ties the radio button to the choice variable -->
    <div class="form-check">
      <input class="form-check-input" type="radio" id="answer1" :value="wyrAnswer1" v-model="choice" />
      <label class="form-check-label" for="answer1">{{ wyrAnswer1 }}</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="radio" id="answer2" :value="wyrAnswer2" v-model="choice" />
      <label class="form-check-label" for="answer2">{{ wyrAnswer2 }}</label>
    </div>

    <button class="btn btn-primary mt-3" @click="submitChoice">Submit Answer</button>
    <button class="btn btn-secondary mt-3 ms-2" @click="loadQuestion">New Question</button>

    <!-- only shows when message has something in it -->
    <div class="alert alert-info mt-3" v-if="message">{{ message }}</div>
  </div>
</template>