import { ref, watch } from 'vue'

const isDark = ref(localStorage.getItem('darkMode') !== 'false')

function apply() {
  if (isDark.value) {
    document.documentElement.classList.remove('light-mode')
  } else {
    document.documentElement.classList.add('light-mode')
  }
}

// Apply on init
apply()

watch(isDark, apply)

export function useDarkMode() {
  function toggleDarkMode() {
    isDark.value = !isDark.value
    localStorage.setItem('darkMode', String(isDark.value))
  }

  return { isDark, toggleDarkMode }
}
