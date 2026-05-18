<!-- pages/admin/popup.vue -->
<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-semibold">팝업 관리</h1>
      <UiButton @click="openCreate">+ 새 팝업</UiButton>
    </div>

    <UiCard>
      <UiCardContent class="pt-6">
        <UiTable>
          <UiTableHeader>
            <UiTableRow>
              <UiTableHead>제목</UiTableHead>
              <UiTableHead class="w-20">활성</UiTableHead>
              <UiTableHead class="w-40">기간</UiTableHead>
              <UiTableHead class="w-28"></UiTableHead>
            </UiTableRow>
          </UiTableHeader>
          <UiTableBody>
            <UiTableRow v-for="p in popups" :key="p.id">
              <UiTableCell>{{ p.title }}</UiTableCell>
              <UiTableCell>
                <UiBadge :variant="p.is_active ? 'default' : 'secondary'">
                  {{ p.is_active ? '활성' : '비활성' }}
                </UiBadge>
              </UiTableCell>
              <UiTableCell class="text-sm text-zinc-500">
                {{ p.start_at ? p.start_at.slice(0, 10) : '-' }} ~
                {{ p.end_at ? p.end_at.slice(0, 10) : '-' }}
              </UiTableCell>
              <UiTableCell>
                <div class="flex gap-2">
                  <UiButton size="sm" variant="outline" @click="openEdit(p)">수정</UiButton>
                  <UiButton size="sm" variant="destructive" @click="remove(p.id)">삭제</UiButton>
                </div>
              </UiTableCell>
            </UiTableRow>
          </UiTableBody>
        </UiTable>
      </UiCardContent>
    </UiCard>
    <p v-if="deleteError" class="mt-2 text-sm text-red-500">{{ deleteError }}</p>

    <!-- 팝업 생성/수정 Dialog -->
    <UiDialog v-model:open="dialogOpen">
      <UiDialogContent class="max-w-md">
        <UiDialogHeader>
          <UiDialogTitle>{{ editTarget ? '팝업 수정' : '팝업 생성' }}</UiDialogTitle>
        </UiDialogHeader>
        <div class="space-y-3">
          <div><UiLabel>제목</UiLabel><UiInput v-model="form.title" /></div>
          <div><UiLabel>내용</UiLabel><UiTextarea v-model="form.body" /></div>
          <div><UiLabel>이미지 URL</UiLabel><UiInput v-model="form.image_url" /></div>
          <div class="flex items-center gap-2">
            <input id="active" v-model="form.is_active" type="checkbox" />
            <UiLabel for="active">활성화</UiLabel>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div><UiLabel>시작일</UiLabel><UiInput v-model="form.start_at" type="date" /></div>
            <div><UiLabel>종료일</UiLabel><UiInput v-model="form.end_at" type="date" /></div>
          </div>
        </div>
        <p v-if="saveError" class="text-sm text-red-500">{{ saveError }}</p>
        <UiDialogFooter>
          <UiButton @click="savePopup">{{ editTarget ? '수정' : '생성' }}</UiButton>
        </UiDialogFooter>
      </UiDialogContent>
    </UiDialog>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'admin' })

const dialogOpen = ref(false)
const editTarget = ref<any>(null)
const form = reactive({ title: '', body: '', image_url: '', is_active: false, start_at: '', end_at: '' })
const saveError = ref('')
const deleteError = ref('')

const { data: popups, refresh: load, error: loadError } = await useFetch<any[]>('/api/popup/all')

function openCreate() {
  editTarget.value = null
  Object.assign(form, { title: '', body: '', image_url: '', is_active: false, start_at: '', end_at: '' })
  dialogOpen.value = true
}
function openEdit(p: any) {
  editTarget.value = p
  Object.assign(form, { ...p, start_at: p.start_at?.slice(0, 10) ?? '', end_at: p.end_at?.slice(0, 10) ?? '' })
  dialogOpen.value = true
}
async function savePopup() {
  saveError.value = ''
  try {
    if (editTarget.value) {
      await $fetch(`/api/popup/${editTarget.value.id}`, { method: 'PUT', body: form })
    } else {
      await $fetch('/api/popup', { method: 'POST', body: form })
    }
    dialogOpen.value = false
    await load()
  } catch (e: any) {
    saveError.value = e.data?.message ?? '저장에 실패했습니다.'
  }
}
async function remove(id: number) {
  if (!confirm('삭제하시겠습니까?')) return
  deleteError.value = ''
  try {
    await $fetch(`/api/popup/${id}`, { method: 'DELETE' })
    await load()
  } catch (e: any) {
    deleteError.value = e.data?.message ?? '삭제에 실패했습니다.'
  }
}
</script>
