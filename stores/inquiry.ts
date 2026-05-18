// stores/inquiry.ts
import { defineStore } from 'pinia'

export const useInquiryStore = defineStore('inquiry', {
  state: () => ({
    form: { name: '', email: '', message: '' },
    status: 'idle' as 'idle' | 'sending' | 'success' | 'error',
    errorMessage: '',
  }),
  actions: {
    async submit() {
      this.status = 'sending'
      try {
        await $fetch('/api/inquiry', { method: 'POST', body: this.form })
        this.status = 'success'
        this.form = { name: '', email: '', message: '' }
      } catch (e: any) {
        this.status = 'error'
        this.errorMessage = e.data?.message ?? '오류가 발생했습니다.'
      }
    },
  },
})
