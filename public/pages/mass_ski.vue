<script setup lang="ts">
useSeoMeta({
  title: 'ICEPARK | Массовые катания на льду',
})
</script>

<template>
  <div class="container">
    <div class="flex gap-1 items-center opacity-60 mb-4">
      <nuxt-link to="/">Главная</nuxt-link>
      <p>/</p>
      <p>Массовые катания на льду</p>
    </div>
  </div>
  
  <Section title_class="uppercase" title="МАССОВЫЕ КАТАНИЯ НА " colored_title="ЛЬДУ">
    <template #subtitle>
      <p class="opacity-60 w-full md:w-[70%]">
        Новый современный спортивный комплекс «Ледовый парк» приглашает всех на массовые катания! Идеальное ледовое покрытие, большая площадка, уютное освещение и приятная музыка создадут атмосферу легкости и праздника.
        <br><br>
        Удобный график работы и расположения арены отлично подходят для занятий спортом и для отдыха. Массовое катание станет прекрасным корпоративным или праздничным времяпрепровождением!
        Мы ждем Вас в любое время года – круглый год!
      </p>
    </template>
    
    <template #content>
      <div class="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <a href="/rules.docx" download target="_blank" rel="noopener noreferrer">
          <Button fluid size="large" class="!rounded-xl" label="Правила посещения Ледовой Арены"/>
        </a>
      </div>
      
      <!-- Актуальное расписание -->
<div class="mb-10">
  <img 
    class="w-full rounded-[32px]" 
    src="/ras.png" 
    alt="Актуальное расписание массовых катаний"
  />
  <p class="text-center opacity-60 mt-2 text-sm">
    Расписание обновляется каждый понедельник после 14:00
  </p>
</div>

      <p class="opacity-60 w-full md:w-[70%] leading-7">
        Арена – это прекрасное место для отдыха в компании друзей или семьи. Вы можете взять коньки в прокат или прийти со своими, также есть профессиональная заточка коньков.
        В нашем комплексе проводятся не только катания, есть масса других развлечений на любой вкус и возраст.
      </p>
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