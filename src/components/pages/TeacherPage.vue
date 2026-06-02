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
    <h2 id="teachers-heading">Педагоги</h2>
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
h2 {
  margin: 0 0 1.25rem;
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
