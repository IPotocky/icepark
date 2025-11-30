<script setup lang="ts">
defineProps(['title','text','price'])
</script>

<template>
  <div class="bg-white rounded-[32px] p-8 flex flex-col items-start justify-between">
    <div class="">
      <p class="bg-gray-900 text-white px-3 py-2 rounded-xl mb-5 " v-html="title"></p>
      <p class="opacity-60 font-normal text-sm mb-8">{{text}}</p>
    </div>
    <div class="w-full">
      <p class="font-bold "><span class="text-2xl">{{price}}</span> ₽</p>
<!--      <Button rounded fluid label="Купить абонемент"/>-->
    </div>
  </div>
</template>

<style scoped>

</style>