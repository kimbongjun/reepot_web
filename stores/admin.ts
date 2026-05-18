// stores/admin.ts
import { defineStore } from 'pinia'

export const useAdminStore = defineStore('admin', {
  state: () => ({
    isLoggedIn: false,
    username: '',
  }),
  actions: {
    async login(username: string, password: string) {
      await $fetch('/api/auth/login', {
        method: 'POST',
        body: { username, password },
      })
      this.isLoggedIn = true
      this.username = username
    },
    logout() {
      this.isLoggedIn = false
      this.username = ''
    },
  },
})
