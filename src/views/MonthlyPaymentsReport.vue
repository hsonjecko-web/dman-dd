<template>
  <div class="font-arabic">
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">المدفوعات الشهرية</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">تقرير المدفوعات لهذا الشهر.</p>
    </div>
    <div class="glass-premium p-6 rounded-3xl overflow-x-auto">
      <table class="w-full text-right">
        <thead>
          <tr class="text-white/40 text-xs uppercase border-b border-white/5">
            <th class="pb-3 font-medium">الزبون</th>
            <th class="pb-3 font-medium">المبلغ</th>
            <th class="pb-3 font-medium">تاريخ الدفع</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in items" :key="i.id" class="border-b border-white/5">
            <td class="py-3 text-white/80 text-sm">{{ i.customerName }}</td>
            <td class="py-3 text-white/80 text-sm">{{ i.amount }}</td>
            <td class="py-3 text-white/60 text-sm">{{ i.dueDate }}</td>
          </tr>
          <tr v-if="items.length === 0">
            <td colspan="3" class="py-8 text-center text-white/30">لا توجد مدفوعات هذا الشهر</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useData } from '../composables/useData'
const now = new Date()
const month = now.getMonth()
const year = now.getFullYear()
const { installments } = useData()
const items = computed(() => installments.value.filter(i => {
  if (i.status !== 'paid' || !i.dueDate) return false
  const d = new Date(i.dueDate)
  return d.getMonth() === month && d.getFullYear() === year
}))
</script>
