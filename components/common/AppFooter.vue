<template>
  <footer class="bg-brand-primary text-zinc-400 py-12">
    <div class="max-w-6xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p class="text-white font-bold text-lg tracking-tight mb-1">reepot</p>
          <p class="text-sm">레이저 의료기기 전문 브랜드</p>
        </div>
        <nav class="flex gap-6 text-sm">
          <NuxtLink to="/" class="hover:text-white transition-colors">홈</NuxtLink>
          <NuxtLink to="/about" class="hover:text-white transition-colors">소개</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white transition-colors">문의</NuxtLink>
        </nav>
      </div>
      <div class="mt-8 pt-8 border-t border-zinc-700 text-xs text-zinc-500">
        © 2026 reepot. All rights reserved.
      </div>
    </div>
  </footer>
</template>
