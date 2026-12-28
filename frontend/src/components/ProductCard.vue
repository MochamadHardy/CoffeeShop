<script setup>
import { useCartStore } from "@/stores/cart";
import { formatRupiah } from "@/data/menu";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const cartStore = useCartStore();

const handleAddToCart = () => {
  cartStore.addToCart({
    key: props.product.id,
    id: props.product.id,
    dbId: props.product.dbId,
    name: props.product.name,
    image: props.product.image,
    price: props.product.price,
    optionsText: props.product.servingLabel || "",
    optionIds: [],
    qty: 1,
  });
};
</script>

<template>
  <article
    data-component-id="card-action"
    data-component-type="card"
    data-component-variant="action"
    class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between h-full"
  >
    <div>
      <RouterLink
        :to="{ name: 'ItemDetail', params: { id: product.id } }"
      >
        <img
          :src="product.image"
          :alt="product.name"
          class="w-full h-56 object-cover"
        />
        <div class="p-5 flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <span
              class="font-mono text-label-sm text-light-primary uppercase"
              data-design-text-token="label-sm"
              >{{ product.badge }}</span
            >
            <span
              class="font-mono text-mono-md text-light-primary tabular-nums"
              data-design-text-token="mono-md"
              >{{ formatRupiah(product.price) }}</span
            >
          </div>
          <h3
            class="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            {{ product.name }}
          </h3>
          <p
            class="font-body text-body-md text-light-on-surface-variant text-pretty"
            data-design-text-token="body-md"
          >
            {{ product.description }}
          </p>
        </div>
      </RouterLink>
    </div>
    <footer
      class="px-5 pb-5 pt-3 flex items-center justify-between gap-3 border-t border-light-outline-variant"
    >
      <span
        class="font-mono text-label-sm text-light-on-surface-variant"
        data-design-text-token="label-sm"
        >{{ product.servingLabel }}</span
      >
      <button
        type="button"
        @click="handleAddToCart"
        class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
      >
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true"
          >add</span
        >
        <span class="font-label text-label-lg" data-design-text-token="label-lg"
          >Tambah</span
        >
      </button>
    </footer>
  </article>
</template>
<style></style>
