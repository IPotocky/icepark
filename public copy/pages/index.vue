<script setup lang="ts">
import SliderBtnNext from "~/components/SliderBtnNext.vue";
import ServiceCardWhite from "~/components/ServiceCardWhite.vue";
import ServiceCardBlue from "~/components/Slide/ServiceCardBlue.vue";
import FeedbackForm from "~/components/FeedbackForm.vue";
import { navigateTo } from '#app'

const images = [
  {itemImageSrc: 'https://placehold.co/1920x800'},
  {itemImageSrc: 'https://placehold.co/1920x801'},
]
const swiper2 = ref(null)
const swiper2_slider = useSwiper(swiper2)

const deliveryOptions = [
  {title:'Направить запрос на сотрудничество',text:'Вы отправляете необходимые документы на электронную почту meridian@bk.ru, которые мы рассмотрим в индивидуальном порядке и свяжемся с вами и назначим встречу'},
  {title:'Провести переговоры',text:'После рассмотрения документации мы приглашаем вас в офис для обсуждения подробных условий и подписания агентского договора'},
  {title:'Заключить договор о партнерстве',text:'За многолетние годы работы нашими партнерами стали лидирующие компании производители напитков РФ и стран зарубежья.'},
]
const faq_items = [
  {q:'Какое время работы у Ледовой арены?',a:'Время работы: ежедневно с 9:00 - 22:00'},
  {q:'Есть ли аренда коньков?',a:'Да, есть, стоимость обозначена в нашем прайс листе'},
]

useSeoMeta({
  title: 'ICEPARK | Массовые катания, тренировки и аренда льда – всё в одном месте',
})
</script>

<template>
  <section>
    <div class="container-big">
      <div class="mt-1"></div>
    </div>
  </section>
  
  <section>
    <div class="container-big">
      <!-- Основной баннер -->
      <div class="bg-[url('/offer.jpg')] bg-no-repeat bg-center sm:bg-right bg-cover p-10 md:p-20 rounded-xl mb-5">
        <div class="max-w-4xl">
          <div class="bg-white rounded-xl p-6 flex items-center justify-between mb-20 md:mb-36 flex-wrap">
            <div class="">
              <svg class="mb-2" width="42" height="28" viewBox="0 0 42 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle opacity="0.5" cx="10" cy="14" r="10" fill="#268AF5"/>
                <circle cx="28" cy="14" r="12" fill="#268AF5" stroke="white" stroke-width="4"/>
              </svg>
              <p class="font-normal text-xl md:text-2xl leading-6 w-full md:w-10/12">Массовые катания, тренировки и аренда льда – всё в одном месте</p>
            </div>
            <img src="~assets/images/offer_dec.png" alt="">
          </div>
          <div class="">
            <h1 class="font-black text-white uppercase text-3xl md:text-7xl mb-6">ЛЕДОВЫЙ ПАРК - место для спорта и отдыха</h1>
            <div class="flex items-center gap-4 flex-wrap">
              <a class="grow block" href="https://lime.icepark37.ru/shop/shop-purchase-widget/1" target="_blank">
                <Button class="w-full" size="large" rounded severity="secondary" label="Купить билет" />
              </a>
              <Button class="grow" @click="navigateTo('/mass_ski')" size="large" rounded severity="primary" label="Расписание" />
              <Button class="grow" @click="navigateTo('/ski')" size="large" rounded severity="primary" label="Записать ребенка на секцию" />
            </div>
          </div>
        </div>
      </div>

      <!-- Бегущая строка -->
      <NuxtMarquee class="bg-primary rounded-xl py-4 mb-8" :speed="10" auto-fill>
        <div class="flex items-center gap-4 pr-4">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.02697 1.10432C8.27015 0.0785601 9.72985 0.0785637 9.97303 1.10432L10.4899 3.2846C10.6472 3.94797 11.4076 4.26294 11.9879 3.90507L13.8951 2.72887C14.7923 2.17551 15.8245 3.20767 15.2711 4.10495L14.0949 6.01213C13.7371 6.59241 14.052 7.35281 14.7154 7.51008L16.8957 8.02697C17.9214 8.27015 17.9214 9.72985 16.8957 9.97303L14.7154 10.4899C14.052 10.6472 13.7371 11.4076 14.0949 11.9879L15.2711 13.8951C15.8245 14.7923 14.7923 15.8245 13.8951 15.2711L11.9879 14.0949C11.4076 13.7371 10.6472 14.052 10.4899 14.7154L9.97303 16.8957C9.72985 17.9214 8.27015 17.9214 8.02697 16.8957L7.51008 14.7154C7.35281 14.052 6.59241 13.7371 6.01213 14.0949L4.10495 15.2711C3.20767 15.8245 2.17551 14.7923 2.72888 13.8951L3.90507 11.9879C4.26294 11.4076 3.94797 10.6472 3.2846 10.4899L1.10432 9.97303C0.0785601 9.72985 0.0785637 8.27015 1.10432 8.02697L3.2846 7.51008C3.94797 7.35281 4.26294 6.59241 3.90507 6.01213L2.72888 4.10495C2.17551 3.20767 3.20767 2.17551 4.10495 2.72888L6.01213 3.90507C6.59241 4.26294 7.35281 3.94797 7.51008 3.2846L8.02697 1.10432Z" fill="white"/>
          </svg>
          <p class="text-lg uppercase text-white">новая услуга: обучаем детей кататься на коньках</p>
        </div>
      </NuxtMarquee>

      <!-- Форма обратной связи -->
      <div class="flex justify-center mb-8">
        <div class="w-full md:w-1/3 bg-white rounded-2xl p-8 shadow-lg">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>

  <Section title="Наши " colored_title="услуги" >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
        <ServiceCardBlue title="Массовые катания"
                         text="Организация массовых катаний на ледовой арене как для взрослых, так и для детей, со всеми удобствами!"
                         :tags="['Для взрослых','Для детей']"
                         image="/service_card_2.png"
                         link="/mass_ski"
        />
        <ServiceCardWhite title="Тренажерный зал ICE GYM"
                          text="Современный зал с удобными тренажерами для эффективных и комфортных тренировок!"
                          :tags="['Для взрослых']"
                          image="/service_card_1.png"
                          link="/gum"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <ServiceCardWhite title="Детский хоккей"
                          text="Профессиональные тренировки по хоккею: техника, скорость, выносливость, командная игра!"
                          :tags="['Для взрослых','Для детей']"
                          image="/service_card_3.png"
                          link="/kids-hockey"
        />
        <ServiceCardBlue title="Фигурное катание"
                         text="Занятия по фигурному катанию: грация, техника, баланс, сила и красота!"
                         :tags="['Для взрослых','Для детей']"
                         image="/service_card_4.png"
                         link="/ski"
        />
        <ServiceCardBlue title="Бросковая зона"
                         text="Идеально подходит для оттачивания мастерства владения клюшкой и всех хоккейных движений!"
                         :tags="['Для взрослых','Для детей']"
                         image="/service_card_5.png"
                         link="/ski"
        />
      </div>
    </template>
  </Section>

  <Section title="Что делает" colored_title="нашу арену особенной?" :title_2_lines="true">
    <template #content>
      <ClientOnly>
        <swiper-container ref="swiper1">
          <swiper-slide>
            <SlideFirst/>
          </swiper-slide>
          <swiper-slide>
            <SlideFirst/>
          </swiper-slide>
        </swiper-container>
      </ClientOnly>
    </template>
  </Section>

  <Section title="Моменты" colored_title="из жизни арены" :title_2_lines="true">
    <template #extra>
      <div class="flex gap-4">
        <SliderBtnPrev @click="swiper2_slider.prev()"/>
        <SliderBtnNext @click="swiper2_slider.next()"/>
      </div>
    </template>
    <template #content>
      <ClientOnly>
        <swiper-container ref="swiper2" :breakpoints="{
          '320': {
            slidesPerView: 1.5,
            spaceBetween: 10,
            centeredSlides:true
          },
          '640': {
            slidesPerView: 2,
            spaceBetween: 10,
            centeredSlides:false
          },
          '1024': {
            slidesPerView: 3,
            spaceBetween: 10,
            centeredSlides:false
          }
        }">
          <swiper-slide>
            <img src="~assets/images/slide/image.jpg" alt="">
          </swiper-slide>
          <swiper-slide>
            <img src="~assets/images/slide/image-1.jpg" alt="">
          </swiper-slide>
          <swiper-slide>
            <img src="~assets/images/slide/image-2.jpg" alt="">
          </swiper-slide>
          <swiper-slide>
            <img src="~assets/images/slide/image-2.jpg" alt="">
          </swiper-slide>
        </swiper-container>
      </ClientOnly>
    </template>
  </Section>

  <Section title="Что пишут" colored_title="о нас" >
    <template #content>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Feedback
            :rating="5"
            text="Классное место, очень понравилось.Площадь большая.Ледовый парк – это отличное место для активного отдыха и развлечений. Каток предлагает возможность покататься на коньках в уютной атмосфере. Важно отметить, что парк часто поддерживает чистоту и безопасность, что приятно для посетителей. В целом, ледовый парк – замечательное место для семейного времяпрепровождения и активного досуга!"
            from="Софа, 5 ноября 2024"
        />
        <Feedback
            :rating="5"
            text="Отличное место, хорошо залит лед. Можно кататься со своими коньками, или можно взять на прокат. Персонал очень добрый, если возникают вопросы-помогают. Чисто, есть парковка, что очень удобно. Важно, что катание по сеансам, так как там занимаются фигуристы и хоккеисты, для массового катания есть отдельные сеансы, такие, как диско лед с музыкой."
            from="Софья Мосолова, 14 сентября 2024"
        />
        <Feedback
            :rating="5"
            text="Очень хороший центр, есть и ледовая арена. Занятие по фигурному катанию. Спортивный зал, хоккей,и многое другое. Я катался на коньках там, не один раз. Спасибо, что стараетесь для нас, любим вас Ледовый Парк ❤️"
            from="Александр Китаев, 12 ноября 2024"
        />
        <Feedback
            :rating="5"
            text="Хороший каток, очень нравится посещать его. персонал приветливый и отзывчивый. Парковка возле здания, конечно, маловата, часто парковаться негде, но рядом большой ТЦ Ясень, там всегда есть место."
            from="Анастасия, 12 января 2025"
        />
      </div>
    </template>
  </Section>
</template>

<style scoped>

</style>