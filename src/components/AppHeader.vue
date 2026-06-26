<template>
  <div class="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4 border-b border-white/5">
    <div class="flex items-center gap-4">
      <button class="hamburger-3d lg:hidden" @click="$emit('toggleSidebar')">
        <span class="w-5"></span>
        <span class="w-5"></span>
        <span class="w-5"></span>
      </button>
      <div class="relative hidden sm:block">
        <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/30 text-xl">search</span>
        <input type="text" placeholder="بحث..."
          class="bg-white/5 border border-white/10 rounded-2xl py-2.5 pr-10 pl-4 text-sm text-white/70 w-48 lg:w-64 focus:outline-none focus:border-royal-sky/50 transition-colors" />
      </div>
    </div>
    <div class="flex items-center gap-3 lg:gap-4">
      <!-- Language toggle -->
      <button class="nav-btn-3d !px-3 !py-2 text-sm text-white/60 border-white/10">
        <span class="material-symbols-outlined text-lg">language</span>
        <span class="hidden sm:inline">EN</span>
      </button>
      <!-- Dark mode toggle -->
      <button @click="toggleDarkMode" class="nav-btn-3d !px-3 !py-2 border-white/10">
        <span class="material-symbols-outlined text-lg text-white/60 dark-mode-icon" :class="{ hidden: !isDark }">dark_mode</span>
        <span class="material-symbols-outlined text-lg text-white/60 light-mode-icon" :class="{ hidden: isDark }">light_mode</span>
      </button>
      <!-- Manager name -->
      <div class="flex items-center gap-3">
        <div class="text-left hidden sm:block">
          <p class="text-white/90 text-sm font-medium font-arabic">{{ managerName }}</p>
          <p class="text-white/30 text-xs">مدير النظام</p>
        </div>
        <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-royal-sky/30 to-purple-500/30 flex items-center justify-center border border-white/10">
          <span class="material-symbols-outlined text-white/70 text-lg">person</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useDarkMode } from '../composables/useDarkMode'
import { useAuth } from '../composables/useAuth'

defineEmits(['toggleSidebar'])
const { isDark, toggleDarkMode } = useDarkMode()
const { managerName } = useAuth()
</script>
