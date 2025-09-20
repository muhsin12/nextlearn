import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Admin.module.css'

export default function Admin() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState([])
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalRequests: 0,
    serverUptime: '0 minutes'
  })
  const router = useRouter()

  useEffect(() => {
    fetchUserData()
    fetchSystemData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        if (data.user.role !== 'admin') {
          // Not an admin, redirect to dashboard
          router.push('/dashboard')
          return
        }
        setUser(data.user)
      } else {
        router.push('/login')
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const fetchSystemData = () => {
    // Mock system data (in production, fetch from real APIs)
    setUsers([
      { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin', status: 'active', lastLogin: '2024-01-15 10:30' },
      { id: 2, name: 'Regular User', email: 'user@example.com', role: 'user', status: 'active', lastLogin: '2024-01-15 09:15' },
      { id: 3, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'inactive', lastLogin: '2024-01-10 14:22' }
    ])

    setSystemStats({
      totalUsers: 3,
      activeUsers: 2,
      totalRequests: 1247,
      serverUptime: '2 days, 14 hours'
    })
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading admin panel...</p>
        </div>
      </div>
    )
  }

  if (!user || user.role !== 'admin') {
    return null // Will redirect
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Admin Panel - Next.js Auth Demo</title>
        <meta name="description" content="Admin-only area with system management" />
      </Head>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            🛠️ Admin Panel
          </h1>
          <div className={styles.adminInfo}>
            <span className={styles.welcome}>
              Admin: {user.name}
            </span>
          </div>
        </header>

        <div className={styles.content}>
          <div className={styles.accessWarning}>
            <h2>🔐 Admin-Only Area</h2>
            <p>This page demonstrates role-based access control. Only users with the 'admin' role can access this area.</p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>👥 Total Users</h3>
              <div className={styles.statValue}>{systemStats.totalUsers}</div>
            </div>
            <div className={styles.statCard}>
              <h3>✅ Active Users</h3>
              <div className={styles.statValue}>{systemStats.activeUsers}</div>
            </div>
            <div className={styles.statCard}>
              <h3>📊 Total Requests</h3>
              <div className={styles.statValue}>{systemStats.totalRequests}</div>
            </div>
            <div className={styles.statCard}>
              <h3>⏱️ Server Uptime</h3>
              <div className={styles.statValue}>{systemStats.serverUptime}</div>
            </div>
          </div>

          <div className={styles.usersSection}>
            <h2>👥 User Management</h2>
            <div className={styles.usersTable}>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Login</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`${styles.roleBadge} ${styles[user.role]}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles[user.status]}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>{user.lastLogin}</td>
                      <td>
                        <button className={styles.actionButton}>Edit</button>
                        <button className={styles.actionButton}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.middlewareInfo}>
            <h2>🔧 Middleware Protection</h2>
            <div className={styles.protectionExplanation}>
              <h3>How Admin Routes Are Protected:</h3>
              <ol>
                <li><strong>Route Matching:</strong> Middleware detects `/admin/*` routes</li>
                <li><strong>Token Verification:</strong> Validates JWT token from cookies</li>
                <li><strong>Role Checking:</strong> Ensures user has 'admin' role</li>
                <li><strong>Access Control:</strong> Returns 403 if not admin</li>
                <li><strong>Header Injection:</strong> Adds user context for the page</li>
              </ol>
            </div>

            <div className={styles.codeExample}>
              <h4>Middleware Role Check:</h4>
              <pre className={styles.code}>
{`// In middleware.js
if (pathname.startsWith('/admin') && payload.role !== 'admin') {
  return new NextResponse('Access Denied: Admin role required', { 
    status: 403 
  })
}`}
              </pre>
            </div>
          </div>

          <div className={styles.securityFeatures}>
            <h2>🛡️ Security Implementation</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <h3>🔐 Authentication</h3>
                <ul>
                  <li>JWT tokens with expiration</li>
                  <li>HTTP-only cookies</li>
                  <li>Secure cookie flags in production</li>
                  <li>Password hashing with bcrypt</li>
                </ul>
              </div>

              <div className={styles.featureCard}>
                <h3>🎭 Authorization</h3>
                <ul>
                  <li>Role-based access control (RBAC)</li>
                  <li>Middleware route protection</li>
                  <li>Server-side role validation</li>
                  <li>Granular permission system</li>
                </ul>
              </div>

              <div className={styles.featureCard}>
                <h3>🛡️ Security Headers</h3>
                <ul>
                  <li>SameSite=Strict cookies</li>
                  <li>CSRF protection</li>
                  <li>XSS prevention</li>
                  <li>Rate limiting headers</li>
                </ul>
              </div>

              <div className={styles.featureCard}>
                <h3>📊 Monitoring</h3>
                <ul>
                  <li>Request logging in middleware</li>
                  <li>Authentication attempt tracking</li>
                  <li>Failed login monitoring</li>
                  <li>Session management</li>
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.navigation}>
            <Link href="/dashboard" className={styles.navLink}>
              🏠 Back to Dashboard
            </Link>
            <Link href="/profile" className={styles.navLink}>
              👤 View Profile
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
