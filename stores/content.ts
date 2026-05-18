// stores/content.ts
import { defineStore } from 'pinia'

interface ContentItem {
  id: number
  page_key: string
  value: string
  type: 'text' | 'image' | 'html'
}

export const useContentStore = defineStore('content', {
  state: () => ({
    items: [] as ContentItem[],
  }),
  getters: {
    byKey: (state) => (key: string) =>
      state.items.find((i) => i.page_key === key)?.value ?? '',
  },
  actions: {
    async fetchAll() {
      this.items = await $fetch<ContentItem[]>('/api/content')
    },
    async update(id: number, value: string, type = 'text') {
      await $fetch(`/api/content/${id}`, { method: 'PUT', body: { value, type } })
      const item = this.items.find((i) => i.id === id)
      if (item) item.value = value
    },
  },
})
