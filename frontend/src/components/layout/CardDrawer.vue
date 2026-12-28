<script setup>
import { useCartStore } from '@/stores/cart'
import { formatRupiah } from '@/data/menu'

const cartStore = useCartStore()

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['close'])
</script>

<template>
  <!-- Backdrop -->
  <div
    v-if="isOpen"
    @click="$emit('close')"
    class="fixed inset-0 z-40 bg-black/40 transition-opacity"
    aria-hidden="true"
  />

  <!-- Slide-Over Order Summary Drawer -->
  <aside
    v-if="isOpen"
    id="cart-drawer"
    class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-light-surface border-l border-light-outline-variant p-6 flex flex-col justify-between shadow-xl"
    aria-label="Ringkasan Pesanan"
  >
    <div class="flex flex-col gap-6 overflow-y-auto pr-1">
      <div class="flex items-center justify-between border-b border-light-outline-variant pb-4">
        <h2
          class="font-headline text-headline-md text-light-on-surface"
          data-design-text-token="headline-md"
        >
          Pesanan Anda
        </h2>
        <button
          id="close-cart-btn"
          @click="$emit('close')"
          type="button"
          aria-label="Tutup keranjang"
          class="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container"
        >
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
        </button>
      </div>

      <div v-if="cartStore.items.length === 0" class="py-10 text-center">
        <span class="font-body text-body-lg text-light-on-surface-variant">
          Keranjang Anda kosong
        </span>
      </div>

      <ul v-else id="cart-items" class="flex flex-col gap-4">
        <li
          v-for="item in cartStore.items"
          :key="item.key"
          class="flex items-start justify-between gap-3 pb-4 border-b border-light-outline-variant last:border-b-0"
        >
          <div class="flex items-start gap-3 min-w-0">
            <img
              :src="item.image"
              :alt="item.name"
              class="w-16 h-16 rounded-sm object-cover shrink-0 bg-light-surface-container"
            />
            <div class="flex flex-col gap-1 min-w-0">
              <span
                class="font-label text-label-lg text-light-on-surface truncate"
                data-design-text-token="label-lg"
              >
                {{ item.name }}
              </span>
              <span
                v-if="item.optionsText"
                class="font-body text-body-sm text-light-on-surface-variant"
              >
                {{ item.optionsText }}
              </span>
              <span
                v-if="item.note"
                class="font-body text-body-sm italic text-light-on-surface-variant"
              >
                "{{ item.note }}"
              </span>
              <span
                class="font-mono text-label-sm text-light-primary tabular-nums"
                data-design-text-token="label-sm"
              >
                {{ formatRupiah(item.price * item.qty) }}
              </span>
            </div>
          </div>

          <div class="flex flex-col items-end gap-2 shrink-0">
            <button
              type="button"
              @click="cartStore.removeItem(item.key)"
              aria-label="Hapus item dari keranjang"
              class="inline-flex items-center justify-center w-7 h-7 rounded-sm text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container transition-colors"
            >
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
            </button>

            <div class="inline-flex items-center border border-light-outline-variant rounded-sm">
              <button
                type="button"
                @click="cartStore.updateQty(item.key, -1)"
                aria-label="Kurangi jumlah"
                class="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
              >
                -
              </button>
              <span class="px-2 font-mono text-label-md tabular-nums">
                {{ item.qty }}
              </span>
              <button
                type="button"
                @click="cartStore.updateQty(item.key, 1)"
                aria-label="Tambah jumlah"
                class="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
              >
                +
              </button>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <div class="border-t border-light-outline-variant pt-4 flex flex-col gap-3">
      <div class="flex items-center justify-between">
        <span
          class="font-body text-body-lg text-light-on-surface-variant"
          data-design-text-token="body-lg"
        >
          Total Pembayaran
        </span>
        <span
          id="cart-total"
          class="font-mono text-title-lg text-light-primary tabular-nums"
          data-design-text-token="title-lg"
        >
          {{ formatRupiah(cartStore.totalPrice) }}
        </span>
      </div>

      <RouterLink
        v-if="cartStore.items.length > 0"
        to="/checkout"
        @click="$emit('close')"
        class="w-full py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
      >
        <span class="font-label text-label-lg" data-design-text-token="label-lg">
          Lanjut ke Pembayaran
        </span>
      </RouterLink>

      <button
        v-if="cartStore.items.length > 0"
        type="button"
        @click="cartStore.clearCart()"
        class="w-full py-2 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-md transition-colors"
      >
        Kosongkan Keranjang
      </button>
    </div>
  </aside>
</template>
