// stores/popup.ts
import { defineStore } from 'pinia'

interface Popup {
  id: number
  title: string
  body: string
  image_url: string | null
}

export const usePopupStore = defineStore('popup', {
  state: () => ({
    active: null as Popup | null,
    dismissed: false,
  }),
  actions: {
    async fetchActive() {
      const result = await $fetch<Popup[]>('/api/popup')
      this.active = result[0] ?? null
    },
    dismiss() {
      this.dismissed = true
    },
  },
})
