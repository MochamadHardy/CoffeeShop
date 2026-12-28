<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const isSuccess = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const showPassword = ref(false)

const handleLogin = async () => {
  errorMessage.value = ''
  isSuccess.value = false
  isLoading.value = true

  try {
    await authStore.login(email.value, password.value, rememberMe.value)
    isSuccess.value = true
    router.push('/admin/dashboard')
  } catch (error) {
    errorMessage.value = error.message || 'Email atau kata sandi tidak sesuai.'
  } finally {
    isLoading.value = false
  }
}
</script>
<template>
  <div
    class="min-h-screen bg-light-surface-container-low flex flex-col items-center justify-center px-6 py-12 gap-6"
    data-stitch-vh="min-h-[1024px]===min-h-screen"
  >
    <!-- Brand Header -->
    <div class="flex flex-col items-center gap-3 text-center">
      <svg
        class="w-11 h-11 text-light-primary"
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
      <div class="flex flex-col gap-1">
        <span
          class="font-mono text-label-sm text-light-primary uppercase tracking-wider"
          data-design-text-token="label-sm"
          >DySlowkan • Internal Bar &amp; Kasir</span
        >
        <h1
          class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
          data-design-text-token="headline-lg"
        >
          Masuk ke Panel Admin
        </h1>
      </div>
    </div>

    <!-- Centered Auth Card -->
    <section
      class="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-8 flex flex-col gap-6"
    >
      <p
        class="font-body text-body-md text-light-on-surface-variant text-pretty"
        data-design-text-token="body-md"
      >
        Gunakan akun pengelola atau barista kepala untuk memantau pesanan masuk,
        stok kopi &amp; beverage, serta laporan harian.
      </p>

      <div
        id="login-feedback"
        v-if="isSuccess"
        class="p-4 rounded-sm bg-light-secondary-container text-light-on-secondary-container flex items-center gap-3"
      >
        <span class="material-symbols-outlined text-[20px]" aria-hidden="true"
          >check_circle</span
        >
        <span class="font-body text-body-md" data-design-text-token="body-md"
          >Berhasil masuk sebagai Admin DySlowkan. Mengarahkan ke
          dashboard...</span
        >
      </div>

      <div
        v-if="errorMessage"
        role="alert"
        class="p-4 rounded-sm bg-light-error-container text-light-on-error-container font-body text-body-md"
      >
        {{ errorMessage }}
      </div>

      <form
        id="admin-login-form"
        class="flex flex-col gap-5"
        @submit.prevent="handleLogin"
      >
        <div class="flex flex-col gap-2">
          <label
            for="admin-email"
            class="font-label text-label-lg text-light-on-surface"
            data-design-text-token="label-lg"
            >Email Staf / Admin</label
          >
          <input
            v-model="email"
            id="admin-email"
            type="email"
            required
            placeholder="nama@dyslowkan.id"
            class="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <label
              for="admin-password"
              class="font-label text-label-lg text-light-on-surface"
              data-design-text-token="label-lg"
              >Kata Sandi</label
            >
            <a
              href="#reset"
              class="font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-lg"
              >Lupa kata sandi?</a
            >
          </div>
          <div class="relative">
            <input
              id="admin-password"
              required
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Masukkan kata sandi"
              class="w-full pl-4 pr-11 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              id="toggle-password"
              aria-label="Tampilkan atau sembunyikan kata sandi"
              class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
            >
              <span
                id="eye-icon"
                class="material-symbols-outlined text-[20px]"
                aria-hidden="true"
                >{{ showPassword ? 'visibility_off' : 'visibility' }}</span
              >
            </button>
          </div>
        </div>

        <label class="inline-flex items-center gap-2.5 cursor-pointer">
          <input
            v-model="rememberMe"
            type="checkbox"
            class="rounded-sm border-light-outline-variant text-light-primary focus:ring-light-primary"
          />
          <span
            class="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
            >Tetap masuk di perangkat kasir ini</span
          >
        </label>

        <!-- COMPONENT: button-primary -->
        <button
          data-component-id="button-primary"
          data-component-type="button"
          data-component-variant="primary"
          type="submit"
          :disabled="isLoading"
          class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 transition-colors duration-state-change ease-state-change"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true"
            >login</span
          >
          <span
            class="font-label text-label-lg"
            data-design-text-token="label-lg"
            >{{ isLoading ? 'Memproses...' : 'Masuk ke Dashboard Admin' }}</span
          >
        </button>
      </form>
    </section>

  </div>
</template>
