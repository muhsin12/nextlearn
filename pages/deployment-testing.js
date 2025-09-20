import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/DeploymentEnvironments.module.css'

export default function DeploymentTesting() {
  const [testSuites, setTestSuites] = useState([])
  const [testResults, setTestResults] = useState({})
  const [coverage, setCoverage] = useState({})
  const [runningTests, setRunningTests] = useState(false)

  useEffect(() => {
    setTestSuites([
      { name: 'Unit Tests', count: 247, framework: 'Jest' },
      { name: 'Integration Tests', count: 89, framework: 'Supertest' },
      { name: 'E2E Tests', count: 34, framework: 'Cypress' },
      { name: 'API Tests', count: 156, framework: 'Postman/Newman' },
      { name: 'Performance Tests', count: 12, framework: 'Artillery' },
      { name: 'Security Tests', count: 28, framework: 'OWASP ZAP' }
    ])

    setTestResults({
      unit: { passed: 245, failed: 2, skipped: 0, duration: '12.4s' },
      integration: { passed: 87, failed: 1, skipped: 1, duration: '45.2s' },
      e2e: { passed: 32, failed: 2, skipped: 0, duration: '3m 24s' },
      api: { passed: 154, failed: 2, skipped: 0, duration: '28.7s' },
      performance: { passed: 10, failed: 2, skipped: 0, duration: '2m 15s' },
      security: { passed: 26, failed: 2, skipped: 0, duration: '1m 42s' }
    })

    setCoverage({
      statements: 87.5,
      branches: 82.3,
      functions: 91.2,
      lines: 86.8
    })
  }, [])

  const testingTypes = [
    {
      type: 'Unit Testing',
      description: 'Test individual components and functions in isolation',
      icon: '🧪',
      tools: ['Jest', 'Mocha', 'Jasmine', 'Vitest'],
      examples: [
        'Component rendering tests',
        'Function logic validation',
        'Error handling verification',
        'Mock dependency testing'
      ],
      bestPractices: [
        'Write tests before or alongside code (TDD)',
        'Keep tests simple and focused',
        'Use descriptive test names',
        'Mock external dependencies'
      ]
    },
    {
      type: 'Integration Testing',
      description: 'Test interaction between different parts of the system',
      icon: '🔗',
      tools: ['Supertest', 'Testing Library', 'Enzyme', 'Playwright'],
      examples: [
        'API endpoint testing',
        'Database integration tests',
        'Component interaction tests',
        'Service layer testing'
      ],
      bestPractices: [
        'Test realistic user scenarios',
        'Use test databases',
        'Clean up test data',
        'Test error conditions'
      ]
    },
    {
      type: 'End-to-End Testing',
      description: 'Test complete user workflows from start to finish',
      icon: '🎯',
      tools: ['Cypress', 'Playwright', 'Selenium', 'Puppeteer'],
      examples: [
        'User registration flow',
        'Purchase workflow',
        'Form submissions',
        'Navigation testing'
      ],
      bestPractices: [
        'Focus on critical user paths',
        'Use page object patterns',
        'Handle async operations properly',
        'Run in CI/CD pipeline'
      ]
    },
    {
      type: 'Performance Testing',
      description: 'Validate system performance under various load conditions',
      icon: '⚡',
      tools: ['Artillery', 'k6', 'JMeter', 'LoadRunner'],
      examples: [
        'Load testing with expected traffic',
        'Stress testing beyond capacity',
        'Spike testing sudden load increases',
        'Volume testing with large datasets'
      ],
      bestPractices: [
        'Test with production-like data',
        'Monitor system resources',
        'Set performance baselines',
        'Test regularly, not just before releases'
      ]
    }
  ]

  const configExamples = {
    jestConfig: `// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  moduleNameMapping: {
    '^@/components/(.*)$': '<rootDir>/components/$1',
    '^@/pages/(.*)$': '<rootDir>/pages/$1',
    '^@/utils/(.*)$': '<rootDir>/utils/$1',
  },
  collectCoverageFrom: [
    'components/**/*.{js,jsx,ts,tsx}',
    'pages/**/*.{js,jsx,ts,tsx}',
    'utils/**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  testMatch: [
    '**/__tests__/**/*.(js|jsx|ts|tsx)',
    '**/*.(test|spec).(js|jsx|ts|tsx)',
  ],
}`,

    cypressConfig: `// cypress.config.js
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    supportFile: 'cypress/support/e2e.js',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    
    env: {
      apiUrl: 'http://localhost:3001/api',
      testUser: 'test@example.com',
    },
    
    setupNodeEvents(on, config) {
      // Database seeding
      on('task', {
        seedDatabase() {
          return require('./cypress/plugins/database').seed()
        },
        clearDatabase() {
          return require('./cypress/plugins/database').clear()
        }
      })
      
      // Code coverage
      require('@cypress/code-coverage/task')(on, config)
      return config
    },
  },
  
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },
  },
})`,

    cicdTesting: `# .github/workflows/testing.yml
name: Testing Pipeline
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
        
      - name: Run unit tests
        run: npm run test:unit -- --coverage --watchAll=false
        
      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info

  integration-tests:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:14
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: test_db
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432
          
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run database migrations
        run: npm run db:migrate
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test_db
          
      - name: Run integration tests
        run: npm run test:integration
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test_db

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build application
        run: npm run build
        
      - name: Start application
        run: npm start &
        
      - name: Wait for application
        run: npx wait-on http://localhost:3000
        
      - name: Run Cypress tests
        uses: cypress-io/github-action@v5
        with:
          browser: chrome
          record: true
        env:
          CYPRESS_RECORD_KEY: \${{ secrets.CYPRESS_RECORD_KEY }}
          
      - name: Upload test artifacts
        uses: actions/upload-artifact@v3
        if: failure()
        with:
          name: cypress-screenshots
          path: cypress/screenshots`,

    testExamples: `// __tests__/components/Button.test.js
import { render, screen, fireEvent } from '@testing-library/react'
import Button from '@/components/Button'

describe('Button Component', () => {
  it('renders button with correct text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button')).toHaveTextContent('Click me')
  })

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies correct CSS classes', () => {
    render(<Button variant="primary" size="large">Button</Button>)
    const button = screen.getByRole('button')
    
    expect(button).toHaveClass('btn', 'btn-primary', 'btn-large')
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled Button</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})

// cypress/e2e/user-registration.cy.js
describe('User Registration', () => {
  beforeEach(() => {
    cy.task('clearDatabase')
    cy.visit('/register')
  })

  it('successfully registers a new user', () => {
    cy.get('[data-testid="email-input"]').type('user@example.com')
    cy.get('[data-testid="password-input"]').type('securePassword123')
    cy.get('[data-testid="confirm-password-input"]').type('securePassword123')
    cy.get('[data-testid="register-button"]').click()

    cy.url().should('include', '/dashboard')
    cy.get('[data-testid="welcome-message"]').should('contain', 'Welcome')
  })

  it('shows validation errors for invalid input', () => {
    cy.get('[data-testid="email-input"]').type('invalid-email')
    cy.get('[data-testid="register-button"]').click()

    cy.get('[data-testid="email-error"]').should('contain', 'Invalid email')
  })
})`
  }

  const runTestSuite = (suiteName) => {
    setRunningTests(true)
    setTimeout(() => {
      setRunningTests(false)
      // Simulate test results update
    }, 3000)
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Testing Environment - Deployment Environments</title>
        <meta name="description" content="Learn about testing environments, strategies, and automation" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <Link href="/deployment-environments" className={styles.backLink}>
            ← Back to Overview
          </Link>
          <h1 className={styles.title}>
            🧪 Testing Environment
          </h1>
          <p className={styles.subtitle}>
            Automated testing environment for quality assurance and validation
          </p>
        </div>

        {/* Test Dashboard */}
        <section className={styles.section}>
          <h2>Test Suite Dashboard</h2>
          <div className={styles.testDashboard}>
            <div className={styles.testSummary}>
              <div className={styles.summaryCard}>
                <h3>Total Tests</h3>
                <div className={styles.summaryValue}>566</div>
              </div>
              <div className={styles.summaryCard}>
                <h3>Passing</h3>
                <div className={`${styles.summaryValue} ${styles.success}`}>554</div>
              </div>
              <div className={styles.summaryCard}>
                <h3>Failing</h3>
                <div className={`${styles.summaryValue} ${styles.error}`}>11</div>
              </div>
              <div className={styles.summaryCard}>
                <h3>Skipped</h3>
                <div className={`${styles.summaryValue} ${styles.warning}`}>1</div>
              </div>
            </div>
          </div>
        </section>

        {/* Test Suites */}
        <section className={styles.section}>
          <h2>Test Suites</h2>
          <div className={styles.testSuites}>
            {testSuites.map((suite, index) => {
              const results = testResults[suite.name.toLowerCase().split(' ')[0]]
              return (
                <div key={index} className={styles.testSuiteCard}>
                  <div className={styles.suiteHeader}>
                    <h3>{suite.name}</h3>
                    <span className={styles.suiteFramework}>{suite.framework}</span>
                  </div>
                  <div className={styles.suiteStats}>
                    <div className={styles.testCount}>{suite.count} tests</div>
                    {results && (
                      <div className={styles.testResults}>
                        <span className={styles.passed}>✅ {results.passed}</span>
                        <span className={styles.failed}>❌ {results.failed}</span>
                        {results.skipped > 0 && (
                          <span className={styles.skipped}>⏭️ {results.skipped}</span>
                        )}
                        <span className={styles.duration}>⏱️ {results.duration}</span>
                      </div>
                    )}
                  </div>
                  <button 
                    className={styles.runButton}
                    onClick={() => runTestSuite(suite.name)}
                    disabled={runningTests}
                  >
                    {runningTests ? 'Running...' : 'Run Tests'}
                  </button>
                </div>
              )
            })}
          </div>
        </section>

        {/* Code Coverage */}
        <section className={styles.section}>
          <h2>Code Coverage Report</h2>
          <div className={styles.coverageReport}>
            {Object.entries(coverage).map(([metric, percentage]) => (
              <div key={metric} className={styles.coverageItem}>
                <div className={styles.coverageLabel}>
                  {metric.charAt(0).toUpperCase() + metric.slice(1)}
                </div>
                <div className={styles.coverageBar}>
                  <div 
                    className={styles.coverageFill}
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: percentage >= 80 ? '#22c55e' : 
                                     percentage >= 60 ? '#f59e0b' : '#ef4444'
                    }}
                  ></div>
                </div>
                <div className={styles.coveragePercentage}>{percentage}%</div>
              </div>
            ))}
          </div>
          <div className={styles.coverageThreshold}>
            <p>Coverage Threshold: 80% (Statements, Branches, Functions, Lines)</p>
          </div>
        </section>

        {/* Testing Types */}
        <section className={styles.section}>
          <h2>Testing Strategies</h2>
          <div className={styles.testingTypes}>
            {testingTypes.map((testType, index) => (
              <div key={index} className={styles.testTypeCard}>
                <div className={styles.testTypeHeader}>
                  <span className={styles.testTypeIcon}>{testType.icon}</span>
                  <h3>{testType.type}</h3>
                </div>
                <p className={styles.testTypeDescription}>{testType.description}</p>
                
                <div className={styles.testTypeSection}>
                  <h4>Tools & Frameworks:</h4>
                  <div className={styles.toolsTags}>
                    {testType.tools.map((tool, i) => (
                      <span key={i} className={styles.toolTag}>{tool}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.testTypeSection}>
                  <h4>Examples:</h4>
                  <ul className={styles.examplesList}>
                    {testType.examples.map((example, i) => (
                      <li key={i}>{example}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.testTypeSection}>
                  <h4>Best Practices:</h4>
                  <ul className={styles.practicesList}>
                    {testType.bestPractices.map((practice, i) => (
                      <li key={i}>{practice}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Configuration Examples */}
        <section className={styles.section}>
          <h2>Testing Configuration Examples</h2>
          <div className={styles.configExamples}>
            {Object.entries(configExamples).map(([key, code]) => (
              <div key={key} className={styles.configExample}>
                <h3>
                  {key === 'jestConfig' ? 'Jest Configuration' :
                   key === 'cypressConfig' ? 'Cypress Configuration' :
                   key === 'cicdTesting' ? 'CI/CD Testing Pipeline' :
                   'Test Examples'}
                </h3>
                <pre className={styles.codeBlock}>
                  <code>{code}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* Test Automation Pipeline */}
        <section className={styles.section}>
          <h2>Automated Testing Pipeline</h2>
          <div className={styles.pipelineFlow}>
            <div className={styles.pipelineStep}>
              <div className={styles.stepIcon}>1</div>
              <div className={styles.stepContent}>
                <h3>Code Commit</h3>
                <p>Developer pushes code to repository</p>
                <ul>
                  <li>Git hooks trigger pre-commit tests</li>
                  <li>Linting and formatting checks</li>
                  <li>Basic unit tests run locally</li>
                </ul>
              </div>
            </div>
            <div className={styles.pipelineArrow}>→</div>
            
            <div className={styles.pipelineStep}>
              <div className={styles.stepIcon}>2</div>
              <div className={styles.stepContent}>
                <h3>CI Trigger</h3>
                <p>Continuous Integration pipeline starts</p>
                <ul>
                  <li>Build application</li>
                  <li>Install dependencies</li>
                  <li>Set up test environment</li>
                </ul>
              </div>
            </div>
            <div className={styles.pipelineArrow}>→</div>
            
            <div className={styles.pipelineStep}>
              <div className={styles.stepIcon}>3</div>
              <div className={styles.stepContent}>
                <h3>Test Execution</h3>
                <p>Run comprehensive test suites</p>
                <ul>
                  <li>Unit tests with coverage</li>
                  <li>Integration tests</li>
                  <li>E2E tests in parallel</li>
                </ul>
              </div>
            </div>
            <div className={styles.pipelineArrow}>→</div>
            
            <div className={styles.pipelineStep}>
              <div className={styles.stepIcon}>4</div>
              <div className={styles.stepContent}>
                <h3>Quality Gates</h3>
                <p>Validate quality metrics</p>
                <ul>
                  <li>Coverage threshold check</li>
                  <li>Performance benchmarks</li>
                  <li>Security vulnerability scan</li>
                </ul>
              </div>
            </div>
            <div className={styles.pipelineArrow}>→</div>
            
            <div className={styles.pipelineStep}>
              <div className={styles.stepIcon}>5</div>
              <div className={styles.stepContent}>
                <h3>Deploy/Merge</h3>
                <p>Deploy to staging or merge to main</p>
                <ul>
                  <li>All tests pass</li>
                  <li>Quality gates satisfied</li>
                  <li>Automated deployment</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Test Data Management */}
        <section className={styles.section}>
          <h2>Test Data Management</h2>
          <div className={styles.testDataGrid}>
            <div className={styles.dataCard}>
              <h3>🗃️ Test Fixtures</h3>
              <p>Static test data for predictable testing</p>
              <ul>
                <li>JSON fixtures for API responses</li>
                <li>Mock user data</li>
                <li>Sample file uploads</li>
                <li>Database seed data</li>
              </ul>
            </div>
            <div className={styles.dataCard}>
              <h3>🏭 Data Factories</h3>
              <p>Generate dynamic test data programmatically</p>
              <ul>
                <li>User factory with random attributes</li>
                <li>Product catalog generation</li>
                <li>Transaction history creation</li>
                <li>Relationship data building</li>
              </ul>
            </div>
            <div className={styles.dataCard}>
              <h3>🧹 Data Cleanup</h3>
              <p>Maintain clean test environment</p>
              <ul>
                <li>Automatic cleanup after tests</li>
                <li>Database transaction rollback</li>
                <li>File system cleanup</li>
                <li>Cache clearing</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Testing Best Practices */}
        <section className={styles.section}>
          <h2>Testing Best Practices</h2>
          <div className={styles.bestPracticesGrid}>
            <div className={styles.practiceCard}>
              <h3>🎯 Test Strategy</h3>
              <ul>
                <li>Follow the testing pyramid (more unit tests, fewer E2E)</li>
                <li>Write tests that describe behavior, not implementation</li>
                <li>Test edge cases and error conditions</li>
                <li>Maintain test independence and isolation</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>🔧 Test Maintenance</h3>
              <ul>
                <li>Keep tests simple and readable</li>
                <li>Refactor tests alongside production code</li>
                <li>Remove or fix flaky tests immediately</li>
                <li>Use descriptive test names and comments</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>⚡ Performance</h3>
              <ul>
                <li>Run tests in parallel when possible</li>
                <li>Use test doubles (mocks, stubs) appropriately</li>
                <li>Optimize slow tests or move to integration suite</li>
                <li>Cache dependencies and build artifacts</li>
              </ul>
            </div>
            <div className={styles.practiceCard}>
              <h3>📊 Reporting</h3>
              <ul>
                <li>Generate comprehensive test reports</li>
                <li>Track test metrics over time</li>
                <li>Set up notifications for test failures</li>
                <li>Integrate with project management tools</li>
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
              <Link href="/deployment-staging" className={styles.navButton}>
                🎭 Staging Environment
              </Link>
              <Link href="/deployment-production" className={styles.navButton}>
                🚀 Production Environment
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
