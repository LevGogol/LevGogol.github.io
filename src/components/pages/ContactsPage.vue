<script setup lang="ts">
import { Icon } from '@iconify/vue';
import contacts from '@/data/contacts.json';

interface IContactItem {
  icon: string;
  label: string;
  value: string;
}

const items: IContactItem[] = [
  { icon: 'mdi:map-marker', label: 'Адрес', value: contacts.address },
  { icon: 'mdi:phone', label: 'Телефон', value: contacts.phone },
  { icon: 'mdi:email', label: 'Email', value: contacts.email },
  { icon: 'mdi:clock-outline', label: 'Часы работы', value: contacts.hours },
];
</script>

<template>
  <section class="contacts" aria-labelledby="contacts-heading">
    <header class="section-head">
      <h2 id="contacts-heading">Контакты</h2>
      <p class="section-sub">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </header>

    <ul class="contacts-list">
      <li v-for="item in items" :key="item.label" class="contact-row">
        <span class="contact-icon"><Icon :icon="item.icon" :width="22" /></span>
        <div class="contact-text">
          <span class="contact-label">{{ item.label }}</span>
          <span class="contact-value">{{ item.value }}</span>
        </div>
      </li>
    </ul>

    <div class="map-placeholder" role="img" :aria-label="contacts.mapLabel">
      <Icon icon="mdi:map" :width="40" />
      <span>{{ contacts.mapLabel }}</span>
    </div>
  </section>
</template>

<style scoped>
.section-head {
  margin-bottom: 1.5rem;
}

h2 {
  margin: 0;
  font-size: 1.9rem;
}

.section-sub {
  margin: 0.35rem 0 0;
  color: var(--color-muted);
}

.contacts-list {
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
}

.contact-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.9rem 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: var(--shadow-soft);
}

.contact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 12px;
  color: #fff;
  background: var(--gradient-brand);
}

.contact-text {
  display: flex;
  flex-direction: column;
}

.contact-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--color-muted);
}

.contact-value {
  color: var(--color-ink);
  font-weight: 600;
}

.map-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 300px;
  border: 2px dashed #e3c9ec;
  border-radius: var(--radius);
  background:
    radial-gradient(600px 200px at 50% 0%, #fbe3f0 0%, rgba(251, 227, 240, 0) 70%), #faf3fc;
  color: var(--color-purple);
  font-size: 0.95rem;
  font-weight: 600;
}

@media (max-width: 560px) {
  .contacts-list {
    grid-template-columns: 1fr;
  }
}
</style>
