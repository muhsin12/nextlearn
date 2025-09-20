import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/About.module.css'

export default function About() {
  return (
    <div className={styles.container}>
      <Head>
        <title>About - Next.js Sample Project</title>
        <meta name="description" content="About page for Next.js sample project" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.title}>About This Project</h1>
        
        <div className={styles.content}>
          <p>
            This is a sample Next.js project designed to help you learn the fundamental 
            concepts of Next.js framework.
          </p>
          
          <h2>What You'll Learn:</h2>
          <ul className={styles.list}>
            <li>File-based routing system</li>
            <li>Pages and components structure</li>
            <li>CSS Modules for styling</li>
            <li>Built-in Head component for SEO</li>
            <li>Link component for client-side navigation</li>
            <li>Static and dynamic imports</li>
          </ul>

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
