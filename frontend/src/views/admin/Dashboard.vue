<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { api } from '@/services/api'
import { formatRupiah } from '@/data/menu'

const router = useRouter()
const authStore = useAuthStore()

const stats = ref({
  total_orders: 0,
  pending_orders: 0,
  today_revenue: 0,
  active_items: 0,
  recent_orders: [],
})
const isLoading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    const res = await api.get('/api/admin/dashboard')
    stats.value = res.data
  } catch (error) {
    errorMessage.value = error.message || 'Gagal memuat data dashboard.'
  } finally {
    isLoading.value = false
  }
})

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-light-surface-container-low text-light-on-surface">
    <header class="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-4">
      <div class="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div>
          <p class="font-mono text-label-md uppercase tracking-wider text-light-primary">
            DySlowkan Admin
          </p>
          <h1 class="font-headline text-headline-sm text-light-on-surface">
            Dashboard Operasional
          </h1>
        </div>

        <div class="flex items-center gap-4">
          <div class="text-right hidden sm:block">
            <p class="font-label text-label-lg text-light-on-surface">
              {{ authStore.user?.name || 'Admin' }}
            </p>
            <p class="font-body text-body-sm text-light-on-surface-variant capitalize">
              {{ authStore.user?.role || 'staff' }}
            </p>
          </div>
          <button
            type="button"
            @click="handleLogout"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high transition-colors"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">logout</span>
            <span class="font-label text-label-lg">Keluar</span>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
      <div
        v-if="errorMessage"
        class="p-4 rounded-sm bg-light-error-container text-light-on-error-container font-body text-body-md"
      >
        {{ errorMessage }}
      </div>

      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5">
          <p class="font-label text-label-md text-light-on-surface-variant">Total Pesanan</p>
          <p class="font-headline text-headline-md text-light-on-surface mt-2">
            {{ isLoading ? '...' : stats.total_orders }}
          </p>
        </div>
        <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5">
          <p class="font-label text-label-md text-light-on-surface-variant">Pesanan Aktif</p>
          <p class="font-headline text-headline-md text-light-primary mt-2">
            {{ isLoading ? '...' : stats.pending_orders }}
          </p>
        </div>
        <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5">
          <p class="font-label text-label-md text-light-on-surface-variant">Omzet Hari Ini</p>
          <p class="font-headline text-headline-md text-light-on-surface mt-2">
            {{ isLoading ? '...' : formatRupiah(stats.today_revenue) }}
          </p>
        </div>
        <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5">
          <p class="font-label text-label-md text-light-on-surface-variant">Menu Aktif</p>
          <p class="font-headline text-headline-md text-light-on-surface mt-2">
            {{ isLoading ? '...' : stats.active_items }}
          </p>
        </div>
      </section>

      <section class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6">
        <h2 class="font-title text-title-lg text-light-on-surface mb-4">Pesanan Terbaru</h2>
        <p v-if="isLoading" class="font-body text-body-md text-light-on-surface-variant">
          Memuat pesanan...
        </p>
        <p
          v-else-if="stats.recent_orders.length === 0"
          class="font-body text-body-md text-light-on-surface-variant"
        >
          Belum ada pesanan masuk.
        </p>
        <div v-else class="divide-y divide-light-outline-variant">
          <div
            v-for="order in stats.recent_orders"
            :key="order.id"
            class="py-3 flex items-center justify-between gap-4"
          >
            <div>
              <p class="font-mono text-label-lg text-light-on-surface">{{ order.order_number }}</p>
              <p class="font-body text-body-sm text-light-on-surface-variant">
                {{ order.customer?.name }} • {{ order.order_type }}
              </p>
            </div>
            <div class="text-right">
              <p class="font-label text-label-lg text-light-on-surface">
                {{ formatRupiah(order.total_price) }}
              </p>
              <p class="font-label text-label-sm uppercase text-light-primary">{{ order.status }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
