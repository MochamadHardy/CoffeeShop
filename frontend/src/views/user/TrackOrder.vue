<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '@/services/api'
import { formatRupiah } from '@/data/menu'

const route = useRoute()

const searchCode = ref('')
const order = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

const steps = [
  { key: 'pending', label: 'Menunggu Konfirmasi', icon: 'schedule' },
  { key: 'preparing', label: 'Sedang Diracik', icon: 'coffee_maker' },
  { key: 'ready', label: 'Siap Diambil / Diantar', icon: 'local_mall' },
  { key: 'completed', label: 'Selesai', icon: 'check_circle' },
]

const currentStepIndex = computed(() => {
  if (!order.value) return -1
  return steps.findIndex((s) => s.key === order.value.status)
})

const trackOrder = async (rawCode = searchCode.value) => {
  const cleanCode = String(rawCode || '')
    .trim()
    .replace(/^#/, '')
    .toUpperCase()
  if (!cleanCode) {
    errorMessage.value = 'Masukkan kode pesanan Anda (contoh: DYS-XXXXX).'
    return
  }

  searchCode.value = cleanCode
  isLoading.value = true
  errorMessage.value = ''

  try {
    const res = await api.get(`/api/orders/${encodeURIComponent(cleanCode)}`)
    order.value = res.data
  } catch (error) {
    order.value = null
    errorMessage.value =
      error.status === 404
        ? `Pesanan dengan kode "${cleanCode}" tidak ditemukan.`
        : error.message || 'Gagal melacak pesanan.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  const codeFromQuery = route.query.code
  if (codeFromQuery) {
    trackOrder(codeFromQuery)
  }
})
</script>

<template>
  <div class="max-w-4xl w-full mx-auto px-8 py-12 flex flex-col gap-8">
    <div class="flex flex-col gap-2">
      <span class="font-mono text-label-sm text-light-primary uppercase tracking-wider">
        Status Pesanan Real-Time
      </span>
      <h1 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
        Lacak Pesanan Anda
      </h1>
      <p class="font-body text-body-md text-light-on-surface-variant">
        Masukkan kode pesanan (misal: <span class="font-mono">DYS-ABC12</span>) untuk melihat
        progres dari barista.
      </p>
    </div>

    <!-- Search Box -->
    <form
      @submit.prevent="trackOrder()"
      class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-5 flex flex-col sm:flex-row gap-3"
    >
      <input
        v-model="searchCode"
        type="text"
        placeholder="Masukkan kode pesanan, contoh: DYS-12345"
        class="flex-1 px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md font-mono uppercase focus:border-light-primary focus:ring-0"
      />
      <button
        type="submit"
        :disabled="isLoading"
        class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 transition-colors font-label text-label-lg"
      >
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">search</span>
        <span>{{ isLoading ? 'Mencari...' : 'Lacak Pesanan' }}</span>
      </button>
    </form>

    <div
      v-if="errorMessage"
      role="alert"
      class="p-4 rounded-sm bg-light-error-container text-light-on-error-container font-body text-body-md"
    >
      {{ errorMessage }}
    </div>

    <!-- Order Details -->
    <section
      v-if="order"
      class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col gap-6"
    >
      <div
        class="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4"
      >
        <div>
          <p class="font-mono text-label-sm text-light-on-surface-variant uppercase">
            Kode Pesanan
          </p>
          <p class="font-mono text-headline-sm text-light-primary">#{{ order.order_number }}</p>
          <p class="font-body text-body-sm text-light-on-surface-variant mt-1">
            Pemesan: <strong>{{ order.customer?.name }}</strong> •
            <span class="uppercase">{{ order.order_type }}</span> • Pembayaran:
            <span class="uppercase">{{ order.payment_method }}</span> ({{
              order.payment_status === 'paid' ? 'Lunas' : 'Belum Bayar'
            }})
          </p>
        </div>

        <button
          type="button"
          @click="trackOrder(order.order_number)"
          :disabled="isLoading"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-light-outline-variant hover:bg-light-surface-container-high font-label text-label-md transition-colors"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">refresh</span>
          <span>Muat Ulang</span>
        </button>
      </div>

      <!-- Cancelled Notice -->
      <div
        v-if="order.status === 'cancelled'"
        class="p-4 rounded-sm bg-light-error-container text-light-on-error-container font-body text-body-md flex items-center gap-3"
      >
        <span class="material-symbols-outlined text-[20px]">cancel</span>
        <span>Pesanan ini telah dibatalkan. Silakan hubungi kasir jika ada pertanyaan.</span>
      </div>

      <!-- Progress Stepper -->
      <div v-else class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          v-for="(step, idx) in steps"
          :key="step.key"
          class="p-3.5 rounded-sm border flex flex-col gap-2 transition-colors"
          :class="
            idx <= currentStepIndex
              ? 'border-light-primary bg-light-primary-container/15 text-light-on-surface'
              : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant opacity-70'
          "
        >
          <span
            class="material-symbols-outlined text-[22px]"
            :class="idx <= currentStepIndex ? 'text-light-primary' : ''"
            aria-hidden="true"
          >
            {{ step.icon }}
          </span>
          <span class="font-label text-label-md">{{ step.label }}</span>
        </div>
      </div>

      <!-- Items -->
      <div class="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
        <h2 class="font-title text-title-md text-light-on-surface">Rincian Item</h2>
        <div
          v-for="item in order.order_items"
          :key="item.id"
          class="flex items-start justify-between gap-4 text-body-md"
        >
          <div>
            <p class="font-label text-label-lg text-light-on-surface">
              {{ item.quantity }}x {{ item.item_name }}
            </p>
            <p
              v-if="item.options?.length"
              class="font-body text-body-sm text-light-on-surface-variant"
            >
              {{ item.options.map((opt) => opt.option_name).join(' • ') }}
            </p>
            <p
              v-if="item.notes"
              class="font-body text-body-sm italic text-light-on-surface-variant"
            >
              Catatan: "{{ item.notes }}"
            </p>
          </div>
          <span class="font-mono text-label-lg text-light-on-surface">
            {{ formatRupiah(item.subtotal) }}
          </span>
        </div>

        <div class="flex items-center justify-between pt-3 border-t border-light-outline-variant">
          <span class="font-title text-title-md text-light-on-surface">Total</span>
          <span class="font-mono text-headline-sm text-light-primary">
            {{ formatRupiah(order.total_price) }}
          </span>
        </div>
      </div>
    </section>
  </div>
</template>
