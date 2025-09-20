import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Dashboard.module.css'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [logoutLoading, setLogoutLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        // Not authenticated, redirect to login
        router.push('/login')
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    setLogoutLoading(true)
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      })

      if (response.ok) {
        router.push('/login')
      } else {
        console.error('Logout failed')
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setLogoutLoading(false)
    }
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Dashboard - Next.js Auth Demo</title>
        <meta name="description" content="Protected dashboard area" />
      </Head>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            🏠 Dashboard
          </h1>
          <div className={styles.userInfo}>
            <span className={styles.welcome}>
              Welcome, {user.name}!
            </span>
            <span className={styles.role}>
              Role: {user.role}
            </span>
            <button 
              onClick={handleLogout}
              disabled={logoutLoading}
              className={styles.logoutButton}
            >
              {logoutLoading ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </header>

        <div className={styles.content}>
          <div className={styles.welcomeCard}>
            <h2>👋 Welcome to your Dashboard!</h2>
            <p>This is a protected area that requires authentication.</p>
            <div className={styles.userDetails}>
              <h3>Your Account Details:</h3>
              <ul>
                <li><strong>ID:</strong> {user.id}</li>
                <li><strong>Email:</strong> {user.email}</li>
                <li><strong>Role:</strong> {user.role}</li>
                <li><strong>Name:</strong> {user.name}</li>
              </ul>
            </div>
          </div>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <h3>🔒 Protected Routes</h3>
              <p>This page is protected by middleware that:</p>
              <ul>
                <li>Checks for valid JWT token</li>
                <li>Verifies token signature</li>
                <li>Ensures token hasn't expired</li>
                <li>Redirects to login if invalid</li>
              </ul>
            </div>

            <div className={styles.featureCard}>
              <h3>🎭 Role-Based Access</h3>
              <p>Different roles have different permissions:</p>
              <ul>
                <li><strong>User:</strong> Access to dashboard and profile</li>
                <li><strong>Admin:</strong> Access to all areas including admin panel</li>
              </ul>
              {user.role === 'admin' && (
                <Link href="/admin" className={styles.adminLink}>
                  🛠️ Go to Admin Panel
                </Link>
              )}
            </div>

            <div className={styles.featureCard}>
              <h3>🍪 Session Management</h3>
              <p>Your session is managed through:</p>
              <ul>
                <li>HTTP-only cookies (XSS protection)</li>
                <li>SameSite=Strict (CSRF protection)</li>
                <li>24-hour token expiration</li>
                <li>Automatic logout on token expiry</li>
              </ul>
            </div>

            <div className={styles.featureCard}>
              <h3>🛡️ Middleware Protection</h3>
              <p>Every request is protected by middleware:</p>
              <ul>
                <li>Runs before page loads</li>
                <li>Validates authentication</li>
                <li>Adds user context to headers</li>
                <li>Handles redirects automatically</li>
              </ul>
            </div>
          </div>

          <div className={styles.middlewareDemo}>
            <h2>🔧 Middleware in Action</h2>
            <div className={styles.middlewareExplanation}>
              <h3>How Next.js Middleware Works:</h3>
              <ol>
                <li><strong>Request Interception:</strong> Middleware runs before any page or API route</li>
                <li><strong>Token Validation:</strong> Checks JWT token in cookies</li>
                <li><strong>Route Protection:</strong> Blocks access to protected routes</li>
                <li><strong>Header Injection:</strong> Adds user context to request headers</li>
                <li><strong>Automatic Redirects:</strong> Sends users to login when needed</li>
              </ol>
            </div>

            <div className={styles.codeExample}>
              <h4>Middleware Code Structure:</h4>
              <pre className={styles.code}>
{`// middleware.js
export async function middleware(request) {
  const { pathname } = request.nextUrl
  
  // Check if route needs protection
  const isProtected = protectedRoutes.includes(pathname)
  
  if (isProtected) {
    const token = request.cookies.get('auth-token')
    
    if (!token) {
      return NextResponse.redirect('/login')
    }
    
    // Verify JWT token
    const { payload } = await jwtVerify(token, secret)
    
    // Add user context to headers
    const headers = new Headers(request.headers)
    headers.set('x-user-id', payload.userId)
    
    return NextResponse.next({ request: { headers } })
  }
}`}
              </pre>
            </div>
          </div>

          <div className={styles.navigation}>
            <Link href="/profile" className={styles.navLink}>
              👤 View Profile
            </Link>
            {user.role === 'admin' && (
              <Link href="/admin" className={styles.navLink}>
                🛠️ Admin Panel
              </Link>
            )}
            <Link href="/" className={styles.navLink}>
              🏠 Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
