import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentAWS() {
  const [awsServices, setAwsServices] = useState([])
  const [deploymentMetrics, setDeploymentMetrics] = useState({})
  const [costEstimate, setCostEstimate] = useState({})

  useEffect(() => {
    setAwsServices([
      { name: 'EC2', status: 'running', instances: 3, cost: '$45.60/month' },
      { name: 'RDS', status: 'available', instances: 1, cost: '$23.40/month' },
      { name: 'S3', status: 'active', storage: '150GB', cost: '$3.45/month' },
      { name: 'CloudFront', status: 'deployed', requests: '2.5M', cost: '$8.20/month' },
      { name: 'Lambda', status: 'active', invocations: '500K', cost: '$2.10/month' },
      { name: 'ELB', status: 'active', instances: 1, cost: '$18.25/month' }
    ])

    setDeploymentMetrics({
      uptime: 99.97,
      responseTime: 145,
      requests: 2847,
      errors: 0.02
    })

    setCostEstimate({
      compute: 63.85,
      storage: 3.45,
      network: 26.45,
      total: 93.75
    })
  }, [])

  const awsDeploymentOptions = [
    {
      service: 'AWS Amplify',
      description: 'Full-stack serverless deployment platform',
      icon: '⚡',
      useCase: 'React/Next.js apps with backend',
      features: [
        'Git-based CI/CD',
        'Serverless backend',
        'Global CDN',
        'Custom domains',
        'Environment management'
      ],
      pricing: 'Pay per build minute + hosting',
      complexity: 'Beginner'
    },
    {
      service: 'AWS App Runner',
      description: 'Containerized web applications and APIs',
      icon: '🏃',
      useCase: 'Containerized Node.js apps',
      features: [
        'Source-to-running service',
        'Automatic scaling',
        'Load balancing',
        'Health monitoring',
        'VPC connectivity'
      ],
      pricing: 'Pay for compute + requests',
      complexity: 'Intermediate'
    },
    {
      service: 'Amazon ECS',
      description: 'Fully managed container orchestration',
      icon: '🐳',
      useCase: 'Production containerized apps',
      features: [
        'Docker container support',
        'Service discovery',
        'Auto scaling',
        'Integration with ALB',
        'Fargate serverless option'
      ],
      pricing: 'Pay for underlying resources',
      complexity: 'Advanced'
    },
    {
      service: 'Amazon EKS',
      description: 'Managed Kubernetes service',
      icon: '☸️',
      useCase: 'Complex microservices architecture',
      features: [
        'Kubernetes compatibility',
        'Multi-AZ deployment',
        'IAM integration',
        'Managed control plane',
        'Add-ons ecosystem'
      ],
      pricing: '$0.10/hour + worker nodes',
      complexity: 'Expert'
    }
  ]

  const configExamples = {
    amplify: `# amplify.yml
version: 1
applications:
  - frontend:
      phases:
        preBuild:
          commands:
            - npm ci
        build:
          commands:
            - npm run build
      artifacts:
        baseDirectory: .next
        files:
          - '**/*'
      cache:
        paths:
          - node_modules/**/*
          - .next/cache/**/*
    backend:
      phases:
        build:
          commands:
            - '# Execute Amplify CLI with the helper script'
            - amplifyPush --simple
    env:
      variables:
        AMPLIFY_DIFF_DEPLOY: false
        AMPLIFY_MONOREPO_APP_ROOT: frontend`,

    appRunner: `# apprunner.yaml
version: 1.0
runtime: nodejs18
build:
  commands:
    build:
      - echo "Installing dependencies"
      - npm ci
      - echo "Building application"
      - npm run build
run:
  runtime-version: 18
  command: npm start
  network:
    port: 3000
  env:
    - name: NODE_ENV
      value: production
    - name: PORT
      value: 3000`,

    ecs: `# ecs-task-definition.json
{
  "family": "nextjs-app",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::account:role/ecsTaskExecutionRole",
  "taskRoleArn": "arn:aws:iam::account:role/ecsTaskRole",
  "containerDefinitions": [
    {
      "name": "nextjs-container",
      "image": "your-account.dkr.ecr.region.amazonaws.com/nextjs-app:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "essential": true,
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/nextjs-app",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      },
      "environment": [
        {
          "name": "NODE_ENV",
          "value": "production"
        }
      ],
      "secrets": [
        {
          "name": "DATABASE_URL",
          "valueFrom": "arn:aws:secretsmanager:region:account:secret:prod/database-url"
        }
      ]
    }
  ]
}`,

    terraform: `# main.tf - AWS Infrastructure as Code
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# VPC Configuration
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name = "nextjs-vpc"
  }
}

# Application Load Balancer
resource "aws_lb" "main" {
  name               = "nextjs-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb.id]
  subnets           = aws_subnet.public[*].id

  enable_deletion_protection = false
}

# ECS Cluster
resource "aws_ecs_cluster" "main" {
  name = "nextjs-cluster"

  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}

# ECS Service
resource "aws_ecs_service" "nextjs" {
  name            = "nextjs-service"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.nextjs.arn
  desired_count   = 2
  launch_type     = "FARGATE"

  network_configuration {
    security_groups  = [aws_security_group.ecs_tasks.id]
    subnets         = aws_subnet.private[*].id
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.nextjs.arn
    container_name   = "nextjs-container"
    container_port   = 3000
  }

  depends_on = [aws_lb_listener.nextjs]
}

# RDS Database
resource "aws_db_instance" "main" {
  identifier = "nextjs-db"
  
  engine         = "postgres"
  engine_version = "15.4"
  instance_class = "db.t3.micro"
  
  allocated_storage     = 20
  max_allocated_storage = 100
  storage_encrypted     = true
  
  db_name  = "nextjsapp"
  username = "dbadmin"
  password = var.db_password
  
  vpc_security_group_ids = [aws_security_group.rds.id]
  db_subnet_group_name   = aws_db_subnet_group.main.name
  
  backup_retention_period = 7
  backup_window          = "03:00-04:00"
  maintenance_window     = "sun:04:00-sun:05:00"
  
  skip_final_snapshot = true
  deletion_protection = false
}`
  }

  const awsArchitectures = [
    {
      name: 'Serverless Architecture',
      description: 'Event-driven, fully managed services',
      components: ['Lambda', 'API Gateway', 'DynamoDB', 'S3', 'CloudFront'],
      benefits: ['No server management', 'Auto-scaling', 'Pay per use'],
      useCase: 'Low to medium traffic applications'
    },
    {
      name: 'Container Architecture',
      description: 'Containerized applications with orchestration',
      components: ['ECS/EKS', 'ALB', 'RDS', 'ElastiCache', 'CloudWatch'],
      benefits: ['Consistent deployments', 'Easy scaling', 'Resource efficiency'],
      useCase: 'Medium to high traffic applications'
    },
    {
      name: 'Traditional Architecture',
      description: 'Virtual machines with managed services',
      components: ['EC2', 'ELB', 'RDS', 'S3', 'CloudFront'],
      benefits: ['Full control', 'Predictable performance', 'Legacy compatibility'],
      useCase: 'Enterprise applications with specific requirements'
    }
  ]

  return (
    <div className={styles.container}>
      <Head>
        <title>AWS Deployment - Cloud Platforms</title>
        <meta name="description" content="Learn AWS deployment strategies, services, and configurations" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/deployment-environments" className={styles.backLink}>
            ← Back to Overview
          </Link>
          <h1 className={styles.title}>
            ☁️ AWS Deployment
          </h1>
          <p className={styles.subtitle}>
            Deploy and scale your applications on Amazon Web Services
          </p>
        </div>

        {/* AWS Services Dashboard */}
        <section className={styles.section}>
          <h2>AWS Services Status</h2>
          <div className={styles.servicesGrid}>
            {awsServices.map((service, index) => (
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
                  {service.storage && (
                    <p><strong>Storage:</strong> {service.storage}</p>
                  )}
                  {service.requests && (
                    <p><strong>Requests:</strong> {service.requests}</p>
                  )}
                  {service.invocations && (
                    <p><strong>Invocations:</strong> {service.invocations}</p>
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
              <h3>Compute (EC2, Lambda)</h3>
              <div className={styles.costValue}>${costEstimate.compute}</div>
            </div>
            <div className={styles.costCard}>
              <h3>Storage (S3, EBS)</h3>
              <div className={styles.costValue}>${costEstimate.storage}</div>
            </div>
            <div className={styles.costCard}>
              <h3>Network (CloudFront, ELB)</h3>
              <div className={styles.costValue}>${costEstimate.network}</div>
            </div>
            <div className={styles.costCard}>
              <h3>Total Monthly Cost</h3>
              <div className={`${styles.costValue} ${styles.total}`}>${costEstimate.total}</div>
            </div>
          </div>
        </section>

        {/* Deployment Options */}
        <section className={styles.section}>
          <h2>AWS Deployment Options</h2>
          <div className={styles.deploymentOptions}>
            {awsDeploymentOptions.map((option, index) => (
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
          <h2>AWS Architecture Patterns</h2>
          <div className={styles.architectureGrid}>
            {awsArchitectures.map((arch, index) => (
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
          <h2>AWS Configuration Examples</h2>
          <div className={styles.configExamples}>
            {Object.entries(configExamples).map(([key, code]) => (
              <div key={key} className={styles.configExample}>
                <h3>
                  {key === 'amplify' ? 'AWS Amplify Configuration' :
                   key === 'appRunner' ? 'AWS App Runner Configuration' :
                   key === 'ecs' ? 'Amazon ECS Task Definition' :
                   'Terraform Infrastructure as Code'}
                </h3>
                <pre className={styles.codeBlock}>
                  <code>{code}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* Security Best Practices */}
        <section className={styles.section}>
          <h2>AWS Security Best Practices</h2>
          <div className={styles.securityGrid}>
            <div className={styles.securityCard}>
              <h3>🔐 Identity & Access Management</h3>
              <ul>
                <li>Use IAM roles instead of access keys</li>
                <li>Implement least privilege principle</li>
                <li>Enable MFA for all users</li>
                <li>Regular access reviews and rotation</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>🛡️ Network Security</h3>
              <ul>
                <li>Use VPC with private subnets</li>
                <li>Configure security groups properly</li>
                <li>Enable VPC Flow Logs</li>
                <li>Use AWS WAF for web applications</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>🔒 Data Protection</h3>
              <ul>
                <li>Enable encryption at rest and in transit</li>
                <li>Use AWS Secrets Manager</li>
                <li>Regular automated backups</li>
                <li>Implement data classification</li>
              </ul>
            </div>
            <div className={styles.securityCard}>
              <h3>📊 Monitoring & Compliance</h3>
              <ul>
                <li>Enable CloudTrail for audit logging</li>
                <li>Use AWS Config for compliance</li>
                <li>Set up CloudWatch alarms</li>
                <li>Regular security assessments</li>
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
              <div className={styles.metricTrend}>📈 Peak: 5.2K</div>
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
              <Link href="/deployment-azure" className={styles.navButton}>
                🔷 Azure Deployment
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
