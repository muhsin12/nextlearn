import useSWR, { mutate } from 'swr'
import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/SWRDemo.module.css'

// Fetcher function for SWR
const fetcher = (url) => fetch(url).then((res) => {
  if (!res.ok) {
    throw new Error('Failed to fetch')
  }
  return res.json()
})

// Custom hook for products with SWR
function useProducts() {
  const { data, error, isLoading, mutate: mutateProducts } = useSWR('/api/products', fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    dedupingInterval: 5000,
    errorRetryCount: 3,
    errorRetryInterval: 1000
  })

  return {
    products: data?.products || [],
    isLoading,
    isError: error,
    mutateProducts
  }
}

// Custom hook for user data
function useUser(userId) {
  const { data, error, isLoading } = useSWR(
    userId ? `/api/users/${userId}` : null, 
    fetcher,
    {
      revalidateOnFocus: false,
      refreshInterval: 0
    }
  )

  return {
    user: data,
    isLoading,
    isError: error
  }
}

// Products List Component
function ProductsList() {
  const { products, isLoading, isError, mutateProducts } = useProducts()
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'electronics' })

  const handleCreateProduct = async () => {
    if (!newProduct.name || !newProduct.price) return

    try {
      // Optimistic update
      const tempProduct = {
        id: Date.now(),
        ...newProduct,
        price: parseFloat(newProduct.price)
      }
      
      mutateProducts(
        (currentData) => ({
          ...currentData,
          products: [...(currentData?.products || []), tempProduct]
        }),
        false // Don't revalidate immediately
      )

      // Make API call
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          price: parseFloat(newProduct.price)
        })
      })

      if (!response.ok) {
        throw new Error('Failed to create product')
      }

      // Revalidate to get the real data
      mutateProducts()
      setNewProduct({ name: '', price: '', category: 'electronics' })
    } catch (error) {
      // Revert optimistic update on error
      mutateProducts()
      alert('Failed to create product: ' + error.message)
    }
  }

  const handleDeleteProduct = async (productId) => {
    try {
      // Optimistic update
      mutateProducts(
        (currentData) => ({
          ...currentData,
          products: currentData?.products?.filter(p => p.id !== productId) || []
        }),
        false
      )

      // Make API call
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete product')
      }

      // Revalidate
      mutateProducts()
    } catch (error) {
      // Revert on error
      mutateProducts()
      alert('Failed to delete product: ' + error.message)
    }
  }

  if (isError) {
    return (
      <div className={styles.section}>
        <h3>📦 Products (SWR)</h3>
        <div className={styles.error}>
          <p>Failed to load products: {isError.message}</p>
          <button onClick={() => mutateProducts()} className={styles.retryButton}>
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.section}>
      <h3>📦 Products with SWR</h3>
      
      <div className={styles.swr_info}>
        <p><strong>Status:</strong> {isLoading ? 'Loading...' : `${products.length} products loaded`}</p>
        <p><strong>Features:</strong> Auto-refresh, optimistic updates, error retry</p>
        <button onClick={() => mutateProducts()} className={styles.refreshButton}>
          🔄 Manual Refresh
        </button>
      </div>

      <div className={styles.createForm}>
        <h4>Add New Product</h4>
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
            Add Product
          </button>
        </div>
      </div>

      <div className={styles.productGrid}>
        {isLoading && products.length === 0 ? (
          <div className={styles.loading}>Loading products...</div>
        ) : (
          products.map(product => (
            <div key={product.id} className={styles.productCard}>
              <h4>{product.name}</h4>
              <p className={styles.price}>${product.price}</p>
              <p className={styles.category}>{product.category}</p>
              <button 
                onClick={() => handleDeleteProduct(product.id)}
                className={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// Cache Management Component
function CacheManagement() {
  const [cacheKeys, setCacheKeys] = useState([])

  const handleShowCache = () => {
    // Get all SWR cache keys (this is a simplified example)
    const keys = ['/api/products', '/api/users/1', '/api/users/2']
    setCacheKeys(keys)
  }

  const handleClearCache = (key) => {
    mutate(key, undefined, false)
    setCacheKeys(cacheKeys.filter(k => k !== key))
  }

  const handleClearAllCache = () => {
    cacheKeys.forEach(key => mutate(key, undefined, false))
    setCacheKeys([])
  }

  return (
    <div className={styles.section}>
      <h3>🗄️ Cache Management</h3>
      
      <div className={styles.cacheControls}>
        <button onClick={handleShowCache} className={styles.cacheButton}>
          Show Cache Keys
        </button>
        <button onClick={handleClearAllCache} className={styles.clearAllButton}>
          Clear All Cache
        </button>
      </div>

      <div className={styles.cacheList}>
        {cacheKeys.map(key => (
          <div key={key} className={styles.cacheItem}>
            <span className={styles.cacheKey}>{key}</span>
            <button 
              onClick={() => handleClearCache(key)}
              className={styles.clearButton}
            >
              Clear
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// User Profile Component with conditional fetching
function UserProfile() {
  const [selectedUserId, setSelectedUserId] = useState(null)
  const { user, isLoading, isError } = useUser(selectedUserId)

  const userIds = [1, 2, 3]

  return (
    <div className={styles.section}>
      <h3>👤 User Profile (Conditional Fetching)</h3>
      
      <div className={styles.userSelector}>
        <p>Select a user to load their profile:</p>
        <div className={styles.userButtons}>
          {userIds.map(id => (
            <button
              key={id}
              onClick={() => setSelectedUserId(id)}
              className={`${styles.userButton} ${selectedUserId === id ? styles.active : ''}`}
            >
              User {id}
            </button>
          ))}
          <button
            onClick={() => setSelectedUserId(null)}
            className={styles.clearUserButton}
          >
            Clear
          </button>
        </div>
      </div>

      {selectedUserId && (
        <div className={styles.userProfile}>
          {isLoading && <div className={styles.loading}>Loading user...</div>}
          {isError && (
            <div className={styles.error}>
              Failed to load user: {isError.message}
            </div>
          )}
          {user && (
            <div className={styles.userInfo}>
              <h4>{user.name}</h4>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>ID:</strong> {user.id}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Real-time Data Component
function RealTimeData() {
  const { data: stats, error, isLoading } = useSWR('/api/stats', fetcher, {
    refreshInterval: 2000, // Refresh every 2 seconds
    revalidateOnFocus: true
  })

  return (
    <div className={styles.section}>
      <h3>📊 Real-time Stats</h3>
      
      <div className={styles.statsInfo}>
        <p>Auto-refreshing every 2 seconds</p>
        {isLoading && <span className={styles.loadingIndicator}>🔄</span>}
      </div>

      {error ? (
        <div className={styles.error}>
          Failed to load stats: {error.message}
        </div>
      ) : (
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <h4>Active Users</h4>
            <p className={styles.statValue}>{stats?.activeUsers || 0}</p>
          </div>
          <div className={styles.statCard}>
            <h4>Total Products</h4>
            <p className={styles.statValue}>{stats?.totalProducts || 0}</p>
          </div>
          <div className={styles.statCard}>
            <h4>Revenue</h4>
            <p className={styles.statValue}>${stats?.revenue || 0}</p>
          </div>
          <div className={styles.statCard}>
            <h4>Last Updated</h4>
            <p className={styles.timestamp}>
              {stats?.timestamp ? new Date(stats.timestamp).toLocaleTimeString() : '--:--:--'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

// SWR Configuration Component
function SWRConfiguration() {
  return (
    <div className={styles.section}>
      <h3>⚙️ SWR Configuration</h3>
      
      <div className={styles.configInfo}>
        <h4>Current Configuration:</h4>
        <ul>
          <li><strong>refreshInterval:</strong> 30s for products, 2s for stats</li>
          <li><strong>revalidateOnFocus:</strong> Enabled</li>
          <li><strong>revalidateOnReconnect:</strong> Enabled</li>
          <li><strong>dedupingInterval:</strong> 5s</li>
          <li><strong>errorRetryCount:</strong> 3 attempts</li>
          <li><strong>errorRetryInterval:</strong> 1s</li>
        </ul>
      </div>

      <div className={styles.features}>
        <h4>SWR Features Demonstrated:</h4>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h5>🔄 Auto Refresh</h5>
            <p>Data automatically refreshes in the background</p>
          </div>
          <div className={styles.featureCard}>
            <h5>⚡ Optimistic Updates</h5>
            <p>UI updates immediately, then syncs with server</p>
          </div>
          <div className={styles.featureCard}>
            <h5>🗄️ Smart Caching</h5>
            <p>Intelligent cache management and deduplication</p>
          </div>
          <div className={styles.featureCard}>
            <h5>🔌 Focus Revalidation</h5>
            <p>Revalidates when user returns to tab</p>
          </div>
          <div className={styles.featureCard}>
            <h5>🔄 Error Retry</h5>
            <p>Automatic retry with exponential backoff</p>
          </div>
          <div className={styles.featureCard}>
            <h5>📡 Real-time Updates</h5>
            <p>Live data synchronization</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SWRDemo() {
  return (
    <div className={styles.container}>
      <Head>
        <title>SWR Demo - Next.js</title>
        <meta name="description" content="SWR server state management demo" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>📡 SWR Server State Management</h1>
        
        <div className={styles.description}>
          <p>
            SWR (stale-while-revalidate) is a data fetching library that provides 
            caching, revalidation, focus tracking, refetching on interval, and more.
          </p>
        </div>

        <div className={styles.grid}>
          <ProductsList />
          <UserProfile />
          <RealTimeData />
          <CacheManagement />
          <SWRConfiguration />
        </div>

        <div className={styles.codeExample}>
          <h2>💻 SWR Code Examples</h2>
          
          <div className={styles.codeGrid}>
            <div className={styles.codeBlock}>
              <h3>Basic Usage</h3>
              <pre>{`import useSWR from 'swr'

const fetcher = (url) => fetch(url).then(res => res.json())

function Profile() {
  const { data, error, isLoading } = useSWR('/api/user', fetcher)
  
  if (error) return <div>Failed to load</div>
  if (isLoading) return <div>Loading...</div>
  
  return <div>Hello {data.name}!</div>
}`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Optimistic Updates</h3>
              <pre>{`import { mutate } from 'swr'

async function updateUser(newData) {
  // Update UI immediately
  mutate('/api/user', newData, false)
  
  try {
    // Send to server
    await fetch('/api/user', {
      method: 'PUT',
      body: JSON.stringify(newData)
    })
    
    // Revalidate
    mutate('/api/user')
  } catch (error) {
    // Revert on error
    mutate('/api/user')
  }
}`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Configuration Options</h3>
              <pre>{`const { data } = useSWR('/api/data', fetcher, {
  refreshInterval: 1000,        // Refresh every second
  revalidateOnFocus: true,      // Revalidate on window focus
  revalidateOnReconnect: true,  // Revalidate on reconnect
  dedupingInterval: 2000,       // Dedupe requests for 2s
  errorRetryCount: 3,           // Retry 3 times on error
  errorRetryInterval: 1000,     // Wait 1s between retries
  onSuccess: (data) => {
    console.log('Data loaded:', data)
  },
  onError: (error) => {
    console.error('Error:', error)
  }
})`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Conditional Fetching</h3>
              <pre>{`function User({ userId }) {
  // Only fetch if userId exists
  const { data } = useSWR(
    userId ? \`/api/users/\${userId}\` : null,
    fetcher
  )
  
  return data ? <div>{data.name}</div> : <div>No user</div>
}

// Or with a function
const { data } = useSWR(
  () => shouldFetch ? '/api/data' : null,
  fetcher
)`}</pre>
            </div>
          </div>
        </div>

        <div className={styles.navigation}>
          <Link href="/redux-demo" className={styles.navLink}>
            ← Redux Demo
          </Link>
          <Link href="/react-query-demo" className={styles.navLink}>
            React Query Demo →
          </Link>
        </div>
      </main>
    </div>
  )
}
