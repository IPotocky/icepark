<script setup lang="ts">
defineProps(['image','text','age','name'])
</script>

<template>
  <div class="bg-white rounded-[32px] p-8">
      <img class="mb-6 rounded-full w-[150px] h-[150px] object-contain" :src="image" alt="">
    <p class="text-lg font-bold mb-2">{{name}}</p>
    <span class="bg-primary rounded-xl text-white text-sm px-3 py-1 inline-block mb-3">{{age}}</span>
    <p class="text-sm opacity-70" v-html="text"></p>
  </div>
</template>

<style scoped>

</style>