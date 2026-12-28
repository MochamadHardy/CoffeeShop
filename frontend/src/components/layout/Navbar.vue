<script setup>
import { ref } from "vue";
import { useCartStore } from "@/stores/cart";

const cartStore = useCartStore();
const cartCount = ref(2);

defineEmits(["open-cart"]);
</script>
<template>
  <header
    class="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant"
  >
    <div
      class="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between gap-6"
    >
      <a href="/" class="flex items-center gap-3">
        <svg
          class="w-9 h-9 text-light-primary shrink-0"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect width="36" height="36" rx="4" fill="currentColor"></rect>
          <path
            d="M11 20C11 24.4183 14.134 27 18 27C21.866 27 25 24.4183 25 20V14H11V20Z"
            stroke="#FFF8F5"
            stroke-width="1.8"
          ></path>
          <path
            d="M25 16H26.5C27.8807 16 29 17.1193 29 18.5C29 19.8807 27.8807 21 26.5 21H25"
            stroke="#FFF8F5"
            stroke-width="1.8"
          ></path>
          <path
            d="M15 10.5C15 9 16.5 8.5 16.5 7M19.5 10.5C19.5 9 21 8.5 21 7"
            stroke="#F2C49B"
            stroke-width="1.6"
            stroke-linecap="round"
          ></path>
        </svg>
        <div class="flex flex-col">
          <span
            class="font-headline text-title-lg text-light-on-surface leading-none"
            data-design-text-token="title-lg"
            >DySlowkan</span
          >
          <span
            class="font-mono text-label-sm text-light-on-surface-variant"
            data-design-text-token="label-sm"
            >Coffee &amp; Beverage</span
          >
        </div>
      </a>

      <nav
        aria-label="Navigasi utama"
        class="hidden md:flex items-center gap-8"
      >
        <RouterLink
          to="/"
          exact-active-class="font-label text-label-lg text-light-primary border-b-2 border-light-primary pb-1"
          data-design-text-token="label-lg"
          class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface pb-1 transition-colors duration-state-change ease-state-change"
          >Beranda</RouterLink
        >
        <RouterLink
          to="/menu"
          exact-active-class="font-label text-label-lg text-light-primary border-b-2 border-light-primary pb-1"
          data-design-text-token="label-lg"
          class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface pb-1 transition-colors duration-state-change ease-state-change"
          >Katalog Menu</RouterLink
        >
        <RouterLink
          to="/track"
          exact-active-class="font-label text-label-lg text-light-primary border-b-2 border-light-primary pb-1"
          class="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface pb-1 transition-colors duration-state-change ease-state-change"
          data-design-text-token="label-lg"
          >Lacak Pesanan</RouterLink
        >
      </nav>

      <div class="flex items-center gap-3">
        <span
          class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container text-light-on-surface-variant"
        >
          <span
            class="material-symbols-outlined text-[16px] text-light-secondary"
            aria-hidden="true"
            >storefront</span
          >
          <span
            class="font-mono text-label-sm"
            data-design-text-token="label-sm"
            >Buka • 07.00–22.00</span
          >
        </span>

        <!-- COMPONENT: button-with-icon -->
        <button
          id="open-cart-btn"
          @click="$emit('open-cart')"
          data-component-id="button-with-icon"
          data-component-type="button"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true"
            >shopping_bag</span
          >
          <span
            class="font-label text-label-lg"
            data-design-text-token="label-lg"
            >Pesanan (<span id="cart-count" class="tabular-nums">{{
              cartStore.totalItems
            }}</span
            >)</span
          >
        </button>
      </div>
    </div>
  </header>
</template>
<style></style>
