import Aura from '@primevue/themes/aura';
import { fileURLToPath } from 'url'

export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    "@nuxtjs/tailwindcss",
    "@primevue/nuxt-module",
    'nuxt-swiper',
    'nuxt-marquee',
  ],

  css: [
      '~/assets/styles/tailwind.css',
      '~/assets/styles/vars.css',
      '~/assets/styles/sass/style.sass',
      'primeicons/primeicons.css',
  ],
  ssr: false,

  primevue: {
    autoImport: true,
    importTheme: { from: '~/themes/theme.js' },
  },

  runtimeConfig: {
    yandexEmail: 'Icearenaiv@yandex.ru',
    yandexPassword: 'hemrhlkfzlioligc',
    targetEmail: 'Icearenaiv@yandex.ru',
    
    public: {
      APIURL: 'http://127.0.0.1:8000',
      //APIURL: 'https://felfri.ru',
    }
  },

  nitro: {
    routeRules: {
      '/ras.png': {
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache', 
          'Expires': '0'
        }
      }
    }
  },

  compatibilityDate: '2024-11-28',
})