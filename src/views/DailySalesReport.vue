<template>
  <div class="font-arabic">
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">المبيعات اليومية</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">تقرير المبيعات لهذا اليوم.</p>
    </div>
    <div class="glass-premium p-6 rounded-3xl overflow-x-auto">
      <table class="w-full text-right">
        <thead>
          <tr class="text-white/40 text-xs uppercase border-b border-white/5">
            <th class="pb-3 font-medium">الزبون</th>
            <th class="pb-3 font-medium">المنتج</th>
            <th class="pb-3 font-medium">المبلغ</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in items" :key="s.id" class="border-b border-white/5">
            <td class="py-3 text-white/80 text-sm">{{ s.customerName }}</td>
            <td class="py-3 text-white/80 text-sm">{{ s.product }}</td>
            <td class="py-3 text-white/80 text-sm">{{ s.amount }}</td>
          </tr>
          <tr v-if="items.length === 0">
            <td colspan="3" class="py-8 text-center text-white/30">لا توجد مبيعات اليوم</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useData } from '../composables/useData'
const today = new Date().toISOString().split('T')[0]
const { sales } = useData()
const items = computed(() => sales.value.filter(s => s.createdAt && s.createdAt.split('T')[0] === today))
</script>
