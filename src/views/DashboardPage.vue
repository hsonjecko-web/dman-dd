<template>
  <div class="font-arabic">
    <!-- Page header -->
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">لوحة التحكم</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">نظرة عامة على النظام والإحصائيات.</p>
    </div>

    <!-- Metric cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
      <div v-for="metric in metrics" :key="metric.label"
        class="glass-premium p-5 lg:p-6 rounded-3xl"
        :class="metric.accent">
        <div class="flex items-center gap-4">
          <div class="metric-icon-box" :class="metric.iconBg">
            <span class="material-symbols-outlined text-3xl" :class="metric.iconColor">{{ metric.icon }}</span>
          </div>
          <div>
            <p class="text-white/50 text-xs font-medium uppercase tracking-wider">{{ metric.label }}</p>
            <p class="text-2xl lg:text-3xl font-bold text-white mt-1">{{ metric.value }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div class="glass-premium p-6 rounded-3xl">
        <h3 class="text-white/90 font-bold text-lg mb-4">المبيعات الشهرية</h3>
        <canvas ref="salesChart" height="200"></canvas>
      </div>
      <div class="glass-premium p-6 rounded-3xl">
        <h3 class="text-white/90 font-bold text-lg mb-4">الأقساط</h3>
        <canvas ref="installmentsChart" height="200"></canvas>
      </div>
    </div>

    <!-- Upcoming installments -->
    <div class="glass-premium p-6 rounded-3xl">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-white/90 font-bold text-lg">الأقساط القادمة</h3>
        <router-link to="/installments" class="text-royal-sky text-sm hover:underline">عرض الكل</router-link>
      </div>
      <div class="overflow-x-auto">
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
            <tr v-for="(inst, i) in upcoming" :key="i" class="border-b border-white/5">
              <td class="py-3 text-white/80 text-sm">{{ inst.customerName || '——' }}</td>
              <td class="py-3 text-white/80 text-sm">{{ inst.amount }}</td>
              <td class="py-3 text-white/80 text-sm">{{ inst.dueDate }}</td>
              <td class="py-3">
                <span class="px-3 py-1 rounded-xl text-xs font-medium"
                  :class="inst.status === 'paid' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'">
                  {{ inst.status === 'paid' ? 'مدفوع' : 'قيد الانتظار' }}
                </span>
              </td>
            </tr>
            <tr v-if="upcoming.length === 0">
              <td colspan="4" class="py-8 text-center text-white/30">لا توجد أقساط قادمة</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useData } from '../composables/useData'

const { customers, sales, installments } = useData()

const salesChart = ref(null)
const installmentsChart = ref(null)

const metrics = computed(() => [
  { label: 'إجمالي الزبائن', value: customers.value.length, icon: 'people', accent: 'card-accent-blue', iconBg: 'bg-blue-500/10', iconColor: 'text-blue-400' },
  { label: 'إجمالي المبيعات', value: sales.value.length, icon: 'shopping_cart', accent: 'card-accent-green', iconBg: 'bg-green-500/10', iconColor: 'text-green-400' },
  { label: 'الأقساط النشطة', value: installments.value.filter(i => i.status !== 'paid').length, icon: 'payments', accent: 'card-accent-amber', iconBg: 'bg-amber-500/10', iconColor: 'text-amber-400' },
  { label: 'الأقساط المدفوعة', value: installments.value.filter(i => i.status === 'paid').length, icon: 'check_circle', accent: 'card-accent-teal', iconBg: 'bg-teal-500/10', iconColor: 'text-teal-400' },
])

const upcoming = computed(() => {
  return installments.value
    .filter(i => i.status !== 'paid')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5)
})

onMounted(() => {
  // Load Chart.js dynamically
  const script = document.createElement('script')
  script.src = 'https://cdn.jsdelivr.net/npm/chart.js'
  script.onload = () => {
    if (salesChart.value && installmentsChart.value) {
      const ctx1 = salesChart.value.getContext('2d')
      const ctx2 = installmentsChart.value.getContext('2d')
      new Chart(ctx1, {
        type: 'line',
        data: {
          labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
          datasets: [{
            label: 'المبيعات',
            data: [12000, 19000, 15000, 25000, 22000, 30000],
            borderColor: '#009dff',
            backgroundColor: 'rgba(0,157,255,0.1)',
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { labels: { color: '#fff' } } },
          scales: { x: { ticks: { color: '#fff' } }, y: { ticks: { color: '#fff' } } }
        }
      })
      new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: ['مدفوع', 'غير مدفوع'],
          datasets: [{
            data: [
              installments.value.filter(i => i.status === 'paid').length,
              installments.value.filter(i => i.status !== 'paid').length
            ],
            backgroundColor: ['#22c55e', '#f59e0b'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { labels: { color: '#fff' } } }
        }
      })
    }
  }
  document.head.appendChild(script)
})
</script>
