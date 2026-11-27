<script setup>
import { reactive, ref } from 'vue'
import { useCourseStore } from '../stores/courses'

const store = useCourseStore()
const form = reactive({ courseId: '', name: '' })
const errors = reactive({})
const submitting = ref(false)

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.courseId.trim()) errors.courseId = 'Course ID is required.'
  if (!form.name.trim()) errors.name = 'Course name is required.'
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) return
  submitting.value = true
  const ok = await store.addCourse({ ...form })
  submitting.value = false
  if (ok) Object.assign(form, { courseId: '', name: '' })
}
</script>

<template>
  <form class="card" novalidate @submit.prevent="submit">
    <h2>Add a Course</h2>
    <div class="grid">
      <div class="field">
        <label for="courseId">Course ID</label>
        <input id="courseId" v-model="form.courseId" type="text" placeholder="CIS 3339" :aria-invalid="!!errors.courseId" />
        <p v-if="errors.courseId" class="error-text">{{ errors.courseId }}</p>
      </div>
      <div class="field">
        <label for="courseName">Course name</label>
        <input id="courseName" v-model="form.name" type="text" :aria-invalid="!!errors.name" />
        <p v-if="errors.name" class="error-text">{{ errors.name }}</p>
      </div>
    </div>
    <button type="submit" class="btn primary" :disabled="submitting">
      {{ submitting ? 'Adding…' : 'Add Course' }}
    </button>
  </form>
</template>