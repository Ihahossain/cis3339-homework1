import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useNotifyStore = defineStore('notify', () => {
  const message = ref('')
  const type = ref('success')
  let timer

  function show(text, kind = 'success') {
    message.value = text
    type.value = kind
    clearTimeout(timer)
    timer = setTimeout(clear, 5000)
  }
  const success = (text) => show(text, 'success')
  const error = (text) => show(text, 'error')
  function clear() {
    message.value = ''
  }

  return { message, type, success, error, clear }
})