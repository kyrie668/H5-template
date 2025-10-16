import { create } from 'zustand'

export interface UserInfo {
  token?: string
  userId?: string
  nickname?: string
  [key: string]: unknown
}

interface AuthState {
  userInfo: UserInfo | null
  isAuthenticated: boolean
  login: (user: UserInfo) => void
  logout: () => void
  hydrateFromStorage: () => void
}

const STORAGE_KEY = 'userInfo'

export const useAuthStore = create<AuthState>((set, get) => ({
  userInfo: null,
  isAuthenticated: false,

  hydrateFromStorage: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') {
        set({ userInfo: parsed, isAuthenticated: Boolean(parsed.token) })
      }
    } catch {
      // ignore
    }
  },

  login: (user) => {
    const next = { ...user }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // ignore storage errors
    }
    set({ userInfo: next, isAuthenticated: Boolean(next.token) })
  },

  logout: () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
    set({ userInfo: null, isAuthenticated: false })
  },
}))

// 立即在应用启动时同步一次（可在入口处主动调用）
try {
  useAuthStore.getState().hydrateFromStorage()
} catch {
  // ignore during SSR/tests
}
