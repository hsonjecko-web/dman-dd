<template>
  <div class="min-h-screen flex items-center justify-center p-4" style="background: radial-gradient(circle at 50% -20%, #0a1b33 0%, #05070a 100%);">
    <div class="glass-premium p-8 rounded-3xl w-full max-w-md">
      <div class="text-center mb-8">
        <div class="brand-logo-3d mx-auto mb-4">
          <span class="material-symbols-outlined shield-bg">verified</span>
          <span class="material-symbols-outlined main-icon">shield</span>
        </div>
        <h1 class="text-2xl font-black text-white font-arabic">ضمان</h1>
        <p class="text-white/40 text-sm mt-1 font-arabic">لإدارة الأقساط</p>
      </div>
      <form @submit.prevent="handleLogin" class="space-y-5">
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2 font-arabic">اسم المستخدم</label>
          <input type="text" v-model="username"
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50 transition-colors font-arabic"
            placeholder="admin" />
        </div>
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2 font-arabic">كلمة المرور</label>
          <input type="password" v-model="password"
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50 transition-colors font-arabic"
            placeholder="••••••" />
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="remember" v-model="remember"
            class="rounded-lg bg-white/5 border-white/10 text-royal-sky focus:ring-royal-sky/50" />
          <label for="remember" class="text-white/50 text-sm font-arabic">تذكرني</label>
        </div>
        <p v-if="error" class="text-red-400 text-sm font-arabic">{{ error }}</p>
        <button type="submit"
          class="w-full py-3 rounded-2xl bg-royal-sky/20 border border-royal-sky/30 text-royal-sky font-bold hover:bg-royal-sky/30 transition-all font-arabic">
          تسجيل الدخول
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login } = useAuth()

const username = ref('')
const password = ref('')
const remember = ref(false)
const error = ref('')

function handleLogin() {
  error.value = ''
  if (!username.value || !password.value) {
    error.value = 'يرجى إدخال اسم المستخدم وكلمة المرور'
    return
  }
  if (login(username.value, password.value, remember.value)) {
    router.push('/')
  } else {
    error.value = 'اسم المستخدم أو كلمة المرور غير صحيحة'
  }
}
</script>
