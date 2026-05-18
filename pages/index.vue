<template>
  <div>
    <HeroSection />
    <FeatureSection />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const contentStore = useContentStore()
await contentStore.fetchAll()

useSeoMeta({
  title: () => contentStore.byKey('seo.home.title') || 'reepot',
  description: () => contentStore.byKey('seo.home.description') || 'reepot 공식 사이트',
})
</script>
