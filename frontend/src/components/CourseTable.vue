<script setup>
defineProps({
  courses: { type: Array, required: true },
  loading: { type: Boolean, default: false },
})
const emit = defineEmits(['delete'])

function confirmDelete(course) {
  if (window.confirm(`Delete ${course.courseId}? Its enrollments will also be removed.`)) {
    emit('delete', course)
  }
}
</script>

<template>
  <section class="card" aria-live="polite">
    <h2>All Courses</h2>
    <p v-if="loading" class="muted">Loading…</p>
    <p v-else-if="courses.length === 0" class="muted">No courses yet. Add one above.</p>
    <div v-else class="table-wrap">
      <table>
        <thead>
          <tr><th>Course ID</th><th>Name</th><th><span class="sr-only">Actions</span></th></tr>
        </thead>
        <tbody>
          <tr v-for="c in courses" :key="c._id">
            <td>{{ c.courseId }}</td>
            <td>{{ c.name }}</td>
            <td>
              <button type="button" class="btn danger" :aria-label="`Delete ${c.courseId}`" @click="confirmDelete(c)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>