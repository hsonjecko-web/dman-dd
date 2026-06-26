<template>
  <div class="font-arabic">
    <div class="mb-8">
      <h2 class="text-3xl lg:text-4xl font-black tracking-tight text-white/95">التقارير</h2>
      <p class="text-white/40 mt-2 text-sm font-medium">التقارير والإحصائيات.</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      <router-link v-for="r in reports" :key="r.path" :to="r.path"
        class="glass-premium p-6 rounded-3xl hover:!bg-white/[0.08]">
        <div class="flex items-center gap-4">
          <div class="metric-icon-box" :class="r.iconBg">
            <span class="material-symbols-outlined text-3xl" :class="r.iconColor">{{ r.icon }}</span>
          </div>
          <div>
            <p class="text-white/90 font-bold">{{ r.label }}</p>
            <p class="text-white/40 text-xs mt-1">{{ r.desc }}</p>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
const reports = [
  { path: '/daily-dues', icon: 'payments', label: 'المستحقات اليومية', desc: 'عرض المستحقات اليومية', iconBg: 'bg-blue-500/10', iconColor: 'text-blue-400' },
  { path: '/daily-payments', icon: 'check_circle', label: 'المدفوعات اليومية', desc: 'عرض المدفوعات اليومية', iconBg: 'bg-green-500/10', iconColor: 'text-green-400' },
  { path: '/daily-sales', icon: 'trending_up', label: 'المبيعات اليومية', desc: 'عرض المبيعات اليومية', iconBg: 'bg-amber-500/10', iconColor: 'text-amber-400' },
  { path: '/monthly-payments', icon: 'calendar_month', label: 'المدفوعات الشهرية', desc: 'عرض المدفوعات الشهرية', iconBg: 'bg-purple-500/10', iconColor: 'text-purple-400' },
]
</script>
