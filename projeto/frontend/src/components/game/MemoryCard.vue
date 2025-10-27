<template>
  <div
    class="relative border-2 border-slate-600 w-30 h-40 text-2xl text-center leading-40 cursor-pointer"
  >
    <span>
      {{ card }}
    </span>
  </div>
</template>

<script setup>
defineProps({
  card: {
    type: [String, Number],
    required: true,
  },
})
</script>
<style scoped></style>
