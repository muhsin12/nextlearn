import { createContext, useContext, useReducer, useEffect } from 'react'

// Initial state
const initialState = {
  user: null,
  theme: 'light',
  notifications: [],
  cart: {
    items: [],
    total: 0,
    count: 0
  },
  preferences: {
    language: 'en',
    currency: 'USD',
    notifications: true
  },
  loading: {
    user: false,
    cart: false,
    notifications: false
  },
  errors: {}
}

// Action types
const ActionTypes = {
  // User actions
  SET_USER: 'SET_USER',
  CLEAR_USER: 'CLEAR_USER',
  SET_USER_LOADING: 'SET_USER_LOADING',
  
  // Theme actions
  SET_THEME: 'SET_THEME',
  TOGGLE_THEME: 'TOGGLE_THEME',
  
  // Notification actions
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  CLEAR_NOTIFICATIONS: 'CLEAR_NOTIFICATIONS',
  SET_NOTIFICATIONS_LOADING: 'SET_NOTIFICATIONS_LOADING',
  
  // Cart actions
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_CART_ITEM: 'UPDATE_CART_ITEM',
  CLEAR_CART: 'CLEAR_CART',
  SET_CART_LOADING: 'SET_CART_LOADING',
  
  // Preferences actions
  UPDATE_PREFERENCES: 'UPDATE_PREFERENCES',
  
  // Error actions
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  CLEAR_ALL_ERRORS: 'CLEAR_ALL_ERRORS'
}

// Reducer function
function appReducer(state, action) {
  switch (action.type) {
    // User actions
    case ActionTypes.SET_USER:
      return {
        ...state,
        user: action.payload,
        loading: { ...state.loading, user: false },
        errors: { ...state.errors, user: null }
      }
    
    case ActionTypes.CLEAR_USER:
      return {
        ...state,
        user: null,
        cart: initialState.cart, // Clear cart when user logs out
        loading: { ...state.loading, user: false }
      }
    
    case ActionTypes.SET_USER_LOADING:
      return {
        ...state,
        loading: { ...state.loading, user: action.payload }
      }
    
    // Theme actions
    case ActionTypes.SET_THEME:
      return {
        ...state,
        theme: action.payload
      }
    
    case ActionTypes.TOGGLE_THEME:
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light'
      }
    
    // Notification actions
    case ActionTypes.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [...state.notifications, {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          ...action.payload
        }]
      }
    
    case ActionTypes.REMOVE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      }
    
    case ActionTypes.CLEAR_NOTIFICATIONS:
      return {
        ...state,
        notifications: []
      }
    
    case ActionTypes.SET_NOTIFICATIONS_LOADING:
      return {
        ...state,
        loading: { ...state.loading, notifications: action.payload }
      }
    
    // Cart actions
    case ActionTypes.ADD_TO_CART:
      const existingItem = state.cart.items.find(item => item.id === action.payload.id)
      let updatedItems
      
      if (existingItem) {
        updatedItems = state.cart.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
            : item
        )
      } else {
        updatedItems = [...state.cart.items, { ...action.payload, quantity: action.payload.quantity || 1 }]
      }
      
      const newTotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const newCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
      
      return {
        ...state,
        cart: {
          items: updatedItems,
          total: newTotal,
          count: newCount
        }
      }
    
    case ActionTypes.REMOVE_FROM_CART:
      const filteredItems = state.cart.items.filter(item => item.id !== action.payload)
      const filteredTotal = filteredItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const filteredCount = filteredItems.reduce((sum, item) => sum + item.quantity, 0)
      
      return {
        ...state,
        cart: {
          items: filteredItems,
          total: filteredTotal,
          count: filteredCount
        }
      }
    
    case ActionTypes.UPDATE_CART_ITEM:
      const updatedCartItems = state.cart.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      )
      const updatedTotal = updatedCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const updatedCount = updatedCartItems.reduce((sum, item) => sum + item.quantity, 0)
      
      return {
        ...state,
        cart: {
          items: updatedCartItems,
          total: updatedTotal,
          count: updatedCount
        }
      }
    
    case ActionTypes.CLEAR_CART:
      return {
        ...state,
        cart: initialState.cart
      }
    
    case ActionTypes.SET_CART_LOADING:
      return {
        ...state,
        loading: { ...state.loading, cart: action.payload }
      }
    
    // Preferences actions
    case ActionTypes.UPDATE_PREFERENCES:
      return {
        ...state,
        preferences: { ...state.preferences, ...action.payload }
      }
    
    // Error actions
    case ActionTypes.SET_ERROR:
      return {
        ...state,
        errors: { ...state.errors, [action.payload.key]: action.payload.message }
      }
    
    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        errors: { ...state.errors, [action.payload]: null }
      }
    
    case ActionTypes.CLEAR_ALL_ERRORS:
      return {
        ...state,
        errors: {}
      }
    
    default:
      return state
  }
}

// Create context
const AppContext = createContext()

// Context provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load persisted state from localStorage on mount
  useEffect(() => {
    try {
      const savedState = localStorage.getItem('appState')
      if (savedState) {
        const parsedState = JSON.parse(savedState)
        // Only restore certain parts of state
        if (parsedState.theme) {
          dispatch({ type: ActionTypes.SET_THEME, payload: parsedState.theme })
        }
        if (parsedState.preferences) {
          dispatch({ type: ActionTypes.UPDATE_PREFERENCES, payload: parsedState.preferences })
        }
        if (parsedState.cart) {
          // Restore cart items
          parsedState.cart.items.forEach(item => {
            dispatch({ type: ActionTypes.ADD_TO_CART, payload: item })
          })
        }
      }
    } catch (error) {
      console.error('Error loading saved state:', error)
    }
  }, [])

  // Persist certain state changes to localStorage
  useEffect(() => {
    try {
      const stateToSave = {
        theme: state.theme,
        preferences: state.preferences,
        cart: state.cart
      }
      localStorage.setItem('appState', JSON.stringify(stateToSave))
    } catch (error) {
      console.error('Error saving state:', error)
    }
  }, [state.theme, state.preferences, state.cart])

  // Action creators (helper functions)
  const actions = {
    // User actions
    setUser: (user) => dispatch({ type: ActionTypes.SET_USER, payload: user }),
    clearUser: () => dispatch({ type: ActionTypes.CLEAR_USER }),
    setUserLoading: (loading) => dispatch({ type: ActionTypes.SET_USER_LOADING, payload: loading }),
    
    // Theme actions
    setTheme: (theme) => dispatch({ type: ActionTypes.SET_THEME, payload: theme }),
    toggleTheme: () => dispatch({ type: ActionTypes.TOGGLE_THEME }),
    
    // Notification actions
    addNotification: (notification) => dispatch({ type: ActionTypes.ADD_NOTIFICATION, payload: notification }),
    removeNotification: (id) => dispatch({ type: ActionTypes.REMOVE_NOTIFICATION, payload: id }),
    clearNotifications: () => dispatch({ type: ActionTypes.CLEAR_NOTIFICATIONS }),
    
    // Cart actions
    addToCart: (item) => dispatch({ type: ActionTypes.ADD_TO_CART, payload: item }),
    removeFromCart: (id) => dispatch({ type: ActionTypes.REMOVE_FROM_CART, payload: id }),
    updateCartItem: (id, quantity) => dispatch({ type: ActionTypes.UPDATE_CART_ITEM, payload: { id, quantity } }),
    clearCart: () => dispatch({ type: ActionTypes.CLEAR_CART }),
    
    // Preferences actions
    updatePreferences: (preferences) => dispatch({ type: ActionTypes.UPDATE_PREFERENCES, payload: preferences }),
    
    // Error actions
    setError: (key, message) => dispatch({ type: ActionTypes.SET_ERROR, payload: { key, message } }),
    clearError: (key) => dispatch({ type: ActionTypes.CLEAR_ERROR, payload: key }),
    clearAllErrors: () => dispatch({ type: ActionTypes.CLEAR_ALL_ERRORS })
  }

  const value = {
    state,
    actions,
    // Computed values
    isAuthenticated: !!state.user,
    hasCartItems: state.cart.count > 0,
    hasNotifications: state.notifications.length > 0,
    hasErrors: Object.values(state.errors).some(error => error !== null)
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

// Custom hook to use the context
export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}

// Export action types for use in components
export { ActionTypes }
