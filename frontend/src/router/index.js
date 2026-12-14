import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/user/Home.vue'
import CatalogView from '../views/user/Catalog.vue'
import ItemDetailView from '../views/user/ItemDetail.vue'
import CheckoutView from '@/views/user/Checkout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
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
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
  ],
})

export default router
