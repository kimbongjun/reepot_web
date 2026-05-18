<!-- layouts/admin.vue -->
<template>
  <div class="flex min-h-screen bg-zinc-50">
    <!-- 사이드바 -->
    <aside class="w-56 bg-zinc-900 text-zinc-100 flex flex-col">
      <div class="px-6 py-5 text-lg font-bold tracking-tight border-b border-zinc-700">
        Reepot Admin
      </div>
      <nav class="flex-1 px-3 py-4 space-y-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors"
          :class="route.path === item.to
            ? 'bg-zinc-700 text-white'
            : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
      <div class="px-4 py-4 border-t border-zinc-700">
        <UiButton variant="ghost" size="sm" class="w-full text-zinc-400 hover:text-white" @click="handleLogout">
          로그아웃
        </UiButton>
      </div>
    </aside>

    <!-- 콘텐츠 영역 -->
    <main class="flex-1 flex flex-col">
      <header class="h-14 bg-white border-b flex items-center px-6">
        <span class="text-sm text-zinc-500">{{ adminStore.username }} 님</span>
      </header>
      <div class="flex-1 p-6">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const adminStore = useAdminStore()

const navItems = [
  { to: '/admin', label: '대시보드' },
  { to: '/admin/content', label: '콘텐츠 편집' },
  { to: '/admin/popup', label: '팝업 관리' },
  { to: '/admin/inquiry', label: '문의 수신함' },
]

async function handleLogout() {
  adminStore.logout()
  await router.push('/admin/login')
}
</script>
