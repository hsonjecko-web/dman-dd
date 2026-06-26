<template>
  <div class="font-arabic">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">الأقساط</h2>
        <p class="text-white/40 mt-2 text-sm font-medium">إدارة ومراقبة جميع الأقساط.</p>
      </div>
      <router-link to="/add-installment" class="nav-btn-3d !px-5 !py-2.5 border-royal-sky/30 text-royal-sky text-sm whitespace-nowrap">
        <span class="material-symbols-outlined text-lg">receipt_long</span>
        <span>إضافة قسط</span>
      </router-link>
    </div>
    <div class="glass-premium p-6 rounded-3xl overflow-x-auto">
      <table class="w-full text-right">
        <thead>
          <tr class="text-white/40 text-xs uppercase border-b border-white/5">
            <th class="pb-3 font-medium">الزبون</th>
            <th class="pb-3 font-medium">المبلغ</th>
            <th class="pb-3 font-medium">تاريخ الاستحقاق</th>
            <th class="pb-3 font-medium">الحالة</th>
            <th class="pb-3 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in installments" :key="i.id" class="border-b border-white/5">
            <td class="py-3 text-white/80 text-sm">{{ i.customerName }}</td>
            <td class="py-3 text-white/80 text-sm">{{ i.amount }}</td>
            <td class="py-3 text-white/60 text-sm">{{ i.dueDate }}</td>
            <td class="py-3">
              <span class="px-3 py-1 rounded-xl text-xs font-medium"
                :class="i.status === 'paid' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'">
                {{ i.status === 'paid' ? 'مدفوع' : 'قيد الانتظار' }}
              </span>
            </td>
            <td class="py-3">
              <button v-if="i.status !== 'paid'" @click="markPaid(i.id)" class="text-green-400 hover:text-green-300 text-sm ml-3">تسديد</button>
              <button @click="remove(i.id)" class="text-red-400 hover:text-red-300 text-sm">حذف</button>
            </td>
          </tr>
          <tr v-if="installments.length === 0">
            <td colspan="5" class="py-8 text-center text-white/30">لا توجد أقساط بعد</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useData } from '../composables/useData'
const { installments, updateInstallment, deleteInstallment } = useData()
function remove(id) { if (confirm('تأكيد الحذف؟')) deleteInstallment(id) }
function markPaid(id) { updateInstallment(id, { status: 'paid' }) }
</script>
