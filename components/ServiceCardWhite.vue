<script setup lang="ts">
defineProps(['tags', 'title','text','image','link'])
</script>

<template>
<div class="bg-white p-7 rounded-[30px] relative overflow-hidden h-[300px] md:h-[420px] flex flex-col items-start justify-between">
  <div class="">
    <div class="flex gap-3 wrap mb-8">
      <p class="border border-primary rounded-full px-5 py-3 text-primary text-xs !font-normal" v-for="tag in tags">{{tag}}</p>
    </div>
    <p class="text-2xl font-bold mb-3">{{ title }}</p>
    <p class="opacity-60 text-sm !font-normal w-[60%]">{{text}}</p>
  </div>

  <nuxt-link class="text-primary text-sm border-b border-primary " :to="link">Подробнее</nuxt-link>
  <img class="absolute right-0 bottom-0 h-[60%] md:h-auto" :src="image" alt="">

</div>
</template>

<style scoped>

</style>