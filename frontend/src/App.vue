<script setup>
import { RouterLink, RouterView, useRoute } from "vue-router";
import { ref } from "vue";
import Navbar from "./components/layout/Navbar.vue";
import Footer from "./components/layout/Footer.vue";
import CardDrawer from "./components/layout/CardDrawer.vue";

const route = useRoute();
const isCartDrawerOpen = ref(false);
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar @open-cart="isCartDrawerOpen = true" v-if="!route.meta.hideLayout" />

    <main class="flex-1">
      <RouterView />
    </main>
    <Footer v-if="!route.meta.hideLayout" />
    <CardDrawer :is-open="isCartDrawerOpen" @close="isCartDrawerOpen = false" />
  </div>
</template>

<style scoped></style>
