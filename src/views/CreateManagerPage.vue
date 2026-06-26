<template>
  <div class="font-arabic">
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">إضافة مدير جديد</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">أضف مدير جديد إلى النظام.</p>
    </div>
    <div class="glass-premium p-6 lg:p-8 rounded-3xl max-w-2xl">
      <form @submit.prevent="submit" class="space-y-5">
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">الاسم</label>
          <input v-model="form.name" type="text" required
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50" />
        </div>
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">اسم المستخدم</label>
          <input v-model="form.username" type="text" required
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50" />
        </div>
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">كلمة المرور</label>
          <input v-model="form.password" type="password" required
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50" />
        </div>
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">مجموعة الصلاحيات</label>
          <select v-model="form.group"
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-royal-sky/50">
            <option value="">بدون</option>
            <option v-for="g in groups" :key="g.id" :value="g.name">{{ g.name }}</option>
          </select>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit"
            class="px-6 py-3 rounded-2xl bg-royal-sky/20 border border-royal-sky/30 text-royal-sky font-bold hover:bg-royal-sky/30 transition-all">
            حفظ
          </button>
          <router-link to="/managers"
            class="px-6 py-3 rounded-2xl border border-white/10 text-white/50 hover:text-white/70 transition-all">
            إلغاء
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useData } from '../composables/useData'

const router = useRouter()
const { addManager, groups } = useData()
const form = ref({ name: '', username: '', password: '', group: '' })

function submit() {
  addManager({ ...form.value })
  router.push('/managers')
}
</script>
