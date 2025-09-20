import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/ApiDemo.module.css'

export default function ApiDemo() {
  const [apiResponse, setApiResponse] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    description: ''
  })

  // Fetch hello API on component mount
  useEffect(() => {
    fetchHelloApi()
    fetchProducts()
  }, [])

  const fetchHelloApi = async () => {
    try {
      const response = await fetch('/api/hello')
      const data = await response.json()
      setApiResponse(data)
    } catch (error) {
      console.error('Error fetching hello API:', error)
    }
  }

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      if (data.success) {
        setProducts(data.data)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProduct = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      })

      const data = await response.json()
      
      if (data.success) {
        alert('Product created successfully!')
        setNewProduct({ name: '', price: '', category: '', description: '' })
        fetchProducts() // Refresh the products list
      } else {
        alert('Error: ' + data.error)
      }
    } catch (error) {
      console.error('Error creating product:', error)
      alert('Error creating product')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    setLoading(true)
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      })

      const data = await response.json()
      
      if (data.success) {
        alert('Product deleted successfully!')
        fetchProducts() // Refresh the products list
      } else {
        alert('Error: ' + data.error)
      }
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Error deleting product')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewProduct(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>API Demo - Next.js Sample Project</title>
        <meta name="description" content="Demonstration of Next.js API routes" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>API Routes Demo</h1>

        {/* Hello API Section */}
        <section className={styles.section}>
          <h2>🚀 Simple API Route</h2>
          <div className={styles.apiCard}>
            <h3>GET /api/hello</h3>
            {apiResponse ? (
              <pre className={styles.jsonResponse}>
                {JSON.stringify(apiResponse, null, 2)}
              </pre>
            ) : (
              <p>Loading...</p>
            )}
            <button onClick={fetchHelloApi} className={styles.refreshBtn}>
              Refresh API Call
            </button>
          </div>
        </section>

        {/* Products API Section */}
        <section className={styles.section}>
          <h2>📦 Products API (CRUD Operations)</h2>
          
          {/* Create Product Form */}
          <div className={styles.createForm}>
            <h3>Create New Product</h3>
            <form onSubmit={handleCreateProduct}>
              <div className={styles.formGrid}>
                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  value={newProduct.name}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={newProduct.price}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={newProduct.category}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description"
                  value={newProduct.description}
                  onChange={handleInputChange}
                />
              </div>
              <button type="submit" disabled={loading} className={styles.createBtn}>
                {loading ? 'Creating...' : 'Create Product'}
              </button>
            </form>
          </div>

          {/* Products List */}
          <div className={styles.productsList}>
            <h3>Products List (GET /api/products)</h3>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className={styles.productsGrid}>
                {products.map(product => (
                  <div key={product.id} className={styles.productCard}>
                    <h4>{product.name}</h4>
                    <p className={styles.price}>${product.price}</p>
                    <p className={styles.category}>{product.category}</p>
                    <p className={styles.description}>{product.description}</p>
                    <div className={styles.productActions}>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className={styles.deleteBtn}
                        disabled={loading}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* API Routes Explanation */}
        <section className={styles.explanation}>
          <h2>🔍 API Routes Explanation</h2>
          <div className={styles.explanationGrid}>
            <div className={styles.explanationCard}>
              <h3>📁 File Structure</h3>
              <ul>
                <li><code>pages/api/hello.js</code> → <code>/api/hello</code></li>
                <li><code>pages/api/products/index.js</code> → <code>/api/products</code></li>
                <li><code>pages/api/products/[id].js</code> → <code>/api/products/1</code></li>
              </ul>
            </div>
            
            <div className={styles.explanationCard}>
              <h3>🔧 HTTP Methods</h3>
              <ul>
                <li><strong>GET:</strong> Retrieve data</li>
                <li><strong>POST:</strong> Create new data</li>
                <li><strong>PUT:</strong> Update existing data</li>
                <li><strong>DELETE:</strong> Remove data</li>
              </ul>
            </div>
            
            <div className={styles.explanationCard}>
              <h3>✨ Key Features</h3>
              <ul>
                <li>Server-side execution</li>
                <li>Built-in request/response handling</li>
                <li>Dynamic routing support</li>
                <li>Middleware support</li>
                <li>Environment variables access</li>
              </ul>
            </div>
          </div>
        </section>

        <nav className={styles.navigation}>
          <Link href="/" className={styles.backLink}>
            ← Back to Home
          </Link>
        </nav>
      </main>
    </div>
  )
}
