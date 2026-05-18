<template>
  <section class="min-h-screen flex items-center bg-brand-primary text-white">
    <div class="max-w-6xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center">
      <div>
        <p class="text-brand-muted text-sm font-bold tracking-widest uppercase mb-4">
          {{ contentStore.byKey('home.hero.label') || 'Auto Derm® Technology' }}
        </p>
        <h1 class="text-4xl md:text-6xl font-black leading-tight mb-6 text-white">
          {{ contentStore.byKey('home.hero.title') || 'reepot' }}
        </h1>
        <p class="text-base md:text-lg text-zinc-400 mb-10 leading-relaxed">
          {{ contentStore.byKey('home.hero.subtitle') || '브랜드 소개 문구를 입력하세요.' }}
        </p>
        <NuxtLink
          to="/contact"
          class="inline-block px-8 py-3.5 bg-white text-brand-primary rounded-full font-bold text-sm tracking-wide hover:bg-brand-light transition-colors"
        >
          {{ contentStore.byKey('home.hero.cta') || '문의하기' }}
        </NuxtLink>
      </div>
      <div class="hidden md:flex items-center justify-center">
        <img
          v-if="contentStore.byKey('home.hero.image')"
          :src="contentStore.byKey('home.hero.image')"
          alt="reepot"
          class="w-full max-w-sm rounded-2xl"
        />
        <div v-else class="w-full max-w-sm aspect-square rounded-2xl bg-zinc-800 flex items-center justify-center">
          <span class="text-zinc-500 text-sm">이미지</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const contentStore = useContentStore()
</script>
