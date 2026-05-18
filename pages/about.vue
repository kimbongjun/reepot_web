<template>
  <div>
    <section class="py-24 bg-white">
      <div class="max-w-3xl mx-auto px-6">
        <p class="text-brand-muted text-sm font-bold tracking-widest uppercase mb-4">About</p>
        <h1 class="text-4xl md:text-5xl font-black text-brand-primary mb-10 leading-tight">
          {{ contentStore.byKey('about.title') || '브랜드 소개' }}
        </h1>
        <div
          class="prose prose-zinc max-w-none text-zinc-600 leading-relaxed"
          v-html="contentStore.byKey('about.body') || '<p>소개 내용을 입력하세요.</p>'"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const contentStore = useContentStore()
await contentStore.fetchAll()

useSeoMeta({
  title: () => contentStore.byKey('seo.about.title') || '소개 | reepot',
})
</script>
