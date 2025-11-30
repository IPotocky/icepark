<script setup lang="ts">
import { ref } from 'vue'

const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)

const form = ref({
  name: '',
  phone: '',
  email: '',
  message: ''
})

const submitForm = async () => {
  if (isSubmitting.value) return
  
  isSubmitting.value = true
  showSuccess.value = false
  showError.value = false
  
  try {
    const response = await $fetch('/api/send-email', {
      method: 'POST',
      body: form.value
    })
    
    if (response.success) {
      showSuccess.value = true
      form.value = { name: '', phone: '', email: '', message: '' }
      
      setTimeout(() => {
        showSuccess.value = false
      }, 5000)
    }
    
  } catch (error) {
    console.error('Form submit error:', error)
    showError.value = true
    setTimeout(() => {
      showError.value = false
    }, 5000)
    
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="bg-white rounded-3xl p-8 shadow-xl max-w-md w-full mx-auto border border-gray-100">
    <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">Оставить заявку</h3>
    
    <!-- Уведомления -->
    <div v-if="showSuccess" class="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm text-center">
      ✅ Заявка отправлена! Свяжемся с вами скоро.
    </div>
    
    <div v-if="showError" class="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm text-center">
      ❌ Ошибка отправки. Попробуйте еще раз.
    </div>
    
    <form @submit.prevent="submitForm" class="space-y-4">
      <!-- Имя и телефон в одной строке -->
      <div class="grid grid-cols-2 gap-4">
        <!-- Имя -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Имя *</label>
          <input 
            v-model="form.name"
            type="text" 
            required
            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm bg-gray-50 hover:bg-white"
            placeholder="Ваше имя"
          >
        </div>
        
        <!-- Телефон -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Телефон *</label>
          <input 
            v-model="form.phone"
            type="tel" 
            required
            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm bg-gray-50 hover:bg-white"
            placeholder="+7 (___) ___-__-__"
          >
        </div>
      </div>
      
      <!-- Почта -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input 
          v-model="form.email"
          type="email"
          class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm bg-gray-50 hover:bg-white"
          placeholder="your@email.com"
        >
      </div>
      
      <!-- Запрос -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Запрос *</label>
        <textarea 
          v-model="form.message"
          required
          rows="4"
          class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-sm bg-gray-50 hover:bg-white"
          placeholder="Ваш вопрос или запрос..."
        ></textarea>
      </div>
      
      <!-- Кнопка отправки -->
      <button 
        type="submit"
        :disabled="isSubmitting"
        class="w-full bg-primary hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 text-base flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none"
      >
        <span v-if="isSubmitting" class="animate-spin">⟳</span>
        {{ isSubmitting ? 'Отправка...' : 'Отправить заявку' }}
      </button>
      
      <p class="text-xs text-gray-500 text-center mt-4">
        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
      </p>
    </form>
  </div>
</template>

<style scoped>
input:focus, textarea:focus {
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}
</style>