<script setup lang="ts">
interface IProps {
  title: string;
  description: string;
  link?: string;
  tags?: string[];
  image?: string;
}

defineProps<IProps>();
</script>

<template>
  <li class="item-card">
    <component
      :is="link ? 'a' : 'div'"
      :href="link"
      :target="link ? '_blank' : undefined"
      :rel="link ? 'noopener' : undefined"
      :class="link ? 'card-link' : 'card-content'"
    >
      <div v-if="image" class="item-image">
        <img :src="image" :alt="title" />
      </div>
      <div class="item-content">
        <span :class="['item-title', { clickable: !!link }]">{{ title }}</span>
        <span class="desc" v-html="description"></span>
        <span v-if="tags?.length" class="tags">
          <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
        </span>
      </div>
    </component>
  </li>
</template>

<style scoped>
.item-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.item-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 4px;
  background: var(--gradient-brand);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.card-link,
.card-content {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 1.1rem 1.15rem 1rem;
  text-decoration: none;
  color: inherit;
}

.card-link {
  cursor: pointer;
}

.card-link:hover .item-card,
.item-card:has(.card-link:hover) {
  transform: translateY(-3px);
  border-color: transparent;
  box-shadow: var(--shadow-brand);
}

.item-card:has(.card-link:hover)::before {
  opacity: 1;
}

.item-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.item-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-ink);
}

.item-title.clickable {
  color: var(--color-magenta);
}

.desc {
  color: var(--color-muted);
  font-size: 0.92rem;
  line-height: 1.5;
}

.desc a {
  color: var(--color-magenta);
  text-decoration: underline;
  font-weight: 600;
}

.desc a:hover {
  color: var(--color-purple);
}

.tags {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}

.tag {
  background: linear-gradient(135deg, #f3e8ff, #fce7f3);
  color: var(--color-plum);
  font-size: 0.66rem;
  letter-spacing: 0.5px;
  padding: 0.3rem 0.6rem;
  border: 1px solid #e9d5ff;
  border-radius: 999px;
  text-transform: uppercase;
  font-weight: 700;
}

.item-image {
  flex-shrink: 0;
  width: 100%;
  height: 160px;
  order: -1;
  border-radius: 14px;
  overflow: hidden;
  background: #f3ecf8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 14px;
  transition: transform 0.35s ease;
}

.card-link:hover .item-image img {
  transform: scale(1.04);
}
</style>
