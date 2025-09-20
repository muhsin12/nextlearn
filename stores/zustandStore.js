import { create } from 'zustand'
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

// User slice
const createUserSlice = (set, get) => ({
  user: null,
  isAuthenticated: false,
  userLoading: false,
  
  setUser: (user) => set(
    (state) => {
      state.user = user
      state.isAuthenticated = !!user
      state.userLoading = false
    },
    false,
    'setUser'
  ),
  
  clearUser: () => set(
    (state) => {
      state.user = null
      state.isAuthenticated = false
      state.userLoading = false
    },
    false,
    'clearUser'
  ),
  
  setUserLoading: (loading) => set(
    (state) => {
      state.userLoading = loading
    },
    false,
    'setUserLoading'
  )
})

// Theme slice
const createThemeSlice = (set, get) => ({
  theme: 'light',
  
  setTheme: (theme) => set(
    (state) => {
      state.theme = theme
    },
    false,
    'setTheme'
  ),
  
  toggleTheme: () => set(
    (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
    false,
    'toggleTheme'
  )
})

// Shopping cart slice
const createCartSlice = (set, get) => ({
  cart: {
    items: [],
    total: 0,
    count: 0
  },
  
  addToCart: (product) => set(
    (state) => {
      const existingItem = state.cart.items.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += product.quantity || 1
      } else {
        state.cart.items.push({
          ...product,
          quantity: product.quantity || 1
        })
      }
      
      // Recalculate totals
      state.cart.total = state.cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      state.cart.count = state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    false,
    'addToCart'
  ),
  
  removeFromCart: (productId) => set(
    (state) => {
      state.cart.items = state.cart.items.filter(item => item.id !== productId)
      
      // Recalculate totals
      state.cart.total = state.cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      state.cart.count = state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    false,
    'removeFromCart'
  ),
  
  updateCartItem: (productId, quantity) => set(
    (state) => {
      const item = state.cart.items.find(item => item.id === productId)
      if (item) {
        item.quantity = quantity
        
        // Recalculate totals
        state.cart.total = state.cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        state.cart.count = state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    },
    false,
    'updateCartItem'
  ),
  
  clearCart: () => set(
    (state) => {
      state.cart = {
        items: [],
        total: 0,
        count: 0
      }
    },
    false,
    'clearCart'
  )
})

// Notifications slice
const createNotificationsSlice = (set, get) => ({
  notifications: [],
  
  addNotification: (notification) => set(
    (state) => {
      state.notifications.push({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...notification
      })
    },
    false,
    'addNotification'
  ),
  
  removeNotification: (id) => set(
    (state) => {
      state.notifications = state.notifications.filter(n => n.id !== id)
    },
    false,
    'removeNotification'
  ),
  
  clearNotifications: () => set(
    (state) => {
      state.notifications = []
    },
    false,
    'clearNotifications'
  )
})

// Todos slice (for demo purposes)
const createTodosSlice = (set, get) => ({
  todos: [],
  todosLoading: false,
  
  addTodo: (todo) => set(
    (state) => {
      state.todos.push({
        id: Date.now(),
        completed: false,
        createdAt: new Date().toISOString(),
        ...todo
      })
    },
    false,
    'addTodo'
  ),
  
  toggleTodo: (id) => set(
    (state) => {
      const todo = state.todos.find(t => t.id === id)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    false,
    'toggleTodo'
  ),
  
  deleteTodo: (id) => set(
    (state) => {
      state.todos = state.todos.filter(t => t.id !== id)
    },
    false,
    'deleteTodo'
  ),
  
  setTodosLoading: (loading) => set(
    (state) => {
      state.todosLoading = loading
    },
    false,
    'setTodosLoading'
  ),
  
  // Async action example
  fetchTodos: async () => {
    const { setTodosLoading } = get()
    setTodosLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockTodos = [
        { id: 1, text: 'Learn Zustand', completed: false },
        { id: 2, text: 'Build awesome app', completed: false },
        { id: 3, text: 'Deploy to production', completed: true }
      ]
      
      set(
        (state) => {
          state.todos = mockTodos
          state.todosLoading = false
        },
        false,
        'fetchTodos'
      )
    } catch (error) {
      set(
        (state) => {
          state.todosLoading = false
        },
        false,
        'fetchTodosError'
      )
    }
  }
})

// Main store combining all slices
export const useStore = create(
  devtools(
    persist(
      subscribeWithSelector(
        immer((set, get) => ({
          // Combine all slices
          ...createUserSlice(set, get),
          ...createThemeSlice(set, get),
          ...createCartSlice(set, get),
          ...createNotificationsSlice(set, get),
          ...createTodosSlice(set, get),
          
          // Global actions
          reset: () => set(
            (state) => {
              // Reset all state except persisted data
              state.user = null
              state.isAuthenticated = false
              state.userLoading = false
              state.notifications = []
              state.todos = []
              state.todosLoading = false
              // Keep theme and cart for demo
            },
            false,
            'reset'
          )
        }))
      ),
      {
        name: 'zustand-store',
        partialize: (state) => ({
          theme: state.theme,
          cart: state.cart,
          user: state.user,
          isAuthenticated: state.isAuthenticated
        })
      }
    ),
    {
      name: 'zustand-store'
    }
  )
)

// Selectors (for performance optimization)
export const useUser = () => useStore((state) => state.user)
export const useIsAuthenticated = () => useStore((state) => state.isAuthenticated)
export const useTheme = () => useStore((state) => state.theme)
export const useCart = () => useStore((state) => state.cart)
export const useNotifications = () => useStore((state) => state.notifications)
export const useTodos = () => useStore((state) => state.todos)

// Action selectors
export const useUserActions = () => useStore((state) => ({
  setUser: state.setUser,
  clearUser: state.clearUser,
  setUserLoading: state.setUserLoading
}))

export const useThemeActions = () => useStore((state) => ({
  setTheme: state.setTheme,
  toggleTheme: state.toggleTheme
}))

export const useCartActions = () => useStore((state) => ({
  addToCart: state.addToCart,
  removeFromCart: state.removeFromCart,
  updateCartItem: state.updateCartItem,
  clearCart: state.clearCart
}))

export const useNotificationActions = () => useStore((state) => ({
  addNotification: state.addNotification,
  removeNotification: state.removeNotification,
  clearNotifications: state.clearNotifications
}))

export const useTodoActions = () => useStore((state) => ({
  addTodo: state.addTodo,
  toggleTodo: state.toggleTodo,
  deleteTodo: state.deleteTodo,
  fetchTodos: state.fetchTodos
}))

// Computed selectors
export const useCartTotal = () => useStore((state) => state.cart.total)
export const useCartCount = () => useStore((state) => state.cart.count)
export const useHasNotifications = () => useStore((state) => state.notifications.length > 0)
export const useCompletedTodos = () => useStore((state) => state.todos.filter(t => t.completed))
export const usePendingTodos = () => useStore((state) => state.todos.filter(t => !t.completed))
