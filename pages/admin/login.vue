<!-- pages/admin/login.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-zinc-50">
    <UiCard class="w-full max-w-sm">
      <UiCardHeader>
        <UiCardTitle class="text-center text-xl">관리자 로그인</UiCardTitle>
      </UiCardHeader>
      <UiCardContent>
        <form class="space-y-4" @submit.prevent="handleLogin">
          <div class="space-y-1">
            <UiLabel for="username">아이디</UiLabel>
            <UiInput id="username" v-model="form.username" placeholder="admin" autocomplete="username" />
          </div>
          <div class="space-y-1">
            <UiLabel for="password">비밀번호</UiLabel>
            <UiInput id="password" v-model="form.password" type="password" autocomplete="current-password" />
          </div>
          <p v-if="errorMsg" class="text-sm text-red-500">{{ errorMsg }}</p>
          <UiButton type="submit" class="w-full" :disabled="loading">
            {{ loading ? '로그인 중...' : '로그인' }}
          </UiButton>
        </form>
      </UiCardContent>
    </UiCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const adminStore = useAdminStore()
const router = useRouter()

const form = reactive({ username: '', password: '' })
const loading = ref(false)
const errorMsg = ref('')

async function handleLogin() {
  loading.value = true
  errorMsg.value = ''
  try {
    await adminStore.login(form.username, form.password)
    await router.push('/admin')
  } catch (e: any) {
    errorMsg.value = e.data?.message ?? '로그인에 실패했습니다.'
  } finally {
    loading.value = false
  }
}
</script>
