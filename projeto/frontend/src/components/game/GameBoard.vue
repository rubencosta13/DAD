<template>
  <div class="gap-10 grid grid-cols-4 m-auto p-4 pt-10 max-w-lg">
    <div v-for="cardValue in cards" :key="cardValue.id">
      <MemoryCard :card="cardValue" @clicked="handleCardClick" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MemoryCard from './MemoryCard.vue'
const emits = defineEmits(['flipCard'])

const handleCardClick = (card) => {
  emits('flipCard', card)
}
defineProps({
  cards: {
    type: Array,
    required: true,
  },
})
</script>
