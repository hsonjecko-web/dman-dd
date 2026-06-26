<template>
  <div class="font-arabic">
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">الإعدادات</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">إعدادات الشركة والمدير.</p>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="glass-premium p-6 lg:p-8 rounded-3xl">
        <h3 class="text-white/90 font-bold text-lg mb-6">معلومات الشركة</h3>
        <form @submit.prevent="saveCompany" class="space-y-4">
          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">اسم الشركة</label>
            <input v-model="company.name" type="text"
              class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-royal-sky/50" />
          </div>
          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">رقم الهاتف</label>
            <input v-model="company.phone" type="text"
              class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-royal-sky/50" />
          </div>
          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">العنوان</label>
            <input v-model="company.address" type="text"
              class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-royal-sky/50" />
          </div>
          <button type="submit"
            class="px-6 py-3 rounded-2xl bg-royal-sky/20 border border-royal-sky/30 text-royal-sky font-bold hover:bg-royal-sky/30 transition-all">
            حفظ
          </button>
        </form>
      </div>
      <div class="glass-premium p-6 lg:p-8 rounded-3xl">
        <h3 class="text-white/90 font-bold text-lg mb-6">معلومات المدير</h3>
        <form @submit.prevent="saveManager" class="space-y-4">
          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">اسم المدير</label>
            <input v-model="manager.name" type="text"
              class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-royal-sky/50" />
          </div>
          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">البريد الإلكتروني</label>
            <input v-model="manager.email" type="email"
              class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-royal-sky/50" />
          </div>
          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">رقم الهاتف</label>
            <input v-model="manager.phone" type="text"
              class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-royal-sky/50" />
          </div>
          <button type="submit"
            class="px-6 py-3 rounded-2xl bg-royal-sky/20 border border-royal-sky/30 text-royal-sky font-bold hover:bg-royal-sky/30 transition-all">
            حفظ
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'

const { managerName } = useAuth()

const company = ref({
  name: localStorage.getItem('companyName') || '',
  phone: localStorage.getItem('companyPhone') || '',
  address: localStorage.getItem('companyAddress') || '',
})

const manager = ref({
  name: localStorage.getItem('managerName') || '',
  email: localStorage.getItem('managerEmail') || '',
  phone: localStorage.getItem('managerPhone') || '',
})

function saveCompany() {
  localStorage.setItem('companyName', company.value.name)
  localStorage.setItem('companyPhone', company.value.phone)
  localStorage.setItem('companyAddress', company.value.address)
  alert('تم حفظ معلومات الشركة')
}

function saveManager() {
  localStorage.setItem('managerName', manager.value.name)
  localStorage.setItem('managerEmail', manager.value.email)
  localStorage.setItem('managerPhone', manager.value.phone)
  managerName.value = manager.value.name
  alert('تم حفظ معلومات المدير')
}
</script>
