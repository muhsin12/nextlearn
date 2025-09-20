import { useState, useEffect } from 'react'
import { Provider } from 'react-redux'
import Head from 'next/head'
import Link from 'next/link'
import { useAppContext } from '../contexts/AppContext'
import { useStore, useTheme, useCart, useCartActions, useThemeActions } from '../stores/zustandStore'
import { store } from '../stores/reduxStore'
import styles from '../styles/StateManagement.module.css'

// Context API Demo Component
function ContextDemo() {
  const { state, actions } = useAppContext()
  const [newItem, setNewItem] = useState({ name: '', price: 0 })

  const handleAddToCart = () => {
    if (newItem.name && newItem.price > 0) {
      actions.addToCart({
        id: Date.now(),
        name: newItem.name,
        price: parseFloat(newItem.price),
        quantity: 1
      })
      setNewItem({ name: '', price: 0 })
      actions.addNotification({
        type: 'success',
        message: `${newItem.name} added to cart!`
      })
    }
  }

  return (
    <div className={styles.demoSection}>
      <h3>🔄 React Context API</h3>
      
      <div className={styles.stateDisplay}>
        <h4>Current State:</h4>
        <div className={styles.stateGrid}>
          <div className={styles.stateCard}>
            <strong>Theme:</strong> {state.theme}
            <button onClick={actions.toggleTheme} className={styles.actionButton}>
              Toggle Theme
            </button>
          </div>
          
          <div className={styles.stateCard}>
            <strong>Cart Items:</strong> {state.cart.count}
            <strong>Total:</strong> ${state.cart.total.toFixed(2)}
          </div>
          
          <div className={styles.stateCard}>
            <strong>Notifications:</strong> {state.notifications.length}
            {state.notifications.length > 0 && (
              <button onClick={actions.clearNotifications} className={styles.actionButton}>
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <h4>Add Item to Cart:</h4>
        <div className={styles.inputGroup}>
          <input
            type="text"
            placeholder="Item name"
            value={newItem.name}
            onChange={(e) => setNewItem({...newItem, name: e.target.value})}
            className={styles.input}
          />
          <input
            type="number"
            placeholder="Price"
            value={newItem.price}
            onChange={(e) => setNewItem({...newItem, price: e.target.value})}
            className={styles.input}
          />
          <button onClick={handleAddToCart} className={styles.addButton}>
            Add to Cart
          </button>
        </div>
      </div>

      <div className={styles.cartItems}>
        <h4>Cart Items:</h4>
        {state.cart.items.map(item => (
          <div key={item.id} className={styles.cartItem}>
            <span>{item.name} - ${item.price} x {item.quantity}</span>
            <button 
              onClick={() => actions.removeFromCart(item.id)}
              className={styles.removeButton}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className={styles.notifications}>
        {state.notifications.map(notification => (
          <div 
            key={notification.id} 
            className={`${styles.notification} ${styles[notification.type]}`}
          >
            {notification.message}
            <button 
              onClick={() => actions.removeNotification(notification.id)}
              className={styles.closeButton}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// Zustand Demo Component
function ZustandDemo() {
  const theme = useTheme()
  const cart = useCart()
  const { toggleTheme } = useThemeActions()
  const { addToCart, removeFromCart, clearCart } = useCartActions()
  const [newProduct, setNewProduct] = useState({ name: '', price: 0 })

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price > 0) {
      addToCart({
        id: Date.now(),
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        quantity: 1
      })
      setNewProduct({ name: '', price: 0 })
    }
  }

  return (
    <div className={styles.demoSection}>
      <h3>🐻 Zustand Store</h3>
      
      <div className={styles.stateDisplay}>
        <h4>Zustand State:</h4>
        <div className={styles.stateGrid}>
          <div className={styles.stateCard}>
            <strong>Theme:</strong> {theme}
            <button onClick={toggleTheme} className={styles.actionButton}>
              Toggle Theme
            </button>
          </div>
          
          <div className={styles.stateCard}>
            <strong>Cart Items:</strong> {cart.count}
            <strong>Total:</strong> ${cart.total.toFixed(2)}
            {cart.count > 0 && (
              <button onClick={clearCart} className={styles.actionButton}>
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <h4>Add Product:</h4>
        <div className={styles.inputGroup}>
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
          <button onClick={handleAddProduct} className={styles.addButton}>
            Add Product
          </button>
        </div>
      </div>

      <div className={styles.cartItems}>
        <h4>Zustand Cart:</h4>
        {cart.items.map(item => (
          <div key={item.id} className={styles.cartItem}>
            <span>{item.name} - ${item.price} x {item.quantity}</span>
            <button 
              onClick={() => removeFromCart(item.id)}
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

// Redux Demo Component (needs to be wrapped with Provider)
function ReduxDemoInner() {
  // This would use Redux hooks
  return (
    <div className={styles.demoSection}>
      <h3>🔴 Redux Toolkit</h3>
      <p>Redux demo would go here (requires Provider wrapper)</p>
    </div>
  )
}

// SWR Demo Component
function SWRDemo() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/products')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className={styles.demoSection}>
      <h3>📡 SWR (Server State)</h3>
      
      <div className={styles.serverState}>
        <button onClick={fetchData} className={styles.refreshButton} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh Data'}
        </button>
        
        {error && (
          <div className={styles.error}>
            Error: {error}
          </div>
        )}
        
        {data && (
          <div className={styles.dataDisplay}>
            <h4>Products from API:</h4>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  )
}

// Main component
export default function StateManagementDemo() {
  const [activeTab, setActiveTab] = useState('comparison')

  const tabs = [
    { id: 'comparison', label: 'Comparison', icon: '📊' },
    { id: 'context', label: 'Context API', icon: '🔄' },
    { id: 'zustand', label: 'Zustand', icon: '🐻' },
    { id: 'redux', label: 'Redux', icon: '🔴' },
    { id: 'server', label: 'Server State', icon: '📡' }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>State Management Demo - Next.js</title>
        <meta name="description" content="Advanced state management patterns in Next.js" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>🗃️ Advanced State Management</h1>
        
        <div className={styles.tabs}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.tabContent}>
          {activeTab === 'comparison' && (
            <div className={styles.comparison}>
              <h2>📊 State Management Solutions Comparison</h2>
              
              <div className={styles.comparisonTable}>
                <table>
                  <thead>
                    <tr>
                      <th>Solution</th>
                      <th>Bundle Size</th>
                      <th>Learning Curve</th>
                      <th>DevTools</th>
                      <th>TypeScript</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>useState/useReducer</strong></td>
                      <td>🟢 0KB (built-in)</td>
                      <td>🟢 Easy</td>
                      <td>🟡 React DevTools</td>
                      <td>🟢 Excellent</td>
                      <td>Component state</td>
                    </tr>
                    <tr>
                      <td><strong>Context API</strong></td>
                      <td>🟢 0KB (built-in)</td>
                      <td>🟡 Medium</td>
                      <td>🟡 React DevTools</td>
                      <td>🟢 Excellent</td>
                      <td>Theme, auth, small apps</td>
                    </tr>
                    <tr>
                      <td><strong>Zustand</strong></td>
                      <td>🟢 2.9KB</td>
                      <td>🟢 Easy</td>
                      <td>🟢 Excellent</td>
                      <td>🟢 Excellent</td>
                      <td>Medium apps, simple global state</td>
                    </tr>
                    <tr>
                      <td><strong>Redux Toolkit</strong></td>
                      <td>🟡 11KB</td>
                      <td>🔴 Steep</td>
                      <td>🟢 Excellent</td>
                      <td>🟢 Excellent</td>
                      <td>Large apps, complex state</td>
                    </tr>
                    <tr>
                      <td><strong>SWR</strong></td>
                      <td>🟡 4.2KB</td>
                      <td>🟢 Easy</td>
                      <td>🟡 Basic</td>
                      <td>🟢 Excellent</td>
                      <td>Server state, data fetching</td>
                    </tr>
                    <tr>
                      <td><strong>React Query</strong></td>
                      <td>🔴 13KB</td>
                      <td>🟡 Medium</td>
                      <td>🟢 Excellent</td>
                      <td>🟢 Excellent</td>
                      <td>Complex server state</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className={styles.recommendations}>
                <h3>🎯 Recommendations</h3>
                <div className={styles.recommendationGrid}>
                  <div className={styles.recommendationCard}>
                    <h4>🏠 Small Apps</h4>
                    <p><strong>useState + Context API</strong></p>
                    <ul>
                      <li>Built into React</li>
                      <li>No extra dependencies</li>
                      <li>Perfect for theme, auth</li>
                    </ul>
                  </div>
                  
                  <div className={styles.recommendationCard}>
                    <h4>🏢 Medium Apps</h4>
                    <p><strong>Zustand + SWR</strong></p>
                    <ul>
                      <li>Lightweight and fast</li>
                      <li>Great developer experience</li>
                      <li>Easy to learn and use</li>
                    </ul>
                  </div>
                  
                  <div className={styles.recommendationCard}>
                    <h4>🏭 Large Apps</h4>
                    <p><strong>Redux Toolkit + RTK Query</strong></p>
                    <ul>
                      <li>Predictable state updates</li>
                      <li>Time-travel debugging</li>
                      <li>Excellent for complex logic</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'context' && <ContextDemo />}
          {activeTab === 'zustand' && <ZustandDemo />}
          {activeTab === 'redux' && <ReduxDemoInner />}
          {activeTab === 'server' && <SWRDemo />}
        </div>

        <div className={styles.codeExamples}>
          <h2>💻 Code Examples</h2>
          
          <div className={styles.codeGrid}>
            <div className={styles.codeBlock}>
              <h3>Context API Pattern</h3>
              <pre>{`// Create context
const AppContext = createContext()

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

// Custom hook
export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Zustand Pattern</h3>
              <pre>{`import { create } from 'zustand'

export const useStore = create((set, get) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 })
}))

// In component
function Counter() {
  const { count, increment, decrement } = useStore()
  return (
    <div>
      <span>{count}</span>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )
}`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Redux Toolkit Pattern</h3>
              <pre>{`import { createSlice, configureStore } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    }
  }
})

export const { increment, decrement } = counterSlice.actions

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
})

// In component
import { useSelector, useDispatch } from 'react-redux'

function Counter() {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()
  
  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  )
}`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>SWR Pattern</h3>
              <pre>{`import useSWR from 'swr'

const fetcher = (url) => fetch(url).then(res => res.json())

function Profile() {
  const { data, error, isLoading } = useSWR('/api/user', fetcher)
  
  if (error) return <div>Failed to load</div>
  if (isLoading) return <div>Loading...</div>
  
  return <div>Hello {data.name}!</div>
}

// With mutations
import { mutate } from 'swr'

function updateUser() {
  mutate('/api/user', updatedUser, false)
  // Update the data immediately and revalidate
}`}</pre>
            </div>
          </div>
        </div>

        <div className={styles.navigation}>
          <Link href="/nextauth-flow-demo" className={styles.navLink}>
            ← Auth Flow Demo
          </Link>
          <Link href="/" className={styles.navLink}>
            🏠 Home
          </Link>
        </div>
      </main>
    </div>
  )
}
