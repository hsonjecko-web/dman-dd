<template>
  <div class="font-arabic">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">مجموعات الصلاحيات</h2>
        <p class="text-white/40 mt-2 text-sm font-medium">إدارة مجموعات الصلاحيات.</p>
      </div>
      <router-link to="/create-group" class="nav-btn-3d !px-5 !py-2.5 border-royal-sky/30 text-royal-sky text-sm whitespace-nowrap">
        <span class="material-symbols-outlined text-lg">group_add</span>
        <span>إضافة مجموعة</span>
      </router-link>
    </div>
    <div class="glass-premium p-6 rounded-3xl overflow-x-auto">
      <table class="w-full text-right">
        <thead>
          <tr class="text-white/40 text-xs uppercase border-b border-white/5">
            <th class="pb-3 font-medium">الاسم</th>
            <th class="pb-3 font-medium">الصلاحيات</th>
            <th class="pb-3 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="g in groups" :key="g.id" class="border-b border-white/5">
            <td class="py-3 text-white/80 text-sm">{{ g.name }}</td>
            <td class="py-3 text-white/60 text-sm">{{ g.permissions ? g.permissions.join(', ') : '——' }}</td>
            <td class="py-3">
              <button @click="remove(g.id)" class="text-red-400 hover:text-red-300 text-sm">حذف</button>
            </td>
          </tr>
          <tr v-if="groups.length === 0">
            <td colspan="3" class="py-8 text-center text-white/30">لا توجد مجموعات</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useData } from '../composables/useData'
const { groups, deleteGroup } = useData()
function remove(id) { if (confirm('تأكيد الحذف؟')) deleteGroup(id) }
</script>
