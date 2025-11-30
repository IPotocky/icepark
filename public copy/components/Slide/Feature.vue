<script setup lang="ts">
defineProps(['title', 'text'])
</script>

<template>
  <div class="bg-white rounded-xl p-7">
    <div class="mb-7">
      <slot name="icon"></slot>
    </div>
    <p class="font-bold text-lg mb-3">{{title}}</p>
    <p class="font-normal text-sm opacity-70">{{text}}</p>

    
  </div>
</template>

<style scoped>

</style>