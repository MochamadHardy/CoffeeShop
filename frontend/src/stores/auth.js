import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  api,
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '@/services/api'

const USER_KEY = 'dyslowkan_admin_user'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveStoredUser(user, remember = false) {
  localStorage.removeItem(USER_KEY)
  sessionStorage.removeItem(USER_KEY)

  if (!user) return

  const serialized = JSON.stringify(user)
  if (remember) {
    localStorage.setItem(USER_KEY, serialized)
  } else {
    sessionStorage.setItem(USER_KEY, serialized)
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(getStoredToken())
  const user = ref(loadStoredUser())

  const isAuthenticated = computed(() => Boolean(token.value))

  async function login(email, password, remember = false) {
    const data = await api.post('/api/admin/login', { email, password })
    token.value = data.token
    user.value = data.user
    setStoredToken(data.token, remember)
    saveStoredUser(data.user, remember)
    return data
  }

  async function fetchMe() {
    if (!token.value) return null
    try {
      const res = await api.get('/api/admin/me')
      user.value = res.data
      return res.data
    } catch (error) {
      if (error.status === 401) {
        clearAuth()
      }
      throw error
    }
  }

  function clearAuth() {
    token.value = ''
    user.value = null
    clearStoredToken()
    localStorage.removeItem(USER_KEY)
    sessionStorage.removeItem(USER_KEY)
  }

  async function logout() {
    try {
      if (token.value) {
        await api.post('/api/admin/logout')
      }
    } finally {
      clearAuth()
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    login,
    fetchMe,
    logout,
    clearAuth,
  }
})
