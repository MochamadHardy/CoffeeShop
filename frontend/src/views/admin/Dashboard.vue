<script setup>
import { onMounted, ref } from 'vue'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import { api } from '@/services/api'
import { formatRupiah } from '@/data/menu'

const stats = ref({
  total_orders: 0,
  pending_orders: 0,
  today_revenue: 0,
  active_items: 0,
  recent_orders: [],
})
const isLoading = ref(true)
const errorMessage = ref('')

const statusBadge = (status) => {
  const map = {
    pending: 'bg-[#ffc107] text-[#212529]',
    preparing: 'bg-[#17a2b8] text-white',
    ready: 'bg-[#007bff] text-white',
    completed: 'bg-[#28a745] text-white',
    cancelled: 'bg-[#dc3545] text-white',
  }
  return map[status] || 'bg-[#6c757d] text-white'
}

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
</script>

<template>
  <AdminLayout title="Dashboard" breadcrumb="Dashboard">
    <div class="flex flex-col gap-6">
      <div
        v-if="errorMessage"
        class="p-3.5 rounded bg-[#f8d7da] border border-[#f5c6cb] text-[#721c24] text-sm"
      >
        {{ errorMessage }}
      </div>

      <!-- AdminLTE Small Boxes -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          class="rounded overflow-hidden bg-[#17a2b8] text-white shadow-xs relative flex flex-col justify-between"
        >
          <div class="p-4 relative z-10">
            <p class="text-3xl font-bold">{{ isLoading ? '...' : stats.total_orders }}</p>
            <p class="text-sm mt-1 opacity-95">Total Pesanan</p>
          </div>
          <span
            class="material-symbols-outlined text-[64px] absolute right-3 top-3 text-black/15 select-none"
          >
            shopping_bag
          </span>
          <RouterLink
            to="/admin/orders"
            class="bg-black/15 hover:bg-black/25 text-center py-1.5 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <span>Lihat Detail</span>
            <span class="material-symbols-outlined text-[14px]">arrow_circle_right</span>
          </RouterLink>
        </div>

        <div
          class="rounded overflow-hidden bg-[#ffc107] text-[#212529] shadow-xs relative flex flex-col justify-between"
        >
          <div class="p-4 relative z-10">
            <p class="text-3xl font-bold">{{ isLoading ? '...' : stats.pending_orders }}</p>
            <p class="text-sm mt-1">Pesanan Aktif</p>
          </div>
          <span
            class="material-symbols-outlined text-[64px] absolute right-3 top-3 text-black/15 select-none"
          >
            pending_actions
          </span>
          <RouterLink
            to="/admin/orders"
            class="bg-black/10 hover:bg-black/20 text-center py-1.5 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <span>Proses Pesanan</span>
            <span class="material-symbols-outlined text-[14px]">arrow_circle_right</span>
          </RouterLink>
        </div>

        <div
          class="rounded overflow-hidden bg-[#28a745] text-white shadow-xs relative flex flex-col justify-between"
        >
          <div class="p-4 relative z-10">
            <p class="text-2xl font-bold truncate">
              {{ isLoading ? '...' : formatRupiah(stats.today_revenue) }}
            </p>
            <p class="text-sm mt-1 opacity-95">Omzet Hari Ini</p>
          </div>
          <span
            class="material-symbols-outlined text-[64px] absolute right-3 top-3 text-black/15 select-none"
          >
            payments
          </span>
          <RouterLink
            to="/admin/orders"
            class="bg-black/15 hover:bg-black/25 text-center py-1.5 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <span>Riwayat Transaksi</span>
            <span class="material-symbols-outlined text-[14px]">arrow_circle_right</span>
          </RouterLink>
        </div>

        <div
          class="rounded overflow-hidden bg-[#6f42c1] text-white shadow-xs relative flex flex-col justify-between"
        >
          <div class="p-4 relative z-10">
            <p class="text-3xl font-bold">{{ isLoading ? '...' : stats.active_items }}</p>
            <p class="text-sm mt-1 opacity-95">Menu Aktif</p>
          </div>
          <span
            class="material-symbols-outlined text-[64px] absolute right-3 top-3 text-black/15 select-none"
          >
            local_cafe
          </span>
          <RouterLink
            to="/admin/menus"
            class="bg-black/15 hover:bg-black/25 text-center py-1.5 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <span>Kelola Menu</span>
            <span class="material-symbols-outlined text-[14px]">arrow_circle_right</span>
          </RouterLink>
        </div>
      </section>

      <!-- AdminLTE Card: Pesanan Terbaru -->
      <section
        class="bg-white rounded border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xs"
      >
        <div class="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between">
          <h2 class="text-base font-semibold text-[#343a40]">Pesanan Terbaru</h2>
          <RouterLink to="/admin/orders" class="text-xs font-medium text-[#007bff] hover:underline">
            Lihat Semua Pesanan
          </RouterLink>
        </div>

        <div v-if="isLoading" class="p-6 text-sm text-[#6c757d]">Memuat data...</div>
        <div v-else-if="stats.recent_orders.length === 0" class="p-6 text-sm text-[#6c757d]">
          Belum ada pesanan masuk.
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-[#f8f9fa] text-[#495057] border-b border-[#dee2e6]">
              <tr>
                <th class="px-4 py-2.5 font-semibold">No. Order</th>
                <th class="px-4 py-2.5 font-semibold">Pelanggan</th>
                <th class="px-4 py-2.5 font-semibold">Tipe</th>
                <th class="px-4 py-2.5 font-semibold">Total</th>
                <th class="px-4 py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#dee2e6]">
              <tr v-for="order in stats.recent_orders" :key="order.id" class="hover:bg-[#f8f9fa]">
                <td class="px-4 py-2.5 font-mono font-medium text-[#007bff]">
                  {{ order.order_number }}
                </td>
                <td class="px-4 py-2.5">{{ order.customer?.name }}</td>
                <td class="px-4 py-2.5 uppercase text-xs">{{ order.order_type }}</td>
                <td class="px-4 py-2.5 font-medium">{{ formatRupiah(order.total_price) }}</td>
                <td class="px-4 py-2.5">
                  <span
                    class="px-2 py-0.5 rounded text-xs font-semibold uppercase"
                    :class="statusBadge(order.status)"
                  >
                    {{ order.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </AdminLayout>
</template>
