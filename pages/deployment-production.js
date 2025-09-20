import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentProduction() {
  const [systemHealth, setSystemHealth] = useState('healthy')
  const [metrics, setMetrics] = useState({
    activeUsers: 0,
    requestsPerSecond: 0,
    uptime: 0,
    errorRate: 0,
    responseTime: 0
  })
  const [deploymentHistory, setDeploymentHistory] = useState([])

  useEffect(() => {
    // Simulate production metrics
    const interval = setInterval(() => {
      setMetrics({
        activeUsers: Math.floor(Math.random() * 5000) + 10000,
        requestsPerSecond: Math.floor(Math.random() * 500) + 200,
        uptime: 99.99,
        errorRate: Math.random() * 0.1,
        responseTime: Math.floor(Math.random() * 50) + 80
      })
    }, 3000)

    setDeploymentHistory([
      { version: 'v2.1.3', date: '2024-01-20', status: 'success', rollback: false },
      { version: 'v2.1.2', date: '2024-01-18', status: 'success', rollback: false },
      { version: 'v2.1.1', date: '2024-01-15', status: 'rolled-back', rollback: true },
      { version: 'v2.1.0', date: '2024-01-12', status: 'success', rollback: false }
    ])

    return () => clearInterval(interval)
  }, [])

  const productionFeatures = [
    {
      title: 'High Availability',
      description: 'Zero-downtime deployments and fault tolerance',
      icon: '🔄',
      details: [
        'Load balancing across multiple servers',
        'Auto-scaling based on demand',
        'Redundant database replicas',
        'CDN for global content delivery'
      ]
    },
    {
      title: 'Security Hardening',
      description: 'Enterprise-grade security measures',
      icon: '🛡️',
      details: [
        'SSL/TLS encryption',
        'WAF (Web Application Firewall)',
        'DDoS protection',
        'Regular security audits'
      ]
    },
    {
      title: 'Monitoring & Observability',
      description: 'Comprehensive system monitoring',
      icon: '📊',
      details: [
        'Real-time performance metrics',
        'Error tracking and alerting',
        'Log aggregation and analysis',
        'Business metrics dashboard'
      ]
    },
    {
      title: 'Disaster Recovery',
      description: 'Backup and recovery procedures',
      icon: '🔧',
      details: [
        'Automated database backups',
        'Multi-region deployment',
        'Incident response procedures',
        'Recovery time objectives (RTO)'
      ]
    }
  ]

  const deploymentStrategies = [
    {
      name: 'Blue-Green Deployment',
      description: 'Two identical production environments for zero-downtime deployments',
      pros: ['Zero downtime', 'Instant rollback', 'Full testing in production'],
      cons: ['Resource intensive', 'Complex database migrations'],
      useCase: 'Critical applications requiring zero downtime'
    },
    {
      name: 'Rolling Deployment',
      description: 'Gradual replacement of instances with new version',
      pros: ['Resource efficient', 'Gradual rollout', 'Easy to implement'],
      cons: ['Mixed versions during deployment', 'Slower rollback'],
      useCase: 'Standard web applications with load balancers'
    },
    {
      name: 'Canary Deployment',
      description: 'Deploy to small subset of users first',
      pros: ['Risk mitigation', 'Real user feedback', 'Performance validation'],
      cons: ['Complex routing', 'Monitoring overhead'],
      useCase: 'High-risk features or major updates'
    },
    {
      name: 'A/B Testing Deployment',
      description: 'Deploy different versions to different user segments',
      pros: ['Data-driven decisions', 'Feature validation', 'User experience optimization'],
      cons: ['Complex analytics', 'Version management'],
      useCase: 'Feature experimentation and optimization'
    }
  ]

  const configExamples = {
    envProduction: `# .env.production
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@prod-db-cluster.company.com:5432/myapp
REDIS_URL=redis://prod-redis-cluster.company.com:6379

# Third-party services (production)
STRIPE_API_KEY=sk_live_production_key
SENDGRID_API_KEY=production_sendgrid_key
AWS_S3_BUCKET=myapp-production-assets

# Security and monitoring
SENTRY_DSN=https://production-sentry-dsn@sentry.io/project
LOG_LEVEL=error
ENABLE_PROFILING=false
SESSION_SECRET=super-secure-production-secret

# Performance optimizations
CACHE_TTL=3600
CDN_URL=https://cdn.company.com
COMPRESSION_ENABLED=true`,

    k8sProduction: `# production-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-production
  namespace: production
spec:
  replicas: 10
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 2
      maxUnavailable: 1
  selector:
    matchLabels:
      app: myapp-production
  template:
    metadata:
      labels:
        app: myapp-production
    spec:
      containers:
      - name: myapp
        image: myapp:v2.1.3
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: production-secrets
              key: database-url
        resources:
          requests:
            memory: "1Gi"
            cpu: "500m"
          limits:
            memory: "2Gi"
            cpu: "1000m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 60
          periodSeconds: 30
          timeoutSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 5
          timeoutSeconds: 5
      nodeSelector:
        node-type: production
      tolerations:
      - key: "production-only"
        operator: "Equal"
        value: "true"
        effect: "NoSchedule"`,

    nginxConfig: `# nginx.conf (Production Load Balancer)
upstream app_servers {
    least_conn;
    server app1.internal:3000 max_fails=3 fail_timeout=30s;
    server app2.internal:3000 max_fails=3 fail_timeout=30s;
    server app3.internal:3000 max_fails=3 fail_timeout=30s;
}

server {
    listen 443 ssl http2;
    server_name myapp.com www.myapp.com;
    
    ssl_certificate /etc/ssl/certs/myapp.com.crt;
    ssl_certificate_key /etc/ssl/private/myapp.com.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    
    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options DENY always;
    add_header X-Content-Type-Options nosniff always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript;
    
    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    
    location / {
        proxy_pass http://app_servers;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Timeouts
        proxy_connect_timeout 5s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
        
        # Health checks
        proxy_next_upstream error timeout invalid_header http_500 http_502 http_503;
    }
    
    location /api/ {
        limit_req zone=api burst=20 nodelay;
        proxy_pass http://app_servers;
        # ... proxy headers same as above
    }
}`,

    cicdProduction: `# .github/workflows/production-deploy.yml
name: Production Deployment
on:
  push:
    tags:
      - 'v*'

jobs:
  security-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run security scan
        uses: securecodewarrior/github-action-add-sarif@v1
        with:
          sarif-file: security-scan-results.sarif

  build-and-test:
    needs: security-scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:unit
      - run: npm run test:integration
      - run: npm run build
      - run: npm run test:e2e

  deploy-production:
    needs: build-and-test
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v3
      
      - name: Build Production Image
        run: |
          docker build -t myapp:\${{ github.ref_name }} .
          docker tag myapp:\${{ github.ref_name }} myapp:latest
          
      - name: Push to Registry
        run: |
          docker push myapp:\${{ github.ref_name }}
          docker push myapp:latest
          
      - name: Deploy with Blue-Green
        run: |
          # Deploy to green environment
          kubectl set image deployment/myapp-green \\
            myapp=myapp:\${{ github.ref_name }} \\
            --namespace=production
            
          # Wait for green deployment
          kubectl rollout status deployment/myapp-green \\
            --namespace=production --timeout=600s
            
          # Run production smoke tests
          npm run test:production-smoke
          
          # Switch traffic to green
          kubectl patch service myapp-service \\
            -p '{"spec":{"selector":{"version":"green"}}}' \\
            --namespace=production
            
      - name: Cleanup Blue Environment
        run: |
          sleep 300  # Wait 5 minutes
          kubectl scale deployment myapp-blue --replicas=0 \\
            --namespace=production`
  }

  const monitoringTools = [
    {
      category: 'Application Performance',
      tools: [
        { name: 'New Relic', purpose: 'APM and infrastructure monitoring' },
        { name: 'Datadog', purpose: 'Full-stack observability platform' },
        { name: 'AppDynamics', purpose: 'Application performance monitoring' }
      ]
    },
    {
      category: 'Error Tracking',
      tools: [
        { name: 'Sentry', purpose: 'Real-time error tracking and performance monitoring' },
        { name: 'Bugsnag', purpose: 'Error monitoring and stability management' },
        { name: 'Rollbar', purpose: 'Real-time error alerting and debugging' }
      ]
    },
    {
      category: 'Infrastructure Monitoring',
      tools: [
        { name: 'Prometheus + Grafana', purpose: 'Metrics collection and visualization' },
        { name: 'CloudWatch', purpose: 'AWS infrastructure monitoring' },
        { name: 'PagerDuty', purpose: 'Incident response and alerting' }
      ]
    },
    {
      category: 'Log Management',
      tools: [
        { name: 'ELK Stack', purpose: 'Elasticsearch, Logstash, and Kibana for log analysis' },
        { name: 'Splunk', purpose: 'Machine data platform for operational intelligence' },
        { name: 'Fluentd', purpose: 'Unified logging layer for data collection' }
      ]
    }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>Production Environment - Deployment Environments</title>
        <meta name="description" content="Learn about production environment management, deployment strategies, and monitoring" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/deployment-environments" className={styles.backLink}>
            ← Back to Overview
          </Link>
          <h1 className={styles.title}>
            🚀 Production Environment
          </h1>
          <p className={styles.subtitle}>
            Live environment serving real users with maximum reliability
          </p>
        </div>

        {/* Real-time Metrics Dashboard */}
        <section className={styles.section}>
          <h2>Live Production Metrics</h2>
          <div className={styles.metricsGrid}>
            <div className={styles.metricCard}>
              <h3>Active Users</h3>
              <div className={styles.metricValue}>{metrics.activeUsers.toLocaleString()}</div>
              <div className={styles.metricTrend}>↗️ +12% from yesterday</div>
            </div>
            <div className={styles.metricCard}>
              <h3>Requests/Second</h3>
              <div className={styles.metricValue}>{metrics.requestsPerSecond}</div>
              <div className={styles.metricTrend}>📊 Peak: 847 RPS</div>
            </div>
            <div className={styles.metricCard}>
              <h3>Uptime</h3>
              <div className={styles.metricValue}>{metrics.uptime}%</div>
              <div className={styles.metricTrend}>🎯 SLA: 99.9%</div>
            </div>
            <div className={styles.metricCard}>
              <h3>Error Rate</h3>
              <div className={styles.metricValue}>{metrics.errorRate.toFixed(3)}%</div>
              <div className={styles.metricTrend}>✅ Within threshold</div>
            </div>
            <div className={styles.metricCard}>
              <h3>Response Time</h3>
              <div className={styles.metricValue}>{metrics.responseTime}ms</div>
              <div className={styles.metricTrend}>⚡ P95: 150ms</div>
            </div>
            <div className={styles.metricCard}>
              <h3>System Health</h3>
              <div className={`${styles.healthStatus} ${styles[systemHealth]}`}>
                {systemHealth.toUpperCase()}
              </div>
              <div className={styles.metricTrend}>🔍 All systems operational</div>
            </div>
          </div>
        </section>

        {/* Deployment History */}
        <section className={styles.section}>
          <h2>Recent Deployments</h2>
          <div className={styles.deploymentHistory}>
            {deploymentHistory.map((deployment, index) => (
              <div key={index} className={styles.deploymentCard}>
                <div className={styles.deploymentHeader}>
                  <h3>{deployment.version}</h3>
                  <span className={`${styles.deploymentStatus} ${styles[deployment.status.replace('-', '')]}`}>
                    {deployment.status.toUpperCase()}
                  </span>
                </div>
                <div className={styles.deploymentDate}>
                  Deployed: {new Date(deployment.date).toLocaleDateString()}
                </div>
                {deployment.rollback && (
                  <div className={styles.rollbackNotice}>
                    ⚠️ Rolled back due to performance issues
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Production Features */}
        <section className={styles.section}>
          <h2>Production Environment Features</h2>
          <div className={styles.featuresGrid}>
            {productionFeatures.map((feature, index) => (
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

        {/* Deployment Strategies */}
        <section className={styles.section}>
          <h2>Production Deployment Strategies</h2>
          <div className={styles.strategiesGrid}>
            {deploymentStrategies.map((strategy, index) => (
              <div key={index} className={styles.strategyCard}>
                <h3>{strategy.name}</h3>
                <p className={styles.strategyDescription}>{strategy.description}</p>
                
                <div className={styles.prosConsGrid}>
                  <div className={styles.prosSection}>
                    <h4>✅ Pros</h4>
                    <ul>
                      {strategy.pros.map((pro, i) => (
                        <li key={i}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.consSection}>
                    <h4>❌ Cons</h4>
                    <ul>
                      {strategy.cons.map((con, i) => (
                        <li key={i}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className={styles.useCase}>
                  <strong>Best for:</strong> {strategy.useCase}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Configuration Examples */}
        <section className={styles.section}>
          <h2>Production Configuration Examples</h2>
          <div className={styles.configExamples}>
            {Object.entries(configExamples).map(([key, code]) => (
              <div key={key} className={styles.configExample}>
                <h3>
                  {key === 'envProduction' ? 'Production Environment Variables' :
                   key === 'k8sProduction' ? 'Kubernetes Production Deployment' :
                   key === 'nginxConfig' ? 'Nginx Load Balancer Configuration' :
                   'Production CI/CD Pipeline'}
                </h3>
                <pre className={styles.codeBlock}>
                  <code>{code}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* Monitoring Tools */}
        <section className={styles.section}>
          <h2>Production Monitoring Stack</h2>
          <div className={styles.monitoringGrid}>
            {monitoringTools.map((category, index) => (
              <div key={index} className={styles.monitoringCategory}>
                <h3>{category.category}</h3>
                <div className={styles.toolsList}>
                  {category.tools.map((tool, i) => (
                    <div key={i} className={styles.toolItem}>
                      <h4>{tool.name}</h4>
                      <p>{tool.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security Considerations */}
        <section className={styles.section}>
          <h2>Production Security</h2>
          <div className={styles.securityGrid}>
            <div className={styles.securityCard}>
              <h3>🔐 Authentication & Authorization</h3>
              <ul>
                <li>Multi-factor authentication (MFA)</li>
                <li>Role-based access control (RBAC)</li>
                <li>OAuth 2.0 / OpenID Connect</li>
                <li>Session management and timeout</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>🛡️ Network Security</h3>
              <ul>
                <li>Web Application Firewall (WAF)</li>
                <li>DDoS protection and rate limiting</li>
                <li>SSL/TLS encryption (HTTPS only)</li>
                <li>VPC and network segmentation</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>🔍 Security Monitoring</h3>
              <ul>
                <li>Intrusion detection systems (IDS)</li>
                <li>Security information and event management (SIEM)</li>
                <li>Vulnerability scanning</li>
                <li>Compliance monitoring (SOC 2, GDPR)</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>📋 Security Practices</h3>
              <ul>
                <li>Regular security audits and penetration testing</li>
                <li>Secrets management (HashiCorp Vault, AWS Secrets Manager)</li>
                <li>Container image scanning</li>
                <li>Incident response procedures</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Performance Optimization */}
        <section className={styles.section}>
          <h2>Performance Optimization</h2>
          <div className={styles.performanceGrid}>
            <div className={styles.performanceCard}>
              <h3>⚡ Frontend Optimization</h3>
              <ul>
                <li>CDN for static assets</li>
                <li>Image optimization and lazy loading</li>
                <li>Code splitting and tree shaking</li>
                <li>Browser caching strategies</li>
              </ul>
            </div>
            <div className={styles.performanceCard}>
              <h3>🗄️ Database Optimization</h3>
              <ul>
                <li>Query optimization and indexing</li>
                <li>Read replicas for scaling</li>
                <li>Connection pooling</li>
                <li>Database caching (Redis, Memcached)</li>
              </ul>
            </div>
            <div className={styles.performanceCard}>
              <h3>🔄 Caching Strategy</h3>
              <ul>
                <li>Multi-layer caching (CDN, application, database)</li>
                <li>Cache invalidation strategies</li>
                <li>Edge caching for global users</li>
                <li>API response caching</li>
              </ul>
            </div>
            <div className={styles.performanceCard}>
              <h3>📈 Scaling Strategies</h3>
              <ul>
                <li>Horizontal auto-scaling</li>
                <li>Load balancing algorithms</li>
                <li>Microservices architecture</li>
                <li>Queue-based processing</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Incident Response */}
        <section className={styles.section}>
          <h2>Incident Response & Recovery</h2>
          <div className={styles.incidentGrid}>
            <div className={styles.incidentCard}>
              <h3>🚨 Alert Management</h3>
              <p>Automated alerting system with escalation procedures</p>
              <ul>
                <li>PagerDuty integration for on-call rotation</li>
                <li>Slack notifications for team awareness</li>
                <li>SMS/email alerts for critical issues</li>
                <li>Alert fatigue prevention with smart filtering</li>
              </ul>
            </div>
            <div className={styles.incidentCard}>
              <h3>🔧 Recovery Procedures</h3>
              <p>Standardized procedures for quick recovery</p>
              <ul>
                <li>Automated rollback capabilities</li>
                <li>Database backup and restore procedures</li>
                <li>Disaster recovery site activation</li>
                <li>Communication templates for stakeholders</li>
              </ul>
            </div>
            <div className={styles.incidentCard}>
              <h3>📊 Post-Incident Analysis</h3>
              <p>Learning from incidents to prevent recurrence</p>
              <ul>
                <li>Blameless post-mortems</li>
                <li>Root cause analysis documentation</li>
                <li>Action items tracking</li>
                <li>Process improvement recommendations</li>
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
              <Link href="/deployment-staging" className={styles.navButton}>
                🎭 Staging Environment
              </Link>
              <Link href="/deployment-cicd" className={styles.navButton}>
                🔄 CI/CD Pipelines →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
