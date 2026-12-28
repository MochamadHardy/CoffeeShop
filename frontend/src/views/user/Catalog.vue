<script setup>
import { ref, computed, onMounted } from "vue";
import { useMenuStore } from "@/stores/menu";
import ProductCard from "@/components/ProductCard.vue";

const menuStore = useMenuStore();
const activeCategory = ref("all");
const searchQuery = ref("");

const filteredItems = computed(() => {
  let items = menuStore.items;

  if (activeCategory.value !== "all") {
    items = items.filter((item) => item.category === activeCategory.value);
  }

  if (searchQuery.value.trim() !== "") {
    const query = searchQuery.value.toLowerCase();
    items = items.filter((item) => item.name.toLowerCase().includes(query));
  }

  return items;
});

onMounted(() => {
  menuStore.fetchMenu();
});
</script>
<template>
  <div class="max-w-7xl w-full mx-auto px-8 py-12 flex flex-col gap-10">
    <section
      class="flex flex-col gap-6 border-b border-light-outline-variant pb-8"
    >
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="flex flex-col gap-2">
          <span
            class="font-mono text-label-sm text-light-primary uppercase tracking-wider"
            data-design-text-token="label-sm"
            >Daftar Menu Lengkap</span
          >
          <h1
            class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
            data-design-text-token="headline-lg"
          >
            Kopi, Beverage &amp; Makanan DySlowkan
          </h1>
        </div>
        <p
          class="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty"
          data-design-text-token="body-md"
        >
          Pilih kategori minuman kopi, non-kopi, atau makanan pendamping. Semua
          minuman diracik segar saat dipesan.
        </p>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-4">
        <!-- Category Filter Chips -->
        <div
          class="flex flex-wrap items-center gap-3"
          role="group"
          aria-label="Filter kategori menu"
        >
          <button
            v-for="cat in menuStore.categories"
            :key="cat.id"
            @click="activeCategory = cat.id"
            data-filter="kopi"
            data-component-id="chip-filter"
            data-component-type="chip"
            data-component-variant="filter"
            aria-pressed="false"
            type="button"
            :class="
              activeCategory === cat.id
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container'
            "
            class="filter-chip inline-flex items-center px-4 py-1.5 rounded-full transition-colors duration-state-change ease-state-change"
          >
            <span
              class="font-label text-label-lg"
              data-design-text-token="label-lg"
              >{{ cat.label }}
            </span>
          </button>
        </div>

        <div class="relative w-full sm:w-64">
          <span
            class="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
            >search</span
          >
          <input
            id="menu-search"
            v-model="searchQuery"
            type="search"
            placeholder="Cari americano, matcha..."
            class="w-full pl-9 pr-4 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
          />
        </div>
      </div>
    </section>
    <div v-if="filteredItems.length === 0">
      <p
        class="font-body text-body-md text-light-on-surface-variant"
        data-design-text-token="body-md"
      >
        Tidak ada menu yang sesuai dengan pencarian Anda.
      </p>
    </div>
    <div v-else>
      <p
        class="font-body text-body-md text-light-on-surface-variant"
        data-design-text-token="body-md"
      >
        Menampilkan {{ filteredItems.length }} menu.
      </p>
    </div>
    <section
      id="catalog-grid"
      class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
    >
      <ProductCard
        v-for="item in filteredItems"
        :key="item.id"
        :product="item"
      />
    </section>
  </div>
</template>
<style></style>
