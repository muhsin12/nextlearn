import Image from 'next/image'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/ImageDemo.module.css'

export default function ImageDemo() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Image Optimization Demo - Next.js Sample Project</title>
        <meta name="description" content="Demonstration of Next.js Image component optimization" />
      </Head>


      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Next.js Image Optimization</h1>

        <section className={styles.section}>
          <h2>🖼️ Optimized Images with Next.js Image Component</h2>
          
          <div className={styles.imageGrid}>
            {/* Local Image Example */}
            <div className={styles.imageCard}>
              <h3>Local Image (Placeholder)</h3>
              <div className={styles.imageWrapper}>
                <div className={styles.placeholderImage}>
                  <span>📱 iPhone 15</span>
                  <p>Local Image Placeholder</p>
                </div>
              </div>
              <div className={styles.imageInfo}>
                <p><strong>Source:</strong> Local file</p>
                <p><strong>Optimization:</strong> Automatic WebP conversion</p>
                <p><strong>Loading:</strong> Lazy loading enabled</p>
              </div>
            </div>

            {/* Remote Image Example */}
            <div className={styles.imageCard}>
              <h3>Remote Image with Placeholder</h3>
              <div className={styles.imageWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=300&fit=crop"
                  alt="MacBook Pro"
                  width={400}
                  height={300}
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                  className={styles.optimizedImage}
                />
              </div>
              <div className={styles.imageInfo}>
                <p><strong>Source:</strong> Unsplash (External)</p>
                <p><strong>Optimization:</strong> Automatic format selection</p>
                <p><strong>Placeholder:</strong> Blur effect while loading</p>
              </div>
            </div>

            {/* Responsive Image Example */}
            <div className={styles.imageCard}>
              <h3>Responsive Image</h3>
              <div className={styles.imageWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop"
                  alt="Laptop on desk"
                  width={800}
                  height={600}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.responsiveImage}
                />
              </div>
              <div className={styles.imageInfo}>
                <p><strong>Responsive:</strong> Multiple sizes served</p>
                <p><strong>Sizes:</strong> Optimized for different viewports</p>
                <p><strong>Performance:</strong> Bandwidth-aware loading</p>
              </div>
            </div>

            {/* Priority Image Example */}
            <div className={styles.imageCard}>
              <h3>Priority Loading (Above Fold)</h3>
              <div className={styles.imageWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop"
                  alt="Laptop coding"
                  width={400}
                  height={300}
                  priority={true}
                  className={styles.optimizedImage}
                />
              </div>
              <div className={styles.imageInfo}>
                <p><strong>Priority:</strong> Preloaded for LCP</p>
                <p><strong>Use case:</strong> Hero images, above-the-fold</p>
                <p><strong>Performance:</strong> Faster initial page load</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.comparison}>
          <h2>📊 Image Component vs Regular img Tag</h2>
          <div className={styles.comparisonGrid}>
            <div className={styles.comparisonCard}>
              <h3>🚀 Next.js Image Component</h3>
              <ul className={styles.featureList}>
                <li>✅ Automatic WebP/AVIF conversion</li>
                <li>✅ Lazy loading by default</li>
                <li>✅ Responsive image serving</li>
                <li>✅ Blur placeholder support</li>
                <li>✅ Prevents layout shift (CLS)</li>
                <li>✅ Automatic size optimization</li>
                <li>✅ Priority loading option</li>
              </ul>
            </div>
            
            <div className={styles.comparisonCard}>
              <h3>📷 Regular img Tag</h3>
              <ul className={styles.featureList}>
                <li>❌ No automatic optimization</li>
                <li>❌ Manual lazy loading setup</li>
                <li>❌ Fixed format (JPG/PNG)</li>
                <li>❌ No placeholder handling</li>
                <li>❌ Potential layout shift</li>
                <li>❌ Same size for all devices</li>
                <li>❌ No priority hints</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.codeExamples}>
          <h2>💻 Code Examples</h2>
          
          <div className={styles.codeCard}>
            <h3>Basic Usage</h3>
            <pre className={styles.codeBlock}>
{`import Image from 'next/image'

<Image
  src="/my-image.jpg"
  alt="Description"
  width={500}
  height={300}
/>`}
            </pre>
          </div>

          <div className={styles.codeCard}>
            <h3>With Placeholder</h3>
            <pre className={styles.codeBlock}>
{`<Image
  src="/my-image.jpg"
  alt="Description"
  width={500}
  height={300}
  placeholder="blur"
  blurDataURL="data:image/..."
/>`}
            </pre>
          </div>

          <div className={styles.codeCard}>
            <h3>Responsive</h3>
            <pre className={styles.codeBlock}>
{`<Image
  src="/my-image.jpg"
  alt="Description"
  width={800}
  height={600}
  sizes="(max-width: 768px) 100vw,
         (max-width: 1200px) 50vw,
         33vw"
/>`}
            </pre>
          </div>
        </section>

        <section className={styles.explanation}>
          <h2>🔍 Image Optimization Benefits</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
              <h4>🚀 Performance</h4>
              <p>Automatic format selection (WebP/AVIF) reduces file sizes by up to 35%</p>
            </div>
            <div className={styles.benefitCard}>
              <h4>📱 Responsive</h4>
              <p>Serves appropriate image sizes based on device and viewport</p>
            </div>
            <div className={styles.benefitCard}>
              <h4>⚡ Loading</h4>
              <p>Lazy loading improves initial page load times</p>
            </div>
            <div className={styles.benefitCard}>
              <h4>🎯 SEO</h4>
              <p>Prevents Cumulative Layout Shift (CLS) for better Core Web Vitals</p>
            </div>
          </div>
        </section>

        <nav className={styles.navigation}>
          <Link href="/" className={styles.backLink}>
            ← Back to Home
          </Link>
        </nav>
      </main>
    </div>
  )
}
