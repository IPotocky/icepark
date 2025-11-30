<script setup lang="ts">

</script>

<template>
  <footer>

    <div class="container">
      <iframe class="mb-4" src="https://yandex.ru/map-widget/v1/?um=constructor%3A9b833c89d803b92a16800be54d19726353a1d5b7656b75ba677729c728abbbf5&amp;source=constructor" width="100%" height="400" frameborder="0"></iframe>
      <div class="bg-black text-white p-8 grid grid-cols-12 rounded-t-xl gap-4">
        <div class="col-span-2">
          <nuxt-link to="/">
            <img src="~assets/images/logo.png" alt="" >
          </nuxt-link>
        </div>
        <div class="col-span-10">
          <div class="hidden lg:flex items-center gap-4 mb-12">
<!--            <nuxt-link exact-active-class="text-primary  " to="/">Главная </nuxt-link>-->
            <nuxt-link exact-active-class="text-primary  " class="text-sm" to="/traning">Тренировочные сборы </nuxt-link>
            <nuxt-link exact-active-class="text-primary  " class="text-sm" to="/gum">Тренажерный зал</nuxt-link>
            <nuxt-link exact-active-class="text-primary " class="text-sm" to="/ski">Фигурное катание</nuxt-link>
            <nuxt-link exact-active-class="text-primary " class="text-sm" to="/mass_ski">Массовые катания</nuxt-link>
            <nuxt-link exact-active-class="text-primary " class="text-sm" to="/hokey">Хоккей</nuxt-link>
            <nuxt-link exact-active-class="text-primary " class="text-sm" to="/throw_zone">Бросковая зона</nuxt-link>
            <nuxt-link exact-active-class="text-primary " class="text-sm" to="/about">О нас</nuxt-link>
            <div class="flex-grow hidden lg:flex justify-end">
              <a href="#top">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 24C0 10.7452 10.7452 0 24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24Z" fill="#17191D"/>
                  <path d="M23.913 16.4219C24.0781 16.4221 24.2431 16.4804 24.3752 16.597L30.7101 22.188C30.9999 22.4438 31.0275 22.8862 30.7717 23.176C30.5159 23.4659 30.0735 23.4935 29.7837 23.2377L24.6109 18.6723V29.6219C24.6109 30.0085 24.2975 30.3219 23.9109 30.3219C23.5243 30.3219 23.2109 30.0085 23.2109 29.6219V18.7027L18.2171 23.2314C17.9307 23.4911 17.4881 23.4695 17.2283 23.1831C16.9686 22.8967 16.9903 22.454 17.2766 22.1943L23.4174 16.6255C23.5439 16.4996 23.7184 16.4219 23.9109 16.4219L23.913 16.4219Z" fill="white"/>
                </svg>
              </a>

            </div>


          </div>
          <div class="flex-col md:flex-row flex gap-4 md:gap-10 mb-12">
            <div class="flex flex-col gap-2">
              <p class="bold">Контакты</p>
              <a class="text-sm opacity-60 font-normal" href="tel:+7 (4932) 90-00-77">+7 (4932) 90-00-77</a>
              <a class="text-sm opacity-60 font-normal" href="mailto:icearenaiv@yandex.ru">icearenaiv@yandex.ru</a>
            </div>
            <div class="flex flex-col gap-2">
              <p class="bold">Время работы</p>
              <p class="text-sm opacity-60 font-normal" >Ледовая Арена</p>
              <p class="text-sm opacity-60 font-normal" >Ежедневно 9:00 - 22:00</p>
            </div>
            <div class="flex flex-col gap-2">
              <p class="bold opacity-0">Время работы</p>
              <p class="text-sm opacity-60 font-normal" >Тренажерный зал</p>
              <p class="text-sm opacity-60 font-normal" >Ежедневно 9:00 - 21:00</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between">
            <p class="text-sm opacity-60 font-normal">ИП Бакоян Афанди Мишаевич<br>ИНН 371121210374</p>

          </div>
        </div>





      <div class="">

      </div>
      </div>

    </div>
  </footer>
</template>

<style scoped>

</style>