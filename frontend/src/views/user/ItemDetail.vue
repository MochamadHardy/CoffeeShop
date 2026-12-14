<script setup>
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import { MENU_ITEMS, CUSTOMIZATION_OPTIONS, formatRupiah } from "@/data/menu";
import { useCartStore } from "@/stores/cart";

const route = useRoute();
const product = computed(() => {
  const productId = route.params.id;
  return MENU_ITEMS.find((item) => item.id === productId);
});
const unitPrice = computed(() => {
  if (!product.value) return 0;
  let price = product.value.price;

  if (!product.value.customizable) return product.value.price;
  // Add price for selected size
  const sizeOption = CUSTOMIZATION_OPTIONS.sizes.find(
    (size) => size.label === selectedSize.value.label,
  );
  if (sizeOption) {
    price += sizeOption.extraPrice;
  }

  // Add price for selected milk
  const milkOption = CUSTOMIZATION_OPTIONS.milks.find(
    (milk) => milk.label === selectedMilk.value.label,
  );
  if (milkOption) {
    price += milkOption.extraPrice;
  }

  return price;
});

const handleAddToCart = () => {
  if (!product.value) return;

  let optionsText = product.value.defaultTemperature || "";
  let key = product.value.id;

  if (product.value.customizable) {
    const parts = [
      selectedTemperature.value,
      selectedSize.value.label,
      selectedMilk.value.label,
      selectedsugar.value.label,
    ];
    if (selectedTemperature.value === "Ice") {
      parts.push(selectedIce.value.label);
    }
    optionsText = parts.join(" • ");
    key = `${product.value.id}-${parts.join("-")}-${baristaNote.value.trim()}`;
  }

  cartStore.addToCart({
    key,
    id: product.value.id,
    name: product.value.name,
    image: product.value.image,
    price: unitPrice.value,
    optionsText,
    qty: qty.value,
    note: baristaNote.value.trim(),
  });
};

const totalPrice = computed(() => unitPrice.value * qty.value);
const selectedTemperature = ref(product.value?.defaultTemperature || "Hot");
const selectedSize = ref(CUSTOMIZATION_OPTIONS.sizes[0]);
const selectedsugar = ref(CUSTOMIZATION_OPTIONS.sugarLevels[0]);
const selectedMilk = ref(CUSTOMIZATION_OPTIONS.milks[0]);
const selectedIce = ref(CUSTOMIZATION_OPTIONS.iceLevels[0]);
const cartStore = useCartStore();
const baristaNote = ref("");
const qty = ref(1);

watch(
  () => product.value?.id,
  () => {
    selectedTemperature.value = product.value?.defaultTemperature || "Hot";
    selectedSize.value = CUSTOMIZATION_OPTIONS.sizes[0];
    selectedsugar.value = CUSTOMIZATION_OPTIONS.sugarLevels[0];
    selectedMilk.value = CUSTOMIZATION_OPTIONS.milks[0];
    selectedIce.value = CUSTOMIZATION_OPTIONS.iceLevels[0];
    baristaNote.value = "";
    qty.value = 1;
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

    <!-- Product Detail & Customization Split -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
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
          <!-- 1. Suhu -->
          <div class="flex flex-col gap-3">
            <span
              class="font-label text-label-lg text-light-on-surface"
              data-design-text-token="label-lg"
              >1. Pilih Suhu</span
            >
            <div class="grid grid-cols-2 gap-3" id="opt-temp">
              <button
                v-for="temp in CUSTOMIZATION_OPTIONS.temperatures.filter((t) =>
                  product.temperatures.includes(t.id),
                )"
                :key="temp.id"
                type="button"
                @click="selectedTemperature = temp.id"
                :class="
                  selectedTemperature === temp.id
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                "
                class="opt-btn px-4 py-3 rounded-sm border text-left flex items-center justify-between transition-colors duration-state-change ease-state-change"
              >
                <span
                  class="font-label text-label-lg"
                  data-design-text-token="label-lg"
                  >{{ temp.label }}</span
                >
                <span
                  class="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                  >{{ temp.icon }}</span
                >
              </button>
            </div>
          </div>

          <!-- 2. Ukuran Gelas -->
          <div class="flex flex-col gap-3">
            <span
              class="font-label text-label-lg text-light-on-surface"
              data-design-text-token="label-lg"
              >2. Ukuran Gelas</span
            >
            <div class="grid grid-cols-2 gap-3" id="opt-size">
              <button
                v-for="size in CUSTOMIZATION_OPTIONS.sizes"
                :key="size.id"
                type="button"
                @click="selectedSize = size"
                :class="
                  selectedSize.id === size.id
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                "
                class="opt-btn px-4 py-3 rounded-sm border text-left flex items-center justify-between transition-colors duration-state-change ease-state-change"
              >
                <span
                  class="font-label text-label-lg"
                  data-design-text-token="label-lg"
                  >{{ size.label }}</span
                >
                <span
                  class="font-mono text-label-sm tabular-nums"
                  data-design-text-token="label-sm"
                  >+{{ formatRupiah(size.extraPrice) }}</span
                >
              </button>
            </div>
          </div>

          <!-- 3. Pilihan Susu -->
          <div class="flex flex-col gap-3">
            <span
              class="font-label text-label-lg text-light-on-surface"
              data-design-text-token="label-lg"
              >3. Pilihan Susu</span
            >
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3" id="opt-milk">
              <button
                v-for="milk in CUSTOMIZATION_OPTIONS.milks"
                :key="milk.id"
                type="button"
                @click="selectedMilk = milk"
                :class="
                  selectedMilk.id === milk.id
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                "
                class="opt-btn px-4 py-3 rounded-sm border text-left flex flex-col gap-1 transition-colors duration-state-change ease-state-change"
              >
                <span
                  class="font-label text-label-lg"
                  data-design-text-token="label-lg"
                  >{{ milk.label }}</span
                >
                <span
                  class="font-mono text-label-sm tabular-nums"
                  data-design-text-token="label-sm"
                  >+{{ formatRupiah(milk.extraPrice) }}</span
                >
              </button>
            </div>
          </div>

          <!-- 4. Tingkat Gula & Es -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div class="flex flex-col gap-3">
              <span
                class="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
                >4. Tingkat Gula</span
              >
              <div class="flex flex-wrap gap-2" id="opt-sugar">
                <button
                  v-for="sugar in CUSTOMIZATION_OPTIONS.sugarLevels"
                  :key="sugar.id"
                  type="button"
                  @click="selectedsugar = sugar"
                  :class="
                    selectedsugar.id === sugar.id
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container'
                  "
                  class="opt-btn px-3.5 py-2 rounded-full border font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  {{ sugar.label }}
                </button>
              </div>
            </div>

            <div v-if="selectedTemperature === 'Ice'" class="flex flex-col gap-3">
              <span
                class="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
                >5. Tingkat Es (jika Dingin)</span
              >
              <div class="flex flex-wrap gap-2" id="opt-ice">
                <button
                  v-for="ice in CUSTOMIZATION_OPTIONS.iceLevels"
                  :key="ice.id"
                  type="button"
                  @click="selectedIce = ice"
                  :class="
                    selectedIce.id === ice.id
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container'
                  "
                  class="opt-btn px-3.5 py-2 rounded-full border font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  {{ ice.label }}
                </button>
              </div>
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
