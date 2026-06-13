<script setup lang="ts">
import { Icon } from '@iconify/vue';
import SiteNav from './components/SiteNav.vue';
</script>

<template>
  <div class="page">
    <header class="site-header">
      <span class="brand">
        <span class="brand-mark">
          <Icon icon="mdi:dance-ballroom" :width="26" />
        </span>
        <span class="brand-text">
          <span class="brand-name">Lorem</span>
          <span class="brand-sub">студия танца</span>
        </span>
      </span>
    </header>

    <main class="container">
      <SiteNav />
    </main>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
}

.site-header {
  max-width: 820px;
  margin: 0 auto;
  padding: 1.5rem 1.5rem 0;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  color: #fff;
  background: var(--gradient-brand);
  box-shadow: var(--shadow-brand);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-name {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  background: var(--gradient-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.brand-sub {
  font-size: 0.72rem;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: var(--color-muted);
}

.container {
  max-width: 820px;
  margin: 1.25rem auto 3rem;
  padding: 0 1.5rem;
}
</style>
