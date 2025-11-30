<script setup lang="ts">
import ClubCard from "~/components/ClubCard.vue";

useSeoMeta({
  title: 'ICEPARK | Детский хоккей',
})
</script>

<template>
  <div class="container">
    <div class="flex gap-1 items-center opacity-60 mb-4">
      <nuxt-link to="/">Главная</nuxt-link>
      <p>/</p>
      <p>Детский хоккей</p>
    </div>
  </div>
  
  <Section title_class="uppercase" title="СПОРТИВНО-ОЗДОРОВИТЕЛЬНАЯ" colored_title="ГРУППА ПО ХОККЕЮ">
    <template #subtitle>
      <p class="opacity-60 w-full md:w-[60%]">Основа для знакомства детей с хоккеем. Идеальный старт для юных спортсменов в возрасте от 4 до 7 лет.</p>
    </template>
    <template #content>
      <img class="w-full mb-10 rounded-[32px]" src="~assets/images/sky/036.png" alt="СОГ тренировка">
      <div class="opacity-60 w-[80%] leading-7 space-y-6">
        <div>
          <h3 class="text-blue opacity-100 text-lg font-semibold mb-2">Кто занимается в группе СОГ?</h3>
          <p>Спортивно-оздоровительная группа — это основа для знакомства детей с хоккеем. В ней занимаются ребята от 4 до 7 лет, учатся стоять на коньках, работать с клюшкой, узнают основы командной игры.</p>
        </div>
        
        <div>
          <h3 class="text-black opacity-100 text-lg font-semibold mb-2">Где проходят тренировки и по каким дням?</h3>
          <p class="mb-3">Занятия в группе СОГ проходят в спортивном комплексе "Ледовый парк" по адресу: Иваново, пр-т Строителей, 25А. Тренировки проходят 2 раза в неделю и включают в себя работу на льду.</p>
          <div class="bg-gray-800 p-4 rounded-lg">
            <h4 class="text-white opacity-100 font-medium mb-2">Расписание тренировок:</h4>
            <div class="space-y-2">
             <div class="flex justify-between">
    <span class="font-medium text-white">Вторник</span>
    <span class="text-red-400">8.50-9.50 | Лёд</span>
                  </div>
                    <div class="flex justify-between">
                  <span class="font-medium text-white">Суббота</span>
                <span class="text-red-400">9.00-10.00 | Лёд</span>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h3 class="text-black opacity-100 text-lg font-semibold mb-2">Сколько стоят занятия в группе и что нужно для начала тренировок?</h3>
          <p class="mb-3">Стоимость абонемента в группу составляет 3600 рублей в месяц.</p>
          <p class="mb-4">Пробная тренировка - 500 рублей.</p>
          <p class="text-black opacity-100 text-lg font-semibold">Делайте первые шаги на льду с нами!</p>
        </div>
      </div>
    </template>
  </Section>

  <Section title_class="uppercase" title="Запишитесь на первое занятие!">
    <template #content>
      <div class="text-center py-8">
        <p class="text-2xl font-bold mb-4">По телефону: 900-077</p>
        <p class="opacity-60">Мы ждем ваших детей на их первом хоккейном приключении!</p>
      </div>
    </template>
  </Section>

  <Section title_class="uppercase" title="Почему выбирают нас?">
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