import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/user/Home.vue'
import CatalogView from '../views/user/Catalog.vue'
import ItemDetailView from '../views/user/ItemDetail.vue'
import CheckoutView from '../views/user/Checkout.vue'

import LoginView from '../views/admin/Login.vue'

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
    //batas halaman user
    
    // halaman admin
    {
      path: '/login',
      name: 'Login',
      component: LoginView,
      meta: { hideLayout: true },
    },
  ],
})

export default router
