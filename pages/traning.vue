<script setup lang="ts">

</script>

<template>
  <div class="container">
    <div class=" flex gap-1 items-center opacity-60 mb-4">
      <nuxt-link to="/">Главная</nuxt-link>
      <p>/</p>
      <p >Тренировочные сборы</p>
    </div>
  </div>
  <Section class="pt-0" title_class="uppercase w-full md:w-[70%] leading-7 text-primary" title="ТРЕНИРОВОЧНЫЕ СБОРЫ"  >
    <template #subtitle>
      <p class="opacity-60 w-[90%]">Принимаем заявки на тренировочные сборы как для фигуристов, так и для хоккеистов!</p>

    </template>
    <template #content>
      <img class="w-full mb-8 rounded-[32px]" src="~assets/images/traning.png" alt="">
      <p class="opacity-60 w-full md:w-[70%]">Предоставляем современную ледовую арену для сборов по хоккею и фигурному катанию. Удобное расположение рядом с развитой инфраструктурой, комфортные раздевалки и зоны отдыха. Возможность организации индивидуальных условий, включая расписание и дополнительные услуги для вашего удобства!<br><br>

        Так же готовы обсудить с вами индивидуальные условия для проведения сборов, для связи напишите нам на почту или позвоните!<br><br>

        &#9900; На летний период предоставляется сушилка для хранения формы<br>
        &#9900; Комфортабельная гостиница в 5 минутах езды от «Ледового парка»</p>
    </template>
  </Section>
  <Section title_class="uppercase " title="ФОТОГАЛЕРЕЯ"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <img class="w-full rounded-2xl" src="~assets/images/sky/tr1.png" alt="">
        <img class="w-full rounded-2xl" src="~assets/images/sky/tr3.png" alt="">

      </div>
      <img class="w-full rounded-2xl" src="~assets/images/sky/tr2.png" alt="">
    </template>
  </Section>
  <Section title_class="uppercase " title="Почему выбирают нас?"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <FeatureCard image="/square.png" text="Большая площадь ледовой арены: 1456 м2 (26*56)"/>
        <FeatureCard image="/ice.png" text="Высококачественное ледовое покрытие"/>
        <FeatureCard image="/sun.png" text="Яркое освещение всей ледовой арены"/>
        <FeatureCard image="/ski.png" text="Аренда коньков любых размеров"/>
      </div>
    </template>
  </Section>
</template>

<style scoped>

</style>