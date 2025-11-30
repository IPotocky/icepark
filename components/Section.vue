<script setup lang="ts">
const props = defineProps([
    'title','colored_title','title_2_lines','title_class'
])
</script>

<template>
  <section >

    <div class="container">

      <div class="flex items-center justify-between mb-7">
        <div class="">
          <h3 v-if="title" :class="title_class" class="text-2xl md:text-4xl  font-bold mb-5" >
            {{title}} <br v-if="title_2_lines"> <span class="text-primary">{{colored_title}}</span>
          </h3>
          <slot name="subtitle"></slot>
        </div>



        <slot name="extra"></slot>
      </div>




      <slot name="content"></slot>

    </div>
  </section>
</template>
