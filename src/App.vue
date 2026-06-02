<script setup lang="ts">
import SiteNav from './components/SiteNav.vue';
</script>

<template>
  <main class="container">
    <SiteNav />
  </main>
</template>

<style scoped>
.container {
  max-width: 760px;
  margin: 1rem auto;
  padding: 0 1.5rem;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    'Fira Sans',
    'Droid Sans',
    'Helvetica Neue',
    Arial,
    sans-serif;
  line-height: 1.55;
}

@media (max-width: 560px) {
  .container {
    margin: 1rem auto;
  }
}
</style>
