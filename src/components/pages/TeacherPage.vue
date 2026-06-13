<script setup lang="ts">
import ItemCard from '../ItemCard.vue';
import teachersData from '@/data/teachers.json';

interface ITeacher {
  title: string;
  description: string;
  image?: string;
  technologies?: string[];
}

const teachers: ITeacher[] = teachersData;
</script>

<template>
  <section class="teachers" aria-labelledby="teachers-heading">
    <header class="section-head">
      <h2 id="teachers-heading">Педагоги</h2>
      <p class="section-sub">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </header>
    <ul class="teachers-list">
      <ItemCard
        v-for="(teacher, index) in teachers"
        :key="index"
        :title="teacher.title"
        :description="teacher.description"
        :tags="teacher.technologies"
        :image="teacher.image"
      />
    </ul>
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

.teachers-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 768px) and (orientation: landscape) {
  .teachers-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
}
</style>
