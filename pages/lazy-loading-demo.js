import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import styles from '../styles/LazyDemo.module.css'

// 1. LAZY LOAD COMPONENTS - Dynamic imports with loading states
const LazyChart = dynamic(() => import('../components/LazyChart'), {
  loading: () => <div className={styles.loading}>Loading Chart...</div>,
  ssr: false // Disable server-side rendering for this component
})

const LazyModal = dynamic(() => import('../components/LazyModal'), {
  loading: () => <div className={styles.loading}>Loading Modal...</div>
})

// 2. LAZY LOAD WITH NAMED EXPORTS
const LazyDashboard = dynamic(() => 
  import('../components/LazyDashboard').then(mod => ({ default: mod.Dashboard })), {
  loading: () => <div className={styles.loading}>Loading Dashboard...</div>
})

// 3. CONDITIONAL LAZY LOADING
const AdminPanel = dynamic(() => import('../components/AdminPanel'), {
  loading: () => <div className={styles.loading}>Loading Admin Panel...</div>
})

export default function LazyLoadingDemo() {
  const [showChart, setShowChart] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [heavyModule, setHeavyModule] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)

  // 4. DYNAMIC MODULE LOADING - Load modules on demand
  const loadHeavyModule = async () => {
    try {
      // This will only load when the button is clicked
      const module = await import('../utils/heavyCalculations')
      const result = module.performHeavyCalculation(1000)
      setHeavyModule(result)
    } catch (error) {
      console.error('Failed to load heavy module:', error)
    }
  }

  // 5. CONDITIONAL MODULE LOADING based on user role
  const loadAdminFeatures = async () => {
    if (isAdmin) {
      // Only load admin modules if user is admin
      const adminUtils = await import('../utils/adminUtils')
      const analytics = await import('../utils/analytics')
      
      console.log('Admin modules loaded:', { adminUtils, analytics })
      setShowAdmin(true)
    }
  }

  // 6. ROUTE PREFETCHING - Preload routes on hover
  const handleRouteHover = () => {
    // Next.js will prefetch the route in the background
    import('../pages/products/index')
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Lazy Loading Demo - Next.js Sample Project</title>
        <meta name="description" content="Demonstration of lazy loading modules and components" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Lazy Loading Demo</h1>

        {/* Component Lazy Loading */}
        <section className={styles.section}>
          <h2>🧩 Lazy Load Components</h2>
          <div className={styles.buttonGrid}>
            <button 
              onClick={() => setShowChart(!showChart)}
              className={styles.demoButton}
            >
              {showChart ? 'Hide Chart' : 'Load Chart Component'}
            </button>
            
            <button 
              onClick={() => setShowModal(!showModal)}
              className={styles.demoButton}
            >
              {showModal ? 'Hide Modal' : 'Load Modal Component'}
            </button>
            
            <button 
              onClick={() => setShowDashboard(!showDashboard)}
              className={styles.demoButton}
            >
              {showDashboard ? 'Hide Dashboard' : 'Load Dashboard Component'}
            </button>
          </div>

          <div className={styles.componentArea}>
            {showChart && <LazyChart />}
            {showModal && <LazyModal onClose={() => setShowModal(false)} />}
            {showDashboard && <LazyDashboard />}
          </div>
        </section>

        {/* Module Lazy Loading */}
        <section className={styles.section}>
          <h2>📦 Lazy Load Modules</h2>
          <div className={styles.moduleDemo}>
            <button 
              onClick={loadHeavyModule}
              className={styles.demoButton}
              disabled={heavyModule !== null}
            >
              Load Heavy Calculation Module
            </button>
            
            {heavyModule && (
              <div className={styles.result}>
                <h3>Heavy Calculation Result:</h3>
                <pre>{JSON.stringify(heavyModule, null, 2)}</pre>
              </div>
            )}
          </div>
        </section>

        {/* Conditional Loading */}
        <section className={styles.section}>
          <h2>🔐 Conditional Lazy Loading</h2>
          <div className={styles.conditionalDemo}>
            <label className={styles.checkbox}>
              <input 
                type="checkbox" 
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
              />
              Admin User
            </label>
            
            <button 
              onClick={loadAdminFeatures}
              className={styles.demoButton}
              disabled={!isAdmin}
            >
              Load Admin Features
            </button>
            
            {showAdmin && <AdminPanel />}
          </div>
        </section>

        {/* Route Prefetching */}
        <section className={styles.section}>
          <h2>🚀 Route Prefetching</h2>
          <div className={styles.prefetchDemo}>
            <Link 
              href="/products"
              onMouseEnter={handleRouteHover}
              className={styles.prefetchLink}
            >
              Hover to Prefetch Products Page
            </Link>
            <p className={styles.note}>
              Check Network tab - route will be prefetched on hover!
            </p>
          </div>
        </section>

        {/* Code Examples */}
        <section className={styles.codeSection}>
          <h2>💻 Code Examples</h2>
          
          <div className={styles.codeCard}>
            <h3>1. Basic Component Lazy Loading</h3>
            <pre className={styles.codeBlock}>
{`import dynamic from 'next/dynamic'

const LazyComponent = dynamic(() => import('./MyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false // Optional: disable SSR
})`}
            </pre>
          </div>

          <div className={styles.codeCard}>
            <h3>2. Module Lazy Loading</h3>
            <pre className={styles.codeBlock}>
{`const loadModule = async () => {
  const module = await import('./heavyModule')
  const result = module.doSomething()
  return result
}`}
            </pre>
          </div>

          <div className={styles.codeCard}>
            <h3>3. Named Export Lazy Loading</h3>
            <pre className={styles.codeBlock}>
{`const LazyComponent = dynamic(() => 
  import('./MyModule').then(mod => ({ 
    default: mod.NamedExport 
  }))
)`}
            </pre>
          </div>

          <div className={styles.codeCard}>
            <h3>4. Conditional Loading</h3>
            <pre className={styles.codeBlock}>
{`const loadConditionally = async (condition) => {
  if (condition) {
    const module = await import('./conditionalModule')
    return module.default
  }
}`}
            </pre>
          </div>
        </section>

        {/* Benefits */}
        <section className={styles.benefits}>
          <h2>✨ Lazy Loading Benefits</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
              <h3>📉 Reduced Bundle Size</h3>
              <p>Only load code when needed, reducing initial bundle size</p>
            </div>
            <div className={styles.benefitCard}>
              <h3>⚡ Faster Initial Load</h3>
              <p>Faster page loads by deferring non-critical code</p>
            </div>
            <div className={styles.benefitCard}>
              <h3>🎯 Better Performance</h3>
              <p>Improved Core Web Vitals and user experience</p>
            </div>
            <div className={styles.benefitCard}>
              <h3>🔄 Dynamic Loading</h3>
              <p>Load features based on user actions or conditions</p>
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
