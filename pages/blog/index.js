import Head from 'next/head'
import Link from 'next/link'
import styles from '../../styles/Blog.module.css'

// Sample blog posts data
const blogPosts = [
  {
    slug: 'getting-started-nextjs',
    title: 'Getting Started with Next.js',
    excerpt: 'Next.js is a powerful React framework that makes building web applications easier...',
    author: 'John Doe',
    date: '2024-01-15',
    tags: ['nextjs', 'react', 'web-development']
  },
  {
    slug: 'dynamic-routing-guide',
    title: 'Dynamic Routing in Next.js',
    excerpt: 'Dynamic routing allows you to create pages with dynamic URLs based on data...',
    author: 'Jane Smith',
    date: '2024-01-20',
    tags: ['nextjs', 'routing', 'tutorial']
  },
  {
    slug: 'api-routes-explained',
    title: 'API Routes in Next.js Explained',
    excerpt: 'API routes provide a solution to build your API with Next.js...',
    author: 'Mike Johnson',
    date: '2024-01-25',
    tags: ['nextjs', 'api', 'backend']
  }
]

export default function Blog() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Blog - Next.js Sample Project</title>
        <meta name="description" content="Learn Next.js through our blog posts" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Blog Posts</h1>
        <p className={styles.subtitle}>
          Explore dynamic routing by clicking on any blog post below
        </p>

        <div className={styles.postsGrid}>
          {blogPosts.map(post => (
            <article key={post.slug} className={styles.postCard}>
              <Link href={`/blog/${post.slug}`} className={styles.postLink}>
                <h2 className={styles.postTitle}>{post.title}</h2>
                <p className={styles.postExcerpt}>{post.excerpt}</p>
                <div className={styles.postMeta}>
                  <span>By {post.author}</span>
                  <span>•</span>
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <div className={styles.tags}>
                  {post.tags.map(tag => (
                    <span key={tag} className={styles.tag}>#{tag}</span>
                  ))}
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className={styles.routingExplanation}>
          <h2>🔍 Dynamic Routing Explanation</h2>
          <p>
            Each blog post above uses dynamic routing. When you click on a post, 
            you'll navigate to <code>/blog/[slug]</code> where <code>[slug]</code> 
            is the dynamic part of the URL.
          </p>
          <ul>
            <li><code>/blog/getting-started-nextjs</code></li>
            <li><code>/blog/dynamic-routing-guide</code></li>
            <li><code>/blog/api-routes-explained</code></li>
          </ul>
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
