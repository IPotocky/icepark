<script setup lang="ts">
useSeoMeta({
  title: 'ICEPARK | Бросковая зона',
})
</script>

<template>
  <div class="container">
    <div class=" flex gap-1 items-center opacity-60 mb-4">
      <nuxt-link to="/">Главная</nuxt-link>
      <p>/</p>
      <p >Бросковая зона</p>
    </div>
  </div>
  <Section title_class="uppercase " title="Бросковая зона для"  colored_title="хоккеистов">
    <template #subtitle>
      <p class="opacity-60 w-full md:w-[60%]">
        Помещение 60 кВ.м., тренировочные хоккейные ворота, пазловый синтетический лед, заградительные сетки, шайбы в вашем распоряжении. Для вашего удобства бросковая оснащена раздевалкой.<br><br>

        Хоккеисты могут оттачивать мастерство владения клюшкой, правильную постановку рук и тела при броске, пас и подкидку, кистевые, щелчки и многое другое.<br><br>

        Свободные окна и условия занятий можно уточнить у администратора по указанным контактам!</p>

    </template>
    <template #content>
      <img class="w-full mb-10 rounded-[32px]" src="../assets/images/sky/broskovaya.png" alt="">
      <p class="opacity-60 w-[80%] leading-7">
        Плюсы занятия хоккеем:<br><br>
        &#9900;Физическая подготовка: Развивает силу, выносливость, скорость, ловкость и координацию движений.<br>
        &#9900;Командная работа: Учит взаимодействию, поддержке и ответственности за общий результат.<br>
        &#9900;Психологическая устойчивость: Помогает справляться с напряжением, развивает характер, смелость и настойчивость.<br>
        &#9900;Реакция и тактика: Улучшает быстроту реакции, аналитическое мышление и стратегические навыки.<br>
        &#9900;Социальные связи: Способствует завязыванию дружбы и укреплению командного духа.<br>
        &#9900;Дисциплина: Формирует организованность, целеустремленность и трудолюбие.<br>
        &#9900;Энергия и драйв: Заряжает адреналином, дарит яркие эмоции и удовольствие от игры.

      </p>

    </template>
  </Section>
  <Section title_class="uppercase " title="ФОТОГАЛЕРЕЯ"  >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <img class="w-full rounded-2xl" src="~assets/images/sky/th1.png" alt="">
        <img class="w-full rounded-2xl" src="~assets/images/sky/th2.png" alt="">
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