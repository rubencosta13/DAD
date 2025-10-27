<template>
  <div class="gap-10 grid grid-cols-4 m-auto p-4 pt-10 max-w-lg">
    <div v-for="cardValue in cards" :key="cardValue">
      <MemoryCard :card="cardValue" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MemoryCard from './MemoryCard.vue'

const cards = ref([1, 2, 3, 4, 5, 6, 7, 8])
</script>
