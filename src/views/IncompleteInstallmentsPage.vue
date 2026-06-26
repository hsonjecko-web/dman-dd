<template>
  <div class="font-arabic">
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">الأقساط غير المكتملة</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">الأقساط التي لم تدفع بعد.</p>
    </div>
    <div class="glass-premium p-6 rounded-3xl overflow-x-auto">
      <table class="w-full text-right">
        <thead>
          <tr class="text-white/40 text-xs uppercase border-b border-white/5">
            <th class="pb-3 font-medium">الزبون</th>
            <th class="pb-3 font-medium">المبلغ</th>
            <th class="pb-3 font-medium">تاريخ الاستحقاق</th>
            <th class="pb-3 font-medium">الحالة</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in incompleteItems" :key="i.id" class="border-b border-white/5">
            <td class="py-3 text-white/80 text-sm">{{ i.customerName }}</td>
            <td class="py-3 text-white/80 text-sm">{{ i.amount }}</td>
            <td class="py-3 text-white/60 text-sm">{{ i.dueDate }}</td>
            <td class="py-3">
              <span class="px-3 py-1 rounded-xl text-xs font-medium bg-amber-500/20 text-amber-400">غير مدفوع</span>
            </td>
          </tr>
          <tr v-if="incompleteItems.length === 0">
            <td colspan="4" class="py-8 text-center text-white/30">جميع الأقساط مدفوعة</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useData } from '../composables/useData'
const { getIncompleteInstallments } = useData()
const incompleteItems = computed(() => getIncompleteInstallments())
</script>
