<template>
  <div class="contact-form">
    <form @submit.prevent="submitForm" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label for="name" class="form-label">Имя *</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            class="form-input"
            :class="{ 'input-error': errors.name }"
            placeholder="Ваше имя"
          />
          <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <label for="phone" class="form-label">Телефон *</label>
          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            required
            class="form-input"
            :class="{ 'input-error': errors.phone }"
            placeholder="+7 (___) ___-__-__"
            @input="formatPhone"
          />
          <span v-if="errors.phone" class="error-text">{{ errors.phone }}</span>
        </div>
      </div>

      <div class="form-group">
        <label for="email" class="form-label">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="form-input"
          :class="{ 'input-error': errors.email }"
          placeholder="your@email.com"
        />
        <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label for="message" class="form-label">Сообщение</label>
        <textarea
          id="message"
          v-model="form.message"
          rows="4"
          class="form-textarea"
          :class="{ 'input-error': errors.message }"
          placeholder="Расскажите о вашем вопросе..."
        ></textarea>
        <span v-if="errors.message" class="error-text">{{ errors.message }}</span>
      </div>

      <button 
        type="submit" 
        :disabled="loading"
        class="submit-button w-full"
        :class="{ 'loading': loading }"
      >
        <span v-if="!loading" class="flex items-center justify-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          Отправить сообщение
        </span>
        <span v-else class="loading-text flex items-center justify-center gap-2">
          <svg class="spinner w-5 h-5" viewBox="0 0 50 50">
            <circle cx="25" cy="25" r="20" fill="none" stroke-width="5"></circle>
          </svg>
          Отправка...
        </span>
      </button>

      <div v-if="successMessage" class="message-success">
        <svg class="success-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        {{ successMessage }}
      </div>

      <div v-if="errorMessage" class="message-error">
        <svg class="error-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
        {{ errorMessage }}
      </div>
    </form>
  </div>
</template>

<script setup>
const form = reactive({
  name: '',
  phone: '',
  email: '',
  message: ''
});

const errors = reactive({});
const loading = ref(false);
const successMessage = ref('');
const errorMessage = ref('');

const formatPhone = (event) => {
  let value = event.target.value.replace(/\D/g, '');
  if (value.startsWith('7') || value.startsWith('8')) {
    value = value.substring(1);
  }
  
  let formattedValue = '+7 ';
  if (value.length > 0) {
    formattedValue += '(' + value.substring(0, 3);
  }
  if (value.length > 3) {
    formattedValue += ') ' + value.substring(3, 6);
  }
  if (value.length > 6) {
    formattedValue += '-' + value.substring(6, 8);
  }
  if (value.length > 8) {
    formattedValue += '-' + value.substring(8, 10);
  }
  
  form.phone = formattedValue;
};

const validateForm = () => {
  Object.keys(errors).forEach(key => delete errors[key]);

  if (!form.name.trim()) {
    errors.name = 'Пожалуйста, введите ваше имя';
  }

  if (!form.phone.trim()) {
    errors.phone = 'Пожалуйста, введите ваш телефон';
  } else if (form.phone.replace(/\D/g, '').length < 11) {
    errors.phone = 'Введите корректный номер телефона';
  }

  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Введите корректный email адрес';
  }

  return Object.keys(errors).length === 0;
};

const submitForm = async () => {
  if (!validateForm()) return;

  loading.value = true;
  successMessage.value = '';
  errorMessage.value = '';

  try {
    const response = await $fetch('/api/send-email', {
      method: 'POST',
      body: {
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: form.message,
        date: new Date().toLocaleString('ru-RU'),
        source: 'Главная страница'
      }
    });

    successMessage.value = 'Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.';
    
    // Очищаем форму
    Object.keys(form).forEach(key => {
      form[key] = '';
    });

  } catch (error) {
    console.error('Error sending form:', error);
    errorMessage.value = 'Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз или свяжитесь с нами по телефону.';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #374151;
  font-size: 0.95rem;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: #f9fafb;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #268AF5;
  background: white;
  box-shadow: 0 0 0 3px rgba(38, 138, 245, 0.1);
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: #9ca3af;
}

.input-error {
  border-color: #ef4444 !important;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
}

.error-text {
  display: block;
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
}

.submit-button {
  background: linear-gradient(135deg, #268AF5 0%, #1e40af 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(38, 138, 245, 0.3);
}

.submit-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.spinner {
  animation: spin 1s linear infinite;
}

.spinner circle {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-dasharray: 90, 150;
  stroke-dashoffset: 0;
  animation: dash 1.5s ease-in-out infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes dash {
  0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
  100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }
}

.message-success,
.message-error {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 0.75rem;
  margin-top: 1rem;
  font-weight: 500;
}

.message-success {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.message-error {
  background: #fecaca;
  color: #dc2626;
  border: 1px solid #fca5a5;
}

.success-icon,
.error-icon {
  width: 1.25rem;
  height: 1.25rem;
  flex-shrink: 0;
}
</style>