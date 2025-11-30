<script setup lang="ts">

import FeatureCard from "~/components/FeatureCard.vue";
useSeoMeta({
  title: 'ICEPARK | Тренажерный зал',
})
</script>

<template>
  <div class="container">
    <div class=" flex gap-1 items-center opacity-60 mb-4">
      <nuxt-link to="/">Главная</nuxt-link>
      <p>/</p>
      <p >Тренажерный зал</p>
    </div>
  </div>
  <Section title_class="uppercase w-full md:w-[70%] leading-7" title="Тренажерный зал ICE GYM,
где цели становятся"  colored_title="реальностью">
    <template #subtitle>
      <p class="opacity-60 w-full md:w-[60%]">Современный тренажерный зал в «Ледовом Парке» оснащенный новейшим оборудованием, предлагает комфортные условия для тренировок и широкий выбор занятий, чтобы вы могли эффективно достичь своих целей в фитнесе!</p>

    </template>
    <template #content>
      <img class="w-full mb-10 rounded-[32px]" src="~assets/images/gym/top.png" alt="">

    </template>
  </Section>
  <Section title_class="uppercase " title="Моменты из жизни Зала"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <img class="w-full rounded-2xl" src="~assets/images/gym/1.png" alt="">
        <img class="w-full rounded-2xl" src="~assets/images/gym/2.png" alt="">
        <img class="w-full rounded-2xl" src="~assets/images/gym/3.png" alt="">
        <img class="w-full rounded-2xl" src="~assets/images/gym/4.png" alt="">


      </div>
    </template>
  </Section>
  <Section title_class="uppercase " title="Почему выбирают нас?"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <FeatureCard text="Самостоятельные или персональные тренировки с тренером" image="/star.png"/>
        <FeatureCard text="Профессиональное оборудование от ведущих фирм" image="/gym.png"/>
        <FeatureCard text="Зона с хореографическим станком" image="/dance.png"/>
        <FeatureCard text="Комфортные раздевалки с душевыми" image="/shower.png"/>
        <FeatureCard text="250 м2 спортивного пространства" image="/square.png"/>
        <FeatureCard text="Проветриваемое помещение с комфортной температурой " image="/wind.png"/>
        <FeatureCard text="Зона для кардио и жиросжигающих тренировок" image="/velo.png"/>
      </div>
    </template>
  </Section>
  <Section title_class="uppercase " title="ТАРИФЫ И УСЛУГИ"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Tariff title="Разовое<br>посещение" text="Для ознакомления с залом или самостоятельных посещений" price="370"/>
        <Tariff title="Абонемент на 12 посещений" text="Сроком действия на 1 месяц, каждое посещение не более 2 часов" price="2590"/>
        <Tariff title="Безлимитный абонемент на месяц" text="Полностью безлимитный, для регулярных тренировок" price="3590"/>
        <div class="hidden lg:block"></div>
        <div class="hidden lg:block"></div>
        <Tariff title="1 персональное занятие с тренером" text="Включая цену за посещение спортивного зала" price="1370"/>
        <Tariff title="4 персональных занятия с тренером" text="Срок действия 2 недели" price="5100"/>
        <Tariff title="8 персональных занятия с тренером" text="Срок действия 1 месяц" price="8700"/>
      </div>
    </template>
  </Section>
  <Section title_class="uppercase " title="Режим работы зала"  >
    <template #subtitle>
      <p class="opacity-60 w-full md:w-[60%]">Мы работаем каждый день, чтобы вы могли заниматься в удобное для вас время</p>
    </template>
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="col-span-1">
          <div class="bg-white rounded-[32px] p-8 flex flex-col items-start justify-between">
            <p class="font-extrabold text-xl">Понедельник – Воскресенье</p>
            <p class="font-extrabold text-5xl text-primary">09:00 – 21:00</p>
          </div>
        </div>
        <div class="col-span-2">
          <div class="bg-white rounded-[32px] p-8 grid grid-cols-1 md:grid-cols-2   relative">
            <div class="hidden md:block">
              <img class="absolute bottom-0 left-0 " src="~assets/images/gym/bottom.png" alt="">
            </div>
            <div >
              <p class="mb-4 ">Мы всегда рады видеть вас! Приходите в любое удобное время — наш зал открыт каждый день, чтобы вы могли тренироваться и достигать своих целей!</p>
              <a href="tel:+74932900077">
                <Button rounded fluid label="Записаться"/>
              </a>

            </div>

          </div>
        </div>
      </div>
    </template>

  </Section>

</template>

<style scoped>

</style>