<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useCourseStore } from '../stores/courses'
import CourseForm from '../components/CourseForm.vue'
import CourseTable from '../components/CourseTable.vue'

const store = useCourseStore()
const { courses, loading } = storeToRefs(store)

onMounted(() => store.fetchCourses())
</script>

<template>
  <h1>Courses</h1>
  <CourseForm />
  <CourseTable :courses="courses" :loading="loading" @delete="store.deleteCourse" />
</template>