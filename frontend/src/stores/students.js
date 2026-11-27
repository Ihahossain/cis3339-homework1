import { ref } from 'vue'
import { defineStore } from 'pinia'
import { request } from '../api/http'
import { useNotifyStore } from './notify'

export const useStudentStore = defineStore('students', () => {
  const students = ref([])
  const loading = ref(false)
  const notify = useNotifyStore()

  async function fetchStudents(search = '') {
    loading.value = true
    try {
      const q = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''
      students.value = await request(`/api/students${q}`)
    } catch (e) {
      notify.error(e.message)
    } finally {
      loading.value = false
    }
  }

  // returns true on success so the form knows whether to clear itself
  async function addStudent(payload) {
    try {
      await request('/api/students', { method: 'POST', body: payload })
      notify.success(`Student "${payload.name}" added.`)
      await fetchStudents()
      return true
    } catch (e) {
      notify.error(e.message)
      return false
    }
  }

  async function deleteStudent(student) {
    try {
      const res = await request(`/api/students/${encodeURIComponent(student.studentId)}`, { method: 'DELETE' })
      students.value = students.value.filter((s) => s.studentId !== student.studentId)
      notify.success(`Deleted ${student.name} (${res.enrollmentsRemoved} enrollment(s) removed).`)
    } catch (e) {
      notify.error(e.message)
    }
  }

  return { students, loading, fetchStudents, addStudent, deleteStudent }
})