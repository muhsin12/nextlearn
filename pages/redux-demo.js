import { Provider, useSelector, useDispatch } from 'react-redux'
import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { 
  store, 
  setUser, 
  clearUser,
  fetchProducts,
  createProduct,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  setTheme,
  toggleTheme,
  addNotification,
  removeNotification,
  clearNotifications,
  setFilter,
  clearFilters,
  selectUser,
  selectIsAuthenticated,
  selectProducts,
  selectProductsLoading,
  selectProductsError,
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  selectTheme,
  selectNotifications,
  selectFilteredProducts
} from '../stores/reduxStore'
import styles from '../styles/ReduxDemo.module.css'

// User Management Component
function UserSection() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const [loginForm, setLoginForm] = useState({ email: '', name: '' })

  const handleLogin = () => {
    if (loginForm.email && loginForm.name) {
      dispatch(setUser({
        id: Date.now(),
        email: loginForm.email,
        name: loginForm.name,
        role: 'user'
      }))
      dispatch(addNotification({
        type: 'success',
        message: `Welcome, ${loginForm.name}!`
      }))
      setLoginForm({ email: '', name: '' })
    }
  }

  const handleLogout = () => {
    dispatch(clearUser())
    dispatch(addNotification({
      type: 'info',
      message: 'Logged out successfully'
    }))
  }

  return (
    <div className={styles.section}>
      <h3>👤 User Management (Redux)</h3>
      
      {isAuthenticated ? (
        <div className={styles.userInfo}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Logout
          </button>
        </div>
      ) : (
        <div className={styles.loginForm}>
          <input
            type="email"
            placeholder="Email"
            value={loginForm.email}
            onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Name"
            value={loginForm.name}
            onChange={(e) => setLoginForm({...loginForm, name: e.target.value})}
            className={styles.input}
          />
          <button onClick={handleLogin} className={styles.loginButton}>
            Login
          </button>
        </div>
      )}
    </div>
  )
}

// Products Management Component
function ProductsSection() {
  const dispatch = useDispatch()
  const products = useSelector(selectFilteredProducts) || []
  const loading = useSelector(selectProductsLoading)
  const error = useSelector(selectProductsError)
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'electronics'
  })

  const handleFetchProducts = () => {
    dispatch(fetchProducts())
  }

  const handleCreateProduct = () => {
    if (newProduct.name && newProduct.price) {
      dispatch(createProduct({
        ...newProduct,
        price: parseFloat(newProduct.price)
      }))
      setNewProduct({ name: '', price: '', category: 'electronics' })
    }
  }

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
    dispatch(addNotification({
      type: 'success',
      message: `${product.name} added to cart!`
    }))
  }

  return (
    <div className={styles.section}>
      <h3>📦 Products Management</h3>
      
      <div className={styles.productActions}>
        <button 
          onClick={handleFetchProducts} 
          disabled={loading}
          className={styles.fetchButton}
        >
          {loading ? 'Loading...' : 'Fetch Products'}
        </button>
        
        <div className={styles.createProduct}>
          <input
            type="text"
            placeholder="Product name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            className={styles.input}
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
            className={styles.input}
          />
          <select
            value={newProduct.category}
            onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
            className={styles.select}
          >
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
            <option value="home">Home</option>
          </select>
          <button onClick={handleCreateProduct} className={styles.createButton}>
            Create Product
          </button>
        </div>
      </div>

      {error && (
        <div className={styles.error}>
          Error: {error}
        </div>
      )}

      <div className={styles.productGrid}>
        {products.map(product => (
          <div key={product.id} className={styles.productCard}>
            <h4>{product.name}</h4>
            <p className={styles.price}>${product.price}</p>
            <p className={styles.category}>{product.category}</p>
            <button 
              onClick={() => handleAddToCart(product)}
              className={styles.addToCartButton}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// Shopping Cart Component
function CartSection() {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const cartTotal = useSelector(selectCartTotal)
  const cartCount = useSelector(selectCartCount)

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }))
    } else {
      dispatch(removeFromCart(id))
    }
  }

  const handleClearCart = () => {
    dispatch(clearCart())
    dispatch(addNotification({
      type: 'info',
      message: 'Cart cleared'
    }))
  }

  return (
    <div className={styles.section}>
      <h3>🛒 Shopping Cart</h3>
      
      <div className={styles.cartSummary}>
        <p><strong>Items:</strong> {cartCount}</p>
        <p><strong>Total:</strong> ${cartTotal.toFixed(2)}</p>
        {cartCount > 0 && (
          <button onClick={handleClearCart} className={styles.clearButton}>
            Clear Cart
          </button>
        )}
      </div>

      <div className={styles.cartItems}>
        {cartItems.map(item => (
          <div key={item.id} className={styles.cartItem}>
            <div className={styles.itemInfo}>
              <h4>{item.name}</h4>
              <p>${item.price}</p>
            </div>
            <div className={styles.quantityControls}>
              <button 
                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                className={styles.quantityButton}
              >
                -
              </button>
              <span className={styles.quantity}>{item.quantity}</span>
              <button 
                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                className={styles.quantityButton}
              >
                +
              </button>
            </div>
            <button 
              onClick={() => dispatch(removeFromCart(item.id))}
              className={styles.removeButton}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// Theme and UI Component
function UISection() {
  const dispatch = useDispatch()
  const theme = useSelector(selectTheme)
  const notifications = useSelector(selectNotifications)

  return (
    <div className={styles.section}>
      <h3>🎨 UI Controls</h3>
      
      <div className={styles.themeControls}>
        <p><strong>Current Theme:</strong> {theme}</p>
        <button onClick={() => dispatch(toggleTheme())} className={styles.themeButton}>
          Toggle Theme
        </button>
        <button 
          onClick={() => dispatch(setTheme('light'))} 
          className={styles.themeButton}
        >
          Light
        </button>
        <button 
          onClick={() => dispatch(setTheme('dark'))} 
          className={styles.themeButton}
        >
          Dark
        </button>
      </div>

      <div className={styles.notificationControls}>
        <h4>Notifications ({notifications.length})</h4>
        <button 
          onClick={() => dispatch(addNotification({
            type: 'info',
            message: 'Test notification'
          }))}
          className={styles.addNotificationButton}
        >
          Add Test Notification
        </button>
        {notifications.length > 0 && (
          <button 
            onClick={() => dispatch(clearNotifications())}
            className={styles.clearNotificationsButton}
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  )
}

// Notifications Component
function NotificationsList() {
  const dispatch = useDispatch()
  const notifications = useSelector(selectNotifications)

  return (
    <div className={styles.notifications}>
      {notifications.map(notification => (
        <div 
          key={notification.id}
          className={`${styles.notification} ${styles[notification.type]}`}
        >
          <span>{notification.message}</span>
          <button 
            onClick={() => dispatch(removeNotification(notification.id))}
            className={styles.closeButton}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

// Filters Component
function FiltersSection() {
  const dispatch = useDispatch()

  const handleFilterChange = (filterType, value) => {
    dispatch(setFilter({ [filterType]: value }))
  }

  return (
    <div className={styles.section}>
      <h3>🔍 Product Filters</h3>
      
      <div className={styles.filters}>
        <select 
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className={styles.select}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="books">Books</option>
          <option value="home">Home</option>
        </select>
        
        <select 
          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          className={styles.select}
        >
          <option value="name">Sort by Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
        
        <button 
          onClick={() => dispatch(clearFilters())}
          className={styles.clearFiltersButton}
        >
          Clear Filters
        </button>
      </div>
    </div>
  )
}

// Redux DevTools Info Component
function DevToolsInfo() {
  return (
    <div className={styles.section}>
      <h3>🛠️ Redux DevTools</h3>
      <div className={styles.devToolsInfo}>
        <p>Open Redux DevTools to see:</p>
        <ul>
          <li>Action dispatching in real-time</li>
          <li>State tree changes</li>
          <li>Time-travel debugging</li>
          <li>Action replay</li>
          <li>State diff visualization</li>
        </ul>
        <p>
          <strong>Tip:</strong> Install the Redux DevTools browser extension 
          and open your browser's developer tools to see the Redux tab.
        </p>
      </div>
    </div>
  )
}

// Main Redux Demo Component
function ReduxDemoContent() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Redux Toolkit Demo - Next.js</title>
        <meta name="description" content="Redux Toolkit state management demo" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>🔴 Redux Toolkit Demo</h1>
        
        <div className={styles.description}>
          <p>
            This demo showcases Redux Toolkit with Next.js, featuring async thunks, 
            complex state management, and Redux DevTools integration.
          </p>
        </div>

        <div className={styles.grid}>
          <UserSection />
          <UISection />
          <FiltersSection />
          <ProductsSection />
          <CartSection />
          <DevToolsInfo />
        </div>

        <div className={styles.codeExample}>
          <h2>📝 Redux Toolkit Code Pattern</h2>
          <pre className={styles.codeBlock}>
{`// Creating a slice with Redux Toolkit
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunk for API calls
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      return data.products
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Slice definition
const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    // Synchronous reducers
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

// Configure store
export const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    cart: cartSlice.reducer,
    user: userSlice.reducer
  }
})

// In component
import { useSelector, useDispatch } from 'react-redux'

function ProductList() {
  const dispatch = useDispatch()
  const products = useSelector(state => state.products.items)
  const loading = useSelector(state => state.products.loading)
  
  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])
  
  return (
    <div>
      {loading ? 'Loading...' : products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  )
}`}
          </pre>
        </div>

        <div className={styles.navigation}>
          <Link href="/state-management-demo" className={styles.navLink}>
            ← State Management Overview
          </Link>
          <Link href="/swr-demo" className={styles.navLink}>
            SWR Demo →
          </Link>
        </div>

        <NotificationsList />
      </main>
    </div>
  )
}

// Wrap with Redux Provider
export default function ReduxDemo() {
  return (
    <Provider store={store}>
      <ReduxDemoContent />
    </Provider>
  )
}
