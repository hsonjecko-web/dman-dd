<template>
  <div class="font-arabic">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">إدارة الزبائن</h2>
        <p class="text-white/40 mt-2 text-sm font-medium">عرض وإدارة جميع الزبائن.</p>
      </div>
      <router-link to="/add-customer" class="nav-btn-3d !px-5 !py-2.5 border-royal-sky/30 text-royal-sky text-sm whitespace-nowrap">
        <span class="material-symbols-outlined text-lg">person_add</span>
        <span>إضافة زبون</span>
      </router-link>
    </div>
    <div class="glass-premium p-6 rounded-3xl overflow-x-auto">
      <table class="w-full text-right">
        <thead>
          <tr class="text-white/40 text-xs uppercase border-b border-white/5">
            <th class="pb-3 font-medium">الاسم</th>
            <th class="pb-3 font-medium">رقم الهاتف</th>
            <th class="pb-3 font-medium">العنوان</th>
            <th class="pb-3 font-medium">تاريخ الإضافة</th>
            <th class="pb-3 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in customers" :key="c.id" class="border-b border-white/5">
            <td class="py-3 text-white/80 text-sm">{{ c.name }}</td>
            <td class="py-3 text-white/80 text-sm">{{ c.phone }}</td>
            <td class="py-3 text-white/60 text-sm">{{ c.address || '——' }}</td>
            <td class="py-3 text-white/60 text-sm">{{ c.createdAt ? c.createdAt.split('T')[0] : '——' }}</td>
            <td class="py-3">
              <button @click="remove(c.id)" class="text-red-400 hover:text-red-300 text-sm">حذف</button>
            </td>
          </tr>
          <tr v-if="customers.length === 0">
            <td colspan="5" class="py-8 text-center text-white/30">لا يوجد زبائن بعد</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useData } from '../composables/useData'
const { customers, deleteCustomer } = useData()
function remove(id) { if (confirm('تأكيد الحذف؟')) deleteCustomer(id) }
</script>
