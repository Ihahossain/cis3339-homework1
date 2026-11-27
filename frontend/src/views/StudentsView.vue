<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useStudentStore } from '../stores/students'
import StudentSearch from '../components/StudentSearch.vue'
import StudentForm from '../components/StudentForm.vue'
import StudentTable from '../components/StudentTable.vue'

const store = useStudentStore()
const { students, loading } = storeToRefs(store)

onMounted(() => store.fetchStudents())
</script>

<template>
  <h1>Students</h1>
  <StudentSearch @search="store.fetchStudents" />
  <StudentForm />
  <StudentTable :students="students" :loading="loading" @delete="store.deleteStudent" />
</template>