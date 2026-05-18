<template>
  <header class="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-b border-zinc-200">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <NuxtLink to="/" class="text-xl font-bold tracking-tight text-brand-primary">
        reepot
      </NuxtLink>
      <button class="md:hidden p-2" aria-label="메뉴 열기" @click="menuOpen = !menuOpen">
        <div class="w-5 h-0.5 bg-brand-primary mb-1.5 transition-transform" :class="menuOpen ? 'translate-y-2 rotate-45' : ''" />
        <div class="w-5 h-0.5 bg-brand-primary mb-1.5" :class="menuOpen ? 'opacity-0' : ''" />
        <div class="w-5 h-0.5 bg-brand-primary transition-transform" :class="menuOpen ? '-translate-y-2 -rotate-45' : ''" />
      </button>
      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-brand-muted">
        <NuxtLink to="/" class="hover:text-brand-primary transition-colors">홈</NuxtLink>
        <NuxtLink to="/about" class="hover:text-brand-primary transition-colors">소개</NuxtLink>
        <NuxtLink to="/contact" class="hover:text-brand-primary transition-colors">문의</NuxtLink>
      </nav>
    </div>
    <Transition name="slide-down">
      <div v-if="menuOpen" class="md:hidden bg-white border-t border-zinc-100 px-6 py-4 flex flex-col gap-4 text-sm font-medium text-brand-muted">
        <NuxtLink to="/" class="hover:text-brand-primary" @click="menuOpen = false">홈</NuxtLink>
        <NuxtLink to="/about" class="hover:text-brand-primary" @click="menuOpen = false">소개</NuxtLink>
        <NuxtLink to="/contact" class="hover:text-brand-primary" @click="menuOpen = false">문의</NuxtLink>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const menuOpen = ref(false)
</script>

<style scoped>
.slide-down-enter-active, .slide-down-leave-active { transition: all 0.2s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
