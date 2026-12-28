<script setup>
import { ref, computed, onMounted } from "vue";
import { FEATURED_BUNDLE } from "@/data/menu";
import { useMenuStore } from "@/stores/menu";
import { useCartStore } from "@/stores/cart";
import ProductCard from "@/components/ProductCard.vue";

const menuStore = useMenuStore();
const cartStore = useCartStore();
const activeCategory = ref("kopi");

const tabs = computed(() =>
  menuStore.categories.filter((c) => c.id !== "all"),
);

const filteredProducts = computed(() => {
  return menuStore.items.filter(
    (item) => item.isFeatured && item.category === activeCategory.value,
  );
});

const handleAddBundle = () => {
  const bundleSlugs = ["cafe-latte", "matcha-oat-latte", "butter-croissant"];
  const bundleItems = bundleSlugs
    .map((slug) => menuStore.items.find((item) => item.slug === slug))
    .filter(Boolean);

  if (bundleItems.length > 0) {
    bundleItems.forEach((product) => {
      cartStore.addToCart({
        key: product.id,
        id: product.id,
        dbId: product.dbId,
        name: product.name,
        image: product.image,
        price: product.price,
        optionsText: product.servingLabel || "",
        optionIds: [],
        qty: 1,
      });
    });
    return;
  }

  cartStore.addToCart({
    key: FEATURED_BUNDLE.id,
    id: FEATURED_BUNDLE.id,
    name: FEATURED_BUNDLE.name,
    image: FEATURED_BUNDLE.image,
    price: FEATURED_BUNDLE.price,
    qty: 1,
  });
};

onMounted(async () => {
  await menuStore.fetchMenu();
  if (tabs.value.length > 0 && !tabs.value.some((t) => t.id === activeCategory.value)) {
    activeCategory.value = tabs.value[0].id;
  }
});
</script>

<template>
  <section
    class="relative w-full overflow-hidden border-b border-light-outline-variant"
  >
    <img
      src="/images/hero-cafe.jpg"
      alt="Meja bar kopi DySlowkan dengan seduhan V60, es latte, dan suasana hangat"
      class="w-full h-[520px] object-cover"
    />
    <div class="absolute inset-0 bg-light-inverse-surface/80 flex items-end">
      <div
        class="max-w-7xl w-full mx-auto px-8 pb-12 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
      >
        <div class="lg:col-span-7 flex flex-col gap-4">
          <span
            class="font-mono text-label-sm text-light-inverse-on-surface uppercase tracking-wider"
            data-design-text-token="label-sm"
            >Kedai Kopi, Non-Coffee &amp; Ruang Nongkrong</span
          >
          <h1
            class="font-display text-display-lg-mobile lg:text-display-lg text-light-inverse-on-surface text-balance"
            data-design-text-token="display-lg"
          >
            Seduhan Kopi, Minuman Segar, dan Teman Santai di DySlowkan
          </h1>
          <p
            class="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty"
            data-design-text-token="body-lg"
          >
            Dari Americano dan V60 manual brew hingga Matcha Oat Latte, Belgian
            Chocolate, serta pastri hangat yang dipanggang setiap pagi.
          </p>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <!-- COMPONENT: button-primary -->
            <a
              href="#menu-unggulan"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              class="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
            >
              <span
                class="font-label text-label-lg"
                data-design-text-token="label-lg"
                >Pesan Menu Favorit</span
              >
            </a>
            <!-- COMPONENT: button-secondary -->
            <a
              href="/menu"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              class="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-outline-variant text-light-on-surface bg-light-surface-container-lowest hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
            >
              <span
                class="font-label text-label-lg"
                data-design-text-token="label-lg"
                >Buka Katalog Lengkap</span
              >
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section id="menu-unggulan" class="max-w-7xl mx-auto px-8 py-16">
    <div
      class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
    >
      <div class="flex flex-col gap-2">
        <span
          class="font-mono text-label-sm text-light-primary uppercase tracking-wider"
          data-design-text-token="label-sm"
          >Pilihan Barista Hari Ini</span
        >
        <h2
          class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
          data-design-text-token="headline-lg"
        >
          Pesan Cepat Sesuai Selera
        </h2>
      </div>
      <a
        href="../katalog-menu/KatalogMenu.html"
        class="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change ease-state-change"
      >
        <span data-design-text-token="label-lg">Lihat semua 11 menu</span>
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true"
          >arrow_forward</span
        >
      </a>
    </div>

    <!-- COMPONENT: tabs-with-icon -->
    <div
      data-component-id="tabs-with-icon"
      data-component-type="tabs"
      data-component-variant="with-icon"
      class="w-full"
    >
      <div
        role="tablist"
        aria-label="Kategori menu unggulan"
        class="flex flex-wrap items-center gap-8 border-b border-light-outline-variant mb-8"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeCategory = tab.id"
          role="tab"
          :id="`tab-${tab.id}`"
          :aria-selected="activeCategory === tab.id"
          :aria-controls="`panel-${tab.id}`"
          :tabindex="activeCategory === tab.id ? 0 : -1"
          :data-tab-target="`panel-${tab.id}`"
          :class="
            activeCategory === tab.id
              ? 'border-light-primary text-light-primary'
              : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
          "
          class="hero-tab inline-flex items-center gap-2 pb-3 border-b-2 transition-colors duration-state-change ease-state-change"
        >
          <span
            class="material-symbols-outlined text-[18px]"
            aria-hidden="true"
          >
            {{ tab.icon }}
          </span>

          <span
            class="font-label text-label-lg"
            data-design-text-token="label-lg"
          >
            {{ tab.label }}
          </span>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </section>
  <section
    id="paket-nongkrong"
    class="bg-light-surface-container-low border-t border-light-outline-variant"
  >
    <div
      class="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
    >
      <div class="lg:col-span-5 flex flex-col gap-4">
        <span
          class="font-mono text-label-sm text-light-tertiary uppercase tracking-wider"
          data-design-text-token="label-sm"
          >Paket Nongkrong DySlowkan</span
        >
        <h2
          class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
          data-design-text-token="headline-lg"
        >
          Satu Kopi, Satu Beverage, dan Pastri Hangat
        </h2>
        <p
          class="font-body text-body-md text-light-on-surface-variant text-pretty"
          data-design-text-token="body-md"
        >
          Cocok untuk kerja santai atau mengobrol sore. Pilih kombinasi Cafe
          Latte dan Matcha Oat Latte lengkap dengan Butter Croissant lebih
          hemat.
        </p>
        <div class="pt-2">
          <button
            type="button"
            @click="handleAddBundle"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            <span
              class="material-symbols-outlined text-[18px]"
              aria-hidden="true"
              >add</span
            >
            <span
              class="font-label text-label-lg"
              data-design-text-token="label-lg"
              >Pesan Paket • Rp 82.000</span
            >
          </button>
        </div>
      </div>

      <div
        class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch"
      >
        <!-- COMPONENT: card-interactive -->
        <RouterLink
          to="/menu"
          data-component-id="card-interactive"
          data-component-type="card"
          data-component-variant="interactive"
          class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col justify-between gap-4 hover:bg-light-surface-container transition-colors duration-state-change ease-state-change h-full"
        >
          <div class="flex flex-col gap-2">
            <span
              class="font-mono text-label-sm text-light-primary uppercase"
              data-design-text-token="label-sm"
              >Coffee Bar</span
            >
            <h3
              class="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Espresso &amp; Manual Brew
            </h3>
            <p
              class="font-body text-body-md text-light-on-surface-variant text-pretty"
              data-design-text-token="body-md"
            >
              Americano, Cafe Latte, Kopi Susu Gula Aren, hingga seduhan V60
              single origin.
            </p>
          </div>
          <span
            class="inline-flex items-center gap-1 font-label text-label-lg text-light-primary"
            data-design-text-token="label-lg"
          >
            Jelajahi Kopi
            <span
              class="material-symbols-outlined text-[16px]"
              aria-hidden="true"
              >arrow_forward</span
            >
          </span>
        </RouterLink>

        <!-- COMPONENT: card-interactive -->
        <RouterLink
          to="/menu"
          data-component-id="card-interactive"
          data-component-type="card"
          data-component-variant="interactive"
          class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col justify-between gap-4 hover:bg-light-surface-container transition-colors duration-state-change ease-state-change h-full"
        >
          <div class="flex flex-col gap-2">
            <span
              class="font-mono text-label-sm text-light-secondary uppercase"
              data-design-text-token="label-sm"
              >Beverage &amp; Kitchen</span
            >
            <h3
              class="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Non-Coffee &amp; Makanan
            </h3>
            <p
              class="font-body text-body-md text-light-on-surface-variant text-pretty"
              data-design-text-token="body-md"
            >
              Matcha Uji, Belgian Chocolate, Lychee Yuzu Tea, serta croissant
              dan brioche hangat.
            </p>
          </div>
          <span
            class="inline-flex items-center gap-1 font-label text-label-lg text-light-secondary"
            data-design-text-token="label-lg"
          >
            Jelajahi Beverage
            <span
              class="material-symbols-outlined text-[16px]"
              aria-hidden="true"
              >arrow_forward</span
            >
          </span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style></style>
