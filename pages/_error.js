import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from '../styles/ErrorPages.module.css'

function Error({ statusCode, hasGetInitialProps, err }) {
  const router = useRouter()

  const getErrorMessage = () => {
    if (statusCode === 404) {
      return "The page you're looking for doesn't exist."
    } else if (statusCode === 500) {
      return "An internal server error occurred."
    } else if (statusCode) {
      return `A ${statusCode} error occurred on server.`
    } else {
      return 'An error occurred on client.'
    }
  }

  const getErrorTitle = () => {
    if (statusCode === 404) return "Page Not Found"
    if (statusCode === 500) return "Server Error"
    return "Something Went Wrong"
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>{statusCode ? `${statusCode} - ${getErrorTitle()}` : 'Client Error'}</title>
        <meta name="description" content={getErrorMessage()} />
      </Head>

      <main className={styles.main}>
        <div className={styles.errorContent}>
          <div className={styles.errorCode}>{statusCode || 'Error'}</div>
          <h1 className={styles.errorTitle}>{getErrorTitle()}</h1>
          <p className={styles.errorDescription}>
            {getErrorMessage()}
          </p>
          
          {statusCode === 500 && (
            <div className={styles.serverErrorInfo}>
              <h2>Server Error Details</h2>
              <p>
                This error occurred on the server side. Common causes include:
              </p>
              <ul>
                <li>Database connection issues</li>
                <li>API endpoint problems</li>
                <li>Server configuration errors</li>
                <li>Runtime exceptions in server code</li>
              </ul>
            </div>
          )}

          <div className={styles.suggestions}>
            <h2>What can you do?</h2>
            <ul>
              <li>Refresh the page</li>
              <li>Check your internet connection</li>
              <li>Try again in a few minutes</li>
              <li>Contact support if the problem persists</li>
            </ul>
          </div>

          <div className={styles.actions}>
            <Link href="/" className={styles.homeButton}>
              Go to Homepage
            </Link>
            <button onClick={() => router.back()} className={styles.backButton}>
              Go Back
            </button>
            <button onClick={() => window.location.reload()} className={styles.refreshButton}>
              Refresh Page
            </button>
          </div>

          <div className={styles.explanation}>
            <h3>🔍 About This Error Page</h3>
            <p>
              This is a custom error page created in Next.js by adding an <code>_error.js</code> file 
              to the pages directory. It handles:
            </p>
            <ul>
              <li>Both client-side and server-side errors</li>
              <li>Different error status codes (404, 500, etc.)</li>
              <li>Custom error messages and suggestions</li>
              <li>Graceful error handling and user experience</li>
            </ul>
          </div>

          {process.env.NODE_ENV === 'development' && err && (
            <div className={styles.debugInfo}>
              <h3>🐛 Debug Information (Development Only)</h3>
              <pre className={styles.errorStack}>
                {err.stack}
              </pre>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return { statusCode }
}

export default Error
