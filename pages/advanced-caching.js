import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/AdvancedCaching.module.css'

export default function AdvancedCaching() {
  const [swrData, setSwrData] = useState(null)
  const [reactQueryData, setReactQueryData] = useState(null)
  const [serviceWorkerStatus, setServiceWorkerStatus] = useState('Not supported')
  const [redisSimulation, setRedisSimulation] = useState(null)

  useEffect(() => {
    // Check Service Worker support
    if ('serviceWorker' in navigator) {
      setServiceWorkerStatus('Supported')
    }
  }, [])

  // SWR-like implementation (Stale-While-Revalidate)
  const swrCache = new Map()
  
  const fetchWithSWR = async (key, fetcher) => {
    // Return stale data immediately if available
    if (swrCache.has(key)) {
      const cached = swrCache.get(key)
      setSwrData({ ...cached.data, stale: true })
      
      // Revalidate in background
      try {
        const fresh = await fetcher()
        swrCache.set(key, { data: fresh, timestamp: Date.now() })
        setSwrData({ ...fresh, stale: false })
      } catch (error) {
        console.error('Revalidation failed:', error)
      }
    } else {
      // No cache - fetch fresh data
      try {
        const fresh = await fetcher()
        swrCache.set(key, { data: fresh, timestamp: Date.now() })
        setSwrData({ ...fresh, stale: false })
      } catch (error) {
        console.error('Initial fetch failed:', error)
      }
    }
  }

  const testSWR = () => {
    const fetcher = async () => {
      const response = await fetch('/api/hello')
      const data = await response.json()
      return { ...data, fetchTime: new Date().toISOString() }
    }
    
    fetchWithSWR('hello-swr', fetcher)
  }

  // React Query-like implementation
  const queryCache = new Map()
  const STALE_TIME = 5000 // 5 seconds
  const CACHE_TIME = 300000 // 5 minutes

  const useQuery = async (key, fetcher) => {
    const now = Date.now()
    
    if (queryCache.has(key)) {
      const cached = queryCache.get(key)
      const isStale = now - cached.timestamp > STALE_TIME
      
      // Return cached data
      setReactQueryData({ 
        ...cached.data, 
        isStale,
        cacheAge: Math.round((now - cached.timestamp) / 1000)
      })
      
      // Refetch if stale
      if (isStale) {
        try {
          const fresh = await fetcher()
          queryCache.set(key, { data: fresh, timestamp: now })
          setReactQueryData({ 
            ...fresh, 
            isStale: false,
            cacheAge: 0
          })
        } catch (error) {
          console.error('Background refetch failed:', error)
        }
      }
    } else {
      // No cache - fetch fresh
      try {
        const fresh = await fetcher()
        queryCache.set(key, { data: fresh, timestamp: now })
        setReactQueryData({ 
          ...fresh, 
          isStale: false,
          cacheAge: 0
        })
      } catch (error) {
        console.error('Query failed:', error)
      }
    }
  }

  const testReactQuery = () => {
    const fetcher = async () => {
      const response = await fetch('/api/cache-demo?strategy=memory')
      const data = await response.json()
      return { ...data, queryTime: new Date().toISOString() }
    }
    
    useQuery('cache-demo-query', fetcher)
  }

  // Redis-like distributed caching simulation
  const testRedisSimulation = async () => {
    try {
      // Simulate Redis SET
      const setResponse = await fetch('/api/cache-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            value: Math.random() * 1000,
            operation: 'Redis-like SET operation',
            distributed: true
          }
        })
      })
      
      const setResult = await setResponse.json()
      
      // Simulate Redis GET
      const getResponse = await fetch('/api/cache-demo?strategy=memory&key=default')
      const getResult = await getResponse.json()
      
      setRedisSimulation({
        set: setResult,
        get: getResult,
        timestamp: new Date().toISOString()
      })
    } catch (error) {
      console.error('Redis simulation failed:', error)
    }
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Advanced Caching Strategies - Next.js Sample Project</title>
        <meta name="description" content="Advanced caching patterns and strategies" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Advanced Caching Strategies</h1>

        {/* SWR Pattern */}
        <section className={styles.section}>
          <h2>🔄 SWR (Stale-While-Revalidate)</h2>
          <div className={styles.patternDemo}>
            <button onClick={testSWR} className={styles.testButton}>
              Test SWR Pattern
            </button>
            
            {swrData && (
              <div className={styles.result}>
                <h3>SWR Result:</h3>
                <div className={styles.statusBadge}>
                  {swrData.stale ? '🔄 Stale (Revalidating)' : '✅ Fresh'}
                </div>
                <pre>{JSON.stringify(swrData, null, 2)}</pre>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>How SWR Works:</h4>
              <ol>
                <li>Return cached data immediately (if available)</li>
                <li>Fetch fresh data in background</li>
                <li>Update UI when fresh data arrives</li>
                <li>Perfect for real-time applications</li>
              </ol>
            </div>
          </div>
        </section>

        {/* React Query Pattern */}
        <section className={styles.section}>
          <h2>⚡ React Query Pattern</h2>
          <div className={styles.patternDemo}>
            <button onClick={testReactQuery} className={styles.testButton}>
              Test React Query Pattern
            </button>
            
            {reactQueryData && (
              <div className={styles.result}>
                <h3>React Query Result:</h3>
                <div className={styles.statusBadge}>
                  {reactQueryData.isStale ? '⏰ Stale' : '✅ Fresh'} 
                  (Age: {reactQueryData.cacheAge}s)
                </div>
                <pre>{JSON.stringify(reactQueryData, null, 2)}</pre>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>React Query Features:</h4>
              <ul>
                <li>Automatic background refetching</li>
                <li>Stale time configuration (5s)</li>
                <li>Cache time management (5min)</li>
                <li>Optimistic updates support</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Service Worker Caching */}
        <section className={styles.section}>
          <h2>🔧 Service Worker Caching</h2>
          <div className={styles.patternDemo}>
            <div className={styles.statusInfo}>
              <span>Status: <strong>{serviceWorkerStatus}</strong></span>
            </div>
            
            <div className={styles.codeExample}>
              <h4>Service Worker Cache Implementation:</h4>
              <pre className={styles.codeBlock}>
{`// sw.js - Service Worker
self.addEventListener('fetch', event => {
  if (event.request.url.includes('/api/')) {
    event.respondWith(
      caches.open('api-cache').then(cache => {
        return cache.match(event.request).then(response => {
          if (response) {
            // Serve from cache
            fetch(event.request).then(fetchResponse => {
              cache.put(event.request, fetchResponse.clone())
            })
            return response
          }
          // Fetch and cache
          return fetch(event.request).then(fetchResponse => {
            cache.put(event.request, fetchResponse.clone())
            return fetchResponse
          })
        })
      })
    )
  }
})`}
              </pre>
            </div>
            
            <div className={styles.explanation}>
              <h4>Service Worker Benefits:</h4>
              <ul>
                <li>Works offline</li>
                <li>Network-independent caching</li>
                <li>Background sync capabilities</li>
                <li>Push notifications support</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Redis-like Distributed Caching */}
        <section className={styles.section}>
          <h2>🗄️ Distributed Caching (Redis-like)</h2>
          <div className={styles.patternDemo}>
            <button onClick={testRedisSimulation} className={styles.testButton}>
              Test Distributed Cache
            </button>
            
            {redisSimulation && (
              <div className={styles.result}>
                <h3>Distributed Cache Result:</h3>
                <div className={styles.redisResult}>
                  <div className={styles.operation}>
                    <h4>SET Operation:</h4>
                    <pre>{JSON.stringify(redisSimulation.set, null, 2)}</pre>
                  </div>
                  <div className={styles.operation}>
                    <h4>GET Operation:</h4>
                    <pre>{JSON.stringify(redisSimulation.get, null, 2)}</pre>
                  </div>
                </div>
              </div>
            )}
            
            <div className={styles.explanation}>
              <h4>Distributed Cache Features:</h4>
              <ul>
                <li>Shared across multiple servers</li>
                <li>High availability and persistence</li>
                <li>Advanced data structures</li>
                <li>Pub/Sub messaging</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Cache Invalidation Strategies */}
        <section className={styles.strategiesSection}>
          <h2>🎯 Cache Invalidation Strategies</h2>
          <div className={styles.strategiesGrid}>
            <div className={styles.strategyCard}>
              <h3>Time-Based (TTL)</h3>
              <div className={styles.strategyCode}>
                <pre>{`cache.set(key, data, { ttl: 3600 })`}</pre>
              </div>
              <p>Automatically expire after set time</p>
            </div>
            
            <div className={styles.strategyCard}>
              <h3>Event-Based</h3>
              <div className={styles.strategyCode}>
                <pre>{`onUserUpdate(() => {
  cache.invalidate('user:*')
})`}</pre>
              </div>
              <p>Invalidate when data changes</p>
            </div>
            
            <div className={styles.strategyCard}>
              <h3>Tag-Based</h3>
              <div className={styles.strategyCode}>
                <pre>{`cache.set(key, data, { 
  tags: ['user', 'profile'] 
})`}</pre>
              </div>
              <p>Group related cache entries</p>
            </div>
            
            <div className={styles.strategyCard}>
              <h3>Manual</h3>
              <div className={styles.strategyCode}>
                <pre>{`cache.delete(key)
cache.clear()`}</pre>
              </div>
              <p>Explicit cache management</p>
            </div>
          </div>
        </section>

        {/* Performance Comparison */}
        <section className={styles.performanceSection}>
          <h2>📊 Caching Performance Comparison</h2>
          <div className={styles.performanceTable}>
            <table>
              <thead>
                <tr>
                  <th>Strategy</th>
                  <th>Speed</th>
                  <th>Persistence</th>
                  <th>Complexity</th>
                  <th>Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Memory</td>
                  <td>🚀 Fastest</td>
                  <td>❌ Session only</td>
                  <td>🟢 Simple</td>
                  <td>Calculations, temporary data</td>
                </tr>
                <tr>
                  <td>localStorage</td>
                  <td>⚡ Fast</td>
                  <td>✅ Persistent</td>
                  <td>🟢 Simple</td>
                  <td>User preferences, settings</td>
                </tr>
                <tr>
                  <td>Service Worker</td>
                  <td>⚡ Fast</td>
                  <td>✅ Persistent</td>
                  <td>🟡 Medium</td>
                  <td>Offline support, PWAs</td>
                </tr>
                <tr>
                  <td>Redis</td>
                  <td>🔥 Very Fast</td>
                  <td>✅ Persistent</td>
                  <td>🔴 Complex</td>
                  <td>Distributed apps, sessions</td>
                </tr>
                <tr>
                  <td>CDN</td>
                  <td>🌍 Global</td>
                  <td>✅ Persistent</td>
                  <td>🟡 Medium</td>
                  <td>Static assets, public data</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <nav className={styles.navigation}>
          <Link href="/caching-demo" className={styles.backLink}>
            ← Basic Caching Demo
          </Link>
          <Link href="/" className={styles.homeLink}>
            Home
          </Link>
        </nav>
      </main>
    </div>
  )
}
