import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../../styles/Products.module.css'

// Sample products data
const productsData = {
  1: {
    id: 1,
    name: 'MacBook Pro',
    price: 1999,
    category: 'Laptops',
    description: 'Powerful laptop for professionals with M3 chip, 16GB RAM, and 512GB SSD.',
    inStock: true,
    specs: ['M3 Chip', '16GB RAM', '512GB SSD', '14-inch Display'],
    images: ['/macbook-1.jpg', '/macbook-2.jpg']
  },
  2: {
    id: 2,
    name: 'iPhone 15',
    price: 999,
    category: 'Phones',
    description: 'Latest iPhone with advanced features, A17 chip, and improved camera system.',
    inStock: true,
    specs: ['A17 Chip', '128GB Storage', '48MP Camera', '6.1-inch Display'],
    images: ['/iphone-1.jpg', '/iphone-2.jpg']
  },
  3: {
    id: 3,
    name: 'iPad Air',
    price: 599,
    category: 'Tablets',
    description: 'Lightweight tablet for creativity with Apple Pencil support.',
    inStock: false,
    specs: ['M1 Chip', '64GB Storage', '10.9-inch Display', 'Apple Pencil Support'],
    images: ['/ipad-1.jpg', '/ipad-2.jpg']
  },
  4: {
    id: 4,
    name: 'AirPods Pro',
    price: 249,
    category: 'Audio',
    description: 'Premium wireless earbuds with active noise cancellation.',
    inStock: true,
    specs: ['Active Noise Cancellation', 'Spatial Audio', '6 Hours Battery', 'MagSafe Case'],
    images: ['/airpods-1.jpg', '/airpods-2.jpg']
  }
}

// This function runs at BUILD TIME and tells Next.js which dynamic routes to pre-render
export async function getStaticPaths() {
  // Get the paths we want to pre-render based on products
  const paths = Object.keys(productsData).map((id) => ({
    params: { id: id.toString() }
  }))

  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false }
}

// This function runs at BUILD TIME for each path returned by getStaticPaths
export async function getStaticProps({ params }) {
  // params contains the route parameters for pages using dynamic routes.
  // For example, if the page name is [id].js, then params.id will be the id
  const product = productsData[params.id]

  // If product doesn't exist, return 404
  if (!product) {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      product,
      buildTime: new Date().toISOString()
    },
    // Regenerate the page at most once every 60 seconds if a request comes in
    revalidate: 60
  }
}

export default function ProductDetail({ product, buildTime }) {
  const router = useRouter()

  // If the page is not yet generated, this will be displayed
  // initially until getStaticProps() finishes running
  if (router.isFallback) {
    return <div>Loading...</div>
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>{product.name} - Products</title>
        <meta name="description" content={product.description} />
      </Head>


      <main className={styles.main}>
        <div className={styles.productDetail}>
          <div className={styles.productHeader}>
            <h1 className={styles.productTitle}>{product.name}</h1>
            <div className={styles.productPrice}>${product.price}</div>
            <div className={styles.productCategory}>{product.category}</div>
          </div>

          <div className={styles.productContent}>
            <div className={styles.productInfo}>
              <h2>Description</h2>
              <p>{product.description}</p>

              <h3>Specifications</h3>
              <ul className={styles.specsList}>
                {product.specs.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>

              <div className={styles.stockStatus}>
                <span className={product.inStock ? styles.inStock : styles.outOfStock}>
                  {product.inStock ? '✅ In Stock' : '❌ Out of Stock'}
                </span>
              </div>

              {product.inStock && (
                <button className={styles.addToCartBtn}>
                  Add to Cart - ${product.price}
                </button>
              )}
            </div>
          </div>

          <div className={styles.buildInfo}>
            <p>📊 <strong>Data Fetching:</strong> getStaticProps + getStaticPaths</p>
            <p>🕒 <strong>Built at:</strong> {new Date(buildTime).toLocaleString()}</p>
            <p>🔄 <strong>Route:</strong> /products/{product.id}</p>
          </div>
        </div>

        <div className={styles.explanation}>
          <h2>🔍 getStaticPaths + getStaticProps Explanation</h2>
          <ul>
            <li><strong>getStaticPaths:</strong> Defines which dynamic routes to pre-render</li>
            <li><strong>getStaticProps:</strong> Fetches data for each pre-rendered path</li>
            <li><strong>Build-time generation:</strong> All pages are generated at build time</li>
            <li><strong>fallback: false:</strong> Unknown routes return 404</li>
            <li><strong>Perfect for:</strong> Product catalogs, blog posts, documentation</li>
          </ul>
        </div>

        <nav className={styles.navigation}>
          <Link href="/products" className={styles.backLink}>
            ← Back to Products
          </Link>
        </nav>
      </main>
    </div>
  )
}
