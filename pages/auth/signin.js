import { useState, useEffect } from 'react'
import { getSession, getProviders, signIn, getCsrfToken } from 'next-auth/react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../../styles/NextAuth.module.css'

export default function SignIn({ providers, csrfToken }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    // Check if user is already signed in
    getSession().then((session) => {
      if (session) {
        router.push('/nextauth-dashboard')
      }
    })
  }, [router])

  const handleCredentialsSignIn = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError(result.error)
      } else if (result?.ok) {
        router.push('/nextauth-dashboard')
      }
    } catch (error) {
      setError('An error occurred during sign in')
    } finally {
      setLoading(false)
    }
  }

  const fillDemoCredentials = (role) => {
    if (role === 'admin') {
      setEmail('admin@example.com')
      setPassword('admin123')
    } else {
      setEmail('user@example.com')
      setPassword('password')
    }
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Sign In - NextAuth.js Demo</title>
        <meta name="description" content="NextAuth.js authentication demo" />
      </Head>

      <main className={styles.main}>
        <div className={styles.authCard}>
          <h1 className={styles.title}>🔐 NextAuth.js Sign In</h1>
          
          <div className={styles.comparison}>
            <h3>🆚 NextAuth.js vs Custom Auth</h3>
            <div className={styles.comparisonGrid}>
              <div className={styles.feature}>
                <h4>✅ Built-in Providers</h4>
                <p>Google, GitHub, Twitter, etc.</p>
              </div>
              <div className={styles.feature}>
                <h4>✅ Session Management</h4>
                <p>Automatic JWT/database sessions</p>
              </div>
              <div className={styles.feature}>
                <h4>✅ Security Best Practices</h4>
                <p>CSRF protection, secure cookies</p>
              </div>
              <div className={styles.feature}>
                <h4>✅ TypeScript Support</h4>
                <p>Full type safety out of the box</p>
              </div>
            </div>
          </div>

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

          {/* Credentials Sign In Form */}
          <form onSubmit={handleCredentialsSignIn} className={styles.form}>
            <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
            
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              {loading ? 'Signing in...' : 'Sign in with Credentials'}
            </button>
          </form>

          {/* OAuth Providers (commented out - requires API keys) */}
          <div className={styles.oauthSection}>
            <div className={styles.divider}>
              <span>Or sign in with</span>
            </div>
            
            <div className={styles.oauthProviders}>
              <button 
                className={styles.oauthButton}
                disabled
                title="Requires Google OAuth setup"
              >
                🔒 Google (Demo - Requires Setup)
              </button>
              <button 
                className={styles.oauthButton}
                disabled
                title="Requires GitHub OAuth setup"
              >
                🔒 GitHub (Demo - Requires Setup)
              </button>
            </div>
          </div>

          <div className={styles.nextAuthFeatures}>
            <h3>🚀 NextAuth.js Features:</h3>
            <ul>
              <li>✅ <strong>Multiple Providers:</strong> 50+ OAuth providers built-in</li>
              <li>✅ <strong>Database Agnostic:</strong> Works with any database</li>
              <li>✅ <strong>Secure by Default:</strong> CSRF, secure cookies, etc.</li>
              <li>✅ <strong>TypeScript:</strong> Full type safety</li>
              <li>✅ <strong>Serverless Ready:</strong> Works with Vercel, Netlify</li>
              <li>✅ <strong>Session Management:</strong> JWT or database sessions</li>
              <li>✅ <strong>Callbacks:</strong> Customize authentication flow</li>
              <li>✅ <strong>Events:</strong> Hook into auth events</li>
            </ul>
          </div>

          <div className={styles.codeExample}>
            <h4>NextAuth.js Setup:</h4>
            <pre className={styles.code}>
{`// pages/api/auth/[...nextauth].js
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export default NextAuth({
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        // Your authentication logic
        return user
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role
      return token
    },
    async session({ session, token }) {
      session.user.role = token.role
      return session
    }
  }
})`}
            </pre>
          </div>

          <div className={styles.navigation}>
            <Link href="/login" className={styles.backLink}>
              ← Custom JWT Auth
            </Link>
            <Link href="/" className={styles.homeLink}>
              🏠 Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

// Server-side props to get providers and CSRF token
export async function getServerSideProps(context) {
  const providers = await getProviders()
  const csrfToken = await getCsrfToken(context)
  
  return {
    props: {
      providers: providers ?? {},
      csrfToken: csrfToken ?? null,
    },
  }
}
