<script setup>
defineProps({
  roster: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  hasCourse: { type: Boolean, default: false },
})
</script>

<template>
  <div aria-live="polite">
    <p v-if="!hasCourse" class="muted">Select a course to see its students.</p>
    <p v-else-if="loading" class="muted">Loading…</p>
    <p v-else-if="roster.length === 0" class="muted">No students are enrolled in this course.</p>
    <div v-else class="table-wrap">
      <table>
        <thead>
          <tr><th>Name</th><th>ID</th><th>Phone</th><th>ZIP</th></tr>
        </thead>
        <tbody>
          <tr v-for="s in roster" :key="s._id">
            <td>{{ s.name }}</td>
            <td>{{ s.studentId }}</td>
            <td>{{ s.phone }}</td>
            <td>{{ s.zip }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>