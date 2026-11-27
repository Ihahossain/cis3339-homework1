<script setup>
import AppNav from './components/AppNav.vue'
import AlertMessage from './components/AlertMessage.vue'
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <AppNav />
  <main id="main" class="container">
    <AlertMessage />
    <RouterView />
  </main>
</template>