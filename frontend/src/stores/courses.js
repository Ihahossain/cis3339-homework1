import { ref } from 'vue'
import { defineStore } from 'pinia'
import { request } from '../api/http'
import { useNotifyStore } from './notify'

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([])
  const loading = ref(false)
  const notify = useNotifyStore()

  async function fetchCourses() {
    loading.value = true
    try {
      courses.value = await request('/api/courses')
    } catch (e) {
      notify.error(e.message)
    } finally {
      loading.value = false
    }
  }

  async function addCourse(payload) {
    try {
      await request('/api/courses', { method: 'POST', body: payload })
      notify.success(`Course ${payload.courseId} added.`)
      await fetchCourses()
      return true
    } catch (e) {
      notify.error(e.message)
      return false
    }
  }

  async function deleteCourse(course) {
    try {
      const res = await request(`/api/courses/${encodeURIComponent(course.courseId)}`, { method: 'DELETE' })
      courses.value = courses.value.filter((c) => c.courseId !== course.courseId)
      notify.success(`Deleted ${course.courseId} (${res.enrollmentsRemoved} enrollment(s) removed).`)
    } catch (e) {
      notify.error(e.message)
    }
  }

  return { courses, loading, fetchCourses, addCourse, deleteCourse }
})