import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../../styles/Blog.module.css'

// Sample blog posts data (in real app, this would come from a database/CMS)
const blogPosts = {
  'getting-started-nextjs': {
    title: 'Getting Started with Next.js',
    content: 'Next.js is a powerful React framework that makes building web applications easier...',
    author: 'John Doe',
    date: '2024-01-15',
    tags: ['nextjs', 'react', 'web-development']
  },
  'dynamic-routing-guide': {
    title: 'Dynamic Routing in Next.js',
    content: 'Dynamic routing allows you to create pages with dynamic URLs based on data...',
    author: 'Jane Smith',
    date: '2024-01-20',
    tags: ['nextjs', 'routing', 'tutorial']
  },
  'api-routes-explained': {
    title: 'API Routes in Next.js Explained',
    content: 'API routes provide a solution to build your API with Next.js...',
    author: 'Mike Johnson',
    date: '2024-01-25',
    tags: ['nextjs', 'api', 'backend']
  }
}

export default function BlogPost() {
  const router = useRouter()
  const { slug } = router.query
  
  // Handle loading state
  if (router.isFallback) {
    return <div>Loading...</div>
  }
  
  // Get the blog post data
  const post = blogPosts[slug]
  
  // Handle 404 if post doesn't exist
  if (!post) {
    return (
      <div className={styles.container}>
        <main className={styles.main}>
          <h1>Post Not Found</h1>
          <p>The blog post you're looking for doesn't exist.</p>
          <Link href="/blog" className={styles.backLink}>
            ← Back to Blog
          </Link>
        </main>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>{post.title} - Next.js Blog</title>
        <meta name="description" content={post.content.substring(0, 160)} />
      </Head>


      <main className={styles.main}>
        <article className={styles.article}>
          <header className={styles.articleHeader}>
            <h1 className={styles.title}>{post.title}</h1>
            <div className={styles.meta}>
              <span>By {post.author}</span>
              <span>•</span>
              <span>{new Date(post.date).toLocaleDateString()}</span>
            </div>
            <div className={styles.tags}>
              {post.tags.map(tag => (
                <span key={tag} className={styles.tag}>#{tag}</span>
              ))}
            </div>
          </header>
          
          <div className={styles.content}>
            <p>{post.content}</p>
            <p>
              This is a sample blog post demonstrating dynamic routing in Next.js. 
              The URL parameter <code>{slug}</code> is used to fetch and display 
              the corresponding blog post content.
            </p>
          </div>
        </article>

        <nav className={styles.navigation}>
          <Link href="/blog" className={styles.backLink}>
            ← Back to Blog
          </Link>
        </nav>
      </main>
    </div>
  )
}
