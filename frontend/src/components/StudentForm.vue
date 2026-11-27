<script setup>
import { reactive, ref } from 'vue'
import { useStudentStore } from '../stores/students'

const store = useStudentStore()
const form = reactive({ name: '', studentId: '', phone: '', zip: '' })
const errors = reactive({})
const submitting = ref(false)

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.studentId.trim()) errors.studentId = 'Student ID is required.'
  else if (!/^\d+$/.test(form.studentId.trim())) errors.studentId = 'Student ID must be digits only.'
  if (!form.phone.trim()) errors.phone = 'Phone is required.'
  if (!form.zip.trim()) errors.zip = 'ZIP code is required.'
  else if (!/^\d{5}$/.test(form.zip.trim())) errors.zip = 'ZIP must be 5 digits.'
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) return
  submitting.value = true
  const ok = await store.addStudent({ ...form })
  submitting.value = false
  if (ok) Object.assign(form, { name: '', studentId: '', phone: '', zip: '' })
}
</script>

<template>
  <form class="card" novalidate @submit.prevent="submit">
    <h2>Add a Student</h2>
    <div class="grid">
      <div class="field">
        <label for="addName">Name</label>
        <input id="addName" v-model="form.name" type="text" :aria-invalid="!!errors.name" />
        <p v-if="errors.name" class="error-text">{{ errors.name }}</p>
      </div>
      <div class="field">
        <label for="addId">Student ID</label>
        <input id="addId" v-model="form.studentId" type="text" inputmode="numeric" :aria-invalid="!!errors.studentId" />
        <p v-if="errors.studentId" class="error-text">{{ errors.studentId }}</p>
      </div>
      <div class="field">
        <label for="addPhone">Phone</label>
        <input id="addPhone" v-model="form.phone" type="tel" :aria-invalid="!!errors.phone" />
        <p v-if="errors.phone" class="error-text">{{ errors.phone }}</p>
      </div>
      <div class="field">
        <label for="addZip">ZIP code</label>
        <input id="addZip" v-model="form.zip" type="text" inputmode="numeric" :aria-invalid="!!errors.zip" />
        <p v-if="errors.zip" class="error-text">{{ errors.zip }}</p>
      </div>
    </div>
    <button type="submit" class="btn primary" :disabled="submitting">
      {{ submitting ? 'Adding…' : 'Add Student' }}
    </button>
  </form>
</template>