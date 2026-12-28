<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import { formatRupiah } from "@/data/menu";
import { useMenuStore } from "@/stores/menu";
import { useCartStore } from "@/stores/cart";

const route = useRoute();
const menuStore = useMenuStore();
const cartStore = useCartStore();

const product = ref(null);
const isLoading = ref(true);
const selectedOptions = ref({});
const baristaNote = ref("");
const qty = ref(1);

const initSelections = (item) => {
  const defaults = {};
  if (item?.optionGroups) {
    item.optionGroups.forEach((group) => {
      if (group.options?.length > 0) {
        defaults[group.id] = group.options[0];
      }
    });
  }
  selectedOptions.value = defaults;
  baristaNote.value = "";
  qty.value = 1;
};

const loadProduct = async (slug) => {
  isLoading.value = true;
  try {
    const item = await menuStore.fetchItemBySlug(slug);
    product.value = item;
    initSelections(item);
  } catch {
    product.value = null;
  } finally {
    isLoading.value = false;
  }
};

const unitPrice = computed(() => {
  if (!product.value) return 0;
  const extra = Object.values(selectedOptions.value).reduce(
    (sum, opt) => sum + Number(opt?.additional_price || 0),
    0,
  );
  return product.value.price + extra;
});

const totalPrice = computed(() => unitPrice.value * qty.value);

const handleAddToCart = () => {
  if (!product.value) return;

  const chosen = Object.values(selectedOptions.value).filter(Boolean);
  const optionIds = chosen.map((opt) => opt.id);
  const optionsText = chosen.length
    ? chosen.map((opt) => opt.name).join(" • ")
    : product.value.servingLabel || "";

  const key = `${product.value.id}-${optionIds.join("-")}-${baristaNote.value.trim()}`;

  cartStore.addToCart({
    key,
    id: product.value.id,
    dbId: product.value.dbId,
    name: product.value.name,
    image: product.value.image,
    price: unitPrice.value,
    optionsText,
    optionIds,
    qty: qty.value,
    note: baristaNote.value.trim(),
  });
};

onMounted(() => loadProduct(route.params.id));

watch(
  () => route.params.id,
  (newSlug) => {
    if (newSlug) loadProduct(newSlug);
  },
);
</script>
<template>
  <div class="flex-1 max-w-7xl w-full mx-auto px-8 py-10 flex flex-col gap-12">
    <!-- Back Breadcrumb -->
    <RouterLink
      to="/menu"
      class="inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
    >
      <span class="material-symbols-outlined text-[18px]" aria-hidden="true"
        >arrow_back</span
      >
      <span data-design-text-token="label-lg">Kembali ke Katalog Menu</span>
    </RouterLink>

    <!-- Loading / Not Found -->
    <div
      v-if="isLoading"
      class="p-12 text-center font-body text-body-md text-light-on-surface-variant"
    >
      Memuat detail menu...
    </div>

    <div
      v-else-if="!product"
      class="p-12 text-center font-body text-body-md text-light-on-surface-variant"
    >
      Menu tidak ditemukan.
    </div>

    <!-- Product Detail & Customization Split -->
    <section v-else class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <!-- Left: Photo & Tasting Notes -->
      <div class="lg:col-span-5 flex flex-col gap-6">
        <div
          class="border border-light-outline-variant rounded-sm overflow-hidden bg-light-surface-container-lowest"
        >
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full h-[420px] object-cover"
          />
        </div>

        <div
          class="p-5 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3"
        >
          <span
            class="font-mono text-label-sm text-light-primary uppercase tracking-wider"
            data-design-text-token="label-sm"
            >Catatan Barista &amp; Asal Biji</span
          >
          <p
            class="font-body text-body-md text-light-on-surface-variant text-pretty"
            data-design-text-token="body-md"
          >
            {{ product.baristaNote }}
          </p>
          <div
            class="pt-2 border-t border-light-outline-variant flex flex-wrap items-center gap-4"
          >
            <span
              class="font-mono text-label-sm text-light-on-surface-variant"
              data-design-text-token="label-sm"
              >{{ product.calories }}</span
            >
            <span
              class="font-mono text-label-sm text-light-on-surface-variant"
              data-design-text-token="label-sm"
              >{{ product.pairingSuggestion }}</span
            >
          </div>
        </div>
      </div>

      <div
        class="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-8 flex flex-col gap-6"
      >
        <div
          class="flex flex-col gap-2 border-b border-light-outline-variant pb-6"
        >
          <span
            class="font-mono text-label-sm text-light-primary uppercase tracking-wider"
            data-design-text-token="label-sm"
            >{{ product.categoryLabel }}</span
          >
          <div class="flex flex-wrap items-baseline justify-between gap-4">
            <h1
              class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
              data-design-text-token="headline-lg"
            >
              {{ product.name }}
            </h1>
            <span
              id="live-price"
              class="font-mono text-headline-md text-light-primary tabular-nums"
              data-design-text-token="headline-md"
              >{{ formatRupiah(unitPrice) }}</span
            >
          </div>
          <p
            class="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty"
            data-design-text-token="body-md"
          >
            {{ product.description }}
          </p>
        </div>

        <div v-if="product.customizable" class="flex flex-col gap-6">
          <div
            v-for="(group, index) in product.optionGroups"
            :key="group.id"
            class="flex flex-col gap-3"
          >
            <span
              class="font-label text-label-lg text-light-on-surface"
              data-design-text-token="label-lg"
              >{{ index + 1 }}. {{ group.name }}</span
            >
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                v-for="option in group.options"
                :key="option.id"
                type="button"
                @click="selectedOptions[group.id] = option"
                :class="
                  selectedOptions[group.id]?.id === option.id
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                "
                class="opt-btn px-4 py-3 rounded-sm border text-left flex items-center justify-between gap-2 transition-colors duration-state-change ease-state-change"
              >
                <span
                  class="font-label text-label-lg"
                  data-design-text-token="label-lg"
                  >{{ option.name }}</span
                >
                <span
                  v-if="option.additional_price > 0"
                  class="font-mono text-label-sm tabular-nums"
                  data-design-text-token="label-sm"
                  >+{{ formatRupiah(option.additional_price) }}</span
                >
              </button>
            </div>
          </div>
        </div>

        <!-- 6. Catatan Barista -->
        <div class="flex flex-col gap-2">
          <label
            for="barista-note"
            class="font-label text-label-lg text-light-on-surface"
            data-design-text-token="label-lg"
            >Catatan untuk Barista (opsional)</label
          >
          <input
            id="barista-note"
            type="text"
            v-model="baristaNote"
            placeholder="Contoh: pisahkan es batu atau tambah kayu manis"
            class="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
          />
        </div>

        <!-- Quantity & Add to Order -->
        <div
          class="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4"
        >
          <div
            class="inline-flex items-center border border-light-outline-variant rounded-sm bg-light-surface-container-lowest"
          >
            <button
              type="button"
              id="qty-minus"
              @click="qty > 1 && qty--"
              aria-label="Kurangi jumlah"
              class="w-11 h-11 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
            >
              <span
                class="material-symbols-outlined text-[18px]"
                aria-hidden="true"
                >remove</span
              >
            </button>
            <span
              id="qty-value"
              class="w-10 text-center font-mono text-title-md text-light-on-surface tabular-nums"
              data-design-text-token="title-md"
              >{{ qty }}</span
            >
            <button
              type="button"
              id="qty-plus"
              @click="qty++"
              aria-label="Tambah jumlah"
              class="w-11 h-11 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
            >
              <span
                class="material-symbols-outlined text-[18px]"
                aria-hidden="true"
                >add</span
              >
            </button>
          </div>

          <!-- COMPONENT: button-primary -->
          <button
            id="add-custom-btn"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            type="button"
            @click="handleAddToCart"
            class="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            <span
              class="material-symbols-outlined text-[18px]"
              aria-hidden="true"
              >add_shopping_cart</span
            >
            <span
              id="add-btn-label"
              class="font-label text-label-lg tabular-nums"
              data-design-text-token="label-lg"
              >Tambah ke Pesanan • {{ formatRupiah(totalPrice) }}</span
            >
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
