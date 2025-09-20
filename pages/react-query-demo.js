import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/ReactQueryDemo.module.css'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
  },
})

// API functions
const fetchProducts = async ({ pageParam = 1 }) => {
  const response = await fetch(`/api/products?page=${pageParam}&limit=6`)
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  return response.json()
}

const fetchUser = async (userId) => {
  const response = await fetch(`/api/users/${userId}`)
  if (!response.ok) {
    throw new Error('Failed to fetch user')
  }
  return response.json()
}

const createProduct = async (productData) => {
  const response = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData)
  })
  if (!response.ok) {
    throw new Error('Failed to create product')
  }
  return response.json()
}

const updateProduct = async ({ id, ...productData }) => {
  const response = await fetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData)
  })
  if (!response.ok) {
    throw new Error('Failed to update product')
  }
  return response.json()
}

const deleteProduct = async (productId) => {
  const response = await fetch(`/api/products/${productId}`, {
    method: 'DELETE'
  })
  if (!response.ok) {
    throw new Error('Failed to delete product')
  }
  return response.json()
}

// Products List with Infinite Query
function InfiniteProductsList() {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ['products', 'infinite'],
    queryFn: fetchProducts,
    getNextPageParam: (lastPage, pages) => {
      return lastPage.hasMore ? pages.length + 1 : undefined
    },
    staleTime: 5 * 60 * 1000,
  })

  if (status === 'loading') return <div className={styles.loading}>Loading products...</div>
  if (status === 'error') return <div className={styles.error}>Error: {error.message}</div>

  return (
    <div className={styles.section}>
      <h3>📦 Infinite Products List</h3>
      
      <div className={styles.infiniteInfo}>
        <p>Demonstrates infinite scrolling with React Query</p>
        {isFetching && !isFetchingNextPage && (
          <span className={styles.loadingIndicator}>🔄 Refreshing...</span>
        )}
      </div>

      <div className={styles.productGrid}>
        {data?.pages?.map((group, i) => (
          <div key={i} className={styles.pageGroup}>
            {group.products?.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <h4>{product.name}</h4>
                <p className={styles.price}>${product.price}</p>
                <p className={styles.category}>{product.category}</p>
              </div>
            ))}
          </div>
        )) || <div className={styles.loading}>No products available</div>}
      </div>

      <div className={styles.loadMoreSection}>
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
          className={styles.loadMoreButton}
        >
          {isFetchingNextPage
            ? 'Loading more...'
            : hasNextPage
            ? 'Load More'
            : 'Nothing more to load'}
        </button>
      </div>
    </div>
  )
}

// Product Management with Mutations
function ProductManagement() {
  const queryClient = useQueryClient()
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'electronics'
  })
  const [editingProduct, setEditingProduct] = useState(null)

  // Query for products
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products', 'management'],
    queryFn: () => fetch('/api/products').then(res => res.json()).then(data => data.products),
    staleTime: 2 * 60 * 1000,
  })

  // Create mutation
  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      setNewProduct({ name: '', price: '', category: 'electronics' })
    },
    onError: (error) => {
      alert('Failed to create product: ' + error.message)
    }
  })

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      setEditingProduct(null)
    },
    onError: (error) => {
      alert('Failed to update product: ' + error.message)
    }
  })

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onMutate: async (productId) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['products'] })

      // Snapshot the previous value
      const previousProducts = queryClient.getQueryData(['products', 'management'])

      // Optimistically update to the new value
      queryClient.setQueryData(['products', 'management'], (old) =>
        old?.filter(product => product.id !== productId)
      )

      // Return a context object with the snapshotted value
      return { previousProducts }
    },
    onError: (err, productId, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      queryClient.setQueryData(['products', 'management'], context.previousProducts)
      alert('Failed to delete product: ' + err.message)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })

  const handleCreate = () => {
    if (newProduct.name && newProduct.price) {
      createMutation.mutate({
        ...newProduct,
        price: parseFloat(newProduct.price)
      })
    }
  }

  const handleUpdate = () => {
    if (editingProduct) {
      updateMutation.mutate({
        id: editingProduct.id,
        ...editingProduct,
        price: parseFloat(editingProduct.price)
      })
    }
  }

  if (isLoading) return <div className={styles.loading}>Loading products...</div>
  if (error) return <div className={styles.error}>Error: {error.message}</div>

  return (
    <div className={styles.section}>
      <h3>🛠️ Product Management (Mutations)</h3>
      
      <div className={styles.mutationInfo}>
        <p>Demonstrates optimistic updates, error handling, and cache invalidation</p>
        <div className={styles.mutationStatus}>
          {createMutation.isPending && <span>Creating...</span>}
          {updateMutation.isPending && <span>Updating...</span>}
          {deleteMutation.isPending && <span>Deleting...</span>}
        </div>
      </div>

      {/* Create Form */}
      <div className={styles.createForm}>
        <h4>Create Product</h4>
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
          <button 
            onClick={handleCreate}
            disabled={createMutation.isPending}
            className={styles.createButton}
          >
            {createMutation.isPending ? 'Creating...' : 'Create'}
          </button>
        </div>
      </div>

      {/* Edit Form */}
      {editingProduct && (
        <div className={styles.editForm}>
          <h4>Edit Product</h4>
          <div className={styles.inputGroup}>
            <input
              type="text"
              value={editingProduct.name}
              onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
              className={styles.input}
            />
            <input
              type="number"
              value={editingProduct.price}
              onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
              className={styles.input}
            />
            <select
              value={editingProduct.category}
              onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
              className={styles.select}
            >
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="books">Books</option>
              <option value="home">Home</option>
            </select>
            <button 
              onClick={handleUpdate}
              disabled={updateMutation.isPending}
              className={styles.updateButton}
            >
              {updateMutation.isPending ? 'Updating...' : 'Update'}
            </button>
            <button 
              onClick={() => setEditingProduct(null)}
              className={styles.cancelButton}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Products List */}
      <div className={styles.managementGrid}>
        {products?.map(product => (
          <div key={product.id} className={styles.managementCard}>
            <h4>{product.name}</h4>
            <p className={styles.price}>${product.price}</p>
            <p className={styles.category}>{product.category}</p>
            <div className={styles.cardActions}>
              <button 
                onClick={() => setEditingProduct(product)}
                className={styles.editButton}
              >
                Edit
              </button>
              <button 
                onClick={() => deleteMutation.mutate(product.id)}
                disabled={deleteMutation.isPending}
                className={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// User Profile with Dependent Queries
function UserProfile() {
  const [selectedUserId, setSelectedUserId] = useState(null)

  // User query
  const { data: user, isLoading: userLoading, error: userError } = useQuery({
    queryKey: ['user', selectedUserId],
    queryFn: () => fetchUser(selectedUserId),
    enabled: !!selectedUserId,
    staleTime: 10 * 60 * 1000,
  })

  // User posts query (dependent on user)
  const { data: posts, isLoading: postsLoading } = useQuery({
    queryKey: ['posts', user?.id],
    queryFn: () => fetch(`/api/users/${user.id}/posts`).then(res => res.json()),
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000,
  })

  const userIds = [1, 2, 3]

  return (
    <div className={styles.section}>
      <h3>👤 User Profile (Dependent Queries)</h3>
      
      <div className={styles.userSelector}>
        <p>Select a user to load their profile and posts:</p>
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
          {userLoading && <div className={styles.loading}>Loading user...</div>}
          {userError && (
            <div className={styles.error}>
              Failed to load user: {userError.message}
            </div>
          )}
          {user && (
            <div className={styles.userInfo}>
              <h4>{user.name}</h4>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
              
              <div className={styles.userPosts}>
                <h5>Posts:</h5>
                {postsLoading && <div className={styles.loading}>Loading posts...</div>}
                {posts && (
                  <div className={styles.postsList}>
                    {posts?.map(post => (
                      <div key={post.id} className={styles.postCard}>
                        <h6>{post.title}</h6>
                        <p>{post.excerpt}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Cache Management
function CacheManagement() {
  const queryClient = useQueryClient()

  const handleInvalidateAll = () => {
    queryClient.invalidateQueries()
  }

  const handleInvalidateProducts = () => {
    queryClient.invalidateQueries({ queryKey: ['products'] })
  }

  const handleClearCache = () => {
    queryClient.clear()
  }

  const handlePrefetchUser = (userId) => {
    queryClient.prefetchQuery({
      queryKey: ['user', userId],
      queryFn: () => fetchUser(userId),
      staleTime: 10 * 60 * 1000,
    })
  }

  return (
    <div className={styles.section}>
      <h3>🗄️ Cache Management</h3>
      
      <div className={styles.cacheControls}>
        <button onClick={handleInvalidateAll} className={styles.cacheButton}>
          Invalidate All Queries
        </button>
        <button onClick={handleInvalidateProducts} className={styles.cacheButton}>
          Invalidate Products
        </button>
        <button onClick={handleClearCache} className={styles.clearButton}>
          Clear All Cache
        </button>
      </div>

      <div className={styles.prefetchSection}>
        <h4>Prefetch Users:</h4>
        <div className={styles.prefetchButtons}>
          {[1, 2, 3].map(userId => (
            <button
              key={userId}
              onClick={() => handlePrefetchUser(userId)}
              className={styles.prefetchButton}
            >
              Prefetch User {userId}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// React Query Features Info
function ReactQueryFeatures() {
  return (
    <div className={styles.section}>
      <h3>⚡ React Query Features</h3>
      
      <div className={styles.featuresGrid}>
        <div className={styles.featureCard}>
          <h4>🔄 Background Refetching</h4>
          <p>Automatic background updates keep data fresh</p>
        </div>
        <div className={styles.featureCard}>
          <h4>⚡ Optimistic Updates</h4>
          <p>UI updates immediately with rollback on error</p>
        </div>
        <div className={styles.featureCard}>
          <h4>🗄️ Intelligent Caching</h4>
          <p>Smart cache management with stale-while-revalidate</p>
        </div>
        <div className={styles.featureCard}>
          <h4>🔄 Infinite Queries</h4>
          <p>Built-in support for pagination and infinite scrolling</p>
        </div>
        <div className={styles.featureCard}>
          <h4>🎯 Dependent Queries</h4>
          <p>Queries that depend on other query results</p>
        </div>
        <div className={styles.featureCard}>
          <h4>🛠️ DevTools</h4>
          <p>Powerful development tools for debugging</p>
        </div>
      </div>
    </div>
  )
}

// Main React Query Demo Component
function ReactQueryDemoContent() {
  return (
    <div className={styles.container}>
      <Head>
        <title>React Query Demo - Next.js</title>
        <meta name="description" content="React Query (TanStack Query) server state management demo" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>⚡ React Query (TanStack Query) Demo</h1>
        
        <div className={styles.description}>
          <p>
            React Query is a powerful data synchronization library that provides 
            caching, background updates, optimistic updates, and much more for server state.
          </p>
        </div>

        <div className={styles.grid}>
          <InfiniteProductsList />
          <ProductManagement />
          <UserProfile />
          <CacheManagement />
          <ReactQueryFeatures />
        </div>

        <div className={styles.codeExample}>
          <h2>💻 React Query Code Examples</h2>
          
          <div className={styles.codeGrid}>
            <div className={styles.codeBlock}>
              <h3>Basic Query</h3>
              <pre>{`import { useQuery } from '@tanstack/react-query'

function Profile() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['profile'],
    queryFn: () => fetch('/api/profile').then(res => res.json()),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  })
  
  if (isLoading) return 'Loading...'
  if (error) return 'An error occurred: ' + error.message
  
  return <div>Hello {data.name}!</div>
}`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Mutations with Optimistic Updates</h3>
              <pre>{`const mutation = useMutation({
  mutationFn: updateTodo,
  onMutate: async (newTodo) => {
    // Cancel outgoing refetches
    await queryClient.cancelQueries({ queryKey: ['todos'] })
    
    // Snapshot previous value
    const previousTodos = queryClient.getQueryData(['todos'])
    
    // Optimistically update
    queryClient.setQueryData(['todos'], old => [...old, newTodo])
    
    return { previousTodos }
  },
  onError: (err, newTodo, context) => {
    // Rollback on error
    queryClient.setQueryData(['todos'], context.previousTodos)
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
  },
})`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Infinite Query</h3>
              <pre>{`const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
} = useInfiniteQuery({
  queryKey: ['projects'],
  queryFn: ({ pageParam = 0 }) =>
    fetch(\`/api/projects?cursor=\${pageParam}\`)
      .then(res => res.json()),
  getNextPageParam: (lastPage) => lastPage.nextCursor,
})

return (
  <div>
    {data.pages.map((group, i) => (
      <div key={i}>
        {group.projects.map(project => (
          <p key={project.id}>{project.name}</p>
        ))}
      </div>
    ))}
    <button
      onClick={() => fetchNextPage()}
      disabled={!hasNextPage || isFetchingNextPage}
    >
      Load More
    </button>
  </div>
)`}</pre>
            </div>

            <div className={styles.codeBlock}>
              <h3>Dependent Queries</h3>
              <pre>{`function UserPosts({ userId }) {
  // Get user first
  const { data: user } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
  })
  
  // Then get user's posts (depends on user)
  const { data: posts } = useQuery({
    queryKey: ['posts', user?.id],
    queryFn: () => fetchUserPosts(user.id),
    enabled: !!user?.id, // Only run if user exists
  })
  
  return (
    <div>
      <h1>{user?.name}</h1>
      {posts?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  )
}`}</pre>
            </div>
          </div>
        </div>

        <div className={styles.navigation}>
          <Link href="/swr-demo" className={styles.navLink}>
            ← SWR Demo
          </Link>
          <Link href="/state-management-demo" className={styles.navLink}>
            State Management Overview →
          </Link>
        </div>
      </main>
      
      <ReactQueryDevtools initialIsOpen={false} />
    </div>
  )
}

// Wrap with QueryClient Provider
export default function ReactQueryDemo() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDemoContent />
    </QueryClientProvider>
  )
}
