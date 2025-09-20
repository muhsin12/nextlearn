import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Auth.module.css'

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [demoCredentials, setDemoCredentials] = useState(false)
  const router = useRouter()

  // Check if user is already logged in
  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        // User is already logged in, redirect to dashboard
        router.push('/dashboard')
      }
    } catch (error) {
      // Not logged in, stay on login page
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('') // Clear error when user types
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        // Login successful
        const redirectUrl = router.query.redirect || '/dashboard'
        router.push(redirectUrl)
      } else {
        setError(data.error || 'Login failed')
      }
    } catch (error) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fillDemoCredentials = (role) => {
    if (role === 'admin') {
      setFormData({
        email: 'admin@example.com',
        password: 'admin123'
      })
    } else {
      setFormData({
        email: 'user@example.com',
        password: 'password'
      })
    }
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Login - Next.js Auth Demo</title>
        <meta name="description" content="Login to access protected areas" />
      </Head>

      <main className={styles.main}>
        <div className={styles.authCard}>
          <h1 className={styles.title}>🔐 Login</h1>
          
          <div className={styles.demoSection}>
            <h3>Demo Credentials:</h3>
            <div className={styles.demoButtons}>
              <button 
                type="button"
                onClick={() => fillDemoCredentials('admin')}
                className={styles.demoButton}
              >
                👑 Admin User
              </button>
              <button 
                type="button"
                onClick={() => fillDemoCredentials('user')}
                className={styles.demoButton}
              >
                👤 Regular User
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && (
              <div className={styles.error}>
                ❌ {error}
              </div>
            )}

            <div className={styles.inputGroup}>
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className={styles.input}
                placeholder="Enter your email"
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className={styles.input}
                placeholder="Enter your password"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={styles.submitButton}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className={styles.authExplanation}>
            <h3>🔍 Authentication Flow:</h3>
            <ol>
              <li><strong>Client submits credentials</strong> to `/api/auth/login`</li>
              <li><strong>Server validates</strong> email/password against database</li>
              <li><strong>JWT token created</strong> with user info and expiration</li>
              <li><strong>HTTP-only cookie set</strong> for secure token storage</li>
              <li><strong>Middleware protects routes</strong> by verifying token</li>
              <li><strong>User redirected</strong> to protected dashboard</li>
            </ol>
          </div>

          <div className={styles.securityFeatures}>
            <h3>🛡️ Security Features:</h3>
            <ul>
              <li>✅ <strong>Password hashing</strong> with bcrypt</li>
              <li>✅ <strong>JWT tokens</strong> with expiration</li>
              <li>✅ <strong>HTTP-only cookies</strong> (XSS protection)</li>
              <li>✅ <strong>SameSite=Strict</strong> (CSRF protection)</li>
              <li>✅ <strong>Middleware validation</strong> on every request</li>
              <li>✅ <strong>Role-based access control</strong></li>
            </ul>
          </div>

          <div className={styles.navigation}>
            <Link href="/" className={styles.backLink}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
