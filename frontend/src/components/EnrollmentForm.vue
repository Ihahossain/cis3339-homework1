<script setup>
import { ref } from 'vue'

defineProps({
  students: { type: Array, required: true },
  courses: { type: Array, required: true },
})
const emit = defineEmits(['enroll'])

const studentId = ref('')
const courseId = ref('')
const error = ref('')

function submit() {
  if (!studentId.value || !courseId.value) {
    error.value = 'Please select both a student and a course.'
    return
  }
  error.value = ''
  emit('enroll', studentId.value, courseId.value)
}
</script>

<template>
  <form class="card" novalidate @submit.prevent="submit">
    <h2>Enroll Student in Course</h2>
    <div class="grid">
      <div class="field">
        <label for="enrollStudent">Select student</label>
        <select id="enrollStudent" v-model="studentId">
          <option value="">-- Select Student --</option>
          <option v-for="s in students" :key="s._id" :value="s.studentId">{{ s.name }} ({{ s.studentId }})</option>
        </select>
      </div>
      <div class="field">
        <label for="enrollCourse">Select course</label>
        <select id="enrollCourse" v-model="courseId">
          <option value="">-- Select Course --</option>
          <option v-for="c in courses" :key="c._id" :value="c.courseId">{{ c.name }} ({{ c.courseId }})</option>
        </select>
      </div>
    </div>
    <p v-if="error" class="error-text" role="alert">{{ error }}</p>
    <button type="submit" class="btn primary">Enroll Student</button>
  </form>
</template>