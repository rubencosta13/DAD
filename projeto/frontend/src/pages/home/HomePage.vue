<template>
  <div class="flex flex-row justify-center items-stretch gap-5 mt-10">
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle class="font-bold text-3xl text-center">Single Player</CardTitle>
        <CardDescription class="text-center">
          Test your memory by finding matching pairs!
        </CardDescription>
      </CardHeader>

      <CardContent class="space-y-6">
        <!-- Difficulty selection -->
        <div class="space-y-2">
          <label class="font-medium text-sm">Choose Difficulty</label>
          <div class="gap-2 grid grid-cols-3">
            <Button
              v-for="level in difficulties"
              :key="level.value"
              :variant="selectedDifficulty === level.value ? 'default' : 'outline'"
              @click="selectedDifficulty = level.value"
            >
              <p class="font-semibold">{{ level.label }}</p>
              <span class="opacity-70 text-xs">{{ level.description }}</span>
            </Button>
          </div>
        </div>

        <div class="space-y-2">
          <label class="font-medium text-sm">High Scores (local)</label>
          <div class="bg-card shadow-sm border rounded-lg text-card-foreground">
            <div class="max-h-64 overflow-y-auto">
              <div
                v-if="highScores.length === 0"
                class="p-6 text-muted-foreground text-sm text-center"
              >
                No high scores yet. Be the first!
              </div>
              <div v-else class="divide-y">
                <div
                  v-for="(score, index) in highScores"
                  :key="index"
                  class="flex justify-between items-center hover:bg-muted/50 p-3 transition-colors"
                >
                  <div class="flex items-center gap-3">
                    <div
                      class="flex justify-center items-center rounded-full w-8 h-8 font-bold text-xs"
                      :class="{
                        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300':
                          index === 0,
                        'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300':
                          index === 1,
                        'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300':
                          index === 2,
                        'bg-muted text-muted-foreground': index > 2,
                      }"
                    >
                      {{ index + 1 }}
                    </div>
                    <div>
                      <div class="font-medium text-sm">
                        {{ score.moves }} Moves -- {{ score.player1?.name ?? 'Anonymous User' }}
                      </div>
                      <div class="text-muted-foreground text-xs">{{ score.time }} /s</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Start button -->
        <div class="flex justify-center">
          <Button
            size="lg"
            variant="secondary"
            class="hover:bg-purple-500 hover:text-slate-200"
            @click="startSinglePlayerGame"
          >
            Start Game
          </Button>
        </div>
      </CardContent>
    </Card>

    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle class="font-bold text-3xl text-center">MultiPlayer</CardTitle>
        <CardDescription class="text-center">Coming Soon!!</CardDescription>
      </CardHeader>
      <CardContent class="space-y-6"></CardContent>
    </Card>
  </div>
</template>

<script setup>
import { Button } from '@/components/ui/button'
import { useAPIStore } from '@/stores/api'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'
import { ref, onMounted } from 'vue'

const router = useRouter()
const apiStore = useAPIStore()
const gameStore = useGameStore()

// const highScores = scoreStore.highScores.sort().slice(0, 3)
const { difficulties } = gameStore

const selectedDifficulty = ref('medium')
const highScores = ref([])

onMounted(async () => {
  const response = await apiStore.getGames()
  highScores.value = response.data.data
    .map((item) => ({
      moves: item.player1_moves,
      time: item.total_time,
      player1: item.player1,
    }))
    .sort((a, b) => (a.time - b.time === 0 ? a.moves - b.moves : a.time - b.time))
    .slice(0, 3)
})

const startSinglePlayerGame = () => {
  if (typeof gameStore.setDifficulty === 'function') {
    gameStore.setDifficulty(selectedDifficulty.value)
  } else {
    gameStore.difficulty = selectedDifficulty.value
  }

  if (typeof gameStore.setBoard === 'function') {
    gameStore.setBoard()
  }

  router.push({ name: 'singleplayer' })
}
</script>
