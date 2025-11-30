<script setup lang="ts">
defineProps(['image','text'])
</script>

<template>
  <div class="bg-white rounded-[32px] p-8">

    <img class="mb-5" :src="image" alt="">
    <p>{{text}}</p>
  </div>
</template>

<style scoped>

</style>