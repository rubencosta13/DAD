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

        <!-- High scores placeholder -->
        <div class="space-y-2">
          <label class="font-medium text-sm">High Scores (local)</label>
          <!-- TODO: Add High Scores functionality -->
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/store/game'
import { ref } from 'vue'

const router = useRouter()
const gameStore = useGameStore()
const { difficulties } = gameStore

const selectedDifficulty = ref('medium')

const startGame = () => {
  //
  //12.3.1 Set the game store difficulty value to the selectDifficulty.
  selectedDifficulty.value = 
  // 12.3.2 Programmatically navigate to the Single Player Game Page
  router.push({ name: 'singleplayer' })
}

const startSinglePlayerGame = () => {
  router.push({ name: 'singleplayer' })
}
</script>
