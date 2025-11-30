<script setup lang="ts">
useSeoMeta({
  title: 'ICEPARK | О нас',
})

// Динамические пути к изображениям
const images = {
  top: '/images/about/top.png',
  polzsogl: '/images/about/polzsogl.png',
  polzsogl1: '/images/about/polzsogl1.png',
  polzsogl2: '/images/about/polzsogl2.png',
  polzsogl3: '/images/about/polzsogl3.png',
  polzsogl4: '/images/about/polzsogl4.png',
  polzsogl5: '/images/about/polzsogl5.png',
  polzsogl6: '/images/about/polzsogl6.png',
  polzsogl7: '/images/about/polzsogl7.png'
}
</script>

<template>
  <div class="container">
    <div class="flex gap-1 items-center opacity-60 mb-4">
      <nuxt-link to="/">Главная</nuxt-link>
      <p>/</p>
      <p>О нас</p>
    </div>
  </div>

  <!-- Секция с основным изображением -->
  <Section title_class="uppercase w-full md:w-[70%] leading-7" title="ЛЕДОВАЯ АРЕНА" colored_title="ICEPARK">
    <template #subtitle>
      <p class="opacity-60 w-full md:w-[60%]">Современная ледовая арена, отвечающая всем мировым стандартам для проведения тренировочной и соревновательной деятельности: как для хоккеистов, так и для фигуристов.</p>
    </template>
    <template #content>
      <!-- Основное изображение -->
      <img class="w-full mb-10" :src="images.top" alt="Ледовая арена ICEPARK">
    </template>
  </Section>


  <Section title="ИНФОРМАЦИЯ О КОМПАНИИ">
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-white rounded-[32px] p-8">
          <p class="mb-9 flex items-center gap-4 font-bold text-3xl">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="14" cy="14" r="14" fill="#268AF5"/>
            </svg>
            Наши реквизиты</p>
          <p class="border-b mb-3 pb-3 opacity-60 font-normal">ИП Бакоян Афанди Мишаевич</p>
          <p class="border-b mb-3 pb-3 opacity-60 font-normal">ИНН 371121210374</p>
          <p class="border-b mb-3 pb-3 opacity-60 font-normal">ОГРНИП 311371121400040</p>
<!--          <p class="border-b mb-3 pb-3 opacity-60 font-normal">Юридический адрес: 153005, г. Иваново, ул. Короткова д. 42”</p>-->
          <p class="   opacity-60 font-normal">Почтовый адрес: 153038, г. Иваново, пр-т Строителей д. 25А</p>


        </div>
        <div class="bg-white rounded-[32px] p-8">
          <p class="mb-9 flex items-center gap-4 font-bold text-3xl">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="14" cy="14" r="14" fill="#268AF5"/>
            </svg>
            Контакты</p>
          <p class="border-b mb-3 pb-3 font-normal"><span class="opacity-60 ">Время работы: </span> ежедневно, с 9:00 до 22:00</p>
          <p class="border-b mb-3 pb-3 font-normal"><span class="opacity-60 ">Наш телефон: </span> <a class="border-b" href="tel:+74932900077">+7 (4932) 90-00-77</a></p>
          <p class="border-b mb-3 pb-3 font-normal"><span class="opacity-60 ">Адрес ледовой арены: </span>просп. Строителей, 25А, Иваново </p>
          <p class="font-normal"><span class="opacity-60 ">Для вопросов и сотрудничества: </span><a class="border-b" href="mailto:icearenaiv@yandex.ru">icearenaiv@yandex.ru</a> </p>
        </div>
      </div>

      
<!-- Блок с документами -->
      <div class="mt-8">
        <h3 class="text-xl font-bold mb-6 text-black">Соглашение об обработке персональных данных</h3>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <!-- Документ 1 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl" 
                alt="Общие положения" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Общие положения</p>
          </div>
          
          <!-- Документ 2 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl1" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl1" 
                alt="Предмет соглашения" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Предмет соглашения</p>
          </div>
          
          <!-- Документ 3 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl2" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl2"
                alt="Регистрация пользователя" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Регистрация пользователя</p>
          </div>
          
          <!-- Документ 4 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl3" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl3" 
                alt="Права и обязанности администратора" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Права и обязанности администратора</p>
          </div>
          
          <!-- Документ 5 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl4" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl4" 
                alt="Права и обязанности пользователя" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Права и обязанности пользователя</p>
          </div>
          
          <!-- Документ 6 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl5" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl5" 
                alt="Ответственность сторон" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Ответственность сторон</p>
          </div>
          
          <!-- Документ 7 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl6" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl6" 
                alt="Ограничение ответственности администратора" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Ограничение ответственности администратора</p>
          </div>
          
          <!-- Документ 8 -->
          <div class="text-center bg-white rounded-[32px] p-6 flex flex-col h-full">
            <a :href="images.polzsogl7" target="_blank" class="block flex-1">
              <img 
                :src="images.polzsogl7" 
                alt="Согласие на обработку" 
                class="rounded-lg border-2 border-gray-300 shadow-lg mx-auto max-w-full h-48 object-cover w-full hover:border-blue-500 transition-colors"
              >
            </a>
            <p class="text-gray-400 mt-4 flex-shrink-0">Согласие на обработку персональных данных</p>
          </div>
        </div>
        
        <p class="text-gray-400 text-center mt-6 text-sm">
          Нажмите на изображение, чтобы открыть документ в полном размере в новой вкладке
        </p>
      </div>
    </template>
  </Section>
</template>