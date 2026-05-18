<!-- pages/admin/index.vue -->
<template>
  <div>
    <h1 class="text-2xl font-semibold mb-6">대시보드</h1>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <UiCard v-for="stat in stats" :key="stat.label">
        <UiCardHeader class="pb-2">
          <UiCardDescription>{{ stat.label }}</UiCardDescription>
          <UiCardTitle class="text-3xl">{{ stat.value }}</UiCardTitle>
        </UiCardHeader>
      </UiCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'admin' })

const stats = ref([
  { label: '전체 문의', value: '-' },
  { label: '미읽음 문의', value: '-' },
  { label: '활성 팝업', value: '-' },
])

const { data } = await useAsyncData('dashboard', async () => {
  const [inquiries, popups] = await Promise.all([
    $fetch<any[]>('/api/inquiry'),
    $fetch<any[]>('/api/popup/all'),
  ])
  return { inquiries, popups }
})

watch(data, (val) => {
  if (!val) return
  stats.value[0].value = String(val.inquiries.length)
  stats.value[1].value = String(val.inquiries.filter((i: any) => !i.is_read).length)
  stats.value[2].value = String(val.popups.filter((p: any) => p.is_active).length)
}, { immediate: true })
</script>
