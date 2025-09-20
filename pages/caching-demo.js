import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/CachingDemo.module.css'

export default function CachingDemo() {
  const [browserCacheData, setBrowserCacheData] = useState(null)
  const [memoryCacheData, setMemoryCacheData] = useState(null)
  const [apiCacheData, setApiCacheData] = useState(null)
  const [loading, setLoading] = useState({})
  const [cacheStats, setCacheStats] = useState({
    hits: 0,
    misses: 0,
    localStorage: 0,
    sessionStorage: 0
  })

  // 1. BROWSER CACHING - localStorage/sessionStorage
  const testBrowserCache = () => {
    setLoading(prev => ({ ...prev, browser: true }))
    
    setTimeout(() => {
      const cachedData = localStorage.getItem('demo-cache')
      
      if (cachedData) {
        // Cache hit
        setBrowserCacheData(JSON.parse(cachedData))
        setCacheStats(prev => ({ ...prev, hits: prev.hits + 1 }))
      } else {
        // Cache miss - generate new data
        const newData = {
          timestamp: new Date().toISOString(),
          randomValue: Math.floor(Math.random() * 1000),
          source: 'Fresh data generated'
        }
        
        localStorage.setItem('demo-cache', JSON.stringify(newData))
        setBrowserCacheData(newData)
        setCacheStats(prev => ({ 
          ...prev, 
          misses: prev.misses + 1,
          localStorage: prev.localStorage + 1
        }))
      }
      
      setLoading(prev => ({ ...prev, browser: false }))
    }, 500)
  }

  // 2. MEMORY CACHING - In-memory cache simulation
  const memoryCache = new Map()
  
  const testMemoryCache = () => {
    setLoading(prev => ({ ...prev, memory: true }))
    
    setTimeout(() => {
      const cacheKey = 'memory-demo'
      
      if (memoryCache.has(cacheKey)) {
        // Cache hit
        const cached = memoryCache.get(cacheKey)
        setMemoryCacheData({ ...cached, source: 'Memory cache hit' })
        setCacheStats(prev => ({ ...prev, hits: prev.hits + 1 }))
      } else {
        // Cache miss
        const newData = {
          timestamp: new Date().toISOString(),
          complexCalculation: fibonacci(35), // Expensive operation
          source: 'Fresh calculation'
        }
        
        memoryCache.set(cacheKey, newData)
        setMemoryCacheData(newData)
        setCacheStats(prev => ({ ...prev, misses: prev.misses + 1 }))
      }
      
      setLoading(prev => ({ ...prev, memory: false }))
    }, 1000)
  }

  // 3. API RESPONSE CACHING with TTL
  const apiCache = new Map()
  const CACHE_TTL = 10000 // 10 seconds
  
  const testApiCache = async () => {
    setLoading(prev => ({ ...prev, api: true }))
    
    const cacheKey = 'api-demo'
    const now = Date.now()
    
    if (apiCache.has(cacheKey)) {
      const cached = apiCache.get(cacheKey)
      
      if (now - cached.timestamp < CACHE_TTL) {
        // Cache hit - not expired
        setApiCacheData({ 
          ...cached.data, 
          source: `Cache hit (${Math.round((CACHE_TTL - (now - cached.timestamp)) / 1000)}s remaining)`
        })
        setCacheStats(prev => ({ ...prev, hits: prev.hits + 1 }))
        setLoading(prev => ({ ...prev, api: false }))
        return
      } else {
        // Cache expired
        apiCache.delete(cacheKey)
      }
    }
    
    // Cache miss or expired - fetch fresh data
    try {
      const response = await fetch('/api/hello')
      const data = await response.json()
      
      const cacheEntry = {
        timestamp: now,
        data: { ...data, source: 'Fresh API call' }
      }
      
      apiCache.set(cacheKey, cacheEntry)
      setApiCacheData(cacheEntry.data)
      setCacheStats(prev => ({ ...prev, misses: prev.misses + 1 }))
    } catch (error) {
      console.error('API call failed:', error)
    }
    
    setLoading(prev => ({ ...prev, api: false }))
  }

  // 4. CACHE INVALIDATION
  const clearAllCaches = () => {
    localStorage.removeItem('demo-cache')
    sessionStorage.clear()
    memoryCache.clear()
    apiCache.clear()
    distributedCache.clear()
    queryCache.clear()
    
    setBrowserCacheData(null)
    setMemoryCacheData(null)
    setApiCacheData(null)
    setDistributedCacheData(null)
    setQueryCacheData(null)
    setCacheStats({ hits: 0, misses: 0, localStorage: 0, sessionStorage: 0 })
  }

  // 5. REDIS-LIKE DISTRIBUTED CACHING SIMULATION
  const distributedCache = new Map()
  const [distributedCacheData, setDistributedCacheData] = useState(null)
  
  const testDistributedCache = () => {
    setLoading(prev => ({ ...prev, distributed: true }))
    
    setTimeout(() => {
      const cacheKey = 'user-session-123'
      const ttl = 30000 // 30 seconds
      const now = Date.now()
      
      if (distributedCache.has(cacheKey)) {
        const cached = distributedCache.get(cacheKey)
        if (now - cached.timestamp < ttl) {
          setDistributedCacheData({
            ...cached.data,
            source: 'Distributed cache hit',
            ttl: Math.round((ttl - (now - cached.timestamp)) / 1000)
          })
          setCacheStats(prev => ({ ...prev, hits: prev.hits + 1 }))
        } else {
          distributedCache.delete(cacheKey)
        }
      }
      
      if (!distributedCache.has(cacheKey)) {
        const userData = {
          userId: 123,
          username: 'john_doe',
          preferences: { theme: 'dark', language: 'en' },
          lastActivity: new Date().toISOString(),
          source: 'Database query simulation'
        }
        
        distributedCache.set(cacheKey, {
          timestamp: now,
          data: userData
        })
        
        setDistributedCacheData({ ...userData, ttl: 30 })
        setCacheStats(prev => ({ ...prev, misses: prev.misses + 1 }))
      }
      
      setLoading(prev => ({ ...prev, distributed: false }))
    }, 800)
  }

  // 6. DATABASE QUERY CACHING SIMULATION
  const queryCache = new Map()
  const [queryCacheData, setQueryCacheData] = useState(null)
  
  const testQueryCache = () => {
    setLoading(prev => ({ ...prev, query: true }))
    
    setTimeout(() => {
      const query = 'SELECT * FROM products WHERE category = "electronics"'
      const cacheKey = btoa(query) // Base64 encode query as cache key
      
      if (queryCache.has(cacheKey)) {
        const cached = queryCache.get(cacheKey)
        setQueryCacheData({
          ...cached,
          source: 'Query cache hit - saved DB round trip',
          executionTime: '0.1ms'
        })
        setCacheStats(prev => ({ ...prev, hits: prev.hits + 1 }))
      } else {
        // Simulate expensive database query
        const queryResult = {
          query,
          results: [
            { id: 1, name: 'Laptop', price: 999, category: 'electronics' },
            { id: 2, name: 'Phone', price: 699, category: 'electronics' },
            { id: 3, name: 'Tablet', price: 399, category: 'electronics' }
          ],
          count: 3,
          executionTime: '45.2ms',
          source: 'Fresh database query'
        }
        
        queryCache.set(cacheKey, queryResult)
        setQueryCacheData(queryResult)
        setCacheStats(prev => ({ ...prev, misses: prev.misses + 1 }))
      }
      
      setLoading(prev => ({ ...prev, query: false }))
    }, 1200)
  }

  // Helper function for expensive calculation
  function fibonacci(n) {
    if (n <= 1) return n
    return fibonacci(n - 1) + fibonacci(n - 2)
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Caching Strategies Demo - Next.js Sample Project</title>
        <meta name="description" content="Demonstration of various caching strategies" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Caching Strategies Demo</h1>

        {/* Cache Statistics */}
        <section className={styles.statsSection}>
          <h2>📊 Cache Statistics</h2>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{cacheStats.hits}</div>
              <div className={styles.statLabel}>Cache Hits</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{cacheStats.misses}</div>
              <div className={styles.statLabel}>Cache Misses</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>
                {cacheStats.hits + cacheStats.misses > 0 
                  ? Math.round((cacheStats.hits / (cacheStats.hits + cacheStats.misses)) * 100)
                  : 0}%
              </div>
              <div className={styles.statLabel}>Hit Rate</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{cacheStats.localStorage}</div>
              <div className={styles.statLabel}>LocalStorage Items</div>
            </div>
          </div>
        </section>

        {/* Browser Caching */}
        <section className={styles.section}>
          <h2>🌐 Browser Caching (localStorage)</h2>
          <div className={styles.cacheDemo}>
            <button 
              onClick={testBrowserCache}
              disabled={loading.browser}
              className={styles.cacheButton}
            >
              {loading.browser ? 'Loading...' : 'Test Browser Cache'}
            </button>
            
            {browserCacheData && (
              <div className={styles.cacheResult}>
                <h3>Browser Cache Result:</h3>
                <pre>{JSON.stringify(browserCacheData, null, 2)}</pre>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>How it works:</h4>
              <ul>
                <li>Data persists across browser sessions</li>
                <li>~5-10MB storage limit per domain</li>
                <li>Perfect for user preferences, settings</li>
                <li>Synchronous access - very fast</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Memory Caching */}
        <section className={styles.section}>
          <h2>🧠 Memory Caching (In-Memory)</h2>
          <div className={styles.cacheDemo}>
            <button 
              onClick={testMemoryCache}
              disabled={loading.memory}
              className={styles.cacheButton}
            >
              {loading.memory ? 'Calculating...' : 'Test Memory Cache'}
            </button>
            
            {memoryCacheData && (
              <div className={styles.cacheResult}>
                <h3>Memory Cache Result:</h3>
                <pre>{JSON.stringify(memoryCacheData, null, 2)}</pre>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>How it works:</h4>
              <ul>
                <li>Fastest access - RAM speed</li>
                <li>Lost on page refresh/navigation</li>
                <li>Great for expensive calculations</li>
                <li>Limited by available memory</li>
              </ul>
            </div>
          </div>
        </section>

        {/* API Response Caching */}
        <section className={styles.section}>
          <h2>🔌 API Response Caching (TTL)</h2>
          <div className={styles.cacheDemo}>
            <button 
              onClick={testApiCache}
              disabled={loading.api}
              className={styles.cacheButton}
            >
              {loading.api ? 'Fetching...' : 'Test API Cache'}
            </button>
            
            {apiCacheData && (
              <div className={styles.cacheResult}>
                <h3>API Cache Result:</h3>
                <pre>{JSON.stringify(apiCacheData, null, 2)}</pre>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>How it works:</h4>
              <ul>
                <li>Time-To-Live (TTL) expiration - 10 seconds</li>
                <li>Reduces API calls and server load</li>
                <li>Automatic cache invalidation</li>
                <li>Perfect for frequently accessed data</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Distributed Caching */}
        <section className={styles.section}>
          <h2>🌍 Distributed Caching (Redis-like)</h2>
          <div className={styles.cacheDemo}>
            <button 
              onClick={testDistributedCache}
              disabled={loading.distributed}
              className={styles.cacheButton}
            >
              {loading.distributed ? 'Loading...' : 'Test Distributed Cache'}
            </button>
            
            {distributedCacheData && (
              <div className={styles.cacheResult}>
                <h3>Distributed Cache Result:</h3>
                <pre>{JSON.stringify(distributedCacheData, null, 2)}</pre>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>How it works:</h4>
              <ul>
                <li>Shared across multiple servers/instances</li>
                <li>Perfect for user sessions and shared data</li>
                <li>TTL-based expiration (30 seconds)</li>
                <li>High availability and scalability</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Database Query Caching */}
        <section className={styles.section}>
          <h2>🗄️ Database Query Caching</h2>
          <div className={styles.cacheDemo}>
            <button 
              onClick={testQueryCache}
              disabled={loading.query}
              className={styles.cacheButton}
            >
              {loading.query ? 'Querying...' : 'Test Query Cache'}
            </button>
            
            {queryCacheData && (
              <div className={styles.cacheResult}>
                <h3>Query Cache Result:</h3>
                <pre>{JSON.stringify(queryCacheData, null, 2)}</pre>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>How it works:</h4>
              <ul>
                <li>Cache expensive database queries</li>
                <li>Query hash as cache key</li>
                <li>Dramatic performance improvement</li>
                <li>Reduces database load significantly</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Cache Strategies */}
        <section className={styles.strategiesSection}>
          <h2>🎯 Caching Strategies</h2>
          <div className={styles.strategiesGrid}>
            <div className={styles.strategyCard}>
              <h3>Cache-First</h3>
              <p>Check cache first, fallback to network if miss</p>
              <div className={styles.pros}>✅ Fast response times</div>
              <div className={styles.cons}>❌ May serve stale data</div>
            </div>
            
            <div className={styles.strategyCard}>
              <h3>Network-First</h3>
              <p>Try network first, fallback to cache if fail</p>
              <div className={styles.pros}>✅ Always fresh data</div>
              <div className={styles.cons}>❌ Slower when network fails</div>
            </div>
            
            <div className={styles.strategyCard}>
              <h3>Stale-While-Revalidate</h3>
              <p>Serve cache, update in background</p>
              <div className={styles.pros}>✅ Fast + eventually fresh</div>
              <div className={styles.cons}>❌ Complex implementation</div>
            </div>
            
            <div className={styles.strategyCard}>
              <h3>Cache-Only</h3>
              <p>Only serve from cache, never network</p>
              <div className={styles.pros}>✅ Predictable performance</div>
              <div className={styles.cons}>❌ Requires pre-caching</div>
            </div>
          </div>
        </section>

        {/* Cache Warming & Prefetching */}
        <section className={styles.section}>
          <h2>🔥 Cache Warming & Prefetching</h2>
          <div className={styles.warmingDemo}>
            <div className={styles.warmingCard}>
              <h3>Link Prefetching</h3>
              <pre className={styles.codeBlock}>
{`// Next.js automatically prefetches visible links
<Link href="/products" prefetch={true}>
  Products (Prefetched)
</Link>

// Manual prefetching
import { useRouter } from 'next/router'
const router = useRouter()
router.prefetch('/dashboard')`}
              </pre>
            </div>
            
            <div className={styles.warmingCard}>
              <h3>Resource Prefetching</h3>
              <pre className={styles.codeBlock}>
{`// Prefetch critical resources
<link rel="prefetch" href="/api/user-data" />
<link rel="preload" href="/fonts/main.woff2" as="font" />

// JavaScript prefetching
fetch('/api/popular-products')
  .then(res => res.json())
  .then(data => cache.set('popular', data))`}
              </pre>
            </div>
            
            <div className={styles.warmingCard}>
              <h3>Service Worker Caching</h3>
              <pre className={styles.codeBlock}>
{`// Cache-first strategy
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request)
      })
  )
})`}
              </pre>
            </div>
          </div>
        </section>

        {/* CDN & Edge Caching */}
        <section className={styles.section}>
          <h2>🌐 CDN & Edge Caching</h2>
          <div className={styles.cdnDemo}>
            <div className={styles.cdnCard}>
              <h3>Vercel Edge Network</h3>
              <pre className={styles.codeBlock}>
{`// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/static-data',
        headers: [
          {
            key: 'Cache-Control',
            value: 's-maxage=3600, stale-while-revalidate'
          }
        ]
      }
    ]
  }
}`}
              </pre>
            </div>
            
            <div className={styles.cdnCard}>
              <h3>CloudFlare Caching</h3>
              <pre className={styles.codeBlock}>
{`// Cache everything for 1 hour
res.setHeader('Cache-Control', 'public, max-age=3600')

// Cache with edge TTL
res.setHeader('Cache-Control', 
  'public, max-age=300, s-maxage=3600')

// Bypass cache for dynamic content
res.setHeader('Cache-Control', 'no-cache, no-store')`}
              </pre>
            </div>
          </div>
        </section>

        {/* Next.js Built-in Caching */}
        <section className={styles.nextjsSection}>
          <h2>⚡ Next.js Built-in Caching</h2>
          <div className={styles.nextjsCaching}>
            <div className={styles.cachingCard}>
              <h3>Static Generation (SSG)</h3>
              <pre className={styles.codeBlock}>
{`export async function getStaticProps() {
  return {
    props: { data },
    revalidate: 60 // ISR - revalidate every 60s
  }
}`}
              </pre>
            </div>
            
            <div className={styles.cachingCard}>
              <h3>API Route Caching</h3>
              <pre className={styles.codeBlock}>
{`export default function handler(req, res) {
  res.setHeader('Cache-Control', 
    's-maxage=60, stale-while-revalidate')
  res.json({ data })
}`}
              </pre>
            </div>
            
            <div className={styles.cachingCard}>
              <h3>Image Optimization</h3>
              <pre className={styles.codeBlock}>
{`<Image
  src="/image.jpg"
  alt="Cached image"
  width={500}
  height={300}
  // Automatically cached by Next.js
/>`}
              </pre>
            </div>
          </div>
        </section>

        {/* Performance Metrics */}
        <section className={styles.metricsSection}>
          <h2>📈 Cache Performance Metrics</h2>
          <div className={styles.metricsGrid}>
            <div className={styles.metricCard}>
              <h3>Cache Hit Ratio</h3>
              <div className={styles.metricValue}>
                {cacheStats.hits + cacheStats.misses > 0 
                  ? `${Math.round((cacheStats.hits / (cacheStats.hits + cacheStats.misses)) * 100)}%`
                  : '0%'}
              </div>
              <p>Higher is better (target: &gt;80%)</p>
            </div>
            
            <div className={styles.metricCard}>
              <h3>Response Time</h3>
              <div className={styles.metricValue}>
                {cacheStats.hits > 0 ? '~50ms' : '~500ms'}
              </div>
              <p>Cache hits are 10x faster</p>
            </div>
            
            <div className={styles.metricCard}>
              <h3>Bandwidth Saved</h3>
              <div className={styles.metricValue}>
                {Math.round(cacheStats.hits * 2.5)}KB
              </div>
              <p>Estimated data transfer saved</p>
            </div>
            
            <div className={styles.metricCard}>
              <h3>Server Load</h3>
              <div className={styles.metricValue}>
                -{Math.round((cacheStats.hits / Math.max(cacheStats.hits + cacheStats.misses, 1)) * 100)}%
              </div>
              <p>Reduced server requests</p>
            </div>
          </div>
        </section>

        {/* Cache Control */}
        <section className={styles.controlSection}>
          <h2>🔧 Cache Control</h2>
          <button onClick={clearAllCaches} className={styles.clearButton}>
            Clear All Caches
          </button>
          <p className={styles.note}>
            This will clear localStorage, memory cache, and API cache
          </p>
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
