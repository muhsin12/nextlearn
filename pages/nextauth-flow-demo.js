import { useState } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/NextAuthFlow.module.css'

export default function NextAuthFlowDemo() {
  const { data: session, status } = useSession()
  const [flowStep, setFlowStep] = useState(0)
  const [demoData, setDemoData] = useState({
    credentials: { email: '', password: '' },
    jwt: null,
    sessionData: null,
    cookies: []
  })

  const flowSteps = [
    {
      title: "1. User Submits Credentials",
      description: "User enters email/password and clicks sign in",
      code: `// In signin.js
const result = await signIn('credentials', {
  email: 'admin@example.com',
  password: 'admin123',
  redirect: false
})`
    },
    {
      title: "2. NextAuth.js Calls authorize()",
      description: "The CredentialsProvider's authorize function is called",
      code: `// In [...nextauth].js
CredentialsProvider({
  async authorize(credentials) {
    // Find user in database
    const user = users.find(u => u.email === credentials.email)
    
    // Verify password with bcrypt
    const isValid = await bcrypt.compare(credentials.password, user.password)
    
    if (user && isValid) {
      // Return user object (this becomes the JWT payload)
      return {
        id: user.id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
        image: user.image
      }
    }
    return null // Authentication failed
  }
})`
    },
    {
      title: "3. JWT Callback Executed",
      description: "NextAuth.js creates/updates the JWT token",
      code: `// JWT callback in [...nextauth].js
callbacks: {
  async jwt({ token, user, account }) {
    // On sign in, 'user' contains the result from authorize()
    if (user) {
      token.role = user.role
      token.userId = user.id
      // token now contains: { sub, email, name, role, userId, iat, exp, jti }
    }
    return token
  }
}`
    },
    {
      title: "4. JWT Token Created & Signed",
      description: "NextAuth.js creates a signed JWT token",
      code: `// NextAuth.js internally creates JWT like this:
const jwtPayload = {
  sub: user.id,           // Subject (user ID)
  email: user.email,
  name: user.name,
  role: user.role,        // Custom field from jwt callback
  iat: Math.floor(Date.now() / 1000),  // Issued at
  exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // Expires in 24h
  jti: randomUUID()       // JWT ID
}

// Sign with secret key
const jwtToken = await jose.sign(jwtPayload, secret)`
    },
    {
      title: "5. Secure Cookies Set",
      description: "NextAuth.js sets HTTP-only cookies",
      code: `// NextAuth.js automatically sets these cookies:

// Main session token (JWT)
next-auth.session-token=eyJhbGciOiJIUzI1NiJ9...; 
  HttpOnly; 
  Path=/; 
  SameSite=Lax; 
  Secure (in production)

// CSRF token for security
next-auth.csrf-token=abc123...; 
  HttpOnly; 
  Path=/; 
  SameSite=Lax`
    },
    {
      title: "6. Session Callback Executed",
      description: "When useSession() is called, session callback runs",
      code: `// Session callback in [...nextauth].js
callbacks: {
  async session({ session, token }) {
    // 'token' is the JWT payload
    // 'session' is what gets returned to the client
    
    session.user.id = token.userId
    session.user.role = token.role
    
    // Final session object:
    return {
      user: {
        id: token.userId,
        email: token.email,
        name: token.name,
        role: token.role,
        image: token.image
      },
      expires: new Date(token.exp * 1000).toISOString()
    }
  }
}`
    },
    {
      title: "7. Client Receives Session",
      description: "useSession() hook returns the session data",
      code: `// In React component
const { data: session, status } = useSession()

// session contains:
{
  user: {
    id: "1",
    email: "admin@example.com", 
    name: "Admin User",
    role: "admin",
    image: "https://..."
  },
  expires: "2024-01-16T12:00:00.000Z"
}`
    }
  ]

  const simulateFlow = async () => {
    setFlowStep(0)
    setDemoData({
      credentials: { email: 'admin@example.com', password: 'admin123' },
      jwt: null,
      sessionData: null,
      cookies: []
    })

    // Simulate each step with delays
    for (let i = 0; i <= 6; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setFlowStep(i + 1)
      
      if (i === 2) {
        // JWT created
        setDemoData(prev => ({
          ...prev,
          jwt: {
            header: { alg: 'HS256', typ: 'JWT' },
            payload: {
              sub: '1',
              email: 'admin@example.com',
              name: 'Admin User',
              role: 'admin',
              iat: Math.floor(Date.now() / 1000),
              exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60)
            }
          }
        }))
      }
      
      if (i === 4) {
        // Cookies set
        setDemoData(prev => ({
          ...prev,
          cookies: [
            'next-auth.session-token=eyJhbGciOiJIUzI1NiJ9...; HttpOnly; Path=/; SameSite=Lax',
            'next-auth.csrf-token=abc123...; HttpOnly; Path=/; SameSite=Lax'
          ]
        }))
      }
      
      if (i === 6) {
        // Session data
        setDemoData(prev => ({
          ...prev,
          sessionData: {
            user: {
              id: '1',
              email: 'admin@example.com',
              name: 'Admin User',
              role: 'admin'
            },
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
          }
        }))
      }
    }
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>NextAuth.js Flow Demo - How It Works</title>
        <meta name="description" content="Step-by-step NextAuth.js authentication flow" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>🔍 NextAuth.js Authentication Flow</h1>
        
        <div className={styles.currentSession}>
          <h2>Current Session Status:</h2>
          <div className={styles.sessionStatus}>
            <strong>Status:</strong> {status}<br/>
            {session && (
              <>
                <strong>User:</strong> {session.user.name} ({session.user.role})<br/>
                <strong>Expires:</strong> {new Date(session.expires).toLocaleString()}
              </>
            )}
          </div>
        </div>

        <div className={styles.flowDemo}>
          <h2>🎬 Authentication Flow Simulation</h2>
          <button onClick={simulateFlow} className={styles.simulateButton}>
            ▶️ Simulate Authentication Flow
          </button>
          
          <div className={styles.flowSteps}>
            {flowSteps.map((step, index) => (
              <div 
                key={index}
                className={`${styles.flowStep} ${index <= flowStep ? styles.active : ''}`}
              >
                <div className={styles.stepNumber}>{index + 1}</div>
                <div className={styles.stepContent}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <pre className={styles.code}>{step.code}</pre>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.dataVisualization}>
          <h2>📊 Live Data Visualization</h2>
          
          <div className={styles.dataGrid}>
            <div className={styles.dataCard}>
              <h3>🔑 Credentials</h3>
              <pre>{JSON.stringify(demoData.credentials, null, 2)}</pre>
            </div>
            
            <div className={styles.dataCard}>
              <h3>🎫 JWT Token</h3>
              {demoData.jwt ? (
                <pre>{JSON.stringify(demoData.jwt, null, 2)}</pre>
              ) : (
                <p>No JWT created yet</p>
              )}
            </div>
            
            <div className={styles.dataCard}>
              <h3>🍪 Cookies</h3>
              {demoData.cookies.length > 0 ? (
                <div>
                  {demoData.cookies.map((cookie, i) => (
                    <div key={i} className={styles.cookie}>{cookie}</div>
                  ))}
                </div>
              ) : (
                <p>No cookies set yet</p>
              )}
            </div>
            
            <div className={styles.dataCard}>
              <h3>👤 Session Data</h3>
              {demoData.sessionData ? (
                <pre>{JSON.stringify(demoData.sessionData, null, 2)}</pre>
              ) : (
                <p>No session data yet</p>
              )}
            </div>
          </div>
        </div>

        <div className={styles.keyDifferences}>
          <h2>🔄 NextAuth.js vs Custom JWT</h2>
          <div className={styles.comparisonTable}>
            <table>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Custom JWT</th>
                  <th>NextAuth.js</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Token Creation</strong></td>
                  <td>Manual JWT signing with jose/jsonwebtoken</td>
                  <td>Automatic JWT creation with callbacks</td>
                </tr>
                <tr>
                  <td><strong>Cookie Management</strong></td>
                  <td>Manual cookie setting with res.setHeader</td>
                  <td>Automatic secure cookie handling</td>
                </tr>
                <tr>
                  <td><strong>Session Access</strong></td>
                  <td>Manual token verification in each request</td>
                  <td>useSession() hook + automatic verification</td>
                </tr>
                <tr>
                  <td><strong>CSRF Protection</strong></td>
                  <td>Manual CSRF token implementation</td>
                  <td>Built-in CSRF protection</td>
                </tr>
                <tr>
                  <td><strong>Token Refresh</strong></td>
                  <td>Manual refresh logic required</td>
                  <td>Automatic token refresh</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.codeComparison}>
          <h2>📝 Code Comparison</h2>
          
          <div className={styles.codeBlocks}>
            <div className={styles.codeBlock}>
              <h3>Custom JWT Approach</h3>
              <pre>{`// Login API route
const token = await new SignJWT(payload)
  .setProtectedHeader({ alg: 'HS256' })
  .setExpirationTime('24h')
  .sign(JWT_SECRET)

res.setHeader('Set-Cookie', [
  \`auth-token=\${token}; HttpOnly; Path=/; SameSite=Strict\`
])

// In component
const [user, setUser] = useState(null)
useEffect(() => {
  fetch('/api/auth/me').then(res => {
    if (res.ok) setUser(res.json())
  })
}, [])`}</pre>
            </div>
            
            <div className={styles.codeBlock}>
              <h3>NextAuth.js Approach</h3>
              <pre>{`// NextAuth configuration
export default NextAuth({
  providers: [CredentialsProvider({ /* config */ })],
  callbacks: {
    jwt: ({ token, user }) => ({ ...token, role: user?.role }),
    session: ({ session, token }) => ({ ...session, user: { ...session.user, role: token.role }})
  }
})

// In component
const { data: session, status } = useSession()
// That's it! NextAuth handles everything else`}</pre>
            </div>
          </div>
        </div>

        <div className={styles.navigation}>
          <Link href="/auth/signin" className={styles.navLink}>
            🔐 Try NextAuth.js
          </Link>
          <Link href="/login" className={styles.navLink}>
            🔧 Try Custom JWT
          </Link>
          <Link href="/" className={styles.navLink}>
            🏠 Home
          </Link>
        </div>
      </main>
    </div>
  )
}
