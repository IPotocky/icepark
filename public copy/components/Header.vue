<script setup lang="ts">
const mobileMenu = ref(false)
const need_white = ref(false)
const route = useRoute()
console.log(route)

watch(
    () => route.fullPath,
    (newPath, oldPath) => {
      newPath ==='/' ? need_white.value = false : need_white.value = true
      mobileMenu.value = false
    },
    { immediate: true }
);
</script>

<template>
  <header class="pt-6">
    <div class="container-big">
      <div id="top" class="w-full">
        
        <div class="bg-gradient-to-r from-primary to-blue-600 shadow-lg rounded-[20px] mx-auto max-w-[100%]">
          <div :class="need_white ? 'bg-white rounded-[20px] flex items-center justify-between py-3 px-6' : 'bg-white/10 backdrop-blur-sm rounded-[20px] flex items-center justify-between py-4 px-6'">
            <!-- Логотип -->
            <nuxt-link to="/" class="flex-shrink-0">
              <img src="~assets/images/logo.png" alt="ICEPARK" class="h-24">
            </nuxt-link>

            <!-- Навигация - занимает все доступное пространство -->
            <div class="hidden lg:flex items-center justify-between gap-2 flex-1 mx-8">
              <nuxt-link 
                exact-active-class="text-primary font-semibold" 
                :class="need_white ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-200'" 
                class="text-sm transition-colors whitespace-nowrap flex-1 text-center px-2 uppercase" 
                to="/mass_ski"
              >
                МАССОВЫЕ КАТАНИЯ
              </nuxt-link>
              <nuxt-link 
                exact-active-class="text-primary font-semibold" 
                :class="need_white ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-200'" 
                class="text-sm transition-colors whitespace-nowrap flex-1 text-center px-2 uppercase" 
                to="/traning"
              >
                ТРЕНИРОВОЧНЫЕ СБОРЫ
              </nuxt-link>
              <nuxt-link 
                exact-active-class="text-primary font-semibold" 
                :class="need_white ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-200'" 
                class="text-sm transition-colors whitespace-nowrap flex-1 text-center px-2 uppercase" 
                to="/gum"
              >
                ТРЕНАЖЕРНЫЙ ЗАЛ
              </nuxt-link>
              <nuxt-link 
                exact-active-class="text-primary font-semibold" 
                :class="need_white ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-200'" 
                class="text-sm transition-colors whitespace-nowrap flex-1 text-center px-2 uppercase" 
                to="/ski"
              >
                ФИГУРНОЕ КАТАНИЕ
              </nuxt-link>
              <nuxt-link 
                exact-active-class="text-primary font-semibold" 
                :class="need_white ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-200'" 
                class="text-sm transition-colors whitespace-nowrap flex-1 text-center px-2 uppercase" 
                to="/kids-hockey"
              >
                ДЕТСКИЙ ХОККЕЙ
              </nuxt-link>
              <nuxt-link 
                exact-active-class="text-primary font-semibold" 
                :class="need_white ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-200'" 
                class="text-sm transition-colors whitespace-nowrap flex-1 text-center px-2 uppercase" 
                to="/throw_zone"
              >
                БРОСКОВАЯ ЗОНА
              </nuxt-link>
              <nuxt-link 
                exact-active-class="text-primary font-semibold" 
                :class="need_white ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-200'" 
                class="text-sm transition-colors whitespace-nowrap flex-1 text-center px-2 uppercase" 
                to="/about"
              >
                О НАС
              </nuxt-link>
            </div>

            <!-- Телефоны и кнопка -->
            <div class="hidden lg:flex flex-col items-end gap-3 flex-shrink-0">
              <!-- Номера телефонов с бордерами -->
              <div class="flex flex-col items-end gap-2">
                <a 
                  href="tel:+74932900077" 
                  :class="need_white 
                    ? 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary hover:bg-gray-50' 
                    : 'border-white/50 text-white hover:border-white hover:bg-white/20'" 
                  class="text-sm font-semibold transition-all duration-300 border rounded-lg px-3 py-1"
                >
                  +7 (4932) 90-00-77
                </a>
                <a 
                  href="tel:89010300732" 
                  :class="need_white 
                    ? 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary hover:bg-gray-50' 
                    : 'border-white/50 text-white hover:border-white hover:bg-white/20'" 
                  class="text-sm font-semibold transition-all duration-300 border rounded-lg px-3 py-1"
                >
                  8-901-030-07-32
                </a>
              </div>
              
              <!-- Кнопка с эффектом при наведении -->
              <a href="https://lime.icepark37.ru/shop/shop-purchase-widget/1" target="_blank">
                <Button 
                  fluid 
                  rounded 
                  :severity="need_white ? 'primary' : 'secondary'" 
                  size="small" 
                  label="КУПИТЬ БИЛЕТ"
                  class="uppercase font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                />
              </a>
            </div>

            <Button text class="inline-flex lg:!hidden flex-shrink-0" size="small" :icon="need_white ? 'pi pi-bars' : 'pi pi-bars'" @click="mobileMenu = true" />
          </div>
        </div>

      </div>
    </div>
  </header>

  <Drawer v-model:visible="mobileMenu" header=" " position="right">
    <div class="flex flex-col items-start gap-6">
      <nuxt-link exact-active-class="text-primary uppercase" to="/mass_ski">МАССОВЫЕ КАТАНИЯ</nuxt-link>
      <nuxt-link exact-active-class="text-primary uppercase" to="/traning">ТРЕНИРОВОЧНЫЕ СБОРЫ</nuxt-link>
      <nuxt-link exact-active-class="text-primary uppercase" to="/gum">ТРЕНАЖЕРНЫЙ ЗАЛ</nuxt-link>
      <nuxt-link exact-active-class="text-primary uppercase" to="/ski">ФИГУРНОЕ КАТАНИЕ</nuxt-link>
      <nuxt-link exact-active-class="text-primary uppercase" to="/hokey">ХОККЕЙ</nuxt-link>
      <nuxt-link exact-active-class="text-primary uppercase" to="/throw_zone">БРОСКОВАЯ ЗОНА</nuxt-link>
      <nuxt-link exact-active-class="text-primary uppercase" to="/about">О НАС</nuxt-link>
      
      <div class="flex flex-col items-start gap-2 w-full">
        <a href="tel:+74932900077" class="w-full">
          <Button fluid outlined rounded severity="primary" label="+7 (4932) 90-00-77" class="uppercase" />
        </a>
        <a href="tel:89010300732" class="w-full">
          <Button fluid outlined rounded severity="primary" label="8-901-030-07-32" class="uppercase" />
        </a>
      </div>
      
      <a class="w-full" href="https://wa.me/+79280675112" target="_blank">
        <Button fluid rounded severity="primary" label="КУПИТЬ БИЛЕТ" class="uppercase font-bold" />
      </a>
    </div>
  </Drawer>
</template>