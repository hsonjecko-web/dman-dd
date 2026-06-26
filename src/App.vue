<template>
  <div v-if="isLoginPage" class="min-h-screen">
    <router-view />
  </div>
  <div v-else class="flex h-screen p-4 gap-5 overflow-hidden">
    <!-- Mobile sidebar overlay -->
    <div v-if="sidebarOpen" class="sidebar-overlay lg:hidden" @click="sidebarOpen = false"></div>
    <!-- Sidebar -->
    <AppSidebar :open="sidebarOpen" @close="sidebarOpen = false" />
    <!-- Main -->
    <main class="flex-1 flex flex-col relative overflow-y-auto no-scrollbar rounded-3xl bg-white/[0.01] border border-white/5">
      <AppHeader @toggle-sidebar="sidebarOpen = !sidebarOpen" />
      <div class="px-4 sm:px-6 lg:px-10 py-6 lg:py-10">
        <router-view />
      </div>
      <!-- Background blobs -->
      <div class="fixed top-[-15%] right-[-15%] w-[900px] h-[900px] bg-royal-sky/15 rounded-full blur-[300px] -z-10 pointer-events-none"></div>
      <div class="fixed bottom-[-15%] left-[-15%] w-[900px] h-[900px] bg-purple-600/10 rounded-full blur-[300px] -z-10 pointer-events-none"></div>
    </main>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'

const route = useRoute()
const isLoginPage = computed(() => route.path === '/login')
const sidebarOpen = ref(false)
</script>
