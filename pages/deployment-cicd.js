import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentCICD() {
  const [pipelineStatus, setPipelineStatus] = useState('running')
  const [buildHistory, setBuildHistory] = useState([])
  const [currentBuild, setCurrentBuild] = useState({})

  useEffect(() => {
    setBuildHistory([
      { id: '#1247', status: 'success', branch: 'main', commit: 'feat: add user dashboard', duration: '4m 32s' },
      { id: '#1246', status: 'success', branch: 'develop', commit: 'fix: resolve login issue', duration: '3m 45s' },
      { id: '#1245', status: 'failed', branch: 'feature/payment', commit: 'add payment integration', duration: '2m 18s' },
      { id: '#1244', status: 'success', branch: 'main', commit: 'update dependencies', duration: '5m 12s' }
    ])

    setCurrentBuild({
      id: '#1248',
      branch: 'develop',
      commit: 'refactor: improve performance',
      stage: 'Testing',
      progress: 65
    })
  }, [])

  const cicdPlatforms = [
    {
      name: 'GitHub Actions',
      description: 'Native CI/CD for GitHub repositories',
      icon: '🐙',
      features: ['YAML workflows', 'Matrix builds', 'Marketplace actions'],
      bestFor: 'GitHub-hosted projects'
    },
    {
      name: 'GitLab CI/CD',
      description: 'Integrated CI/CD with GitLab',
      icon: '🦊',
      features: ['Auto DevOps', 'Container registry', 'Security scanning'],
      bestFor: 'Complete DevOps platform'
    },
    {
      name: 'Jenkins',
      description: 'Open-source automation server',
      icon: '🏗️',
      features: ['Plugin ecosystem', 'Distributed builds', 'Pipeline as code'],
      bestFor: 'On-premise deployments'
    }
  ]

  const pipelineStages = [
    { name: 'Source', icon: '📥', status: 'completed', duration: '30s' },
    { name: 'Build', icon: '🔨', status: 'completed', duration: '2m 15s' },
    { name: 'Test', icon: '🧪', status: 'running', duration: '1m 45s' },
    { name: 'Security', icon: '🔒', status: 'pending', duration: '45s' },
    { name: 'Deploy', icon: '🚀', status: 'pending', duration: '3m 30s' }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>CI/CD Pipelines - Deployment Environments</title>
        <meta name="description" content="Learn about CI/CD pipelines and automation" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/deployment-environments" className={styles.backLink}>
            ← Back to Overview
          </Link>
          <h1 className={styles.title}>
            🔄 CI/CD Pipelines
          </h1>
          <p className={styles.subtitle}>
            Continuous Integration and Continuous Deployment automation
          </p>
        </div>

        {/* Current Build Status */}
        <section className={styles.section}>
          <h2>Current Pipeline Status</h2>
          <div className={styles.currentBuild}>
            <div className={styles.buildHeader}>
              <h3>Build {currentBuild.id}</h3>
              <span className={`${styles.buildStatus} ${styles[pipelineStatus]}`}>
                {pipelineStatus.toUpperCase()}
              </span>
            </div>
            <div className={styles.buildDetails}>
              <div className={styles.buildInfo}>
                <span><strong>Branch:</strong> {currentBuild.branch}</span>
                <span><strong>Commit:</strong> {currentBuild.commit}</span>
                <span><strong>Stage:</strong> {currentBuild.stage}</span>
              </div>
              <div className={styles.buildProgress}>
                <div className={styles.progressBar}>
                  <div 
                    className={styles.progressFill}
                    style={{ width: `${currentBuild.progress}%` }}
                  ></div>
                </div>
                <span className={styles.progressText}>{Math.round(currentBuild.progress)}%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pipeline Stages */}
        <section className={styles.section}>
          <h2>Pipeline Stages</h2>
          <div className={styles.pipelineStages}>
            {pipelineStages.map((stage, index) => (
              <div key={index} className={styles.pipelineStage}>
                <div className={`${styles.stageIcon} ${styles[stage.status]}`}>
                  {stage.icon}
                </div>
                <div className={styles.stageContent}>
                  <h3>{stage.name}</h3>
                  <div className={styles.stageDuration}>
                    Duration: {stage.duration}
                  </div>
                </div>
                <div className={`${styles.stageStatus} ${styles[stage.status]}`}>
                  {stage.status === 'completed' && '✅'}
                  {stage.status === 'running' && '🔄'}
                  {stage.status === 'pending' && '⏳'}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Build History */}
        <section className={styles.section}>
          <h2>Recent Builds</h2>
          <div className={styles.buildHistory}>
            {buildHistory.map((build, index) => (
              <div key={index} className={styles.buildHistoryItem}>
                <div className={styles.buildId}>{build.id}</div>
                <div className={styles.buildBranch}>{build.branch}</div>
                <div className={styles.buildCommit}>{build.commit}</div>
                <div className={styles.buildDuration}>{build.duration}</div>
                <div className={`${styles.buildStatus} ${styles[build.status]}`}>
                  {build.status.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CI/CD Platforms */}
        <section className={styles.section}>
          <h2>Popular CI/CD Platforms</h2>
          <div className={styles.platformsGrid}>
            {cicdPlatforms.map((platform, index) => (
              <div key={index} className={styles.platformCard}>
                <div className={styles.platformHeader}>
                  <span className={styles.platformIcon}>{platform.icon}</span>
                  <h3>{platform.name}</h3>
                </div>
                <p className={styles.platformDescription}>{platform.description}</p>
                
                <div className={styles.platformSection}>
                  <h4>Key Features:</h4>
                  <ul className={styles.featuresList}>
                    {platform.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.platformSection}>
                  <h4>Best For:</h4>
                  <p className={styles.bestForInfo}>{platform.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Configuration Example */}
        <section className={styles.section}>
          <h2>GitHub Actions Example</h2>
          <div className={styles.configExample}>
            <pre className={styles.codeBlock}>
              <code>{`# .github/workflows/ci-cd.yml
name: CI/CD Pipeline
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to production
        run: |
          echo "Deploying to production..."
          # Add deployment commands here`}</code>
            </pre>
          </div>
        </section>

        {/* Best Practices */}
        <section className={styles.section}>
          <h2>CI/CD Best Practices</h2>
          <div className={styles.bestPracticesGrid}>
            <div className={styles.practiceCard}>
              <h3>🏗️ Pipeline Design</h3>
              <ul>
                <li>Keep pipelines fast and focused</li>
                <li>Use parallel execution</li>
                <li>Implement proper error handling</li>
                <li>Cache dependencies</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🔒 Security</h3>
              <ul>
                <li>Scan for vulnerabilities</li>
                <li>Use secrets management</li>
                <li>Implement access controls</li>
                <li>Sign container images</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🧪 Testing</h3>
              <ul>
                <li>Run tests in parallel</li>
                <li>Fail fast on critical failures</li>
                <li>Generate test reports</li>
                <li>Include multiple test types</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🚀 Deployment</h3>
              <ul>
                <li>Use blue-green deployments</li>
                <li>Implement rollback mechanisms</li>
                <li>Monitor with health checks</li>
                <li>Use infrastructure as code</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className={styles.section}>
          <div className={styles.navigationSection}>
            <h2>Explore Deployment Environments</h2>
            <div className={styles.envNavigation}>
              <Link href="/deployment-development" className={styles.navButton}>
                💻 Development Environment
              </Link>
              <Link href="/deployment-testing" className={styles.navButton}>
                🧪 Testing Environment
              </Link>
              <Link href="/deployment-staging" className={styles.navButton}>
                🎭 Staging Environment
              </Link>
              <Link href="/deployment-production" className={styles.navButton}>
                🚀 Production Environment
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
