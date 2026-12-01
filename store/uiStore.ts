import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface UIState {
  // Theme
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  toggleTheme: () => void

  // Sidebar / Mobile menu
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
  toggleMobileMenu: () => void

  // Search
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  searchQuery: string
  setSearchQuery: (query: string) => void

  // Cart
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  toggleCart: () => void

  // User dropdown
  userMenuOpen: boolean
  setUserMenuOpen: (open: boolean) => void

  // Notifications
  notificationsOpen: boolean
  setNotificationsOpen: (open: boolean) => void

  // Modals
  activeModal: string | null
  modalData: Record<string, unknown>
  openModal: (modal: string, data?: Record<string, unknown>) => void
  closeModal: () => void

  // Toasts
  toasts: Toast[]
  addToast: (toast: Omit<Toast, 'id'>) => string
  removeToast: (id: string) => void
  clearToasts: () => void

  // Loading states
  globalLoading: boolean
  setGlobalLoading: (loading: boolean) => void

  // Page transitions
  pageTransitioning: boolean
  setPageTransitioning: (transitioning: boolean) => void

  // Reduced motion preference
  reducedMotion: boolean
  setReducedMotion: (reduced: boolean) => void

  // Scroll position
  scrollY: number
  setScrollY: (y: number) => void

  // Cursor position (for magnetic effects)
  cursorX: number
  cursorY: number
  setCursorPosition: (x: number, y: number) => void
}

interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info' | 'loading'
  title: string
  message?: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // Theme
      theme: 'system',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => {
        const { theme } = get()
        const next = theme === 'dark' ? 'light' : 'dark'
        set({ theme: next })
      },

      // Mobile menu
      mobileMenuOpen: false,
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),

      // Search
      searchOpen: false,
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      searchQuery: '',
      setSearchQuery: (searchQuery) => set({ searchQuery }),

      // Cart
      cartOpen: false,
      setCartOpen: (cartOpen) => set({ cartOpen }),
      toggleCart: () => set((state) => ({ cartOpen: !state.cartOpen })),

      // User menu
      userMenuOpen: false,
      setUserMenuOpen: (userMenuOpen) => set({ userMenuOpen }),

      // Notifications
      notificationsOpen: false,
      setNotificationsOpen: (notificationsOpen) => set({ notificationsOpen }),

      // Modals
      activeModal: null,
      modalData: {},
      openModal: (activeModal, modalData = {}) => set({ activeModal, modalData }),
      closeModal: () => set({ activeModal: null, modalData: {} }),

      // Toasts
      toasts: [],
      addToast: (toast) => {
        const id = Math.random().toString(36).substring(2, 15)
        const newToast = { ...toast, id }
        set((state) => ({ toasts: [...state.toasts, newToast] }))
        if (toast.duration !== 0) {
          setTimeout(() => {
            get().removeToast(id)
          }, toast.duration ?? 5000)
        }
        return id
      },
      removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
      clearToasts: () => set({ toasts: [] }),

      // Global loading
      globalLoading: false,
      setGlobalLoading: (globalLoading) => set({ globalLoading }),

      // Page transitions
      pageTransitioning: false,
      setPageTransitioning: (pageTransitioning) => set({ pageTransitioning }),

      // Reduced motion
      reducedMotion: false,
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),

      // Scroll position
      scrollY: 0,
      setScrollY: (scrollY) => set({ scrollY }),

      // Cursor position
      cursorX: 0,
      cursorY: 0,
      setCursorPosition: (cursorX, cursorY) => set({ cursorX, cursorY }),
    }),
    {
      name: 'nexora-ui-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        reducedMotion: state.reducedMotion,
      }),
    }
  )
)

export const useTheme = () => useUIStore((state) => state.theme)
export const useMobileMenu = () => useUIStore((state) => state.mobileMenuOpen)
export const useSearch = () => useUIStore((state) => ({ open: state.searchOpen, query: state.searchQuery }))
export const useCart = () => useUIStore((state) => state.cartOpen)
export const useModals = () => useUIStore((state) => ({ activeModal: state.activeModal, modalData: state.modalData }))
export const useToasts = () => useUIStore((state) => state.toasts)
export const useGlobalLoading = () => useUIStore((state) => state.globalLoading)
export const usePageTransition = () => useUIStore((state) => state.pageTransitioning)
export const useReducedMotion = () => useUIStore((state) => state.reducedMotion)
export const useScrollY = () => useUIStore((state) => state.scrollY)
export const useCursorPosition = () => useUIStore((state) => ({ x: state.cursorX, y: state.cursorY }))