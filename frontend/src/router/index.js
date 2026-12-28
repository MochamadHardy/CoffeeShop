import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/user/Home.vue'
import CatalogView from '../views/user/Catalog.vue'
import ItemDetailView from '../views/user/ItemDetail.vue'
import CheckoutView from '../views/user/Checkout.vue'
import TrackOrderView from '../views/user/TrackOrder.vue'

import LoginView from '../views/admin/Login.vue'
import AdminDashboardView from '../views/admin/Dashboard.vue'
import AdminOrdersView from '../views/admin/Orders.vue'
import AdminMenusView from '../views/admin/Menus.vue'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // halaman user
    {
      path: '/',
      name: 'Home',
      component: HomeView,
    },
    {
      path: '/menu',
      name: 'Catalog',
      component: CatalogView,
    },
    {
      path: '/menu/:id',
      name: 'ItemDetail',
      component: ItemDetailView,
    },
    {
      path: '/checkout',
      name: 'Checkout',
      component: CheckoutView,
    },
    {
      path: '/track',
      name: 'TrackOrder',
      component: TrackOrderView,
    },
    //batas halaman user

    // halaman admin
    {
      path: '/login',
      name: 'Login',
      component: LoginView,
      meta: { hideLayout: true, guestOnly: true },
    },
    {
      path: '/admin/dashboard',
      name: 'AdminDashboard',
      component: AdminDashboardView,
      meta: { hideLayout: true, requiresAuth: true },
    },
    {
      path: '/admin/orders',
      name: 'AdminOrders',
      component: AdminOrdersView,
      meta: { hideLayout: true, requiresAuth: true },
    },
    {
      path: '/admin/menus',
      name: 'AdminMenus',
      component: AdminMenusView,
      meta: { hideLayout: true, requiresAuth: true, roles: ['admin'] },
    },
  ],
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'Login' }
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return { name: 'AdminDashboard' }
  }

  if (to.meta.roles && !to.meta.roles.includes(authStore.user?.role)) {
    return { name: 'AdminDashboard' }
  }
})

export default router
