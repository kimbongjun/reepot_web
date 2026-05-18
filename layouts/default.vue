<template>
  <div class="flex flex-col min-h-screen">
    <AppHeader />
    <main class="flex-1 pt-16">
      <slot />
    </main>
    <AppFooter />
    <PopupModal />
  </div>
</template>

<script setup lang="ts">
const popupStore = usePopupStore()
onMounted(() => popupStore.fetchActive())
</script>
