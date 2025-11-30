<script setup lang="ts">
defineProps(['tags', 'title','text','image','link'])
</script>

<template>
<div class="bg-[url(/card_bg.png)] bg-no-repeat bg-cover p-7 rounded-[30px] relative overflow-hidden h-[300px] md:h-[420px] flex flex-col items-start justify-between">
  <div class="">
    <div class="flex gap-3 wrap mb-8">
      <p class="border border-white rounded-full px-5 py-3 text-white text-xs !font-normal" v-for="tag in tags">{{tag}}</p>
    </div>
    <p class="text-2xl font-bold mb-3 text-white">{{ title }}</p>
    <p class=" text-sm !font-normal w-[60%] text-white">{{text}}</p>
  </div>

  <nuxt-link class="text-white text-sm border-b border-white " :to="link">Подробнее</nuxt-link>
  <img class="absolute right-0 bottom-0 h-[70%] md:h-auto" :src="image" alt="">

</div>
</template>

<style scoped>

</style>