<!-- pages/admin/inquiry.vue -->
<template>
  <div>
    <h1 class="text-2xl font-semibold mb-6">문의 수신함</h1>
    <UiCard>
      <UiCardContent class="pt-6">
        <UiTable>
          <UiTableHeader>
            <UiTableRow>
              <UiTableHead class="w-28">날짜</UiTableHead>
              <UiTableHead class="w-24">이름</UiTableHead>
              <UiTableHead class="w-40">이메일</UiTableHead>
              <UiTableHead>내용</UiTableHead>
              <UiTableHead class="w-20">상태</UiTableHead>
            </UiTableRow>
          </UiTableHeader>
          <UiTableBody>
            <UiTableRow
              v-for="item in inquiries"
              :key="item.id"
              :class="!item.is_read ? 'bg-blue-50' : ''"
            >
              <UiTableCell class="text-sm text-zinc-500">
                {{ item.created_at.slice(0, 10) }}
              </UiTableCell>
              <UiTableCell>{{ item.name }}</UiTableCell>
              <UiTableCell class="text-sm">{{ item.email }}</UiTableCell>
              <UiTableCell class="text-sm max-w-xs truncate">{{ item.message }}</UiTableCell>
              <UiTableCell>
                <UiButton
                  v-if="!item.is_read"
                  size="sm"
                  variant="outline"
                  @click="markRead(item)"
                >
                  읽음 처리
                </UiButton>
                <UiBadge v-else variant="secondary">읽음</UiBadge>
              </UiTableCell>
            </UiTableRow>
          </UiTableBody>
        </UiTable>
      </UiCardContent>
    </UiCard>
    <p v-if="markError" class="mt-2 text-sm text-red-500">{{ markError }}</p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'admin' })

const markError = ref('')
const { data: inquiries, error: loadError } = await useFetch<any[]>('/api/inquiry')

async function markRead(item: any) {
  markError.value = ''
  try {
    await $fetch(`/api/inquiry/${item.id}`, { method: 'PUT' })
    item.is_read = true
  } catch (e: any) {
    markError.value = e.data?.message ?? '처리에 실패했습니다.'
  }
}
</script>
