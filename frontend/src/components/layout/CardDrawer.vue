<script setup>
import { useCartStore } from "@/stores/cart";
import { formatRupiah } from "@/data/menu";

const cartStore = useCartStore();

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["close"]);
</script>
<template>
  <!-- Slide-Over Order Summary Drawer -->
  <aside
    v-if="isOpen"
    id="cart-drawer"
    class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-light-surface border-l border-light-outline-variant p-6 flex flex-col justify-between"
    aria-label="Ringkasan Pesanan"
  >
    <div class="flex flex-col gap-6 overflow-y-auto">
      <div
        class="flex items-center justify-between border-b border-light-outline-variant pb-4"
      >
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
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true"
            >close</span
          >
        </button>
      </div>
      <div v-if="cartStore.items.length === 0">
        <ul id="cart-items" class="flex flex-col gap-4">
          <span class="font-body text-body-lg text-light-on-surface-variant">
            Keranjang Anda kosong
          </span>
        </ul>
      </div>
      <div v-else>
        <ul id="cart-items" class="flex flex-col gap-4">
          <li
            v-for="item in cartStore.items"
            :key="item.key"
            class="flex items-center justify-between gap-4"
          >
            <div class="flex items-center gap-4">
              <img
                :src="item.image"
                :alt="item.name"
                class="w-16 h-16 rounded-sm object-cover"
              />
              <div class="flex flex-col gap-1">
                <span
                  class="font-label text-label-lg text-light-on-surface"
                  data-design-text-token="label-lg"
                  >{{ item.name }}</span
                >
                <span
                  class="font-mono text-label-sm text-light-on-surface-variant tabular-nums"
                  data-design-text-token="label-sm"
                  >{{ formatRupiah(item.price) }}</span
                >
              </div>
            </div>
            <span
              class="font-mono text-label-lg text-light-on-surface tabular-nums"
              data-design-text-token="label-lg"
              >x{{ item.qty }}</span
            >
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-light-outline-variant pt-4 flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <span
          class="font-body text-body-lg text-light-on-surface-variant"
          data-design-text-token="body-lg"
          >Total Pembayaran</span
        >
        <span
          id="cart-total"
          class="font-mono text-title-lg text-light-primary tabular-nums"
          data-design-text-token="title-lg"
          >{{ formatRupiah(cartStore.totalPrice) }}</span
        >
      </div>
      <RouterLink
        to="/checkout"
        @click="$emit('close')"
        class="w-full py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
      >
        <span class="font-label text-label-lg" data-design-text-token="label-lg"
          >Lanjut ke Pembayaran</span
        >
      </RouterLink>
    </div>
  </aside>
</template>
<style></style>
