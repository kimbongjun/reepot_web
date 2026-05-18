<!-- pages/admin/content.vue -->
<template>
  <div>
    <h1 class="text-2xl font-semibold mb-6">콘텐츠 편집</h1>
    <UiCard>
      <UiCardContent class="pt-6">
        <UiTable>
          <UiTableHeader>
            <UiTableRow>
              <UiTableHead class="w-64">키</UiTableHead>
              <UiTableHead>값</UiTableHead>
              <UiTableHead class="w-24">타입</UiTableHead>
              <UiTableHead class="w-20"></UiTableHead>
            </UiTableRow>
          </UiTableHeader>
          <UiTableBody>
            <UiTableRow v-for="item in contentStore.items" :key="item.id">
              <UiTableCell class="font-mono text-sm text-zinc-500">{{ item.page_key }}</UiTableCell>
              <UiTableCell>
                <UiInput
                  v-if="item.type === 'text'"
                  v-model="item.value"
                  class="h-8 text-sm"
                />
                <UiTextarea v-else v-model="item.value" class="text-sm min-h-[60px]" />
              </UiTableCell>
              <UiTableCell>
                <UiBadge variant="outline">{{ item.type }}</UiBadge>
              </UiTableCell>
              <UiTableCell>
                <UiButton size="sm" variant="outline" @click="save(item)">저장</UiButton>
              </UiTableCell>
            </UiTableRow>
          </UiTableBody>
        </UiTable>
      </UiCardContent>
    </UiCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'admin' })

const contentStore = useContentStore()
const saveErrors = ref<Record<number, string>>({})

const { error: loadError } = await useFetch('/api/content', {
  onResponse({ response }) {
    contentStore.items = response._data
  },
})

async function save(item: { id: number; value: string; type: string }) {
  saveErrors.value[item.id] = ''
  try {
    await contentStore.update(item.id, item.value, item.type)
    alert('저장되었습니다.')
  } catch (e: any) {
    saveErrors.value[item.id] = e.data?.message ?? '저장에 실패했습니다.'
  }
}
</script>
