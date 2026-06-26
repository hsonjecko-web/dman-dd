import { ref } from 'vue'

const isLoggedIn = ref(localStorage.getItem('loggedIn') === 'true')
const managerName = ref(localStorage.getItem('managerName') || '')

export function useAuth() {
  function login(username, password, remember) {
    if (username === 'admin' && password === '002200') {
      localStorage.setItem('loggedIn', 'true')
      localStorage.setItem('managerName', 'Admin')
      if (remember) {
        localStorage.setItem('remembered', 'true')
      } else {
        localStorage.removeItem('remembered')
      }
      isLoggedIn.value = true
      managerName.value = 'Admin'
      return true
    }
    return false
  }

  function logout() {
    if (localStorage.getItem('remembered') !== 'true') {
      localStorage.removeItem('loggedIn')
      localStorage.removeItem('managerName')
    }
    isLoggedIn.value = false
    managerName.value = ''
  }

  return { isLoggedIn, managerName, login, logout }
}
