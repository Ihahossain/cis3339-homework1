<script setup>
defineProps({
  students: { type: Array, required: true },
  loading: { type: Boolean, default: false },
})
const emit = defineEmits(['delete'])

function confirmDelete(student) {
  if (window.confirm(`Delete ${student.name}? Their enrollments will also be removed.`)) {
    emit('delete', student)
  }
}
</script>

<template>
  <section class="card" aria-live="polite">
    <h2>Result</h2>
    <p v-if="loading" class="muted">Loading…</p>
    <p v-else-if="students.length === 0" class="muted">No students found.</p>
    <div v-else class="table-wrap">
      <table>
        <thead>
          <tr><th>Name</th><th>ID</th><th>Phone</th><th>ZIP</th><th><span class="sr-only">Actions</span></th></tr>
        </thead>
        <tbody>
          <tr v-for="s in students" :key="s._id">
            <td>{{ s.name }}</td>
            <td>{{ s.studentId }}</td>
            <td>{{ s.phone }}</td>
            <td>{{ s.zip }}</td>
            <td>
              <button type="button" class="btn danger" :aria-label="`Delete ${s.name}`" @click="confirmDelete(s)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>