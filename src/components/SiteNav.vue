<script setup lang="ts">
import { ref } from 'vue';
import HomePage from './pages/HomePage.vue';
import TeacherPage from './pages/TeacherPage.vue';
import ContactsPage from './pages/ContactsPage.vue';

type TabId = 'home' | 'teacher' | 'contacts';

interface ITab {
  id: TabId;
  label: string;
}

const activeTab = ref<TabId>('home');

const tabs: ITab[] = [
  { id: 'home', label: 'Главная' },
  { id: 'teacher', label: 'Педагог' },
  { id: 'contacts', label: 'Контакты' },
];

function setActiveTab(tabId: TabId): void {
  activeTab.value = tabId;
}
</script>

<template>
  <div class="tabs-container">
    <nav class="tabs-nav">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="['tab-button', { active: activeTab === tab.id }]"
        @click="setActiveTab(tab.id)"
      >
        {{ tab.label }}
      </button>
    </nav>

    <div class="tab-content">
      <div v-if="activeTab === 'home'" class="tab-panel">
        <HomePage />
      </div>

      <div v-if="activeTab === 'teacher'" class="tab-panel">
        <TeacherPage />
      </div>

      <div v-if="activeTab === 'contacts'" class="tab-panel">
        <ContactsPage />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tabs-container {
  width: 100%;
  text-align: center;
}

.tabs-nav {
  display: inline-flex;
  gap: 0.25rem;
  margin: 0 0 2rem;
  padding: 0.35rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-soft);
  backdrop-filter: blur(6px);
}

.tab-button {
  background: none;
  border: none;
  padding: 0.6rem 1.4rem;
  font-family: var(--font-body);
  font-size: 0.95rem;
  cursor: pointer;
  color: var(--color-muted);
  border-radius: 999px;
  transition:
    color 0.2s ease,
    background 0.25s ease,
    box-shadow 0.25s ease;
  font-weight: 600;
}

.tab-button:hover {
  color: var(--color-purple);
}

.tab-button.active {
  color: #fff;
  background: var(--gradient-brand);
  box-shadow: var(--shadow-brand);
}

.tab-content {
  min-height: 200px;
  text-align: left;
}

@media (max-width: 560px) {
  .tabs-nav {
    display: flex;
    width: 100%;
    margin-bottom: 1.5rem;
  }

  .tab-button {
    flex: 1;
    padding: 0.6rem 0.5rem;
    font-size: 0.9rem;
  }
}
</style>
