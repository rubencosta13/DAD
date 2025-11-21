<template>
  <div class="space-y-6">
    <GameBoard :cards="gameStore.cards" @flip-card="flipCard"></GameBoard>
  </div>
</template>
<script setup>
import { toast } from 'vue-sonner'
import GameBoard from '@/components/game/GameBoard.vue'
import { useGameStore } from '@/stores/game'
import { onMounted, watch } from 'vue'
import { useScoreStore } from '@/stores/scores'
const scores = useScoreStore()
const gameStore = useGameStore()
const flipCard = (card) => {
  gameStore.flipCard(card)
}
watch(
  () => gameStore.isGameComplete,
  (isComplete) => {
    if (isComplete) {
      toast.success(`Game Completed in ${gameStore.moves} moves`)
      gameStore.saveGame()
    }
  },
)

onMounted(() => {
  scores.startGame()
  gameStore.setBoard()
})
</script>
