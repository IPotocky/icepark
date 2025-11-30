<script setup lang="ts">

</script>

<template>
<div class="container">
  <div class=" flex gap-1 items-center opacity-60 mb-10">
    <nuxt-link to="/">Главная</nuxt-link>
    <p>/</p>
    <p >Lorem ipsum.</p>
  </div>
</div>
  <Section title_class="uppercase w-full md:w-[70%] leading-7" title="Тренажерный зал,
где цели становятся реальностью"  >
    <template #subtitle>
      <p class="opacity-60 w-[50%]">Современное оборудование, профессиональные тренеры и атмосфера, заряжающая энергией.</p>

    </template>
    <template #content>
      <img class="w-full mb-10" src="https://placehold.co/1280x640" alt="">
      <p class="opacity-60 w-[50%]">Современное оборудование, профессиональные тренеры и атмосфера, заряжающая энергией.</p>
    </template>
  </Section>
  <Section title_class="uppercase " title="Моменты из жизни Зала"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img class="w-full rounded-2xl" src="https://placehold.co/400x600" alt="">
        <img class="w-full rounded-2xl" src="https://placehold.co/400x600" alt="">
        <img class="w-full rounded-2xl" src="https://placehold.co/400x600" alt="">

      </div>
    </template>
  </Section>
  <Section title_class="uppercase " title="Почему выбирают нас?"  >
    <template #content>
<!--      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">-->
<!--        <div class="bg-white rounded-[32px] p-8">-->
<!--          <img class="mb-5" src="~assets/images/start.png" alt="">-->
<!--          <p>Просторный зал с современным оборудованием.</p>-->
<!--        </div>-->
<!--        <div class="bg-white rounded-[32px] p-8">-->
<!--          <img class="mb-5" src="~assets/images/i2.png" alt="">-->
<!--          <p>Персональные тренировки-->
<!--            от профессионалов</p>-->
<!--        </div>-->
<!--        <div class="bg-white rounded-[32px] p-8">-->
<!--          <img class="mb-5" src="~assets/images/i3.png" alt="">-->
<!--          <p>Разнообразие групповых программ</p>-->
<!--        </div>-->
<!--        <div class="bg-white rounded-[32px] p-8">-->
<!--          <img class="mb-5" src="~assets/images/i4.png" alt="">-->
<!--          <p>Гибкие тарифы и удобное расписание</p>-->
<!--        </div>-->
<!--      </div>-->
    </template>
  </Section>
  <section>
    <div class="container">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-white rounded-[32px] p-8">
          <p class="mb-9">Наши реквизиты</p>
          <p class="border-b mb-3 pb-3 opacity-60">ООО “Иваново Парк”</p>
          <p class="border-b mb-3 pb-3 opacity-60">ООО “Иваново Парк”</p>
          <p class="border-b mb-3 pb-3 opacity-60">ООО “Иваново Парк”</p>
          <p class="border-b mb-3 pb-3 opacity-60">ООО “Иваново Парк”</p>
          <p class="border-b mb-3 pb-3 opacity-60">ООО “Иваново Парк”</p>
        </div>
        <div class="">
          <img src="~assets/images/rec.png" alt="">
        </div>
      </div>
    </div>
  </section>

</template>

<style scoped>

</style>