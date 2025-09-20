import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentStaging() {
  const [deploymentStatus, setDeploymentStatus] = useState('healthy')
  const [performanceMetrics, setPerformanceMetrics] = useState({
    responseTime: 0,
    uptime: 0,
    errorRate: 0
  })
  const [testResults, setTestResults] = useState([])

  useEffect(() => {
    // Simulate staging environment metrics
    setPerformanceMetrics({
      responseTime: Math.floor(Math.random() * 200) + 100,
      uptime: 99.8,
      errorRate: 0.02
    })

    setTestResults([
      { name: 'User Acceptance Tests', status: 'passed', coverage: 95 },
      { name: 'Integration Tests', status: 'passed', coverage: 88 },
      { name: 'Performance Tests', status: 'warning', coverage: 76 },
      { name: 'Security Scan', status: 'passed', coverage: 92 }
    ])
  }, [])

  const stagingFeatures = [
    {
      title: 'Production Mirror',
      description: 'Identical configuration to production environment',
      icon: '🪞',
      details: [
        'Same server specifications',
        'Identical database schema',
        'Production-like data volume',
        'Real third-party integrations'
      ]
    },
    {
      title: 'User Acceptance Testing',
      description: 'Final validation before production deployment',
      icon: '✅',
      details: [
        'Stakeholder review process',
        'Business requirement validation',
        'User experience testing',
        'Feature acceptance criteria'
      ]
    },
    {
      title: 'Performance Testing',
      description: 'Load and stress testing under realistic conditions',
      icon: '⚡',
      details: [
        'Load testing with realistic traffic',
        'Database performance analysis',
        'API response time monitoring',
        'Resource utilization tracking'
      ]
    },
    {
      title: 'Security Validation',
      description: 'Security testing and vulnerability assessment',
      icon: '🔒',
      details: [
        'Penetration testing',
        'Vulnerability scanning',
        'Authentication testing',
        'Data protection validation'
      ]
    }
  ]

  const configExamples = {
    envStaging: `# .env.staging
NODE_ENV=staging
DATABASE_URL=postgresql://user:pass@staging-db.company.com:5432/myapp_staging
API_BASE_URL=https://api-staging.company.com
REDIS_URL=redis://staging-redis.company.com:6379

# Third-party services (staging endpoints)
STRIPE_API_KEY=sk_test_staging_key
SENDGRID_API_KEY=staging_sendgrid_key
AWS_S3_BUCKET=myapp-staging-assets

# Monitoring and logging
SENTRY_DSN=https://staging-sentry-dsn@sentry.io/project
LOG_LEVEL=info
ENABLE_PROFILING=true`,

    dockerCompose: `# docker-compose.staging.yml
version: '3.8'
services:
  app:
    image: myapp:staging-latest
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=staging
      - DATABASE_URL=\${DATABASE_URL}
      - REDIS_URL=\${REDIS_URL}
    depends_on:
      - postgres
      - redis
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M

  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: myapp_staging
      POSTGRES_USER: \${DB_USER}
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes:
      - postgres_staging_data:/var/lib/postgresql/data
    deploy:
      resources:
        limits:
          memory: 2G

  redis:
    image: redis:7-alpine
    deploy:
      resources:
        limits:
          memory: 256M

volumes:
  postgres_staging_data:`,

    k8sDeployment: `# staging-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-staging
  namespace: staging
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp-staging
  template:
    metadata:
      labels:
        app: myapp-staging
    spec:
      containers:
      - name: myapp
        image: myapp:staging-\${BUILD_NUMBER}
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "staging"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: staging-secrets
              key: database-url
        resources:
          requests:
            memory: "512Mi"
            cpu: "250m"
          limits:
            memory: "1Gi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5`,

    cicdPipeline: `# .github/workflows/staging-deploy.yml
name: Deploy to Staging
on:
  push:
    branches: [develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test
      - run: npm run build

  deploy-staging:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/develop'
    steps:
      - uses: actions/checkout@v3
      
      - name: Build Docker Image
        run: |
          docker build -t myapp:staging-\${{ github.sha }} .
          
      - name: Deploy to Staging
        run: |
          kubectl set image deployment/myapp-staging \\
            myapp=myapp:staging-\${{ github.sha }} \\
            --namespace=staging
            
      - name: Wait for Deployment
        run: |
          kubectl rollout status deployment/myapp-staging \\
            --namespace=staging --timeout=300s
            
      - name: Run Smoke Tests
        run: |
          npm run test:staging-smoke`
  }

  const testingStrategies = [
    {
      type: 'User Acceptance Testing (UAT)',
      description: 'Business stakeholders validate features meet requirements',
      tools: ['Manual testing', 'TestRail', 'Jira', 'User feedback forms'],
      example: 'Product managers test new checkout flow with real payment processing'
    },
    {
      type: 'Integration Testing',
      description: 'Verify all system components work together correctly',
      tools: ['Postman', 'Newman', 'Jest', 'Cypress E2E'],
      example: 'Test complete user registration flow including email verification'
    },
    {
      type: 'Performance Testing',
      description: 'Validate system performance under expected load',
      tools: ['Artillery', 'JMeter', 'k6', 'LoadRunner'],
      example: 'Simulate 1000 concurrent users during peak shopping hours'
    },
    {
      type: 'Security Testing',
      description: 'Identify vulnerabilities and security weaknesses',
      tools: ['OWASP ZAP', 'Burp Suite', 'Snyk', 'SonarQube'],
      example: 'Scan for SQL injection, XSS, and authentication bypasses'
    }
  ]

  const deploymentProcess = [
    {
      step: 1,
      title: 'Automated Deployment',
      description: 'Code is automatically deployed from develop branch',
      actions: ['Build Docker image', 'Run database migrations', 'Deploy to staging cluster']
    },
    {
      step: 2,
      title: 'Smoke Tests',
      description: 'Basic functionality tests to ensure deployment succeeded',
      actions: ['Health check endpoints', 'Database connectivity', 'External service integration']
    },
    {
      step: 3,
      title: 'Comprehensive Testing',
      description: 'Full test suite execution in staging environment',
      actions: ['Integration tests', 'Performance tests', 'Security scans']
    },
    {
      step: 4,
      title: 'User Acceptance',
      description: 'Stakeholder review and approval process',
      actions: ['Feature validation', 'Business requirement check', 'Sign-off collection']
    },
    {
      step: 5,
      title: 'Production Readiness',
      description: 'Final checks before production deployment',
      actions: ['Performance benchmarks', 'Security clearance', 'Rollback plan verification']
    }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>Staging Environment - Deployment Environments</title>
        <meta name="description" content="Learn about staging environment setup, testing strategies, and deployment processes" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/deployment-environments" className={styles.backLink}>
            ← Back to Overview
          </Link>
          <h1 className={styles.title}>
            🎭 Staging Environment
          </h1>
          <p className={styles.subtitle}>
            Pre-production environment for final testing and validation
          </p>
        </div>

        {/* Environment Status Dashboard */}
        <section className={styles.section}>
          <h2>Staging Environment Status</h2>
          <div className={styles.statusDashboard}>
            <div className={styles.statusCard}>
              <h3>Deployment Status</h3>
              <div className={`${styles.statusIndicator} ${styles[deploymentStatus]}`}>
                {deploymentStatus.toUpperCase()}
              </div>
              <p>Last deployed: 2 hours ago</p>
            </div>
            
            <div className={styles.metricsGrid}>
              <div className={styles.metricCard}>
                <h4>Response Time</h4>
                <div className={styles.metricValue}>{performanceMetrics.responseTime}ms</div>
                <div className={styles.metricLabel}>Average</div>
              </div>
              <div className={styles.metricCard}>
                <h4>Uptime</h4>
                <div className={styles.metricValue}>{performanceMetrics.uptime}%</div>
                <div className={styles.metricLabel}>Last 30 days</div>
              </div>
              <div className={styles.metricCard}>
                <h4>Error Rate</h4>
                <div className={styles.metricValue}>{performanceMetrics.errorRate}%</div>
                <div className={styles.metricLabel}>Last 24 hours</div>
              </div>
            </div>
          </div>
        </section>

        {/* Test Results */}
        <section className={styles.section}>
          <h2>Latest Test Results</h2>
          <div className={styles.testResults}>
            {testResults.map((test, index) => (
              <div key={index} className={styles.testCard}>
                <div className={styles.testHeader}>
                  <h3>{test.name}</h3>
                  <span className={`${styles.testStatus} ${styles[test.status]}`}>
                    {test.status.toUpperCase()}
                  </span>
                </div>
                <div className={styles.testCoverage}>
                  <div className={styles.coverageBar}>
                    <div 
                      className={styles.coverageFill} 
                      style={{ width: `${test.coverage}%` }}
                    ></div>
                  </div>
                  <span>{test.coverage}% coverage</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Staging Features */}
        <section className={styles.section}>
          <h2>Key Staging Environment Features</h2>
          <div className={styles.featuresGrid}>
            {stagingFeatures.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureHeader}>
                  <span className={styles.featureIcon}>{feature.icon}</span>
                  <h3>{feature.title}</h3>
                </div>
                <p className={styles.featureDescription}>{feature.description}</p>
                <ul className={styles.featureDetails}>
                  {feature.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Configuration Examples */}
        <section className={styles.section}>
          <h2>Staging Configuration Examples</h2>
          <div className={styles.configExamples}>
            {Object.entries(configExamples).map(([key, code]) => (
              <div key={key} className={styles.configExample}>
                <h3>
                  {key === 'envStaging' ? 'Environment Variables' :
                   key === 'dockerCompose' ? 'Docker Compose Configuration' :
                   key === 'k8sDeployment' ? 'Kubernetes Deployment' :
                   'CI/CD Pipeline'}
                </h3>
                <pre className={styles.codeBlock}>
                  <code>{code}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* Testing Strategies */}
        <section className={styles.section}>
          <h2>Testing Strategies in Staging</h2>
          <div className={styles.testingGrid}>
            {testingStrategies.map((strategy, index) => (
              <div key={index} className={styles.strategyCard}>
                <h3>{strategy.type}</h3>
                <p className={styles.strategyDescription}>{strategy.description}</p>
                <div className={styles.strategyTools}>
                  <strong>Tools:</strong>
                  <div className={styles.toolsList}>
                    {strategy.tools.map((tool, i) => (
                      <span key={i} className={styles.toolTag}>{tool}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.strategyExample}>
                  <strong>Example:</strong> {strategy.example}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Deployment Process */}
        <section className={styles.section}>
          <h2>Staging Deployment Process</h2>
          <div className={styles.processFlow}>
            {deploymentProcess.map((process, index) => (
              <div key={index} className={styles.processStep}>
                <div className={styles.stepNumber}>{process.step}</div>
                <div className={styles.stepContent}>
                  <h3>{process.title}</h3>
                  <p className={styles.stepDescription}>{process.description}</p>
                  <ul className={styles.stepActions}>
                    {process.actions.map((action, i) => (
                      <li key={i}>{action}</li>
                    ))}
                  </ul>
                </div>
                {index < deploymentProcess.length - 1 && (
                  <div className={styles.processArrow}>↓</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Data Management */}
        <section className={styles.section}>
          <h2>Staging Data Management</h2>
          <div className={styles.dataManagement}>
            <div className={styles.dataCard}>
              <h3>🗄️ Database Strategy</h3>
              <ul>
                <li>Production data snapshot (anonymized)</li>
                <li>Regular data refresh from production</li>
                <li>Synthetic data for edge cases</li>
                <li>Data masking for sensitive information</li>
              </ul>
            </div>
            <div className={styles.dataCard}>
              <h3>🔄 Data Synchronization</h3>
              <ul>
                <li>Automated nightly data refresh</li>
                <li>Schema migration testing</li>
                <li>Data consistency validation</li>
                <li>Backup and restore procedures</li>
              </ul>
            </div>
            <div className={styles.dataCard}>
              <h3>🛡️ Data Privacy</h3>
              <ul>
                <li>PII data anonymization</li>
                <li>GDPR compliance testing</li>
                <li>Access control validation</li>
                <li>Data retention policy testing</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Monitoring and Alerting */}
        <section className={styles.section}>
          <h2>Monitoring & Alerting</h2>
          <div className={styles.monitoringGrid}>
            <div className={styles.monitoringCard}>
              <h3>📊 Application Metrics</h3>
              <ul>
                <li>Response time monitoring</li>
                <li>Error rate tracking</li>
                <li>Database query performance</li>
                <li>Memory and CPU usage</li>
              </ul>
            </div>
            <div className={styles.monitoringCard}>
              <h3>🚨 Alert Configuration</h3>
              <ul>
                <li>Deployment failure notifications</li>
                <li>Performance degradation alerts</li>
                <li>Test failure notifications</li>
                <li>Security incident alerts</li>
              </ul>
            </div>
            <div className={styles.monitoringCard}>
              <h3>📈 Performance Baselines</h3>
              <ul>
                <li>Load testing benchmarks</li>
                <li>Response time thresholds</li>
                <li>Resource utilization limits</li>
                <li>Scalability testing results</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className={styles.section}>
          <h2>Staging Environment Best Practices</h2>
          <div className={styles.bestPracticesGrid}>
            <div className={styles.practiceCard}>
              <h3>🎯 Environment Parity</h3>
              <ul>
                <li>Match production infrastructure exactly</li>
                <li>Use same deployment processes</li>
                <li>Maintain identical configurations</li>
                <li>Test with production-scale data</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🔄 Continuous Testing</h3>
              <ul>
                <li>Automate all test suites</li>
                <li>Run tests on every deployment</li>
                <li>Include performance benchmarks</li>
                <li>Validate security requirements</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>👥 Stakeholder Involvement</h3>
              <ul>
                <li>Include business users in UAT</li>
                <li>Collect feedback systematically</li>
                <li>Document approval processes</li>
                <li>Maintain test case traceability</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🛠️ Operational Readiness</h3>
              <ul>
                <li>Test monitoring and alerting</li>
                <li>Validate backup procedures</li>
                <li>Practice incident response</li>
                <li>Verify rollback capabilities</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className={styles.section}>
          <div className={styles.navigationSection}>
            <h2>Explore Other Environments</h2>
            <div className={styles.envNavigation}>
              <Link href="/deployment-development" className={styles.navButton}>
                💻 Development Environment
              </Link>
              <Link href="/deployment-testing" className={styles.navButton}>
                🧪 Testing Environment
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
