<template>
  <div
    class="relative border-2 border-slate-600 w-30 h-40 text-2xl text-center leading-40 cursor-pointer"
    :class="{ 'cursor-not-allowed': card.matched }"
    @click="handleClick"
  >
    <div v-if="!card.flipped" class="bg-purple-600 hover:bg-violet-400">
      <span class="font-bold text-white text-3xl">?</span>
    </div>
    <div v-else>
      {{ card.face }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['clicked'])
const handleClick = () => {
  if (!props.isMatched && !props.isFlipped) {
    emits('clicked', props.card)
  }
}
</script>
<style scoped></style>
