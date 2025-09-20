import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Users.module.css'

// This function runs on EVERY REQUEST on the server
export async function getServerSideProps(context) {
  // You can access query parameters, cookies, headers, etc.
  const { query, req, res } = context
  
  // Simulate API call - in real app, this would fetch from an API or database
  // This could be user-specific data, real-time data, etc.
  const users = [
    {
      id: 1,
      name: 'John Doe biden',
      email: 'john@example.com',
      role: 'Admin',
      lastLogin: new Date().toISOString(),
      isOnline: Math.random() > 0.5
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'User',
      lastLogin: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 min ago
      isOnline: Math.random() > 0.5
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'Moderator',
      lastLogin: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      isOnline: Math.random() > 0.5
    }
  ]

  // Simulate some server-side logic
  const currentTime = new Date().toISOString()
  const userAgent = req.headers['user-agent'] || 'Unknown'
  
  return {
    props: {
      users,
      currentTime,
      userAgent,
      requestTime: new Date().toISOString()
    }
  }
}

export default function Users({ users, currentTime, userAgent, requestTime }) {
  const [clientTime, setClientTime] = useState('')

  useEffect(() => {
    // This runs on the client side
    setClientTime(new Date().toISOString())
  }, [])

  return (
    <div className={styles.container}>
      <Head>
        <title>Users - Next.js Sample Project</title>
        <meta name="description" content="User management with server-side rendering" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Users Dashboard</h1>
        
        <div className={styles.serverInfo}>
          <h2>📊 Server-Side Rendering Info</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3>🕒 Request Time</h3>
              <p>{new Date(requestTime).toLocaleString()}</p>
            </div>
            <div className={styles.infoCard}>
              <h3>🌐 User Agent</h3>
              <p>{userAgent.substring(0, 50)}...</p>
            </div>
            <div className={styles.infoCard}>
              <h3>⚡ Client Time</h3>
              <p>{clientTime ? new Date(clientTime).toLocaleString() : 'Loading...'}</p>
            </div>
          </div>
        </div>

        <div className={styles.usersGrid}>
          {users.map(user => (
            <div key={user.id} className={styles.userCard}>
              <div className={styles.userHeader}>
                <h3 className={styles.userName}>{user.name}</h3>
                <span className={user.isOnline ? styles.online : styles.offline}>
                  {user.isOnline ? '🟢 Online' : '🔴 Offline'}
                </span>
              </div>
              <div className={styles.userInfo}>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {user.role}</p>
                <p><strong>Last Login:</strong> {new Date(user.lastLogin).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.explanation}>
          <h2>🔍 getServerSideProps Explanation</h2>
          <ul>
            <li><strong>Runs on every request:</strong> Fresh data on each page load</li>
            <li><strong>Server-side only:</strong> Code never runs in the browser</li>
            <li><strong>Access to request data:</strong> Headers, cookies, query params</li>
            <li><strong>Real-time data:</strong> Perfect for user-specific or frequently changing data</li>
            <li><strong>SEO friendly:</strong> Content is pre-rendered on the server</li>
            <li><strong>Slower than static:</strong> Each request waits for server processing</li>
          </ul>
        </div>

        <div className={styles.comparison}>
          <h2>📊 Data Fetching Methods Comparison</h2>
          <div className={styles.comparisonGrid}>
            <div className={styles.methodCard}>
              <h3>getStaticProps</h3>
              <p>✅ Fast loading</p>
              <p>✅ SEO friendly</p>
              <p>❌ Data can be stale</p>
              <p><strong>Use for:</strong> Blogs, marketing pages</p>
            </div>
            <div className={styles.methodCard}>
              <h3>getServerSideProps</h3>
              <p>✅ Always fresh data</p>
              <p>✅ SEO friendly</p>
              <p>❌ Slower loading</p>
              <p><strong>Use for:</strong> Dashboards, user profiles</p>
            </div>
            <div className={styles.methodCard}>
              <h3>Client-side</h3>
              <p>✅ Interactive</p>
              <p>✅ Fast navigation</p>
              <p>❌ Not SEO friendly</p>
              <p><strong>Use for:</strong> Private pages, real-time data</p>
            </div>
          </div>
        </div>

        <nav className={styles.navigation}>
          <Link href="/" className={styles.backLink}>
            ← Back to Home
          </Link>
        </nav>
      </main>
    </div>
  )
}
