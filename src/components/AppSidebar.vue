<template>
  <aside
    class="h-full rounded-3xl flex flex-col items-center py-6 px-3 overflow-y-auto no-scrollbar transition-all duration-300 sidebar-detached"
    :class="[
      'hidden lg:flex',
      desktopCollapsed && !desktopHovered ? 'w-[88px]' : 'w-[260px]'
    ]"
    @mouseenter="desktopHovered = true"
    @mouseleave="desktopHovered = false"
  >
    <!-- Logo -->
    <div class="mb-8 flex flex-col items-center">
      <div class="brand-logo-3d" :class="{ '!hidden': desktopCollapsed && !desktopHovered }">
        <span class="material-symbols-outlined shield-bg">verified</span>
        <span class="material-symbols-outlined main-icon">shield</span>
      </div>
      <h1 class="text-xs font-bold text-white/50 mt-2 tracking-wider font-arabic whitespace-nowrap"
        :class="{ '!hidden': desktopCollapsed && !desktopHovered }">
        {{ companyName || 'ضمان' }}
      </h1>
    </div>
    <!-- Nav -->
    <nav class="w-full flex flex-col gap-1 font-arabic">
      <router-link v-for="item in navItems" :key="item.path" :to="item.path"
        class="nav-btn-3d text-white/60 border-white/5 hover:text-white hover:border-white/20"
        :class="{ '!text-royal-sky !border-royal-sky/30': isActive(item.path) }">
        <span class="material-symbols-outlined text-xl shrink-0">{{ item.icon }}</span>
        <span class="text-sm font-medium nav-label truncate" :class="{ 'hidden': desktopCollapsed && !desktopHovered }">{{ item.label }}</span>
      </router-link>
    </nav>
    <!-- Logout -->
    <div class="mt-auto w-full pt-4">
      <button @click="logout"
        class="nav-btn-3d w-full text-white/40 border-white/5 hover:text-red-400 hover:border-red-500/30">
        <span class="material-symbols-outlined text-xl shrink-0">logout</span>
        <span class="text-sm font-medium nav-label" :class="{ 'hidden': desktopCollapsed && !desktopHovered }">تسجيل خروج</span>
      </button>
    </div>
  </aside>

  <!-- Mobile sidebar (fixed overlay) -->
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 lg:hidden">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="$emit('close')"></div>
      <aside class="absolute top-0 right-0 h-full w-[260px] sidebar-detached rounded-none flex flex-col items-center py-6 px-3 overflow-y-auto no-scrollbar">
        <div class="mb-8 flex flex-col items-center">
          <div class="brand-logo-3d">
            <span class="material-symbols-outlined shield-bg">verified</span>
            <span class="material-symbols-outlined main-icon">shield</span>
          </div>
          <h1 class="text-xs font-bold text-white/50 mt-2 tracking-wider font-arabic">{{ companyName || 'ضمان' }}</h1>
        </div>
        <nav class="w-full flex flex-col gap-1 font-arabic">
          <router-link v-for="item in navItems" :key="item.path" :to="item.path"
            class="nav-btn-3d text-white/60 border-white/5 hover:text-white hover:border-white/20"
            :class="{ '!text-royal-sky !border-royal-sky/30': isActive(item.path) }"
            @click="$emit('close')">
            <span class="material-symbols-outlined text-xl">{{ item.icon }}</span>
            <span class="text-sm font-medium">{{ item.label }}</span>
          </router-link>
        </nav>
        <div class="mt-auto w-full pt-4">
          <button @click="logout"
            class="nav-btn-3d w-full text-white/40 border-white/5 hover:text-red-400 hover:border-red-500/30">
            <span class="material-symbols-outlined text-xl">logout</span>
            <span class="text-sm font-medium">تسجيل خروج</span>
          </button>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

defineProps({ open: Boolean })
defineEmits(['close'])

const route = useRoute()
const router = useRouter()
const { logout: doLogout } = useAuth()
const desktopCollapsed = ref(true)
const desktopHovered = ref(false)
const companyName = ref(localStorage.getItem('companyName') || '')

const navItems = [
  { path: '/', icon: 'dashboard', label: 'لوحة التحكم' },
  { path: '/customers', icon: 'people', label: 'الزبائن' },
  { path: '/add-customer', icon: 'person_add', label: 'إضافة زبون' },
  { path: '/sales', icon: 'shopping_cart', label: 'المبيعات' },
  { path: '/add-sale', icon: 'add_shopping_cart', label: 'إضافة بيع' },
  { path: '/installments', icon: 'payments', label: 'الأقساط' },
  { path: '/add-installment', icon: 'receipt_long', label: 'إضافة قسط' },
  { path: '/due-today', icon: 'today', label: 'مستحقة اليوم' },
  { path: '/incomplete-installments', icon: 'warning', label: 'أقساط غير مكتملة' },
  { path: '/reports', icon: 'bar_chart', label: 'التقارير' },
  { path: '/managers', icon: 'admin_panel_settings', label: 'المديرين' },
  { path: '/permissions-groups', icon: 'groups', label: 'مجموعات الصلاحيات' },
  { path: '/settings', icon: 'settings', label: 'الإعدادات' },
  { path: '/archive', icon: 'archive', label: 'الأرشيف' },
]

function isActive(path) {
  return route.path === path
}

function logout() {
  doLogout()
  router.push('/login')
}
</script>
