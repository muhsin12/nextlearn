import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentAzure() {
  const [azureServices, setAzureServices] = useState([])
  const [deploymentMetrics, setDeploymentMetrics] = useState({})
  const [costEstimate, setCostEstimate] = useState({})

  useEffect(() => {
    setAzureServices([
      { name: 'App Service', status: 'running', instances: 2, cost: '$73.00/month' },
      { name: 'SQL Database', status: 'online', size: '100GB', cost: '$29.50/month' },
      { name: 'Blob Storage', status: 'active', storage: '200GB', cost: '$4.60/month' },
      { name: 'CDN', status: 'enabled', bandwidth: '500GB', cost: '$12.30/month' },
      { name: 'Functions', status: 'active', executions: '750K', cost: '$3.20/month' },
      { name: 'Application Gateway', status: 'running', instances: 1, cost: '$22.80/month' }
    ])

    setDeploymentMetrics({
      uptime: 99.95,
      responseTime: 138,
      requests: 3124,
      errors: 0.03
    })

    setCostEstimate({
      compute: 95.80,
      storage: 4.60,
      network: 35.10,
      database: 29.50,
      total: 165.00
    })
  }, [])

  const azureDeploymentOptions = [
    {
      service: 'Azure Static Web Apps',
      description: 'Serverless hosting for modern web applications',
      icon: '⚡',
      useCase: 'JAMstack and static sites',
      features: [
        'Git-based deployment',
        'Global distribution',
        'Custom domains & SSL',
        'API integration',
        'Authentication providers'
      ],
      pricing: 'Free tier + pay for functions',
      complexity: 'Beginner'
    },
    {
      service: 'Azure App Service',
      description: 'Fully managed platform for web apps and APIs',
      icon: '🌐',
      useCase: 'Full-stack web applications',
      features: [
        'Multiple language support',
        'Auto-scaling',
        'Deployment slots',
        'Custom domains',
        'Integrated monitoring'
      ],
      pricing: 'Pay for compute tier',
      complexity: 'Intermediate'
    },
    {
      service: 'Azure Container Instances',
      description: 'Serverless containers without orchestration',
      icon: '📦',
      useCase: 'Simple containerized apps',
      features: [
        'Fast startup times',
        'Per-second billing',
        'Virtual network integration',
        'Persistent storage',
        'GPU support'
      ],
      pricing: 'Pay per vCPU/memory/second',
      complexity: 'Intermediate'
    },
    {
      service: 'Azure Kubernetes Service',
      description: 'Managed Kubernetes container orchestration',
      icon: '☸️',
      useCase: 'Complex microservices',
      features: [
        'Managed control plane',
        'Azure AD integration',
        'Virtual nodes (serverless)',
        'Dev Spaces',
        'GitOps with Flux'
      ],
      pricing: 'Free control plane + node costs',
      complexity: 'Expert'
    }
  ]

  const configExamples = {
    staticWebApps: `# staticwebapp.config.json
{
  "routes": [
    {
      "route": "/api/*",
      "allowedRoles": ["authenticated"]
    },
    {
      "route": "/admin/*",
      "allowedRoles": ["administrator"]
    },
    {
      "route": "/*",
      "serve": "/index.html",
      "statusCode": 200
    }
  ],
  "navigationFallback": {
    "rewrite": "/index.html",
    "exclude": ["/images/*.{png,jpg,gif}", "/css/*"]
  },
  "responseOverrides": {
    "401": {
      "redirect": "/login",
      "statusCode": 302
    }
  },
  "globalHeaders": {
    "content-security-policy": "default-src https: 'unsafe-eval' 'unsafe-inline'; object-src 'none'"
  },
  "mimeTypes": {
    ".json": "text/json"
  }
}`,

    appService: `# azure-pipelines.yml for App Service
trigger:
- main

variables:
  azureSubscription: 'your-service-connection'
  webAppName: 'your-webapp-name'
  resourceGroupName: 'your-resource-group'
  vmImageName: 'ubuntu-latest'

stages:
- stage: Build
  displayName: Build stage
  jobs:
  - job: Build
    displayName: Build
    pool:
      vmImage: $(vmImageName)
    
    steps:
    - task: NodeTool@0
      inputs:
        versionSpec: '18.x'
      displayName: 'Install Node.js'
    
    - script: |
        npm ci
        npm run build
        npm run test
      displayName: 'npm install, build and test'
    
    - task: ArchiveFiles@2
      displayName: 'Archive files'
      inputs:
        rootFolderOrFile: '$(System.DefaultWorkingDirectory)'
        includeRootFolder: false
        archiveType: zip
        archiveFile: $(Build.ArtifactStagingDirectory)/$(Build.BuildId).zip
        replaceExistingArchive: true
    
    - upload: $(Build.ArtifactStagingDirectory)/$(Build.BuildId).zip
      artifact: drop

- stage: Deploy
  displayName: Deploy stage
  dependsOn: Build
  condition: succeeded()
  jobs:
  - deployment: Deploy
    displayName: Deploy
    environment: 'production'
    pool:
      vmImage: $(vmImageName)
    strategy:
      runOnce:
        deploy:
          steps:
          - task: AzureWebApp@1
            displayName: 'Azure Web App Deploy'
            inputs:
              azureSubscription: $(azureSubscription)
              appType: 'webAppLinux'
              appName: $(webAppName)
              runtimeStack: 'NODE|18-lts'
              package: $(Pipeline.Workspace)/drop/$(Build.BuildId).zip
              startUpCommand: 'npm start'`,

    containerInstances: `# container-deployment.yaml
apiVersion: 2019-12-01
location: eastus
name: nextjs-container-group
properties:
  containers:
  - name: nextjs-app
    properties:
      image: your-registry.azurecr.io/nextjs-app:latest
      resources:
        requests:
          cpu: 1.0
          memoryInGb: 1.5
      ports:
      - port: 3000
        protocol: TCP
      environmentVariables:
      - name: NODE_ENV
        value: production
      - name: PORT
        value: '3000'
      - name: DATABASE_URL
        secureValue: your-database-connection-string
  osType: Linux
  restartPolicy: Always
  ipAddress:
    type: Public
    ports:
    - protocol: TCP
      port: 3000
    dnsNameLabel: nextjs-app-demo
  imageRegistryCredentials:
  - server: your-registry.azurecr.io
    username: your-registry
    password: your-registry-password`,

    bicep: `// main.bicep - Azure Infrastructure as Code
@description('The name of the web app')
param webAppName string = 'nextjs-app-\${uniqueString(resourceGroup().id)}'

@description('Location for all resources')
param location string = resourceGroup().location

@description('The SKU of App Service Plan')
param sku string = 'B1'

@description('The Runtime stack of current web app')
param linuxFxVersion string = 'NODE|18-lts'

// App Service Plan
resource appServicePlan 'Microsoft.Web/serverfarms@2022-03-01' = {
  name: '\${webAppName}-plan'
  location: location
  kind: 'linux'
  properties: {
    reserved: true
  }
  sku: {
    name: sku
  }
}

// Web App
resource webApp 'Microsoft.Web/sites@2022-03-01' = {
  name: webAppName
  location: location
  properties: {
    serverFarmId: appServicePlan.id
    siteConfig: {
      linuxFxVersion: linuxFxVersion
      appSettings: [
        {
          name: 'WEBSITE_NODE_DEFAULT_VERSION'
          value: '18-lts'
        }
        {
          name: 'SCM_DO_BUILD_DURING_DEPLOYMENT'
          value: 'true'
        }
      ]
    }
    httpsOnly: true
  }
}

// Application Insights
resource applicationInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: '\${webAppName}-insights'
  location: location
  kind: 'web'
  properties: {
    Application_Type: 'web'
    Request_Source: 'rest'
  }
}

// SQL Server
resource sqlServer 'Microsoft.Sql/servers@2022-05-01-preview' = {
  name: '\${webAppName}-sql'
  location: location
  properties: {
    administratorLogin: 'sqladmin'
    administratorLoginPassword: 'P@ssw0rd123!'
  }
}

// SQL Database
resource sqlDatabase 'Microsoft.Sql/servers/databases@2022-05-01-preview' = {
  parent: sqlServer
  name: 'nextjsdb'
  location: location
  sku: {
    name: 'Basic'
    tier: 'Basic'
    capacity: 5
  }
}

// Storage Account
resource storageAccount 'Microsoft.Storage/storageAccounts@2022-09-01' = {
  name: 'storage\${uniqueString(resourceGroup().id)}'
  location: location
  sku: {
    name: 'Standard_LRS'
  }
  kind: 'StorageV2'
  properties: {
    supportsHttpsTrafficOnly: true
  }
}

output webAppUrl string = 'https://\${webApp.properties.defaultHostName}'
output storageAccountName string = storageAccount.name`
  }

  const azureArchitectures = [
    {
      name: 'Serverless Architecture',
      description: 'Event-driven with Azure Functions and Static Web Apps',
      components: ['Static Web Apps', 'Functions', 'Cosmos DB', 'Blob Storage', 'CDN'],
      benefits: ['No infrastructure management', 'Automatic scaling', 'Cost-effective'],
      useCase: 'Modern web applications with API backends'
    },
    {
      name: 'PaaS Architecture',
      description: 'Platform-as-a-Service with App Service',
      components: ['App Service', 'SQL Database', 'Redis Cache', 'Application Gateway'],
      benefits: ['Managed platform', 'Easy deployment', 'Built-in monitoring'],
      useCase: 'Traditional web applications and APIs'
    },
    {
      name: 'Microservices Architecture',
      description: 'Container-based with AKS orchestration',
      components: ['AKS', 'Container Registry', 'Service Bus', 'Key Vault', 'Monitor'],
      benefits: ['Scalable services', 'Technology diversity', 'Fault isolation'],
      useCase: 'Complex enterprise applications'
    }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>Azure Deployment - Cloud Platforms</title>
        <meta name="description" content="Learn Microsoft Azure deployment strategies, services, and configurations" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/deployment-environments" className={styles.backLink}>
            ← Back to Overview
          </Link>
          <h1 className={styles.title}>
            🔷 Azure Deployment
          </h1>
          <p className={styles.subtitle}>
            Deploy and scale your applications on Microsoft Azure
          </p>
        </div>

        {/* Azure Services Dashboard */}
        <section className={styles.section}>
          <h2>Azure Services Status</h2>
          <div className={styles.servicesGrid}>
            {azureServices.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceHeader}>
                  <h3>{service.name}</h3>
                  <span className={`${styles.serviceStatus} ${styles[service.status.replace(' ', '')]}`}>
                    {service.status.toUpperCase()}
                  </span>
                </div>
                <div className={styles.serviceDetails}>
                  {service.instances && (
                    <p><strong>Instances:</strong> {service.instances}</p>
                  )}
                  {service.size && (
                    <p><strong>Size:</strong> {service.size}</p>
                  )}
                  {service.storage && (
                    <p><strong>Storage:</strong> {service.storage}</p>
                  )}
                  {service.bandwidth && (
                    <p><strong>Bandwidth:</strong> {service.bandwidth}</p>
                  )}
                  {service.executions && (
                    <p><strong>Executions:</strong> {service.executions}</p>
                  )}
                  <p className={styles.serviceCost}><strong>Cost:</strong> {service.cost}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cost Breakdown */}
        <section className={styles.section}>
          <h2>Monthly Cost Breakdown</h2>
          <div className={styles.costBreakdown}>
            <div className={styles.costCard}>
              <h3>Compute (App Service, Functions)</h3>
              <div className={styles.costValue}>${costEstimate.compute}</div>
            </div>
            <div className={styles.costCard}>
              <h3>Storage (Blob, Disk)</h3>
              <div className={styles.costValue}>${costEstimate.storage}</div>
            </div>
            <div className={styles.costCard}>
              <h3>Network (CDN, Gateway)</h3>
              <div className={styles.costValue}>${costEstimate.network}</div>
            </div>
            <div className={styles.costCard}>
              <h3>Database (SQL Database)</h3>
              <div className={styles.costValue}>${costEstimate.database}</div>
            </div>
            <div className={styles.costCard}>
              <h3>Total Monthly Cost</h3>
              <div className={`${styles.costValue} ${styles.total}`}>${costEstimate.total}</div>
            </div>
          </div>
        </section>

        {/* Deployment Options */}
        <section className={styles.section}>
          <h2>Azure Deployment Options</h2>
          <div className={styles.deploymentOptions}>
            {azureDeploymentOptions.map((option, index) => (
              <div key={index} className={styles.optionCard}>
                <div className={styles.optionHeader}>
                  <span className={styles.optionIcon}>{option.icon}</span>
                  <h3>{option.service}</h3>
                  <span className={`${styles.complexityBadge} ${styles[option.complexity.toLowerCase()]}`}>
                    {option.complexity}
                  </span>
                </div>
                <p className={styles.optionDescription}>{option.description}</p>
                <div className={styles.optionUseCase}>
                  <strong>Best for:</strong> {option.useCase}
                </div>
                
                <div className={styles.optionFeatures}>
                  <h4>Key Features:</h4>
                  <ul>
                    {option.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.optionPricing}>
                  <strong>Pricing:</strong> {option.pricing}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Patterns */}
        <section className={styles.section}>
          <h2>Azure Architecture Patterns</h2>
          <div className={styles.architectureGrid}>
            {azureArchitectures.map((arch, index) => (
              <div key={index} className={styles.architectureCard}>
                <h3>{arch.name}</h3>
                <p className={styles.archDescription}>{arch.description}</p>
                
                <div className={styles.archComponents}>
                  <h4>Components:</h4>
                  <div className={styles.componentTags}>
                    {arch.components.map((component, i) => (
                      <span key={i} className={styles.componentTag}>{component}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.archBenefits}>
                  <h4>Benefits:</h4>
                  <ul>
                    {arch.benefits.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.archUseCase}>
                  <strong>Use Case:</strong> {arch.useCase}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Configuration Examples */}
        <section className={styles.section}>
          <h2>Azure Configuration Examples</h2>
          <div className={styles.configExamples}>
            {Object.entries(configExamples).map(([key, code]) => (
              <div key={key} className={styles.configExample}>
                <h3>
                  {key === 'staticWebApps' ? 'Static Web Apps Configuration' :
                   key === 'appService' ? 'Azure DevOps Pipeline for App Service' :
                   key === 'containerInstances' ? 'Container Instances Deployment' :
                   'Bicep Infrastructure as Code'}
                </h3>
                <pre className={styles.codeBlock}>
                  <code>{code}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* Azure DevOps Integration */}
        <section className={styles.section}>
          <h2>Azure DevOps Integration</h2>
          <div className={styles.devopsGrid}>
            <div className={styles.devopsCard}>
              <h3>🔄 Azure Pipelines</h3>
              <ul>
                <li>YAML-based CI/CD pipelines</li>
                <li>Multi-stage deployments</li>
                <li>Parallel job execution</li>
                <li>Integration with Azure services</li>
              </ul>
            </div>
            <div className={styles.devopsCard}>
              <h3>📦 Azure Artifacts</h3>
              <ul>
                <li>Package management (npm, NuGet)</li>
                <li>Container registry integration</li>
                <li>Upstream sources</li>
                <li>Security scanning</li>
              </ul>
            </div>
            <div className={styles.devopsCard}>
              <h3>📋 Azure Boards</h3>
              <ul>
                <li>Work item tracking</li>
                <li>Sprint planning</li>
                <li>Kanban boards</li>
                <li>Integration with Git repos</li>
              </ul>
            </div>
            <div className={styles.devopsCard}>
              <h3>🧪 Azure Test Plans</h3>
              <ul>
                <li>Manual and automated testing</li>
                <li>Test case management</li>
                <li>Exploratory testing</li>
                <li>Load testing integration</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Security Features */}
        <section className={styles.section}>
          <h2>Azure Security Features</h2>
          <div className={styles.securityGrid}>
            <div className={styles.securityCard}>
              <h3>🔐 Azure Active Directory</h3>
              <ul>
                <li>Identity and access management</li>
                <li>Multi-factor authentication</li>
                <li>Conditional access policies</li>
                <li>Single sign-on (SSO)</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>🔑 Key Vault</h3>
              <ul>
                <li>Secrets management</li>
                <li>Certificate management</li>
                <li>Hardware security modules</li>
                <li>Access policies and logging</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>🛡️ Security Center</h3>
              <ul>
                <li>Security posture management</li>
                <li>Threat protection</li>
                <li>Compliance dashboard</li>
                <li>Security recommendations</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>🔍 Sentinel</h3>
              <ul>
                <li>Security information and event management</li>
                <li>Threat hunting</li>
                <li>Automated response</li>
                <li>Machine learning analytics</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Performance Metrics */}
        <section className={styles.section}>
          <h2>Performance Metrics</h2>
          <div className={styles.metricsGrid}>
            <div className={styles.metricCard}>
              <h3>Uptime</h3>
              <div className={styles.metricValue}>{deploymentMetrics.uptime}%</div>
              <div className={styles.metricTrend}>🎯 SLA: 99.9%</div>
            </div>
            <div className={styles.metricCard}>
              <h3>Response Time</h3>
              <div className={styles.metricValue}>{deploymentMetrics.responseTime}ms</div>
              <div className={styles.metricTrend}>⚡ Target: &lt;200ms</div>
            </div>
            <div className={styles.metricCard}>
              <h3>Requests/Min</h3>
              <div className={styles.metricValue}>{deploymentMetrics.requests}</div>
              <div className={styles.metricTrend}>📈 Peak: 4.8K</div>
            </div>
            <div className={styles.metricCard}>
              <h3>Error Rate</h3>
              <div className={styles.metricValue}>{deploymentMetrics.errors}%</div>
              <div className={styles.metricTrend}>✅ Within threshold</div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className={styles.section}>
          <div className={styles.navigationSection}>
            <h2>Explore Other Cloud Platforms</h2>
            <div className={styles.envNavigation}>
              <Link href="/deployment-aws" className={styles.navButton}>
                ☁️ AWS Deployment
              </Link>
              <Link href="/deployment-environments" className={styles.navButton}>
                📋 All Environments
              </Link>
              <Link href="/deployment-cicd" className={styles.navButton}>
                🔄 CI/CD Pipelines
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
