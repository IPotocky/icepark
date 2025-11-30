<script setup lang="ts">

</script>

<template>
  <div class="bg-white rounded-xl grid grid-cols-1 md:grid-cols-12 p-7 gap-10 items-center mb-3">
    <div class="col-span-5">
      <slot name="top_text"></slot>
    </div>
    <div class="col-span-7">
      <slot name="top_image"></slot>
    </div>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
    <slot name="feature1"></slot>
    <slot name="feature2"></slot>
    <slot name="feature3"></slot>
    <slot name="feature4"></slot>
  </div>
  


</template>

<style scoped>

</style>