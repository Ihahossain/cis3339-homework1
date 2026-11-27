import { ref } from 'vue'
import { defineStore } from 'pinia'
import { request } from '../api/http'
import { useNotifyStore } from './notify'

export const useEnrollmentStore = defineStore('enrollments', () => {
  const roster = ref([]) // students enrolled in the selected course
  const loading = ref(false)
  const notify = useNotifyStore()

  async function fetchRoster(courseId) {
    if (!courseId) {
      roster.value = []
      return
    }
    loading.value = true
    try {
      roster.value = await request(`/api/enrollments?courseId=${encodeURIComponent(courseId)}`)
    } catch (e) {
      notify.error(e.message)
    } finally {
      loading.value = false
    }
  }

  async function enroll(studentId, courseId) {
    try {
      await request('/api/enrollments', { method: 'POST', body: { studentId, courseId } })
      notify.success(`Student ${studentId} enrolled in ${courseId}.`)
      return true
    } catch (e) {
      notify.error(e.message)
      return false
    }
  }

  return { roster, loading, fetchRoster, enroll }
})