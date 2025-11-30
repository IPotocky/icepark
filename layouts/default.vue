<script setup lang="ts">

import Header from "~/components/Header.vue";

</script>

<template>
  <Header/>
  <main>
    <slot></slot>
  </main>
  <Footer/>
</template>

<style scoped>

</style>