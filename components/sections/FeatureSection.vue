<template>
  <section class="py-24 bg-white">
    <div class="max-w-6xl mx-auto px-6">
      <p class="text-brand-muted text-sm font-bold tracking-widest uppercase text-center mb-3">
        {{ contentStore.byKey('home.features.label') || 'Features' }}
      </p>
      <h2 class="text-3xl md:text-4xl font-black text-center text-brand-primary mb-4">
        {{ contentStore.byKey('home.features.title') || '주요 특징' }}
      </h2>
      <p class="text-center text-zinc-500 mb-16 max-w-xl mx-auto leading-relaxed">
        {{ contentStore.byKey('home.features.subtitle') || '소개 문구' }}
      </p>
      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="n in 3"
          :key="n"
          class="p-8 rounded-2xl bg-brand-light hover:shadow-lg transition-shadow"
        >
          <div class="w-10 h-10 bg-brand-primary rounded-xl mb-5 flex items-center justify-center">
            <span class="text-white text-xs font-black">0{{ n }}</span>
          </div>
          <h3 class="font-bold text-lg mb-2 text-brand-primary">
            {{ contentStore.byKey(`home.feature${n}.title`) || `특징 ${n}` }}
          </h3>
          <p class="text-sm text-zinc-500 leading-relaxed">
            {{ contentStore.byKey(`home.feature${n}.desc`) || '설명 텍스트' }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const contentStore = useContentStore()
</script>
