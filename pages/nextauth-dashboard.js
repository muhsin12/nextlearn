import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/NextAuthDashboard.module.css'

export default function NextAuthDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  const handleSignOut = async () => {
    setLoading(true)
    await signOut({ 
      callbackUrl: '/auth/signin',
      redirect: true 
    })
  }

  if (status === 'loading') {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading session...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null // Will redirect to sign in
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>NextAuth Dashboard - NextAuth.js Demo</title>
        <meta name="description" content="NextAuth.js protected dashboard" />
      </Head>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            🚀 NextAuth.js Dashboard
          </h1>
          <div className={styles.userInfo}>
            {session.user.image && (
              <Image
                src={session.user.image}
                alt={session.user.name}
                width={40}
                height={40}
                className={styles.avatar}
              />
            )}
            <span className={styles.welcome}>
              Welcome, {session.user.name}!
            </span>
            <span className={styles.role}>
              Role: {session.user.role}
            </span>
            <button 
              onClick={handleSignOut}
              disabled={loading}
              className={styles.signOutButton}
            >
              {loading ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        </header>

        <div className={styles.content}>
          <div className={styles.welcomeCard}>
            <h2>👋 Welcome to NextAuth.js!</h2>
            <p>This dashboard is protected by NextAuth.js session management.</p>
            
            <div className={styles.sessionDetails}>
              <h3>Session Information:</h3>
              <div className={styles.sessionGrid}>
                <div className={styles.sessionItem}>
                  <strong>User ID:</strong> {session.user.id}
                </div>
                <div className={styles.sessionItem}>
                  <strong>Email:</strong> {session.user.email}
                </div>
                <div className={styles.sessionItem}>
                  <strong>Name:</strong> {session.user.name}
                </div>
                <div className={styles.sessionItem}>
                  <strong>Role:</strong> {session.user.role}
                </div>
                <div className={styles.sessionItem}>
                  <strong>Session Expires:</strong> {new Date(session.expires).toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.comparisonSection}>
            <h2>🆚 NextAuth.js vs Custom JWT Auth</h2>
            <div className={styles.comparisonTable}>
              <table>
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Custom JWT</th>
                    <th>NextAuth.js</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Setup Complexity</strong></td>
                    <td>🔴 High - Manual implementation</td>
                    <td>🟢 Low - Built-in providers</td>
                  </tr>
                  <tr>
                    <td><strong>OAuth Providers</strong></td>
                    <td>🔴 Manual integration required</td>
                    <td>🟢 50+ providers built-in</td>
                  </tr>
                  <tr>
                    <td><strong>Security</strong></td>
                    <td>🟡 Manual CSRF, cookie setup</td>
                    <td>🟢 Secure by default</td>
                  </tr>
                  <tr>
                    <td><strong>Session Management</strong></td>
                    <td>🟡 Manual JWT handling</td>
                    <td>🟢 Automatic session handling</td>
                  </tr>
                  <tr>
                    <td><strong>TypeScript Support</strong></td>
                    <td>🟡 Manual type definitions</td>
                    <td>🟢 Built-in TypeScript support</td>
                  </tr>
                  <tr>
                    <td><strong>Database Integration</strong></td>
                    <td>🔴 Manual database setup</td>
                    <td>🟢 Multiple adapters available</td>
                  </tr>
                  <tr>
                    <td><strong>Customization</strong></td>
                    <td>🟢 Full control over implementation</td>
                    <td>🟡 Limited by NextAuth.js structure</td>
                  </tr>
                  <tr>
                    <td><strong>Bundle Size</strong></td>
                    <td>🟢 Smaller - only what you need</td>
                    <td>🟡 Larger - includes all features</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <h3>🔐 Session Hook</h3>
              <p>NextAuth.js provides the <code>useSession</code> hook:</p>
              <pre className={styles.codeBlock}>
{`import { useSession } from 'next-auth/react'

function Component() {
  const { data: session, status } = useSession()
  
  if (status === 'loading') return <p>Loading...</p>
  if (status === 'unauthenticated') return <p>Not signed in</p>
  
  return <p>Signed in as {session.user.email}</p>
}`}
              </pre>
            </div>

            <div className={styles.featureCard}>
              <h3>🛡️ Middleware Protection</h3>
              <p>NextAuth.js middleware is much simpler:</p>
              <pre className={styles.codeBlock}>
{`import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    // Your middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token
    }
  }
)`}
              </pre>
            </div>

            <div className={styles.featureCard}>
              <h3>🔄 Sign In/Out</h3>
              <p>Built-in sign in and sign out functions:</p>
              <pre className={styles.codeBlock}>
{`import { signIn, signOut } from 'next-auth/react'

// Sign in
await signIn('credentials', { email, password })
await signIn('google') // OAuth provider

// Sign out
await signOut({ callbackUrl: '/signin' })`}
              </pre>
            </div>

            <div className={styles.featureCard}>
              <h3>🎯 Server-Side Sessions</h3>
              <p>Access sessions in API routes and pages:</p>
              <pre className={styles.codeBlock}>
{`import { getServerSession } from 'next-auth/next'

// In API routes
export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session) return res.status(401).end()
  // Handle authenticated request
}

// In getServerSideProps
export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions)
  return { props: { session } }
}`}
              </pre>
            </div>
          </div>

          <div className={styles.nextAuthAdvantages}>
            <h2>✨ NextAuth.js Advantages</h2>
            <div className={styles.advantagesGrid}>
              <div className={styles.advantage}>
                <h4>🚀 Quick Setup</h4>
                <p>Get authentication working in minutes, not hours</p>
              </div>
              <div className={styles.advantage}>
                <h4>🔒 Security First</h4>
                <p>CSRF protection, secure cookies, and best practices built-in</p>
              </div>
              <div className={styles.advantage}>
                <h4>🌐 OAuth Ready</h4>
                <p>50+ providers including Google, GitHub, Auth0, etc.</p>
              </div>
              <div className={styles.advantage}>
                <h4>📱 Universal</h4>
                <p>Works with React Native, Expo, and other frameworks</p>
              </div>
              <div className={styles.advantage}>
                <h4>🗄️ Database Flexible</h4>
                <p>Adapters for Prisma, MongoDB, MySQL, PostgreSQL, etc.</p>
              </div>
              <div className={styles.advantage}>
                <h4>⚡ Serverless</h4>
                <p>Optimized for Vercel, Netlify, and other serverless platforms</p>
              </div>
            </div>
          </div>

          <div className={styles.navigation}>
            <Link href="/dashboard" className={styles.navLink}>
              🔧 Custom JWT Dashboard
            </Link>
            <Link href="/auth/signin" className={styles.navLink}>
              🔐 NextAuth Sign In
            </Link>
            <Link href="/" className={styles.navLink}>
              🏠 Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
