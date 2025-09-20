import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentDevelopment() {
  const [envVars, setEnvVars] = useState({})
  const [hotReloadDemo, setHotReloadDemo] = useState(0)
  const [debugMode, setDebugMode] = useState(true)

  useEffect(() => {
    // Simulate reading environment variables
    setEnvVars({
      NODE_ENV: 'development',
      PORT: '3000',
      DATABASE_URL: 'localhost:5432/myapp_dev',
      API_URL: 'http://localhost:3001/api',
      DEBUG: 'true',
      HOT_RELOAD: 'enabled'
    })
  }, [])

  const developmentTools = [
    {
      name: 'Hot Reloading',
      description: 'Automatically refresh the browser when code changes',
      example: 'npm run dev with webpack-dev-server',
      benefits: ['Faster development cycle', 'Immediate feedback', 'Preserves application state']
    },
    {
      name: 'Source Maps',
      description: 'Map minified code back to original source for debugging',
      example: 'devtool: "eval-source-map" in webpack config',
      benefits: ['Easy debugging', 'Original line numbers', 'Stack trace clarity']
    },
    {
      name: 'Dev Dependencies',
      description: 'Tools and libraries only needed during development',
      example: 'nodemon, eslint, prettier, jest',
      benefits: ['Smaller production bundles', 'Development productivity', 'Code quality tools']
    },
    {
      name: 'Mock Services',
      description: 'Simulate external APIs and services locally',
      example: 'json-server, MSW (Mock Service Worker)',
      benefits: ['Independent development', 'Predictable data', 'Offline development']
    }
  ]

  const configExamples = {
    packageJson: `{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "devDependencies": {
    "eslint": "^8.0.0",
    "prettier": "^2.8.0",
    "nodemon": "^2.0.0",
    "@types/node": "^18.0.0"
  }
}`,
    envLocal: `# .env.local (Development Environment)
NODE_ENV=development
DATABASE_URL=postgresql://user:pass@localhost:5432/myapp_dev
API_BASE_URL=http://localhost:3001
DEBUG=true
NEXT_PUBLIC_API_URL=http://localhost:3001/api
REDIS_URL=redis://localhost:6379`,
    nextConfig: `// next.config.js (Development Configuration)
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: false, // Disabled for better debugging
  
  // Development-specific settings
  ...(process.env.NODE_ENV === 'development' && {
    // Enable detailed error overlay
    onDemandEntries: {
      maxInactiveAge: 60 * 1000,
      pagesBufferLength: 5,
    },
    
    // Webpack configuration for development
    webpack: (config, { dev, isServer }) => {
      if (dev) {
        config.devtool = 'eval-source-map'
        config.optimization.minimize = false
      }
      return config
    }
  })
}

module.exports = nextConfig`,
    dockerDev: `# docker-compose.dev.yml
version: '3.8'
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
      - CHOKIDAR_USEPOLLING=true
    depends_on:
      - postgres
      - redis

  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: myapp_dev
      POSTGRES_USER: developer
      POSTGRES_PASSWORD: devpass
    ports:
      - "5432:5432"
    volumes:
      - postgres_dev_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_dev_data:`
  }

  const debuggingTips = [
    {
      title: 'Browser DevTools',
      description: 'Use Chrome/Firefox DevTools for debugging React components',
      example: 'React Developer Tools extension, Console debugging, Network tab analysis'
    },
    {
      title: 'VS Code Debugging',
      description: 'Set up debugging configuration for Next.js in VS Code',
      example: 'launch.json configuration with Node.js debugging support'
    },
    {
      title: 'Error Boundaries',
      description: 'Implement error boundaries to catch and display development errors',
      example: 'Custom ErrorBoundary component with detailed error information'
    },
    {
      title: 'Logging Strategies',
      description: 'Use console methods and logging libraries for debugging',
      example: 'console.log, console.table, debug library, winston for server-side'
    }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>Development Environment - Deployment Environments</title>
        <meta name="description" content="Learn about development environment setup, tools, and best practices" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/deployment-environments" className={styles.backLink}>
            ← Back to Overview
          </Link>
          <h1 className={styles.title}>
            💻 Development Environment
          </h1>
          <p className={styles.subtitle}>
            Your local development setup for building and testing applications
          </p>
        </div>

        {/* Environment Status */}
        <section className={styles.section}>
          <div className={styles.statusCard}>
            <h2>Current Environment Status</h2>
            <div className={styles.statusGrid}>
              <div className={styles.statusItem}>
                <span className={styles.statusLabel}>Environment:</span>
                <span className={styles.statusValue}>Development</span>
              </div>
              <div className={styles.statusItem}>
                <span className={styles.statusLabel}>Hot Reload:</span>
                <span className={`${styles.statusValue} ${styles.enabled}`}>Enabled</span>
              </div>
              <div className={styles.statusItem}>
                <span className={styles.statusLabel}>Debug Mode:</span>
                <span className={`${styles.statusValue} ${styles.enabled}`}>Active</span>
              </div>
              <div className={styles.statusItem}>
                <span className={styles.statusLabel}>Source Maps:</span>
                <span className={`${styles.statusValue} ${styles.enabled}`}>Generated</span>
              </div>
            </div>
          </div>
        </section>

        {/* Development Tools */}
        <section className={styles.section}>
          <h2>Essential Development Tools</h2>
          <div className={styles.toolsGrid}>
            {developmentTools.map((tool, index) => (
              <div key={index} className={styles.toolCard}>
                <h3>{tool.name}</h3>
                <p className={styles.toolDescription}>{tool.description}</p>
                <div className={styles.toolExample}>
                  <strong>Example:</strong> <code>{tool.example}</code>
                </div>
                <div className={styles.toolBenefits}>
                  <strong>Benefits:</strong>
                  <ul>
                    {tool.benefits.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Environment Variables Demo */}
        <section className={styles.section}>
          <h2>Environment Variables</h2>
          <div className={styles.envVarsDemo}>
            <h3>Current Development Variables:</h3>
            <div className={styles.envVarsGrid}>
              {Object.entries(envVars).map(([key, value]) => (
                <div key={key} className={styles.envVar}>
                  <span className={styles.envKey}>{key}:</span>
                  <span className={styles.envValue}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Configuration Examples */}
        <section className={styles.section}>
          <h2>Configuration Examples</h2>
          <div className={styles.configTabs}>
            {Object.entries(configExamples).map(([key, code]) => (
              <div key={key} className={styles.configExample}>
                <h3>{key === 'packageJson' ? 'package.json' : 
                     key === 'envLocal' ? '.env.local' :
                     key === 'nextConfig' ? 'next.config.js' : 
                     'docker-compose.dev.yml'}</h3>
                <pre className={styles.codeBlock}>
                  <code>{code}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* Hot Reload Demo */}
        <section className={styles.section}>
          <h2>Hot Reload Demonstration</h2>
          <div className={styles.demoCard}>
            <p>This counter simulates hot reload behavior - changes are reflected immediately:</p>
            <div className={styles.hotReloadDemo}>
              <div className={styles.counter}>
                Count: {hotReloadDemo}
              </div>
              <button 
                onClick={() => setHotReloadDemo(prev => prev + 1)}
                className={styles.demoButton}
              >
                Increment (Simulates Code Change)
              </button>
              <p className={styles.demoNote}>
                💡 In development, when you save your code, the browser automatically updates 
                without losing the current state (like this counter value).
              </p>
            </div>
          </div>
        </section>

        {/* Debugging Tips */}
        <section className={styles.section}>
          <h2>Debugging in Development</h2>
          <div className={styles.debuggingGrid}>
            {debuggingTips.map((tip, index) => (
              <div key={index} className={styles.debugCard}>
                <h3>{tip.title}</h3>
                <p>{tip.description}</p>
                <div className={styles.debugExample}>
                  <strong>Example:</strong> {tip.example}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Development Workflow */}
        <section className={styles.section}>
          <h2>Typical Development Workflow</h2>
          <div className={styles.workflowSteps}>
            <div className={styles.workflowStep}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h3>Setup Environment</h3>
                <p>Install dependencies, configure environment variables, start local services</p>
                <code>npm install && npm run dev</code>
              </div>
            </div>
            <div className={styles.workflowStep}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h3>Code & Test</h3>
                <p>Write code with hot reload, use browser DevTools, run unit tests</p>
                <code>npm run test:watch</code>
              </div>
            </div>
            <div className={styles.workflowStep}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h3>Debug Issues</h3>
                <p>Use debugger, check console logs, analyze network requests</p>
                <code>debugger; // Breakpoint in code</code>
              </div>
            </div>
            <div className={styles.workflowStep}>
              <div className={styles.stepNumber}>4</div>
              <div className={styles.stepContent}>
                <h3>Commit Changes</h3>
                <p>Run linting, format code, commit to version control</p>
                <code>npm run lint && git commit</code>
              </div>
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className={styles.section}>
          <h2>Development Best Practices</h2>
          <div className={styles.bestPracticesGrid}>
            <div className={styles.practiceCard}>
              <h3>🔧 Tool Configuration</h3>
              <ul>
                <li>Use consistent IDE settings across team</li>
                <li>Configure linting and formatting rules</li>
                <li>Set up pre-commit hooks</li>
                <li>Use TypeScript for better development experience</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🗃️ Data Management</h3>
              <ul>
                <li>Use seed data for consistent testing</li>
                <li>Mock external APIs during development</li>
                <li>Keep development database separate</li>
                <li>Use fixtures for predictable test data</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🔍 Debugging Strategy</h3>
              <ul>
                <li>Use meaningful console.log statements</li>
                <li>Implement proper error boundaries</li>
                <li>Use React DevTools for component debugging</li>
                <li>Set up source maps for better stack traces</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>⚡ Performance</h3>
              <ul>
                <li>Enable hot reload for faster feedback</li>
                <li>Use development builds (unminified)</li>
                <li>Implement lazy loading for large components</li>
                <li>Monitor bundle size during development</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className={styles.section}>
          <div className={styles.navigationSection}>
            <h2>Explore Other Environments</h2>
            <div className={styles.envNavigation}>
              <Link href="/deployment-testing" className={styles.navButton}>
                🧪 Testing Environment →
              </Link>
              <Link href="/deployment-staging" className={styles.navButton}>
                🎭 Staging Environment →
              </Link>
              <Link href="/deployment-production" className={styles.navButton}>
                🚀 Production Environment →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
