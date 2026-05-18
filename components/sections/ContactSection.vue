<template>
  <section class="py-24 bg-brand-light">
    <div class="max-w-xl mx-auto px-6">
      <p class="text-brand-muted text-sm font-bold tracking-widest uppercase text-center mb-3">Contact</p>
      <h2 class="text-3xl font-black text-center text-brand-primary mb-12">문의하기</h2>
      <form class="space-y-4" @submit.prevent="handleSubmit">
        <div>
          <label class="block text-sm font-semibold text-brand-primary mb-1.5">병원명 *</label>
          <input
            v-model="inquiryStore.form.name"
            type="text"
            required
            placeholder="병원명을 입력하세요"
            class="w-full px-4 py-3 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm text-brand-primary placeholder:text-brand-subtle"
          />
        </div>
        <div>
          <label class="block text-sm font-semibold text-brand-primary mb-1.5">이메일 *</label>
          <input
            v-model="inquiryStore.form.email"
            type="email"
            required
            placeholder="이메일을 입력하세요"
            class="w-full px-4 py-3 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm text-brand-primary placeholder:text-brand-subtle"
          />
        </div>
        <div>
          <label class="block text-sm font-semibold text-brand-primary mb-1.5">메시지 *</label>
          <textarea
            v-model="inquiryStore.form.message"
            required
            rows="5"
            placeholder="문의 내용을 입력하세요"
            class="w-full px-4 py-3 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm text-brand-primary placeholder:text-brand-subtle resize-none"
          />
        </div>
        <p v-if="inquiryStore.status === 'error'" class="text-sm text-red-500">
          {{ inquiryStore.errorMessage }}
        </p>
        <div v-if="inquiryStore.status === 'success'" class="p-4 bg-white rounded-lg border border-zinc-200 text-brand-primary text-sm font-medium">
          문의가 접수되었습니다. 감사합니다!
        </div>
        <button
          type="submit"
          :disabled="inquiryStore.status === 'sending'"
          class="w-full py-3.5 bg-brand-cta text-white rounded-lg font-bold text-sm tracking-widest uppercase hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {{ inquiryStore.status === 'sending' ? '전송 중...' : 'SEND MESSAGE' }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
const inquiryStore = useInquiryStore()

async function handleSubmit() {
  await inquiryStore.submit()
}
</script>
