<template>
  <div class="font-arabic">
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">إضافة قسط جديد</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">أضف قسط جديد إلى النظام.</p>
    </div>
    <div class="glass-premium p-6 lg:p-8 rounded-3xl max-w-2xl">
      <form @submit.prevent="submit" class="space-y-5">
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">اسم الزبون</label>
          <input v-model="form.customerName" type="text" required
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50" />
        </div>
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">المبلغ</label>
          <input v-model.number="form.amount" type="number" required
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50" />
        </div>
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">تاريخ الاستحقاق</label>
          <input v-model="form.dueDate" type="date" required
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50" />
        </div>
        <div>
          <label class="block text-white/70 text-sm font-medium mb-2">ملاحظات</label>
          <textarea v-model="form.notes" rows="3"
            class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-royal-sky/50"></textarea>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit"
            class="px-6 py-3 rounded-2xl bg-royal-sky/20 border border-royal-sky/30 text-royal-sky font-bold hover:bg-royal-sky/30 transition-all">
            حفظ
          </button>
          <router-link to="/installments"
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
const { addInstallment } = useData()
const form = ref({ customerName: '', amount: 0, dueDate: '', notes: '', status: 'pending' })

function submit() {
  addInstallment({ ...form.value })
  router.push('/installments')
}
</script>
