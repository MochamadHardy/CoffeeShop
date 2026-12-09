<script setup>
import { RouterLink, RouterView } from "vue-router";
import { ref } from "vue";
import Navbar from "./components/layout/Navbar.vue";
import Footer from "./components/layout/Footer.vue";
import CardDrawer from "./components/layout/CardDrawer.vue";

const isCartDrawerOpen = ref(false);
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar @open-cart="isCartDrawerOpen = true" />

    <main class="flex-1">
      <RouterView />
    </main>
    <Footer />
    <CardDrawer :is-open="isCartDrawerOpen" @close="isCartDrawerOpen = false" />
  </div>
</template>

<style scoped></style>
