<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useStudentStore } from '../stores/students'
import { useCourseStore } from '../stores/courses'
import { useEnrollmentStore } from '../stores/enrollments'
import EnrollmentForm from '../components/EnrollmentForm.vue'
import RosterTable from '../components/RosterTable.vue'

const studentStore = useStudentStore()
const courseStore = useCourseStore()
const enrollmentStore = useEnrollmentStore()
const { students } = storeToRefs(studentStore)
const { courses } = storeToRefs(courseStore)
const { roster, loading } = storeToRefs(enrollmentStore)

const rosterCourseId = ref('')
const selectedCourse = computed(() => courses.value.find((c) => c.courseId === rosterCourseId.value))

// reload the roster whenever the selected course changes
watch(rosterCourseId, (id) => enrollmentStore.fetchRoster(id))

onMounted(() => {
  studentStore.fetchStudents() // dropdowns come from the backend
  courseStore.fetchCourses()
})

async function handleEnroll(studentId, courseId) {
  const ok = await enrollmentStore.enroll(studentId, courseId)
  if (ok && courseId === rosterCourseId.value) enrollmentStore.fetchRoster(courseId)
}
</script>

<template>
  <h1>Enrollments</h1>
  <EnrollmentForm :students="students" :courses="courses" @enroll="handleEnroll" />

  <section class="card">
    <h2>Students in a Course</h2>
    <div class="field">
      <label for="rosterCourse">Select course</label>
      <select id="rosterCourse" v-model="rosterCourseId">
        <option value="">-- Select Course --</option>
        <option v-for="c in courses" :key="c._id" :value="c.courseId">{{ c.name }} ({{ c.courseId }})</option>
      </select>
    </div>
    <h3 v-if="selectedCourse">Enrolled in {{ selectedCourse.courseId }}</h3>
    <RosterTable :roster="roster" :loading="loading" :has-course="!!rosterCourseId" />
  </section>
</template>