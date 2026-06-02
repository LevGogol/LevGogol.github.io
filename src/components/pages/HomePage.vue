<script setup lang="ts">
import SiteAvatar from '../Avatar.vue';
</script>

<template>
  <section class="home" aria-labelledby="home-heading">
    <SiteAvatar src="/placeholder.svg" />
    <h1 id="home-heading">Школа танцев «Lorem»</h1>
    <p class="lead">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel
      scelerisque nisl consectetur et. Nullam quis risus eget urna mollis ornare vel eu leo.
    </p>
    <p>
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
  align-items: center;
  text-align: center;
  gap: 0.5rem;
}

h1 {
  font-size: 2.4rem;
  margin: 1rem 0 0;
  letter-spacing: 0.5px;
}

.lead {
  font-size: 1.05rem;
  color: #444;
  margin-top: 0;
  margin-bottom: 0.5rem;
}

@media (max-width: 560px) {
  h1 {
    font-size: 2rem;
  }
}
</style>
