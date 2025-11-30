<script setup lang="ts">
useSeoMeta({
  title: 'ICEPARK | Фигурное катание',
})
</script>

<template>
  <div class="container">
    <div class=" flex gap-1 items-center opacity-60 mb-4">
      <nuxt-link to="/">Главная</nuxt-link>
      <p>/</p>
      <p >Фигурное катание</p>
    </div>
  </div>
  <Section title_class="uppercase " title="СЕКЦИЯ:"  colored_title="ФИГУРНОЕ КАТАНИЕ">
    <template #subtitle>
      <p class="opacity-60 w-full md:w-[60%]">
        Открыт набор девочек и мальчиков от 3х лет в школу фигурного катания в "Ледовом парке"!

      </p>

    </template>
    <template #content>
      <img class="w-full mb-8 rounded-[32px]" src="~assets/images/sky/top.png" alt="">
      <div class="mb-8">
        <a href="/program.pdf" download target="_blank">
          <Button fluid size="large" class="!rounded-xl" label="Скачать программу обучения"/>
        </a>
      </div>
      <p class="opacity-60  leading-7">
        &#9900;Почему именно именно фигурное катание?<br>
        &#9900;Что это даст ребенку?<br>
        &#9900;Мы предлагаем возможность научиться уверенно кататься на коньках и профессиональный подход к ученикам разного возраста и степени подготовки.<br>
        &#9900;Занятия на катке позволяют освоить это одновременно прекрасное и сложное искусство, развивая координацию движений, чувство равновесия, умение красиво и грациозно двигаться на льду под музыкальное сопровождение.<br>
        &#9900;Занятия проводят профессиональные тренера с большим международным опытом!
      </p>
    </template>

  </Section>
  <Section title_class="uppercase " title="ФОТОГАЛЕРЕЯ"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <img class="w-full rounded-2xl" src="~assets/images/sky/1.png" alt="">
        <img class="w-full rounded-2xl" src="~assets/images/sky/2.png" alt="">
      </div>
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