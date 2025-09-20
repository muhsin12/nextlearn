import Head from 'next/head'
import Link from 'next/link'
import styles from '../../styles/Products.module.css'

// This function runs at BUILD TIME on the server
export async function getStaticProps() {
  // Simulate API call - in real app, this would fetch from an API or database
  const products = [
    {
      id: 1,
      name: 'MacBook Pro',
      price: 1999,
      category: 'Laptops',
      description: 'Powerful laptop for professionals',
      inStock: true
    },
    {
      id: 2,
      name: 'iPhone 15',
      price: 999,
      category: 'Phones',
      description: 'Latest iPhone with advanced features',
      inStock: true
    },
    {
      id: 3,
      name: 'iPad Air',
      price: 599,
      category: 'Tablets',
      description: 'Lightweight tablet for creativity',
      inStock: false
    },
    {
      id: 4,
      name: 'AirPods Pro',
      price: 249,
      category: 'Audio',
      description: 'Premium wireless earbuds',
      inStock: true
    }
  ]

  // The return value will be passed to the page component as props
  return {
    props: {
      products,
      buildTime: new Date().toISOString()
    },
    // Next.js will attempt to re-generate the page:
    // - When a request comes in
    // - At most once every 60 seconds
    revalidate: 60 // In seconds
  }
}

export default function Products({ products, buildTime }) {
  return (
    <div className={styles.container}>
      <Head>
        <title>Products - Next.js Sample Project</title>
        <meta name="description" content="Browse our product catalog" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Products Catalog</h1>
        
        <div className={styles.buildInfo}>
          <p>📊 <strong>Data Fetching Method:</strong> getStaticProps (Static Generation)</p>
          <p>🕒 <strong>Built at:</strong> {new Date(buildTime).toLocaleString()}</p>
          <p>🔄 <strong>Revalidation:</strong> Every 60 seconds</p>
        </div>

        <div className={styles.productsGrid}>
          {products.map(product => (
            <div key={product.id} className={styles.productCard}>
              <Link href={`/products/${product.id}`} className={styles.productLink}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productPrice}>${product.price}</p>
                <p className={styles.productCategory}>{product.category}</p>
                <p className={styles.productDescription}>{product.description}</p>
                <div className={styles.stockStatus}>
                  <span className={product.inStock ? styles.inStock : styles.outOfStock}>
                    {product.inStock ? '✅ In Stock' : '❌ Out of Stock'}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.explanation}>
          <h2>🔍 getStaticProps Explanation</h2>
          <ul>
            <li><strong>Runs at build time:</strong> Data is fetched when the site is built</li>
            <li><strong>Static generation:</strong> Creates static HTML files for fast loading</li>
            <li><strong>ISR (Incremental Static Regeneration):</strong> Can revalidate data periodically</li>
            <li><strong>SEO friendly:</strong> Content is pre-rendered and crawlable</li>
            <li><strong>Best for:</strong> Content that doesn't change frequently</li>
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
