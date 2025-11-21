// /store/game.js
import { defineStore } from 'pinia'

export const useScoreStore = defineStore('score', {
  state: () => ({
    startTime: null,
    endTime: null,
    highScores: JSON.parse(localStorage.getItem('highScores') || '[]'),
  }),

  actions: {
    startGame() {
      this.startTime = Date.now()
    },

    endGame() {
      this.endTime = Date.now()
      const duration = (this.endTime - this.startTime) / 1000 // seconds
      this.saveHighScore(duration)
    },

    saveHighScore(time) {
      this.highScores.push(time)
      this.highScores.sort((a, b) => a - b)
      this.highScores = this.highScores.slice(0, 3) // keep top 3
      localStorage.setItem('highScores', JSON.stringify(this.highScores))
    },

    clearHighScores() {
      this.highScores = []
      localStorage.removeItem('highScores')
    },
  },
})
