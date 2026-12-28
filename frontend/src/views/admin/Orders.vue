<script setup>
import { onMounted, ref } from 'vue'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import { api } from '@/services/api'
import { formatRupiah } from '@/data/menu'

const orders = ref([])
const activeStatus = ref('all')
const isLoading = ref(true)
const updatingId = ref(null)
const errorMessage = ref('')

const statusFilters = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Menunggu' },
  { value: 'preparing', label: 'Diproses' },
  { value: 'ready', label: 'Siap Diambil' },
  { value: 'completed', label: 'Selesai' },
  { value: 'cancelled', label: 'Dibatalkan' },
]

const statusOptions = [
  { value: 'pending', label: 'Menunggu' },
  { value: 'preparing', label: 'Diproses' },
  { value: 'ready', label: 'Siap Diambil' },
  { value: 'completed', label: 'Selesai' },
  { value: 'cancelled', label: 'Dibatalkan' },
]

const paymentStatusOptions = [
  { value: 'unpaid', label: 'Belum Bayar' },
  { value: 'paid', label: 'Lunas' },
  { value: 'failed', label: 'Gagal' },
]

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

const fetchOrders = async () => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const query = activeStatus.value === 'all' ? '' : `?status=${activeStatus.value}`
    const res = await api.get(`/api/admin/orders${query}`)
    orders.value = res.data?.data ?? res.data ?? []
  } catch (error) {
    errorMessage.value = error.message || 'Gagal memuat daftar pesanan.'
  } finally {
    isLoading.value = false
  }
}

const selectStatusFilter = (status) => {
  activeStatus.value = status
  fetchOrders()
}

const updateOrder = async (order, payload) => {
  updatingId.value = order.id
  errorMessage.value = ''
  try {
    const res = await api.patch(`/api/admin/orders/${order.id}/status`, payload)
    const idx = orders.value.findIndex((o) => o.id === order.id)
    if (idx !== -1) {
      orders.value[idx] = res.data
    }
  } catch (error) {
    errorMessage.value = error.message || 'Gagal memperbarui status pesanan.'
  } finally {
    updatingId.value = null
  }
}

onMounted(fetchOrders)
</script>

<template>
  <AdminLayout title="Kelola Pesanan" breadcrumb="Pesanan">
    <div class="flex flex-col gap-4">
      <div
        v-if="errorMessage"
        class="p-3.5 rounded bg-[#f8d7da] border border-[#f5c6cb] text-[#721c24] text-sm"
      >
        {{ errorMessage }}
      </div>

      <section
        class="bg-white rounded border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xs"
      >
        <div
          class="px-4 py-3 border-b border-[#dee2e6] flex flex-wrap items-center justify-between gap-3"
        >
          <div class="flex flex-wrap items-center gap-1.5">
            <button
              v-for="filter in statusFilters"
              :key="filter.value"
              type="button"
              @click="selectStatusFilter(filter.value)"
              class="px-3 py-1.5 rounded text-xs font-medium transition-colors border"
              :class="
                activeStatus === filter.value
                  ? 'bg-[#007bff] text-white border-[#007bff]'
                  : 'bg-[#f8f9fa] text-[#495057] border-[#dee2e6] hover:bg-[#e9ecef]'
              "
            >
              {{ filter.label }}
            </button>
          </div>

          <button
            type="button"
            @click="fetchOrders"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border border-[#dee2e6] bg-white text-[#495057] hover:bg-[#f8f9fa]"
          >
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">refresh</span>
            <span>Muat Ulang</span>
          </button>
        </div>

        <div v-if="isLoading" class="p-8 text-center text-sm text-[#6c757d]">
          Memuat daftar pesanan...
        </div>

        <div v-else-if="orders.length === 0" class="p-8 text-center text-sm text-[#6c757d]">
          Tidak ada pesanan untuk status ini.
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-[#f8f9fa] text-[#495057] border-b border-[#dee2e6]">
              <tr>
                <th class="px-4 py-3 font-semibold">Order</th>
                <th class="px-4 py-3 font-semibold">Pelanggan</th>
                <th class="px-4 py-3 font-semibold">Detail Item</th>
                <th class="px-4 py-3 font-semibold">Total</th>
                <th class="px-4 py-3 font-semibold">Pembayaran</th>
                <th class="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#dee2e6]">
              <tr v-for="order in orders" :key="order.id" class="hover:bg-[#f8f9fa] align-top">
                <td class="px-4 py-3 whitespace-nowrap">
                  <p class="font-mono font-semibold text-[#007bff]">{{ order.order_number }}</p>
                  <span
                    class="inline-block mt-1 px-2 py-0.5 rounded text-[11px] font-semibold uppercase"
                    :class="statusBadge(order.status)"
                  >
                    {{ order.status }}
                  </span>
                </td>

                <td class="px-4 py-3">
                  <p class="font-medium text-[#212529]">{{ order.customer?.name }}</p>
                  <p class="text-xs text-[#6c757d]">{{ order.customer?.no_telp }}</p>
                  <p class="text-xs text-[#6c757d] uppercase mt-0.5">
                    {{ order.order_type }} • {{ order.payment_method }}
                  </p>
                </td>

                <td class="px-4 py-3 min-w-[220px]">
                  <ul class="space-y-1">
                    <li v-for="item in order.order_items" :key="item.id">
                      <span class="font-medium">{{ item.quantity }}x {{ item.item_name }}</span>
                      <span v-if="item.options?.length" class="block text-xs text-[#6c757d]">
                        {{ item.options.map((opt) => opt.option_name).join(', ') }}
                      </span>
                      <span v-if="item.notes" class="block text-xs italic text-[#6c757d]">
                        "{{ item.notes }}"
                      </span>
                    </li>
                  </ul>
                  <p v-if="order.notes" class="text-xs text-[#6c757d] mt-1">
                    Catatan: "{{ order.notes }}"
                  </p>
                </td>

                <td class="px-4 py-3 whitespace-nowrap font-semibold">
                  {{ formatRupiah(order.total_price) }}
                </td>

                <td class="px-4 py-3 whitespace-nowrap">
                  <select
                    :value="order.payment_status"
                    :disabled="updatingId === order.id"
                    @change="updateOrder(order, { payment_status: $event.target.value })"
                    class="px-2.5 py-1.5 rounded border border-[#ced4da] bg-white text-xs text-[#495057]"
                  >
                    <option v-for="opt in paymentStatusOptions" :key="opt.value" :value="opt.value">
                      {{ opt.label }}
                    </option>
                  </select>
                </td>

                <td class="px-4 py-3 whitespace-nowrap">
                  <select
                    :value="order.status"
                    :disabled="updatingId === order.id"
                    @change="updateOrder(order, { status: $event.target.value })"
                    class="px-2.5 py-1.5 rounded border border-[#ced4da] bg-white text-xs text-[#495057]"
                  >
                    <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
                      {{ opt.label }}
                    </option>
                  </select>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </AdminLayout>
</template>
