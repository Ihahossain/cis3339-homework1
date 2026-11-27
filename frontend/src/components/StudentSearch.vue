<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])
const term = ref('')

function clear() {
  term.value = ''
  emit('search', '')
}
</script>

<template>
  <form class="card" @submit.prevent="emit('search', term)">
    <h2>Search for a Student</h2>
    <div class="row">
      <div class="field grow">
        <label for="searchTerm">Student name or ID</label>
        <input id="searchTerm" v-model="term" type="search" placeholder="e.g. John or 1001" />
      </div>
      <button type="submit" class="btn primary">Search</button>
      <button type="button" class="btn" @click="clear">Show all</button>
    </div>
  </form>
</template>