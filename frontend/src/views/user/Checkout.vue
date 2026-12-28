<script setup>
import { ref, computed } from "vue";
import { useCartStore } from "@/stores/cart";
import { api } from "@/services/api";
import { formatRupiah } from "@/data/menu";

const cartStore = useCartStore();

const fulfillmentMethod = ref("pickup");
const deliveryAddress = ref("");
const customerName = ref("");
const customerPhone = ref("");
const orderNotes = ref("");
const paymentMethod = ref("qris");
const isSubmitting = ref(false);
const isSubmitted = ref(false);
const orderCode = ref("");
const errorMessage = ref("");

const deliveryFee = computed(() => {
  return fulfillmentMethod.value === "delivery" ? 12000 : 0;
});

const grandTotal = computed(() => {
  return cartStore.totalPrice + deliveryFee.value;
});

const paymentOptions = [
  {
    value: "qris",
    title: "QRIS Instan (GoPay, OVO, Dana, ShopeePay, BCA)",
    description: "Pindai kode QR dan pesanan langsung masuk antrean bar.",
    icon: "qr_code_2",
  },
  {
    value: "va",
    title: "Transfer Virtual Account",
    description: "BCA, Mandiri, BNI, atau BRI dengan verifikasi otomatis.",
    icon: "account_balance",
  },
  {
    value: "cashier",
    title: "Bayar di Kasir Kedai",
    description: "Khusus pengambilan langsung di DySlowkan Kemang.",
    icon: "payments",
  },
];

const handleSubmitOrder = async () => {
  errorMessage.value = "";

  if (!customerName.value.trim() || !customerPhone.value.trim()) {
    errorMessage.value = "Nama lengkap dan nomor WhatsApp wajib diisi.";
    return;
  }

  if (fulfillmentMethod.value === "delivery" && !deliveryAddress.value.trim()) {
    errorMessage.value = "Alamat pengantaran wajib diisi untuk Pesan Antar Lokal.";
    return;
  }

  const invalidItem = cartStore.items.find((item) => !item.dbId);
  if (invalidItem) {
    errorMessage.value = `Item "${invalidItem.name}" tidak memiliki ID menu valid. Silakan hapus dan pilih ulang dari katalog.`;
    return;
  }

  isSubmitting.value = true;

  try {
    const combinedNotes = [
      fulfillmentMethod.value === "delivery"
        ? `Alamat: ${deliveryAddress.value.trim()}`
        : "",
      orderNotes.value.trim(),
    ]
      .filter(Boolean)
      .join(" | ");

    const res = await api.post("/api/orders", {
      customer_name: customerName.value.trim(),
      no_telp: customerPhone.value.trim(),
      order_type: fulfillmentMethod.value,
      payment_method: paymentMethod.value,
      notes: combinedNotes || null,
      items: cartStore.items.map((item) => ({
        item_id: item.dbId,
        quantity: item.qty,
        notes: item.note || null,
        option_ids: item.optionIds || [],
      })),
    });

    orderCode.value = "#" + res.data.order_number;
    isSubmitted.value = true;
    cartStore.clearCart();
  } catch (error) {
    errorMessage.value =
      error.message || "Gagal mengirim pesanan. Pastikan server backend aktif.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="max-w-7xl w-full mx-auto px-8 py-10 flex flex-col gap-10">
    <div>
      <h1
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
        data-design-text-token="headline-lg"
      >
        Selesaikan Pesanan Anda
      </h1>
    </div>

    <!-- Confirmation Banner -->
    <div
      v-if="isSubmitted"
      id="order-confirmed"
      class="p-6 rounded-sm bg-light-secondary-container border border-light-secondary text-light-on-secondary-container flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div class="flex items-start gap-3">
        <span class="material-symbols-outlined text-[24px] mt-0.5" aria-hidden="true">
          check_circle
        </span>
        <div class="flex flex-col gap-1">
          <h2 class="font-headline text-title-lg" data-design-text-token="title-lg">
            Pesanan Diterima oleh Barista DySlowkan!
          </h2>
          <p class="font-body text-body-md" data-design-text-token="body-md">
            Kode pesanan <span class="font-mono">{{ orderCode }}</span> sedang disiapkan.
            Estimasi siap dalam 10 menit.
          </p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <RouterLink
          :to="{ name: 'TrackOrder', query: { code: orderCode.replace(/^#/, '') } }"
          class="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
        >
          <span class="font-label text-label-lg" data-design-text-token="label-lg">
            Lacak Pesanan
          </span>
        </RouterLink>
        <RouterLink
          to="/"
          class="inline-flex items-center justify-center px-5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
        >
          <span class="font-label text-label-lg" data-design-text-token="label-lg">
            Beranda
          </span>
        </RouterLink>
      </div>
    </div>

    <!-- Empty Cart Fallback -->
    <div
      v-else-if="cartStore.items.length === 0"
      class="p-8 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-start gap-4"
    >
      <h2 class="font-headline text-headline-md text-light-on-surface">
        Keranjang Anda masih kosong
      </h2>
      <p class="font-body text-body-md text-light-on-surface-variant">
        Pilih kopi, minuman non-kopi, atau pastri favorit Anda terlebih dahulu sebelum checkout.
      </p>
      <RouterLink
        to="/menu"
        class="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
      >
        <span class="font-label text-label-lg">Lihat Katalog Menu</span>
      </RouterLink>
    </div>

    <!-- Checkout Form & Order Summary -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <!-- Left Column: Pickup/Delivery, Customer Info, Payment -->
      <div class="lg:col-span-7 flex flex-col gap-8">
        <!-- 1. Metode Pengambilan -->
        <section
          class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col gap-5"
        >
          <h2
            class="font-headline text-headline-md text-light-on-surface"
            data-design-text-token="headline-md"
          >
            1. Metode Pengambilan
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              id="mode-pickup"
              @click="fulfillmentMethod = 'pickup'"
              :class="
                fulfillmentMethod === 'pickup'
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
              "
              class="fulfillment-btn p-4 rounded-sm border text-left flex flex-col gap-1 transition-colors duration-state-change ease-state-change"
            >
              <div class="flex items-center justify-between">
                <span class="font-label text-label-lg" data-design-text-token="label-lg">
                  Ambil di Kedai (Pickup)
                </span>
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                  storefront
                </span>
              </div>
              <span class="font-mono text-label-sm" data-design-text-token="label-sm">
                Gratis • Siap dalam ~10 menit
              </span>
            </button>

            <button
              type="button"
              id="mode-delivery"
              @click="fulfillmentMethod = 'delivery'"
              :class="
                fulfillmentMethod === 'delivery'
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
              "
              class="fulfillment-btn p-4 rounded-sm border text-left flex flex-col gap-1 transition-colors duration-state-change ease-state-change"
            >
              <div class="flex items-center justify-between">
                <span class="font-label text-label-lg" data-design-text-token="label-lg">
                  Pesan Antar Lokal
                </span>
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                  delivery_dining
                </span>
              </div>
              <span
                class="font-mono text-label-sm"
                :class="
                  fulfillmentMethod === 'delivery'
                    ? 'text-light-on-primary'
                    : 'text-light-on-surface-variant'
                "
                data-design-text-token="label-sm"
              >
                +Rp 12.000 • Area Kemang &amp; sekitar
              </span>
            </button>
          </div>

          <div
            v-if="fulfillmentMethod === 'pickup'"
            id="pickup-info"
            class="p-4 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3"
          >
            <span
              class="material-symbols-outlined text-[20px] text-light-primary mt-0.5"
              aria-hidden="true"
            >
              location_on
            </span>
            <div class="flex flex-col gap-1">
              <span
                class="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
              >
                DySlowkan Coffee &amp; Beverage — Kemang
              </span>
              <span
                class="font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                Jl. Kemang Selatan No. 42, Jakarta Selatan. Tunjukkan kode pesanan di meja kasir.
              </span>
            </div>
          </div>

          <div v-else id="delivery-address-wrap" class="flex flex-col gap-2">
            <label
              for="delivery-address"
              class="font-label text-label-lg text-light-on-surface"
              data-design-text-token="label-lg"
            >
              Alamat Pengantaran Lengkap
            </label>
            <input
              id="delivery-address"
              v-model="deliveryAddress"
              type="text"
              placeholder="Jl. Contoh No. 18, patokan pagar cokelat"
              class="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
            />
          </div>
        </section>

        <!-- 2. Data Pemesan -->
        <section
          class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col gap-5"
        >
          <h2
            class="font-headline text-headline-md text-light-on-surface"
            data-design-text-token="headline-md"
          >
            2. Data Pemesan
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="flex flex-col gap-2">
              <label
                for="cust-name"
                class="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
              >
                Nama Lengkap
              </label>
              <input
                id="cust-name"
                v-model="customerName"
                type="text"
                placeholder="Nama Anda"
                class="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
              />
            </div>
            <div class="flex flex-col gap-2">
              <label
                for="cust-phone"
                class="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
              >
                Nomor WhatsApp
              </label>
              <input
                id="cust-phone"
                v-model="customerPhone"
                type="tel"
                placeholder="0812-xxxx-xxxx"
                class="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
              />
            </div>
          </div>
          <div class="flex flex-col gap-2">
            <label
              for="order-note"
              class="font-label text-label-lg text-light-on-surface"
              data-design-text-token="label-lg"
            >
              Nomor Meja / Catatan Tambahan (opsional)
            </label>
            <input
              id="order-note"
              v-model="orderNotes"
              type="text"
              placeholder="Misal: Duduk di area taman belakang atau minta sedotan kertas"
              class="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
            />
          </div>
        </section>

        <!-- 3. Metode Pembayaran -->
        <section
          class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col gap-5"
        >
          <h2
            class="font-headline text-headline-md text-light-on-surface"
            data-design-text-token="headline-md"
          >
            3. Metode Pembayaran
          </h2>
          <div class="flex flex-col gap-3">
            <label
              v-for="option in paymentOptions"
              :key="option.value"
              :class="
                paymentMethod === option.value
                  ? 'border-light-primary bg-light-surface-container-low'
                  : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
              "
              class="p-4 rounded-sm border flex items-center justify-between gap-4 cursor-pointer transition-colors duration-state-change ease-state-change"
            >
              <div class="flex items-center gap-3">
                <input
                  v-model="paymentMethod"
                  type="radio"
                  name="payment"
                  :value="option.value"
                  class="text-light-primary focus:ring-light-primary"
                />
                <div class="flex flex-col">
                  <span
                    class="font-label text-label-lg text-light-on-surface"
                    data-design-text-token="label-lg"
                  >
                    {{ option.title }}
                  </span>
                  <span
                    class="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    {{ option.description }}
                  </span>
                </div>
              </div>
              <span
                class="material-symbols-outlined text-[22px]"
                :class="
                  paymentMethod === option.value
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant'
                "
                aria-hidden="true"
              >
                {{ option.icon }}
              </span>
            </label>
          </div>
        </section>
      </div>

      <!-- Right Column: Order Summary -->
      <aside
        class="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col gap-6 sticky top-24"
      >
        <div class="flex items-center justify-between border-b border-light-outline-variant pb-4">
          <h2
            class="font-headline text-headline-md text-light-on-surface"
            data-design-text-token="headline-md"
          >
            Ringkasan Pesanan
          </h2>
          <span
            class="font-mono text-label-sm text-light-on-surface-variant tabular-nums"
            data-design-text-token="label-sm"
          >
            {{ cartStore.totalItems }} Item
          </span>
        </div>

        <ul class="flex flex-col gap-4 border-b border-light-outline-variant pb-5">
          <li
            v-for="item in cartStore.items"
            :key="item.key"
            class="flex items-start justify-between gap-4"
          >
            <div class="flex items-start gap-3">
              <img
                :src="item.image"
                :alt="item.name"
                class="w-14 h-14 object-cover rounded-sm border border-light-outline-variant shrink-0"
              />
              <div class="flex flex-col">
                <span
                  class="font-label text-label-lg text-light-on-surface"
                  data-design-text-token="label-lg"
                >
                  {{ item.name }}
                </span>
                <span
                  v-if="item.optionsText"
                  class="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  {{ item.optionsText }}
                </span>
                <span
                  v-if="item.note"
                  class="font-mono text-label-sm text-light-on-surface-variant"
                >
                  Catatan: {{ item.note }}
                </span>
                <span
                  class="font-mono text-label-sm text-light-on-surface-variant tabular-nums"
                  data-design-text-token="label-sm"
                >
                  {{ item.qty }}x
                </span>
              </div>
            </div>
            <span
              class="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0"
              data-design-text-token="mono-md"
            >
              {{ formatRupiah(item.price * item.qty) }}
            </span>
          </li>
        </ul>

        <div class="flex flex-col gap-3 border-b border-light-outline-variant pb-5">
          <div class="flex items-center justify-between">
            <span
              class="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Subtotal Menu
            </span>
            <span
              class="font-mono text-mono-md text-light-on-surface tabular-nums"
              data-design-text-token="mono-md"
            >
              {{ formatRupiah(cartStore.totalPrice) }}
            </span>
          </div>
          <div class="flex items-center justify-between">
            <span
              class="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Biaya Pengantaran
            </span>
            <span
              id="shipping-fee"
              class="font-mono text-mono-md text-light-secondary tabular-nums"
              data-design-text-token="mono-md"
            >
              {{ formatRupiah(deliveryFee) }}
            </span>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <span
            class="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Total Pembayaran
          </span>
          <span
            id="checkout-total"
            class="font-mono text-headline-md text-light-primary tabular-nums"
            data-design-text-token="headline-md"
          >
            {{ formatRupiah(grandTotal) }}
          </span>
        </div>

        <p
          v-if="errorMessage"
          class="p-3 rounded-sm bg-light-error-container text-light-on-error-container font-body text-body-md"
        >
          {{ errorMessage }}
        </p>

        <button
          id="pay-now-btn"
          data-component-id="button-primary"
          data-component-type="button"
          data-component-variant="primary"
          type="button"
          :disabled="isSubmitting"
          @click="handleSubmitOrder"
          class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 transition-colors duration-state-change ease-state-change"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
            verified_user
          </span>
          <span
            id="pay-btn-label"
            class="font-label text-label-lg tabular-nums"
            data-design-text-token="label-lg"
          >
            {{
              isSubmitting
                ? "Memproses Pesanan..."
                : `Bayar Sekarang • ${formatRupiah(grandTotal)}`
            }}
          </span>
        </button>

        <p
          class="font-mono text-label-sm text-light-on-surface-variant text-center"
          data-design-text-token="label-sm"
        >
          Pesanan langsung diteruskan ke bar DySlowkan setelah pembayaran terkonfirmasi.
        </p>
      </aside>
    </div>
  </div>
</template>
