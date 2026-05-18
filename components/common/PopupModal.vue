<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="popupStore.active && !popupStore.dismissed"
        data-testid="popup-modal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click.self="popupStore.dismiss()"
      >
        <div class="bg-white rounded-xl max-w-md w-full shadow-2xl overflow-hidden">
          <img
            v-if="popupStore.active.image_url"
            :src="popupStore.active.image_url"
            :alt="popupStore.active.title"
            class="w-full object-cover max-h-64"
          />
          <div class="p-6">
            <h3 class="text-lg font-semibold mb-2 text-brand-primary">{{ popupStore.active.title }}</h3>
            <p class="text-sm text-zinc-600 whitespace-pre-line leading-relaxed">{{ popupStore.active.body }}</p>
          </div>
          <div class="px-6 pb-5 flex justify-end">
            <button
              class="text-sm text-brand-subtle hover:text-brand-primary underline transition-colors"
              @click="popupStore.dismiss()"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const popupStore = usePopupStore()
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
