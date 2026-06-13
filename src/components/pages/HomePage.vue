<script setup lang="ts">
import { Icon } from '@iconify/vue';
import SiteAvatar from '../Avatar.vue';

interface IHighlight {
  icon: string;
  title: string;
  text: string;
}

const highlights: IHighlight[] = [
  { icon: 'mdi:human-female-dance', title: 'Направления', text: 'Lorem ipsum dolor sit amet.' },
  { icon: 'mdi:account-group', title: 'Группы', text: 'Consectetur adipiscing elit.' },
  { icon: 'mdi:trophy-variant', title: 'Результат', text: 'Praesent commodo cursus magna.' },
];
</script>

<template>
  <section class="home" aria-labelledby="home-heading">
    <div class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <SiteAvatar src="/placeholder.svg" />
      <h1 id="home-heading">Школа танцев «Lorem»</h1>
      <p class="lead">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et.
      </p>
    </div>

    <ul class="highlights">
      <li v-for="item in highlights" :key="item.title" class="highlight">
        <span class="highlight-icon"><Icon :icon="item.icon" :width="24" /></span>
        <span class="highlight-title">{{ item.title }}</span>
        <span class="highlight-text">{{ item.text }}</span>
      </li>
    </ul>

    <p class="home-body">
      Donec id elit non mi porta gravida at eget metus. Cras mattis consectetur purus sit amet
      fermentum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Vivamus sagittis
      lacus vel augue laoreet rutrum faucibus dolor auctor.
    </p>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.hero {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
  padding: 2.75rem 1.5rem 2.5rem;
  border-radius: 26px;
  color: #fff;
  background: var(--gradient-brand);
  box-shadow: var(--shadow-brand);
}

.hero-glow {
  position: absolute;
  inset: -40% -30% auto auto;
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 70%);
  pointer-events: none;
}

.hero h1 {
  position: relative;
  font-size: 2.5rem;
  margin: 0.75rem 0 0;
}

.lead {
  position: relative;
  max-width: 46ch;
  font-size: 1.08rem;
  margin: 0;
  color: rgba(255, 255, 255, 0.92);
}

.highlights {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.highlight {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1.25rem 1.1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
}

.highlight-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  color: var(--color-magenta);
  background: linear-gradient(135deg, #f3e8ff, #fce7f3);
}

.highlight-title {
  font-weight: 700;
  color: var(--color-ink);
}

.highlight-text {
  font-size: 0.88rem;
  color: var(--color-muted);
}

.home-body {
  margin: 0;
  color: var(--color-muted);
}

@media (max-width: 620px) {
  .hero h1 {
    font-size: 2rem;
  }

  .highlights {
    grid-template-columns: 1fr;
  }
}
</style>
