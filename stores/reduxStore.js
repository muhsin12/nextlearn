import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// User slice
const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    isAuthenticated: false,
    loading: false,
    error: null
  },
  reducers: {
    setUser: (state, action) => {
      state.data = action.payload
      state.isAuthenticated = !!action.payload
      state.loading = false
      state.error = null
    },
    clearUser: (state) => {
      state.data = null
      state.isAuthenticated = false
      state.loading = false
      state.error = null
    },
    setUserLoading: (state, action) => {
      state.loading = action.payload
    },
    setUserError: (state, action) => {
      state.error = action.payload
      state.loading = false
    }
  }
})

// Products slice with async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/products')
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      const data = await response.json()
      return data.products
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
      })
      if (!response.ok) {
        throw new Error('Failed to create product')
      }
      const data = await response.json()
      return data.product
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
    filters: {
      category: 'all',
      priceRange: [0, 1000],
      sortBy: 'name'
    }
  },
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = {
        category: 'all',
        priceRange: [0, 1000],
        sortBy: 'name'
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create product
      .addCase(createProduct.pending, (state) => {
        state.loading = true
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false
        state.items.push(action.payload)
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

// Shopping cart slice
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    total: 0,
    count: 0,
    isOpen: false
  },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      
      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1
      } else {
        state.items.push({
          ...action.payload,
          quantity: action.payload.quantity || 1
        })
      }
      
      // Recalculate totals
      state.total = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      state.count = state.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      
      // Recalculate totals
      state.total = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      state.count = state.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find(item => item.id === id)
      
      if (item) {
        item.quantity = quantity
        
        // Recalculate totals
        state.total = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        state.count = state.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    },
    clearCart: (state) => {
      state.items = []
      state.total = 0
      state.count = 0
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen
    },
    setCartOpen: (state, action) => {
      state.isOpen = action.payload
    }
  }
})

// UI slice
const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: 'light',
    sidebarOpen: false,
    notifications: [],
    modals: {
      login: false,
      cart: false,
      productDetails: false
    },
    loading: {
      global: false,
      page: false
    }
  },
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload
    },
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...action.payload
      })
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
    clearNotifications: (state) => {
      state.notifications = []
    },
    openModal: (state, action) => {
      state.modals[action.payload] = true
    },
    closeModal: (state, action) => {
      state.modals[action.payload] = false
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(key => {
        state.modals[key] = false
      })
    },
    setGlobalLoading: (state, action) => {
      state.loading.global = action.payload
    },
    setPageLoading: (state, action) => {
      state.loading.page = action.payload
    }
  }
})

// Configure store
export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    products: productsSlice.reducer,
    cart: cartSlice.reducer,
    ui: uiSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    }),
  devTools: process.env.NODE_ENV !== 'production'
})

// Export actions
export const { setUser, clearUser, setUserLoading, setUserError } = userSlice.actions
export const { setFilter, clearFilters } = productsSlice.actions
export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart, setCartOpen } = cartSlice.actions
export const { 
  setTheme, 
  toggleTheme, 
  toggleSidebar, 
  setSidebarOpen,
  addNotification,
  removeNotification,
  clearNotifications,
  openModal,
  closeModal,
  closeAllModals,
  setGlobalLoading,
  setPageLoading
} = uiSlice.actions

// Selectors
export const selectUser = (state) => state.user.data
export const selectIsAuthenticated = (state) => state.user.isAuthenticated
export const selectUserLoading = (state) => state.user.loading

export const selectProducts = (state) => state.products.items
export const selectProductsLoading = (state) => state.products.loading
export const selectProductsError = (state) => state.products.error
export const selectProductFilters = (state) => state.products.filters

export const selectCartItems = (state) => state.cart.items
export const selectCartTotal = (state) => state.cart.total
export const selectCartCount = (state) => state.cart.count
export const selectCartOpen = (state) => state.cart.isOpen

export const selectTheme = (state) => state.ui.theme
export const selectSidebarOpen = (state) => state.ui.sidebarOpen
export const selectNotifications = (state) => state.ui.notifications
export const selectModals = (state) => state.ui.modals
export const selectGlobalLoading = (state) => state.ui.loading.global

// Complex selectors
export const selectFilteredProducts = (state) => {
  const { items, filters } = state.products
  let filtered = [...items]
  
  // Filter by category
  if (filters.category !== 'all') {
    filtered = filtered.filter(product => product.category === filters.category)
  }
  
  // Filter by price range
  filtered = filtered.filter(product => 
    product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
  )
  
  // Sort
  filtered.sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'name':
      default:
        return a.name.localeCompare(b.name)
    }
  })
  
  return filtered
}

export const selectCartItemById = (state, id) => 
  state.cart.items.find(item => item.id === id)

export const selectHasNotifications = (state) => 
  state.ui.notifications.length > 0

export default store
