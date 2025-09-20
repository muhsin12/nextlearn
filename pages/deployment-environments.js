import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentEnvironments() {
  const [selectedEnvironment, setSelectedEnvironment] = useState('overview')

  const environments = [
    {
      id: 'development',
      name: 'Development',
      icon: '💻',
      description: 'Local development environment for coding and testing',
      characteristics: [
        'Hot reloading and fast refresh',
        'Debug mode enabled',
        'Local databases and services',
        'Detailed error messages',
        'Source maps enabled'
      ],
      tools: ['npm run dev', 'nodemon', 'webpack-dev-server', 'Docker Compose'],
      url: '/deployment-development'
    },
    {
      id: 'testing',
      name: 'Testing',
      icon: '🧪',
      description: 'Automated testing environment for quality assurance',
      characteristics: [
        'Automated test execution',
        'Mock services and data',
        'Code coverage reports',
        'Continuous integration',
        'Isolated test databases'
      ],
      tools: ['Jest', 'Cypress', 'GitHub Actions', 'CircleCI', 'Jenkins'],
      url: '/deployment-testing'
    },
    {
      id: 'staging',
      name: 'Staging',
      icon: '🎭',
      description: 'Pre-production environment that mirrors production',
      characteristics: [
        'Production-like configuration',
        'Real data (anonymized)',
        'Performance testing',
        'User acceptance testing',
        'Final integration testing'
      ],
      tools: ['Docker', 'Kubernetes', 'AWS Staging', 'Heroku Review Apps'],
      url: '/deployment-staging'
    },
    {
      id: 'production',
      name: 'Production',
      icon: '🚀',
      description: 'Live environment serving real users',
      characteristics: [
        'High availability and reliability',
        'Performance monitoring',
        'Error tracking and logging',
        'Backup and disaster recovery',
        'Security hardening'
      ],
      tools: ['AWS', 'Vercel', 'Netlify', 'Google Cloud', 'Azure'],
      url: '/deployment-production'
    }
  ]

  const deploymentFlow = [
    { step: 1, env: 'Development', action: 'Code & Test Locally', icon: '💻' },
    { step: 2, env: 'Testing', action: 'Automated Tests', icon: '🧪' },
    { step: 3, env: 'Staging', action: 'User Acceptance', icon: '🎭' },
    { step: 4, env: 'Production', action: 'Live Deployment', icon: '🚀' }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>Deployment Environments - Next.js Learning</title>
        <meta name="description" content="Learn about different deployment environments and their characteristics" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>Deployment Environments</h1>
          <p className={styles.subtitle}>
            Understanding different environments in the software development lifecycle
          </p>
        </div>

        {/* Deployment Flow Visualization */}
        <section className={styles.section}>
          <h2>Deployment Pipeline Flow</h2>
          <div className={styles.flowContainer}>
            {deploymentFlow.map((item, index) => (
              <div key={item.step} className={styles.flowItem}>
                <div className={styles.flowIcon}>{item.icon}</div>
                <div className={styles.flowContent}>
                  <h3>{item.env}</h3>
                  <p>{item.action}</p>
                </div>
                {index < deploymentFlow.length - 1 && (
                  <div className={styles.flowArrow}>→</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Environment Cards */}
        <section className={styles.section}>
          <h2>Environment Types</h2>
          <div className={styles.environmentGrid}>
            {environments.map((env) => (
              <div key={env.id} className={styles.environmentCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>{env.icon}</span>
                  <h3>{env.name}</h3>
                </div>
                
                <p className={styles.cardDescription}>{env.description}</p>
                
                <div className={styles.cardSection}>
                  <h4>Key Characteristics:</h4>
                  <ul className={styles.characteristicsList}>
                    {env.characteristics.map((char, index) => (
                      <li key={index}>{char}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.cardSection}>
                  <h4>Common Tools:</h4>
                  <div className={styles.toolsTags}>
                    {env.tools.map((tool, index) => (
                      <span key={index} className={styles.toolTag}>{tool}</span>
                    ))}
                  </div>
                </div>

                <Link href={env.url} className={styles.learnMoreButton}>
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Environment Comparison */}
        <section className={styles.section}>
          <h2>Environment Comparison</h2>
          <div className={styles.comparisonTable}>
            <table>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Development</th>
                  <th>Testing</th>
                  <th>Staging</th>
                  <th>Production</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Purpose</strong></td>
                  <td>Code development</td>
                  <td>Automated testing</td>
                  <td>User acceptance</td>
                  <td>Live application</td>
                </tr>
                <tr>
                  <td><strong>Data</strong></td>
                  <td>Mock/Sample data</td>
                  <td>Test fixtures</td>
                  <td>Production-like data</td>
                  <td>Real user data</td>
                </tr>
                <tr>
                  <td><strong>Performance</strong></td>
                  <td>Not critical</td>
                  <td>Test scenarios</td>
                  <td>Performance testing</td>
                  <td>Optimized</td>
                </tr>
                <tr>
                  <td><strong>Debugging</strong></td>
                  <td>Full debug info</td>
                  <td>Test reports</td>
                  <td>Limited debugging</td>
                  <td>Error tracking only</td>
                </tr>
                <tr>
                  <td><strong>Access</strong></td>
                  <td>Developers only</td>
                  <td>CI/CD systems</td>
                  <td>Internal stakeholders</td>
                  <td>End users</td>
                </tr>
                <tr>
                  <td><strong>Stability</strong></td>
                  <td>Frequent changes</td>
                  <td>Controlled tests</td>
                  <td>Stable releases</td>
                  <td>Highly stable</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Best Practices */}
        <section className={styles.section}>
          <h2>Best Practices</h2>
          <div className={styles.bestPracticesGrid}>
            <div className={styles.practiceCard}>
              <h3>🔒 Environment Isolation</h3>
              <p>Keep environments completely separate to prevent cross-contamination and ensure reliable testing.</p>
            </div>
            <div className={styles.practiceCard}>
              <h3>📋 Configuration Management</h3>
              <p>Use environment variables and configuration files to manage different settings across environments.</p>
            </div>
            <div className={styles.practiceCard}>
              <h3>🔄 Automated Deployments</h3>
              <p>Implement CI/CD pipelines to automate deployments and reduce human error.</p>
            </div>
            <div className={styles.practiceCard}>
              <h3>📊 Monitoring & Logging</h3>
              <p>Implement comprehensive monitoring and logging across all environments for better visibility.</p>
            </div>
            <div className={styles.practiceCard}>
              <h3>🛡️ Security Considerations</h3>
              <p>Apply appropriate security measures for each environment based on its exposure level.</p>
            </div>
            <div className={styles.practiceCard}>
              <h3>📈 Performance Testing</h3>
              <p>Test performance in staging environments that closely mirror production conditions.</p>
            </div>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className={styles.section}>
          <h2>Explore Each Environment</h2>
          <div className={styles.navigationGrid}>
            {environments.map((env) => (
              <Link key={env.id} href={env.url} className={styles.navCard}>
                <span className={styles.navIcon}>{env.icon}</span>
                <span className={styles.navText}>{env.name} Environment</span>
                <span className={styles.navArrow}>→</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Cloud Platforms */}
        <section className={styles.section}>
          <h2>☁️ Cloud Deployment Platforms</h2>
          <div className={styles.cloudPlatforms}>
            <div className={styles.platformCard}>
              <div className={styles.platformHeader}>
                <span className={styles.platformIcon}>☁️</span>
                <h3>Amazon Web Services (AWS)</h3>
              </div>
              <p>Deploy your applications using AWS services like Amplify, App Service, ECS, and EKS with comprehensive examples and configurations.</p>
              <div className={styles.platformFeatures}>
                <span className={styles.featureTag}>EC2</span>
                <span className={styles.featureTag}>Lambda</span>
                <span className={styles.featureTag}>S3</span>
                <span className={styles.featureTag}>RDS</span>
              </div>
              <Link href="/deployment-aws" className={styles.platformButton}>
                Explore AWS Deployment →
              </Link>
            </div>

            <div className={styles.platformCard}>
              <div className={styles.platformHeader}>
                <span className={styles.platformIcon}>🔷</span>
                <h3>Microsoft Azure</h3>
              </div>
              <p>Learn Azure deployment strategies using App Service, Static Web Apps, Container Instances, and AKS with DevOps integration.</p>
              <div className={styles.platformFeatures}>
                <span className={styles.featureTag}>App Service</span>
                <span className={styles.featureTag}>Functions</span>
                <span className={styles.featureTag}>Blob Storage</span>
                <span className={styles.featureTag}>SQL Database</span>
              </div>
              <Link href="/deployment-azure" className={styles.platformButton}>
                Explore Azure Deployment →
              </Link>
            </div>
          </div>
        </section>

        {/* CI/CD Integration */}
        <section className={styles.section}>
          <div className={styles.cicdCard}>
            <h2>🔄 CI/CD Pipeline Integration</h2>
            <p>
              Learn how to set up automated pipelines that deploy your code through 
              these environments automatically.
            </p>
            <Link href="/deployment-cicd" className={styles.cicdButton}>
              Explore CI/CD Pipelines →
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
