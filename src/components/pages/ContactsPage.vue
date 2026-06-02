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
    <h2 id="contacts-heading">Контакты</h2>

    <ul class="contacts-list">
      <li v-for="item in items" :key="item.label" class="contact-row">
        <Icon :icon="item.icon" :width="24" class="contact-icon" />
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
h2 {
  margin: 0 0 1.25rem;
}

.contacts-list {
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.contact-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.contact-icon {
  color: #2563eb;
  flex-shrink: 0;
}

.contact-text {
  display: flex;
  flex-direction: column;
}

.contact-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #64748b;
}

.contact-value {
  color: #1e293b;
  font-weight: 500;
}

.map-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 280px;
  border: 1px dashed #cbd5e1;
  border-radius: 10px;
  background: #f1f5f9;
  color: #94a3b8;
  font-size: 0.95rem;
}
</style>
