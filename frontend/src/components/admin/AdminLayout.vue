<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

defineProps({
  title: {
    type: String,
    default: 'Dashboard',
  },
  breadcrumb: {
    type: String,
    default: 'Dashboard',
  },
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const sidebarCollapsed = ref(false)
const mobileSidebarOpen = ref(false)

const allNavItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: 'speed', roles: ['admin', 'barista'] },
  { to: '/admin/orders', label: 'Kelola Pesanan', icon: 'receipt_long', roles: ['admin', 'barista'] },
  { to: '/admin/menus', label: 'Menu & Kategori', icon: 'restaurant_menu', roles: ['admin'] },
]

const navItems = computed(() =>
  allNavItems.filter((item) => item.roles.includes(authStore.user?.role || 'barista')),
)

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen flex bg-[#f4f6f9] text-[#212529] font-sans">
    <!-- Mobile Backdrop -->
    <div
      v-if="mobileSidebarOpen"
      @click="mobileSidebarOpen = false"
      class="fixed inset-0 z-40 bg-black/50 lg:hidden"
    />

    <!-- AdminLTE Dark Sidebar -->
    <aside
      class="fixed lg:static inset-y-0 left-0 z-50 bg-[#343a40] text-[#c2c7d0] flex flex-col shrink-0 transition-all duration-200 shadow-lg"
      :class="[
        mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        sidebarCollapsed ? 'lg:w-[70px]' : 'w-[250px]',
      ]"
    >
      <!-- Brand Logo -->
      <RouterLink
        to="/admin/dashboard"
        class="h-[57px] px-4 flex items-center gap-3 border-b border-[#4b545c] text-white hover:text-white shrink-0"
      >
        <span
          class="w-8 h-8 rounded-full bg-[#007bff] text-white flex items-center justify-center shrink-0"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">coffee</span>
        </span>
        <span
          v-show="!sidebarCollapsed"
          class="text-[18px] font-semibold tracking-tight whitespace-nowrap"
        >
          DySlowkan <span class="font-light text-[#adb5bd]">LTE</span>
        </span>
      </RouterLink>

      <!-- User Panel -->
      <div class="px-4 py-3.5 border-b border-[#4b545c] flex items-center gap-3">
        <div
          class="w-9 h-9 rounded-full bg-[#495057] text-white flex items-center justify-center shrink-0 font-semibold text-sm"
        >
          {{ (authStore.user?.name || 'A').charAt(0).toUpperCase() }}
        </div>
        <div v-show="!sidebarCollapsed" class="min-w-0">
          <p class="text-sm font-medium text-white truncate">
            {{ authStore.user?.name || 'Admin DySlowkan' }}
          </p>
          <p class="text-xs text-[#adb5bd] flex items-center gap-1.5 capitalize">
            <span class="w-2 h-2 rounded-full bg-[#28a745] inline-block"></span>
            {{ authStore.user?.role || 'admin' }}
          </p>
        </div>
      </div>

      <!-- Sidebar Menu -->
      <nav
        class="flex-1 px-2 py-3 flex flex-col gap-1 overflow-y-auto"
        aria-label="Menu Sidebar Admin"
      >
        <p
          v-show="!sidebarCollapsed"
          class="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6c757d]"
        >
          Menu Utama
        </p>

        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="mobileSidebarOpen = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors"
          :class="
            route.path === item.to
              ? 'bg-[#007bff] text-white font-medium shadow-xs'
              : 'text-[#c2c7d0] hover:bg-[#495057] hover:text-white'
          "
        >
          <span class="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
            {{ item.icon }}
          </span>
          <span v-show="!sidebarCollapsed" class="whitespace-nowrap">{{ item.label }}</span>
        </RouterLink>

        <div class="my-2 border-t border-[#4b545c]"></div>

        <RouterLink
          to="/"
          class="flex items-center gap-3 px-3 py-2.5 rounded text-sm text-[#c2c7d0] hover:bg-[#495057] hover:text-white transition-colors"
        >
          <span class="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
            storefront
          </span>
          <span v-show="!sidebarCollapsed" class="whitespace-nowrap">Lihat Toko</span>
        </RouterLink>
      </nav>
    </aside>

    <!-- Main Wrapper -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Top Navbar -->
      <header
        class="h-[57px] bg-white border-b border-[#dee2e6] px-4 flex items-center justify-between gap-4 sticky top-0 z-30"
      >
        <div class="flex items-center gap-2">
          <button
            type="button"
            @click="mobileSidebarOpen = !mobileSidebarOpen"
            class="lg:hidden p-2 rounded text-[#6c757d] hover:text-[#212529] hover:bg-[#f8f9fa]"
            aria-label="Toggle sidebar mobile"
          >
            <span class="material-symbols-outlined text-[22px]">menu</span>
          </button>
          <button
            type="button"
            @click="sidebarCollapsed = !sidebarCollapsed"
            class="hidden lg:inline-flex p-2 rounded text-[#6c757d] hover:text-[#212529] hover:bg-[#f8f9fa]"
            aria-label="Collapse sidebar"
          >
            <span class="material-symbols-outlined text-[22px]">menu</span>
          </button>

          <RouterLink
            to="/admin/dashboard"
            class="hidden sm:inline-block px-2 py-1 text-sm text-[#6c757d] hover:text-[#212529]"
          >
            Home
          </RouterLink>
          <RouterLink
            to="/admin/orders"
            class="hidden sm:inline-block px-2 py-1 text-sm text-[#6c757d] hover:text-[#212529]"
          >
            Pesanan
          </RouterLink>
        </div>

        <div class="flex items-center gap-3">
          <span class="hidden sm:inline text-sm text-[#6c757d]">
            {{ authStore.user?.email }}
          </span>
          <button
            type="button"
            @click="handleLogout"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-sm border border-[#dee2e6] bg-white text-[#495057] hover:bg-[#f8f9fa] hover:text-[#dc3545] transition-colors"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">logout</span>
            <span>Keluar</span>
          </button>
        </div>
      </header>

      <!-- Content Header (Title + Breadcrumb) -->
      <div class="px-6 pt-5 pb-3 flex flex-wrap items-center justify-between gap-2">
        <h1 class="text-2xl font-normal text-[#343a40]">{{ title }}</h1>
        <nav class="text-sm text-[#6c757d] flex items-center gap-1.5" aria-label="Breadcrumb">
          <RouterLink to="/admin/dashboard" class="text-[#007bff] hover:underline">
            Home
          </RouterLink>
          <span>/</span>
          <span>{{ breadcrumb }}</span>
        </nav>
      </div>

      <!-- Main Content -->
      <main class="flex-1 px-6 pb-8">
        <slot />
      </main>

      <!-- AdminLTE Footer -->
      <footer
        class="bg-white border-t border-[#dee2e6] px-6 py-3 text-sm text-[#6c757d] flex flex-wrap items-center justify-between gap-2"
      >
        <span><strong>DySlowkan Coffee</strong> &copy; 2026</span>
        <span>Admin Panel v1.0</span>
      </footer>
    </div>
  </div>
</template>
