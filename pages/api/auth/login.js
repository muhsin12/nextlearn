import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'

// Mock user database (in production, use a real database)
const users = [
  {
    id: 1,
    email: 'admin@example.com',
    password: '$2b$12$lEZYPY4Uvs/GmPJuncuoV.oS5Z63e.S5Lvz87MSyvoFOC99hz5UZq', // 'admin123'
    role: 'admin',
    name: 'Admin User'
  },
  {
    id: 2,
    email: 'user@example.com',
    password: '$2b$12$Y9cOi/te1eJOXscqDvbSGu6PREmy3Zez3hZnDREwOBt9jXd1cSSfm', // 'password'
    role: 'user',
    name: 'Regular User'
  }
]

const JWT_SECRET = new TextEncoder().encode('your-secret-key-change-this-in-production')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email and password are required',
        code: 'MISSING_CREDENTIALS'
      })
    }

    // Find user by email
    const user = users.find(u => u.email === email)
    if (!user) {
      return res.status(401).json({ 
        error: 'Invalid credentials',
        code: 'INVALID_CREDENTIALS'
      })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({ 
        error: 'Invalid credentials',
        code: 'INVALID_CREDENTIALS'
      })
    }

    // Create JWT token
    const token = await new SignJWT({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('24h')
      .sign(JWT_SECRET)

    // Set HTTP-only cookie
    res.setHeader('Set-Cookie', [
      `auth-token=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Strict${
        process.env.NODE_ENV === 'production' ? '; Secure' : ''
      }`
    ])

    // Return user info (without password)
    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name
      },
      message: 'Login successful'
    })

  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ 
      error: 'Internal server error',
      code: 'SERVER_ERROR'
    })
  }
}
