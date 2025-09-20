import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import styles from '../styles/ErrorPages.module.css'

export default function Custom404() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          router.push('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router])

  return (
    <div className={styles.container}>
      <Head>
        <title>404 - Page Not Found</title>
        <meta name="description" content="The page you're looking for doesn't exist" />
      </Head>

      <main className={styles.main}>
        <div className={styles.errorContent}>
          <div className={styles.errorCode}>404</div>
          <h1 className={styles.errorTitle}>Page Not Found</h1>
          <p className={styles.errorDescription}>
            Oops! The page you're looking for doesn't exist. It might have been moved, 
            deleted, or you entered the wrong URL.
          </p>
          
          <div className={styles.suggestions}>
            <h2>What can you do?</h2>
            <ul>
              <li>Check the URL for typos</li>
              <li>Go back to the previous page</li>
              <li>Visit our homepage</li>
              <li>Use the navigation menu</li>
            </ul>
          </div>

          <div className={styles.actions}>
            <Link href="/" className={styles.homeButton}>
              Go to Homepage
            </Link>
            <button onClick={() => router.back()} className={styles.backButton}>
              Go Back
            </button>
          </div>

          <div className={styles.autoRedirect}>
            <p>
              🔄 Automatically redirecting to homepage in <strong>{countdown}</strong> seconds...
            </p>
          </div>

          <div className={styles.explanation}>
            <h3>🔍 About This 404 Page</h3>
            <p>
              This is a custom 404 page created in Next.js by adding a <code>404.js</code> file 
              to the pages directory. It includes:
            </p>
            <ul>
              <li>Custom styling and branding</li>
              <li>Helpful navigation options</li>
              <li>Auto-redirect functionality</li>
              <li>SEO-friendly meta tags</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
